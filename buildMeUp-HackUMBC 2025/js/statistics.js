/**
 * Build Me Up - Statistics Tracking System
 * Comprehensive statistics tracking, display, and management
 */

class StatisticsManager {
    constructor() {
        this.config = window.STATISTICS_CONFIG;
        this.userStats = null;
        this.sessionStats = null;
        this.isInitialized = false;
        this.updateIntervals = {};
        this.animationQueue = [];
        this.observers = [];
        
        this.init();
    }

    /**
     * Initialize the statistics system
     */
    init() {
        if (this.isInitialized) return;

        console.log('Statistics Manager - Initializing...');
        
        this.loadUserStats();
        this.loadPersistedStatValues();
        this.syncWithAppStats();
        this.initializeSessionStats();
        this.setupEventListeners();
        this.startPeriodicUpdates();
        this.updateAllDisplays();
        
        this.isInitialized = true;
        console.log('Statistics Manager - Initialized successfully');
    }

    /**
     * Load user statistics from localStorage
     */
    loadUserStats() {
        // Ensure INITIAL_USER_STATS is available
        if (!window.INITIAL_USER_STATS) {
            console.warn('INITIAL_USER_STATS not loaded, using defaults');
            window.INITIAL_USER_STATS = {
                sessionsCount: 0,
                totalTimeSpent: 0,
                sectionsVisited: [],
                questionsAsked: 0,
                testsCompleted: 0,
                resourcesAccessed: [],
                achievements: [],
                lastVisit: null,
                firstVisit: null,
                preferences: {
                    showAnimations: true,
                    showNotifications: true,
                    trackingEnabled: true
                }
            };
        }

        const stored = StorageUtils.getLocal(this.config.storageKeys.userStats, null);
        
        if (stored) {
            this.userStats = { ...window.INITIAL_USER_STATS, ...stored };
            // Update last visit
            this.userStats.lastVisit = new Date().toISOString();
        } else {
            // First time user
            this.userStats = {
                ...window.INITIAL_USER_STATS,
                firstVisit: new Date().toISOString(),
                lastVisit: new Date().toISOString()
            };
            this.trackEvent('firstVisit');
        }

        // Ensure all required properties exist
        if (!this.userStats.sectionsVisited) {
            this.userStats.sectionsVisited = [];
        }
        if (!this.userStats.achievements) {
            this.userStats.achievements = [];
        }

        this.saveUserStats();
    }

    /**
     * Initialize session statistics
     */
    initializeSessionStats() {
        this.sessionStats = {
            startTime: new Date().toISOString(),
            sectionsVisited: [],
            questionsAsked: 0,
            testsCompleted: 0,
            resourcesAccessed: 0,
            timeSpent: 0,
            interactions: 0
        };

        // Track session start
        this.userStats.sessionsCount++;
        this.saveUserStats();
    }

