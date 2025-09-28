/**
 * Build Me Up - Navigation Handler
 * Manages navigation, routing, and mobile menu functionality
 */

class NavigationManager {
    constructor() {
        this.currentSection = 'home';
        this.mobileMenuOpen = false;
        this.init();
    }

    /**
     * Initialize navigation system
     */
    init() {
        this.bindEvents();
        this.handleInitialRoute();
        this.updateActiveStates();
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Desktop navigation links
        Utils.on(document, 'click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('data-section') || 
                           e.target.closest('[data-section]')?.getAttribute('data-section');
            if (section) {
                this.navigateToSection(section);
            }
        }, '.nav-link');

        // Mobile navigation links
        Utils.on(document, 'click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('data-section') || 
                           e.target.closest('[data-section]')?.getAttribute('data-section');
            if (section) {
                this.navigateToSection(section);
                this.closeMobileMenu();
            }
        }, '.mobile-nav-link');

        // Quick action cards
        Utils.on(document, 'click', (e) => {
            const card = e.target.closest('.action-card');
            if (card) {
                const section = card.getAttribute('data-section');
                if (section) {
                    this.navigateToSection(section);
                }
            }
        }, '.action-card, .action-btn');

        // Mobile menu toggle
        Utils.on('#mobile-menu-toggle', 'click', () => {
            this.toggleMobileMenu();
        });

        // Close mobile menu when clicking outside
        Utils.on(document, 'click', (e) => {
            const mobileNav = Utils.select('#mobile-nav');
            const mobileToggle = Utils.select('#mobile-menu-toggle');
            
            if (this.mobileMenuOpen && 
                !mobileNav.contains(e.target) && 
                !mobileToggle.contains(e.target)) {
                this.closeMobileMenu();
            }
        });

        // Handle browser back/forward buttons
        window.addEventListener('popstate', (e) => {
            const section = e.state?.section || this.getSectionFromHash();
            this.navigateToSection(section, false);
        });

        // Handle hash changes
        window.addEventListener('hashchange', () => {
            const section = this.getSectionFromHash();
            if (section !== this.currentSection) {
                this.navigateToSection(section, false);
            }
        });

        // Breadcrumb navigation
        Utils.on(document, 'click', (e) => {
            e.preventDefault();
            const href = e.target.getAttribute('href');
            if (href && href.startsWith('#')) {
                const section = href.substring(1);
                this.navigateToSection(section);
            }
        }, '.breadcrumb a');

        // Hero action buttons
        Utils.on('#get-started-btn', 'click', () => {
            this.navigateToSection('ap-classes');
        });

        Utils.on('#learn-more-btn', 'click', () => {
            AnimationUtils.scrollTo('.quick-actions-section', 80);
        });

        // Logo click - go to home
        Utils.on('.logo-link', 'click', (e) => {
            e.preventDefault();
            this.navigateToSection('home');
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            // Escape key closes mobile menu
            if (e.key === 'Escape' && this.mobileMenuOpen) {
                this.closeMobileMenu();
            }
        });

        // Responsive handling
        window.addEventListener('resize', TimingUtils.debounce(() => {
            if (window.innerWidth > 768 && this.mobileMenuOpen) {
                this.closeMobileMenu();
            }
        }, 250));
    }

    /**
     * Navigate to a specific section
     * @param {string} section - Section identifier
     * @param {boolean} updateHistory - Whether to update browser history
     */
    navigateToSection(section, updateHistory = true) {
        if (!section || section === this.currentSection) return;

        // Store previous section before updating
        const previousSection = this.currentSection;

        // Hide current section
        const currentSectionEl = Utils.select(`#${this.currentSection}`);
        if (currentSectionEl) {
            Utils.removeClass(currentSectionEl, 'active-section');
        }

        // Show new section
        const newSectionEl = Utils.select(`#${section}`);
        if (newSectionEl) {
            Utils.addClass(newSectionEl, 'active-section');
            
            // Add fade-in animation
            Utils.addClass(newSectionEl, 'animate-fade-in');
            setTimeout(() => {
                Utils.removeClass(newSectionEl, 'animate-fade-in');
            }, 500);
        }

        // Update current section
        this.currentSection = section;

        // Update browser history
        if (updateHistory) {
            const url = section === 'home' ? '#' : `#${section}`;
            history.pushState({ section }, '', url);
        }

        // Update active states
        this.updateActiveStates();

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Track navigation
        this.trackNavigation(section);
        
        // Dispatch section change event for statistics tracking
        document.dispatchEvent(new CustomEvent('sectionChanged', {
            detail: { section, previousSection }
        }));
        
        // Track with statistics manager if available
        if (window.statisticsManager) {
            window.statisticsManager.trackSectionVisit(section);
        }
    }

    /**
     * Update active states for navigation elements
     */
    updateActiveStates() {
        // Remove all active states
        Utils.selectAll('.nav-link').forEach(link => {
            Utils.removeClass(link, 'active');
        });

        Utils.selectAll('.mobile-nav-link').forEach(link => {
            Utils.removeClass(link, 'active');
        });

        // Add active state to current section links
        const activeLinks = Utils.selectAll(`[data-section="${this.currentSection}"]`);
        activeLinks.forEach(link => {
            Utils.addClass(link, 'active');
        });

        // Update page title
        this.updatePageTitle();
    }

    /**
     * Update page title based on current section
     */
    updatePageTitle() {
        const titles = {
            'home': 'Build Me Up - Educational Success Platform',
            'ap-classes': 'AP Classes - Build Me Up',
            'sat-prep': 'SAT Preparation - Build Me Up',
            'college-admissions': 'College Admissions - Build Me Up',
            'fafsa-help': 'FAFSA Help - Build Me Up',
            'internships': 'Internships - Build Me Up',
            'majors-minors': 'Majors & Minors - Build Me Up',
            'ai-assistant': 'AI Assistant - Build Me Up',
            'statistics': 'Statistics Dashboard - Build Me Up',
            'college-database': 'College Database - Build Me Up'
        };

        document.title = titles[this.currentSection] || 'Build Me Up';
    }

    /**
     * Toggle mobile menu
     */
    toggleMobileMenu() {
        if (this.mobileMenuOpen) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    }

    /**
     * Open mobile menu
     */
    openMobileMenu() {
        const mobileNav = Utils.select('#mobile-nav');
        const mobileToggle = Utils.select('#mobile-menu-toggle');
        
        if (mobileNav && mobileToggle) {
            Utils.addClass(mobileNav, 'active');
            Utils.addClass(mobileToggle, 'active');
            this.mobileMenuOpen = true;
            
            // Prevent body scroll
            document.body.style.overflow = 'hidden';
            
            // Add slide-in animation
            Utils.addClass(mobileNav, 'animate-slide-in-right');
            setTimeout(() => {
                Utils.removeClass(mobileNav, 'animate-slide-in-right');
            }, 500);
        }
    }

    /**
     * Close mobile menu
     */
    closeMobileMenu() {
        const mobileNav = Utils.select('#mobile-nav');
        const mobileToggle = Utils.select('#mobile-menu-toggle');
        
        if (mobileNav && mobileToggle) {
            Utils.removeClass(mobileNav, 'active');
            Utils.removeClass(mobileToggle, 'active');
            this.mobileMenuOpen = false;
            
            // Restore body scroll
            document.body.style.overflow = '';
        }
    }

    /**
     * Handle initial route on page load
     */
    handleInitialRoute() {
        const section = this.getSectionFromHash();
        if (section && section !== 'home') {
            this.navigateToSection(section, false);
        }
    }

    /**
     * Get section from URL hash
     * @returns {string} Section identifier
     */
    getSectionFromHash() {
        const hash = window.location.hash.substring(1);
        const validSections = [
            'home', 'ap-classes', 'sat-prep', 'college-admissions',
            'fafsa-help', 'internships', 'majors-minors', 'ai-assistant',
            'statistics', 'college-database'
        ];
        
        return validSections.includes(hash) ? hash : 'home';
    }

    /**
     * Track navigation for analytics
     * @param {string} section - Section navigated to
     */
    trackNavigation(section) {
        // Store navigation in session storage for analytics
        const navigationData = StorageUtils.getSession('navigation_history', []);
        navigationData.push({
            section,
            timestamp: new Date().toISOString(),
            referrer: document.referrer
        });
        
        // Keep only last 50 navigation events
        if (navigationData.length > 50) {
            navigationData.splice(0, navigationData.length - 50);
        }
        
        StorageUtils.setSession('navigation_history', navigationData);
        
        // Update user stats counter
        this.updateStatsCounter();
        
        // Track specific section events with statistics manager
        if (window.statisticsManager) {
            // Track different types of section visits
            switch (section) {
                case 'ap-classes':
                    window.statisticsManager.trackEvent('studySession');
                    break;
                case 'sat-prep':
                    window.statisticsManager.trackEvent('studySession');
                    break;
                case 'college-admissions':
                    window.statisticsManager.trackEvent('collegeView');
                    break;
                case 'fafsa-help':
                    window.statisticsManager.trackEvent('scholarshipView');
                    break;
                case 'ai-assistant':
                    window.statisticsManager.trackEvent('aiQuestion');
                    break;
                default:
                    window.statisticsManager.trackEvent('resourceAccess');
            }
        }
    }

    /**
     * Update statistics counter in navigation
     */
    updateStatsCounter() {
        const navigationHistory = StorageUtils.getSession('navigation_history', []);
        const uniqueSections = new Set(navigationHistory.map(nav => nav.section));
        const statsCount = uniqueSections.size;
        
        const statsElements = Utils.selectAll('#user-stats, #mobile-user-stats');
        statsElements.forEach(element => {
            element.textContent = statsCount;
        });
    }

    /**
     * Get current section
     * @returns {string} Current section identifier
     */
    getCurrentSection() {
        return this.currentSection;
    }

    /**
     * Check if mobile menu is open
     * @returns {boolean}
     */
    isMobileMenuOpen() {
        return this.mobileMenuOpen;
    }

    /**
     * Get navigation history
     * @returns {Array} Navigation history array
     */
    getNavigationHistory() {
        return StorageUtils.getSession('navigation_history', []);
    }

    /**
     * Clear navigation history
     */
    clearNavigationHistory() {
        StorageUtils.removeSession('navigation_history');
        this.updateStatsCounter();
    }

    /**
     * Add custom navigation handler
     * @param {string} selector - CSS selector for elements
     * @param {Function} handler - Custom handler function
     */
    addCustomHandler(selector, handler) {
        Utils.on(document, 'click', handler, selector);
    }

    /**
     * Programmatically trigger navigation
     * @param {string} section - Section to navigate to
     */
    goTo(section) {
        this.navigateToSection(section);
    }

    /**
     * Go back to previous section
     */
    goBack() {
        const history = this.getNavigationHistory();
        if (history.length >= 2) {
            const previousSection = history[history.length - 2].section;
            this.navigateToSection(previousSection);
        } else {
            this.navigateToSection('home');
        }
    }

    /**
     * Check if section exists
     * @param {string} section - Section to check
     * @returns {boolean}
     */
    sectionExists(section) {
        return !!Utils.select(`#${section}`);
    }

    /**
     * Get all available sections
     * @returns {Array} Array of section identifiers
     */
    getAllSections() {
        const sections = [];
        Utils.selectAll('.content-section, .hero-section').forEach(section => {
            if (section.id) {
                sections.push(section.id);
            }
        });
        return sections;
    }
}