    /**
     * Setup event listeners for tracking
     */
    setupEventListeners() {
        // Track section navigation
        document.addEventListener('sectionChanged', (e) => {
            this.trackSectionVisit(e.detail.section);
        });

        // Track user interactions
        document.addEventListener('click', (e) => {
            this.trackInteraction(e);
        });

        // Track time spent
        this.startTimeTracking();

        // Track page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseTimeTracking();
            } else {
                this.resumeTimeTracking();
            }
        });

        // Save stats before page unload
        window.addEventListener('beforeunload', () => {
            this.saveAllStats();
        });

        // Periodic saves
        setInterval(() => {
            this.saveAllStats();
        }, 30000); // Save every 30 seconds
    }

    /**
     * Track section visit
     */
    trackSectionVisit(section) {
        if (!section || section === this.currentSection) return;

        this.currentSection = section;
        
        // Ensure stats objects exist
        if (!this.sessionStats) {
            this.initializeSessionStats();
        }
        if (!this.userStats) {
            this.loadUserStats();
        }

        // Update session stats
        if (!this.sessionStats.sectionsVisited) {
            this.sessionStats.sectionsVisited = [];
        }
        if (!this.sessionStats.sectionsVisited.includes(section)) {
            this.sessionStats.sectionsVisited.push(section);
        }

        // Update user stats
        if (!this.userStats.sectionsVisited) {
            this.userStats.sectionsVisited = [];
        }
        if (!this.userStats.sectionsVisited.includes(section)) {
            this.userStats.sectionsVisited.push(section);
        }

        // Track section visit properly
        this.trackEvent('sectionVisit', { section });

        // Check for achievements
        this.checkAchievements();

        // Update displays
        this.updateNavigationStats();
        this.saveUserStats();
    }

    /**
     * Track user interaction
     */
    trackInteraction(event) {
        this.sessionStats.interactions++;
        
        const target = event.target;
        const action = this.getActionFromElement(target);
        
        if (action) {
            this.trackEvent(action.event, action.data);
        }
    }

    /**
     * Get action from DOM element
     */
    getActionFromElement(element) {
        // Check for specific tracking attributes
        if (element.hasAttribute('data-track')) {
            return {
                event: element.getAttribute('data-track'),
                data: element.getAttribute('data-track-data') || {}
            };
        }

        // Check for common elements
        if (element.matches('.action-btn, .nav-link')) {
            return { event: 'navigation', data: { type: 'button_click' } };
        }

        if (element.matches('button[type="submit"]')) {
            return { event: 'form_submit', data: { form: element.form?.id } };
        }

        return null;
    }

    /**
     * Track specific events
     */
    trackEvent(eventType, data = {}) {
        const eventConfig = this.config.trackingEvents[eventType];
        
        if (eventConfig) {
            // Increment related statistics
            if (eventConfig.incrementStats) {
                eventConfig.incrementStats.forEach(statId => {
                    this.incrementStat(statId, eventConfig.weight || 1);
                });
            }
        }

        // Log event for analytics
        console.log(`Statistics Event: ${eventType}`, data);
        
        // Update displays
        this.updateAllDisplays();
    }

    /**
     * Increment a statistic
     */
    incrementStat(statId, amount = 1) {
        const statConfig = this.config.detailedStats[statId] || this.config.heroStats[statId];
        
        if (!statConfig) {
            console.warn(`Statistics: Unknown stat ID: ${statId}`);
            return;
        }

        // Update the base value with proper calculation
        const incrementValue = amount * (statConfig.increment || 1);
        statConfig.baseValue = Math.max(0, statConfig.baseValue + incrementValue);
        
        // Animate the counter if it's visible
        this.animateStatCounter(statId, statConfig.baseValue);
        
        // Save configuration changes
        this.saveStatsConfig();
        
        // Update user stats for persistence
        this.updateUserStatValue(statId, incrementValue);
    }

    /**
     * Start time tracking
     */
    startTimeTracking() {
        this.timeTrackingStart = Date.now();
        this.timeTrackingInterval = setInterval(() => {
            if (!document.hidden) {
                const elapsed = Math.floor((Date.now() - this.timeTrackingStart) / 1000);
                this.sessionStats.timeSpent = elapsed;
                this.userStats.totalTimeSpent += 1; // Add 1 second
            }
        }, 1000);
    }

    /**
     * Pause time tracking
     */
    pauseTimeTracking() {
        if (this.timeTrackingInterval) {
            clearInterval(this.timeTrackingInterval);
        }
    }

    /**
     * Resume time tracking
     */
    resumeTimeTracking() {
        this.timeTrackingStart = Date.now();
        this.startTimeTracking();
    }

    /**
     * Start periodic updates
     */
    startPeriodicUpdates() {
        // Real-time updates for active counters
        this.updateIntervals.realTime = setInterval(() => {
            this.updateActiveCounters();
        }, this.config.updateIntervals.realTime);

        // Periodic updates for all statistics
        this.updateIntervals.periodic = setInterval(() => {
            this.updateAllDisplays();
        }, this.config.updateIntervals.periodic);

        // Background updates for global statistics
        this.updateIntervals.background = setInterval(() => {
            this.simulateGlobalActivity();
        }, this.config.updateIntervals.background);
    }

    /**
     * Update active counters with small increments
     */
    updateActiveCounters() {
        // Only simulate activity if user is actively using the platform
        if (document.hidden) return;
        
        // More realistic simulation with lower frequency
        const activeStats = ['studentsHelped', 'questionsAnswered', 'totalSessions'];
        
        activeStats.forEach(statId => {
            if (Math.random() < 0.1) { // 10% chance per second (more realistic)
                this.incrementStat(statId, 1);
            }
        });
    }

    /**
     * Simulate global platform activity
     */
    simulateGlobalActivity() {
        const globalStats = [
            'practiceTestsTaken',
            'studySessions', 
            'scholarshipsFound',
            'collegesExplored',
            'totalResources'
        ];

        globalStats.forEach(statId => {
            if (Math.random() < 0.5) { // 50% chance every 5 minutes
                const increment = Math.floor(Math.random() * 3) + 1;
                this.incrementStat(statId, increment);
            }
        });
    }

    /**
     * Animate stat counter
     */
    animateStatCounter(statId, targetValue) {
        const elements = Utils.selectAll(`#${statId}, [data-stat="${statId}"]`);
        
        elements.forEach(element => {
            if (element && !element.classList.contains('animating')) {
                this.animateCounterElement(element, targetValue);
            }
        });
    }

    /**
     * Animate individual counter element
     */
    animateCounterElement(element, targetValue) {
        const currentValue = parseInt(element.textContent.replace(/[^\d]/g, '')) || 0;
        const suffix = element.textContent.replace(/[\d,]/g, '');
        const duration = this.config.animations.counterDuration;
        
        // Ensure targetValue is a valid number
        const validTargetValue = Math.max(0, Math.floor(targetValue));
        
        if (currentValue === validTargetValue) return;

        element.classList.add('animating');
        
        let startTime = null;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentAnimatedValue = Math.floor(currentValue + (validTargetValue - currentValue) * easeOutQuart);
            
            element.textContent = FormatUtils.formatNumber(currentAnimatedValue) + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.classList.remove('animating');
                // Add pulse effect
                element.classList.add('stat-updated');
                setTimeout(() => {
                    element.classList.remove('stat-updated');
                }, 1000);
            }
        };

        requestAnimationFrame(animate);
    }

    /**
     * Update all statistics displays
     */
    updateAllDisplays() {
        this.updateHeroStats();
        this.updateNavigationStats();
        this.updateDashboardStats();
    }

    /**
     * Update hero section statistics
     */
    updateHeroStats() {
        Object.entries(this.config.heroStats).forEach(([key, stat]) => {
            const element = Utils.select(`#${stat.id}`);
            if (element) {
                const value = stat.baseValue;
                const displayValue = FormatUtils.formatNumber(Math.floor(value)) + (stat.suffix || '');
                
                if (element.textContent !== displayValue) {
                    this.animateCounterElement(element, Math.floor(value));
                }
            }
        });
    }

    /**
     * Update navigation statistics
     */
    updateNavigationStats() {
        const userStatsElements = Utils.selectAll('#user-stats, #mobile-user-stats');
        const sessionCount = (this.sessionStats && this.sessionStats.sectionsVisited)
            ? this.sessionStats.sectionsVisited.length
            : 0;
        
        userStatsElements.forEach(element => {
            element.textContent = sessionCount;
        });
    }

    /**
     * Update dashboard statistics
     */
    updateDashboardStats() {
        Object.entries(this.config.detailedStats).forEach(([key, stat]) => {
            const elements = Utils.selectAll(`[data-stat="${key}"]`);
            elements.forEach(element => {
                const value = Math.floor(stat.baseValue);
                const displayValue = FormatUtils.formatNumber(value) + (stat.suffix || '');
                element.textContent = displayValue;
            });
        });
        
        // Also update footer statistics
        this.updateFooterStats();
    }

    /**
     * Update footer statistics
     */
    updateFooterStats() {
        const footerStats = {
            'studentsHelped': this.config.heroStats.studentsHelped,
            'questionsAnswered': this.config.detailedStats.questionsAnswered,
            'practiceTestsTaken': this.config.detailedStats.practiceTestsTaken,
            'resourcesAvailable': this.config.heroStats.resourcesAvailable
        };

        Object.entries(footerStats).forEach(([key, stat]) => {
            const elements = Utils.selectAll(`[data-stat="${key}"]`);
            elements.forEach(element => {
                const value = Math.floor(stat.baseValue);
                const displayValue = FormatUtils.formatNumber(value) + (stat.suffix || '');
                element.textContent = displayValue;
            });
        });
    }

    /**
     * Check for achievements
     */
    checkAchievements() {
        Object.entries(this.config.achievements).forEach(([key, achievement]) => {
            if (!this.userStats.achievements.includes(achievement.id)) {
                if (this.checkAchievementCondition(achievement)) {
                    this.unlockAchievement(achievement);
                }
            }
        });
    }

    /**
     * Check if achievement condition is met
     */
    checkAchievementCondition(achievement) {
        switch (achievement.id) {
            case 'first_visit':
                return true; // Already triggered on first visit
            case 'explorer':
                return this.userStats.sectionsVisited.length >= achievement.threshold;
            case 'scholar':
                return this.sessionStats.testsCompleted >= achievement.threshold;
            case 'dedicated':
                return this.userStats.totalTimeSpent >= achievement.threshold * 60; // Convert to seconds
            default:
                return false;
        }
    }

    /**
     * Unlock achievement
     */
    unlockAchievement(achievement) {
        if (!this.userStats.achievements) {
            this.userStats.achievements = [];
        }
        
        this.userStats.achievements.push(achievement.id);
        this.saveUserStats();
        
        // Show achievement notification
        if (window.buildMeUpApp && window.buildMeUpApp.showNotification) {
            window.buildMeUpApp.showNotification(
                `Achievement Unlocked: ${achievement.name}!`,
                'success',
                5000
            );
        }
        
        console.log('Achievement unlocked:', achievement.name);
    }

    /**
     * Get user statistics
     */
    getUserStats() {
        return { ...this.userStats };
    }

    /**
     * Get session statistics
     */
    getSessionStats() {
        return { ...this.sessionStats };
    }

    /**
     * Get formatted statistics for display
     */
    getFormattedStats() {
        const formatted = {};
        
        // Hero stats
        Object.entries(this.config.heroStats).forEach(([key, stat]) => {
            formatted[key] = {
                label: stat.label,
                value: Math.floor(stat.baseValue),
                displayValue: FormatUtils.formatNumber(Math.floor(stat.baseValue)) + (stat.suffix || ''),
                icon: stat.icon,
                color: stat.color
            };
        });

        // Detailed stats
        Object.entries(this.config.detailedStats).forEach(([key, stat]) => {
            formatted[key] = {
                label: stat.label,
                value: Math.floor(stat.baseValue),
                displayValue: FormatUtils.formatNumber(Math.floor(stat.baseValue)) + (stat.suffix || ''),
                icon: stat.icon,
                category: stat.category,
                description: stat.description
            };
        });

        return formatted;
    }

    /**
     * Export statistics data
     */
    exportStats() {
        return {
            userStats: this.getUserStats(),
            sessionStats: this.getSessionStats(),
            formattedStats: this.getFormattedStats(),
            achievements: this.userStats.achievements,
            exportDate: new Date().toISOString()
        };
    }

    /**
     * Reset user statistics
     */
    resetUserStats() {
        this.userStats = { 
            ...window.INITIAL_USER_STATS,
            firstVisit: new Date().toISOString(),
            lastVisit: new Date().toISOString()
        };
        this.saveUserStats();
        this.updateAllDisplays();
    }

    /**
     * Save user statistics
     */
    saveUserStats() {
        StorageUtils.setLocal(this.config.storageKeys.userStats, this.userStats);
    }

    /**
     * Save statistics configuration
     */
    saveStatsConfig() {
        StorageUtils.setLocal('buildmeup_stats_config', {
            heroStats: this.config.heroStats,
            detailedStats: this.config.detailedStats,
            lastUpdated: new Date().toISOString()
        });
    }

    /**
     * Save all statistics
     */
    saveAllStats() {
        this.saveUserStats();
        this.saveStatsConfig();
        StorageUtils.setSession(this.config.storageKeys.sessionStats, this.sessionStats);
    }

    /**
     * Cleanup and destroy
     */
    destroy() {
        // Clear intervals
        Object.values(this.updateIntervals).forEach(interval => {
            clearInterval(interval);
        });

        // Clear time tracking
        this.pauseTimeTracking();

        // Save final stats
        this.saveAllStats();

        this.isInitialized = false;
    }

    /**
     * Update user stat value for persistence
     */
    updateUserStatValue(statId, incrementValue) {
        if (!this.userStats.statValues) {
            this.userStats.statValues = {};
        }
        
        if (!this.userStats.statValues[statId]) {
            this.userStats.statValues[statId] = 0;
        }
        
        this.userStats.statValues[statId] += incrementValue;
        this.saveUserStats();
    }

    /**
     * Load persisted stat values
     */
    loadPersistedStatValues() {
        if (this.userStats.statValues) {
            Object.entries(this.userStats.statValues).forEach(([statId, value]) => {
                const statConfig = this.config.detailedStats[statId] || this.config.heroStats[statId];
                if (statConfig) {
                    statConfig.baseValue += value;
                }
            });
        }
    }

    /**
     * Sync with app.js statistics
     */
    syncWithAppStats() {
        if (window.buildMeUpApp && window.buildMeUpApp.stats) {
            const appStats = window.buildMeUpApp.stats;
            
            // Update hero stats from app
            if (this.config.heroStats.studentsHelped) {
                this.config.heroStats.studentsHelped.baseValue = appStats.studentsHelped || this.config.heroStats.studentsHelped.baseValue;
            }
            if (this.config.heroStats.successRate) {
                this.config.heroStats.successRate.baseValue = appStats.successRate || this.config.heroStats.successRate.baseValue;
            }
            if (this.config.heroStats.resourcesAvailable) {
                this.config.heroStats.resourcesAvailable.baseValue = appStats.resourcesAvailable || this.config.heroStats.resourcesAvailable.baseValue;
            }
        }
    }
}

// Statistics Display Helper
class StatisticsDisplay {
    constructor(statisticsManager) {
        this.stats = statisticsManager;
    }

    /**
     * Create statistics dashboard HTML
     */
    createDashboard() {
        const categories = this.stats.config.categories;
        const detailedStats = this.stats.config.detailedStats;
        
        let dashboardHTML = `
            <div class="statistics-dashboard">
                <div class="dashboard-header">
                    <h2 class="dashboard-title">
                        <i class="fas fa-chart-line"></i>
                        Statistics Dashboard
                    </h2>
                    <p class="dashboard-description">
                        Track your progress and see how you're doing on your educational journey.
                    </p>
                </div>
        `;

        // Create category sections
        Object.entries(categories).forEach(([categoryKey, category]) => {
            const categoryStats = Object.entries(detailedStats)
                .filter(([key, stat]) => stat.category === categoryKey);

            if (categoryStats.length > 0) {
                dashboardHTML += `
                    <div class="stats-category" data-category="${categoryKey}">
                        <div class="category-header">
                            <div class="category-icon" style="color: ${category.color}">
                                <i class="${category.icon}"></i>
                            </div>
                            <div class="category-info">
                                <h3 class="category-title">${category.name}</h3>
                                <p class="category-description">${category.description}</p>
                            </div>
                        </div>
                        <div class="stats-grid">
                `;

                categoryStats.forEach(([statKey, stat]) => {
                    dashboardHTML += `
                        <div class="stat-card" data-stat-id="${statKey}">
                            <div class="stat-icon">
                                <i class="${stat.icon}"></i>
                            </div>
                            <div class="stat-content">
                                <div class="stat-value" data-stat="${statKey}">
                                    ${FormatUtils.formatNumber(Math.floor(stat.baseValue))}${stat.suffix || ''}
                                </div>
                                <div class="stat-label">${stat.label}</div>
                                <div class="stat-description">${stat.description}</div>
                            </div>
                        </div>
                    `;
                });

                dashboardHTML += `
                        </div>
                    </div>
                `;
            }
        });

        dashboardHTML += `
                <div class="dashboard-actions">
                    <button class="btn-secondary" id="export-stats">
                        <i class="fas fa-download"></i>
                        Export Statistics
                    </button>
                    <button class="btn-secondary" id="reset-stats">
                        <i class="fas fa-refresh"></i>
                        Reset Statistics
                    </button>
                </div>
            </div>
        `;

        return dashboardHTML;
    }