// Breadcrumb Manager
class BreadcrumbManager {
    constructor(navigationManager) {
        this.nav = navigationManager;
        this.init();
    }

    init() {
        // Update breadcrumbs when navigation changes
        document.addEventListener('sectionChanged', () => {
            this.updateBreadcrumbs();
        });
    }

    updateBreadcrumbs() {
        const currentSection = this.nav.getCurrentSection();
        const breadcrumbs = Utils.selectAll('.breadcrumb');
        
        breadcrumbs.forEach(breadcrumb => {
            this.renderBreadcrumb(breadcrumb, currentSection);
        });
    }

    renderBreadcrumb(container, section) {
        const sectionNames = {
            'home': 'Home',
            'ap-classes': 'AP Classes',
            'sat-prep': 'SAT Prep',
            'college-admissions': 'College Admissions',
            'fafsa-help': 'FAFSA Help',
            'internships': 'Internships',
            'majors-minors': 'Majors & Minors',
            'ai-assistant': 'AI Assistant',
            'statistics': 'Statistics Dashboard',
            'college-database': 'College Database'
        };

        if (section === 'home') {
            container.innerHTML = '';
            return;
        }

        const sectionName = sectionNames[section] || section;
        container.innerHTML = `
            <a href="#home">Home</a> > <span>${sectionName}</span>
        `;
    }
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create global navigation manager instance
    window.navigationManager = new NavigationManager();
    window.breadcrumbManager = new BreadcrumbManager(window.navigationManager);
    
    // Expose navigation methods globally
    window.navigateTo = (section) => window.navigationManager.goTo(section);
    window.goBack = () => window.navigationManager.goBack();
    
    console.log('Navigation system initialized');
});