    /**
     * Create mini statistics widget
     */
    createMiniWidget() {
        const userStats = this.stats.getUserStats();
        const sessionStats = this.stats.getSessionStats();

        return `
            <div class="stats-mini-widget">
                <div class="mini-stat">
                    <i class="fas fa-eye"></i>
                    <span>${sessionStats.sectionsVisited.length}</span>
                    <small>Sections</small>
                </div>
                <div class="mini-stat">
                    <i class="fas fa-clock"></i>
                    <span>${Math.floor(sessionStats.timeSpent / 60)}</span>
                    <small>Minutes</small>
                </div>
                <div class="mini-stat">
                    <i class="fas fa-mouse-pointer"></i>
                    <span>${sessionStats.interactions}</span>
                    <small>Clicks</small>
                </div>
            </div>
        `;
    }
}

// Initialize statistics system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait for configuration to be loaded
    const initializeStats = () => {
        if (typeof window.STATISTICS_CONFIG !== 'undefined') {
            window.statisticsManager = new StatisticsManager();
            window.statisticsDisplay = new StatisticsDisplay(window.statisticsManager);
            
            // Listen for section changes to populate statistics dashboard
            document.addEventListener('sectionChanged', (e) => {
                if (e.detail.section === 'statistics') {
                    setTimeout(() => populateStatisticsSection(), 100);
                }
            });
            
            // Initialize on page load if already on statistics section
            if (window.location.hash === '#statistics') {
                setTimeout(() => populateStatisticsSection(), 500);
            }
            
            console.log('Statistics system initialized');
        } else {
            console.warn('Statistics configuration not loaded, retrying...');
            setTimeout(initializeStats, 100);
        }
    };
    
    initializeStats();
});

// Populate statistics section with dashboard
function populateStatisticsSection() {
    const statisticsSection = Utils.select('#statistics .container');
    if (statisticsSection && window.statisticsDisplay) {
        // Clear existing content except breadcrumb
        const breadcrumb = statisticsSection.querySelector('.breadcrumb');
        statisticsSection.innerHTML = '';
        if (breadcrumb) {
            statisticsSection.appendChild(breadcrumb);
        }
        
        // Add dashboard HTML
        const dashboardHTML = window.statisticsDisplay.createDashboard();
        statisticsSection.insertAdjacentHTML('beforeend', dashboardHTML);
        
        // Bind dashboard events
        bindDashboardEvents();
        
        // Update all displays
        window.statisticsManager.updateAllDisplays();
    }
}

// Bind events for dashboard interactions
function bindDashboardEvents() {
    // Export statistics
    Utils.on('#export-stats', 'click', () => {
        const stats = window.statisticsManager.exportStats();
        const dataStr = JSON.stringify(stats, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `buildmeup-statistics-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        if (window.buildMeUpApp) {
            window.buildMeUpApp.showNotification('Statistics exported successfully!', 'success');
        }
    });
    
    // Reset statistics
    Utils.on('#reset-stats', 'click', () => {
        if (confirm('Are you sure you want to reset all statistics? This action cannot be undone.')) {
            window.statisticsManager.resetUserStats();
            populateStatisticsSection(); // Refresh the display
            
            if (window.buildMeUpApp) {
                window.buildMeUpApp.showNotification('Statistics have been reset.', 'info');
            }
        }
    });
    
    // Add hover effects to stat cards
    Utils.selectAll('.stat-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            const statId = card.getAttribute('data-stat-id');
            if (statId) {
                // Add live indicator
                if (!card.querySelector('.stat-live-indicator')) {
                    const indicator = Utils.createElement('div', {
                        className: 'stat-live-indicator'
                    });
                    card.appendChild(indicator);
                }
            }
        });
    });
}

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.StatisticsManager = StatisticsManager;
    window.StatisticsDisplay = StatisticsDisplay;
}