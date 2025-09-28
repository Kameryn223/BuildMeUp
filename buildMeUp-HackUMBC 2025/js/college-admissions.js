/**
 * Build Me Up - College Admissions JavaScript
 * Interactive functionality for the college admissions guidance system
 */

class CollegeAdmissionsManager {
    constructor() {
        this.currentTab = 'overview';
        this.bookmarkedColleges = new Set();
        this.deadlineReminders = new Map();
        this.collegeFilters = {
            type: 'all',
            location: 'all',
            size: 'all',
            selectivity: 'all'
        };
        this.init();
    }

    /**
     * Initialize the college admissions system
     */
    init() {
        this.loadBookmarkedColleges();
        this.loadDeadlineReminders();
        this.renderContent();
        this.bindEvents();
        console.log('College Admissions system initialized');
    }

    /**
     * Render the main college admissions content
     */
    renderContent() {
        const container = Utils.select('#college-admissions .container');
        if (!container) return;

        container.innerHTML = `
            <div class="college-admissions-container">
                <div class="breadcrumb">
                    <a href="#home">Home</a> > <span>College Admissions</span>
                </div>
                
                <h2 class="page-title">College Admissions Guidance</h2>
                <p class="page-description">Navigate the college application process with confidence using our comprehensive guidance and tools.</p>
                
                <!-- Navigation Tabs -->
                <div class="admissions-nav-tabs">
                    <button class="admissions-nav-tab active" data-tab="overview">
                        <i class="fas fa-home"></i> Overview
                    </button>
                    <button class="admissions-nav-tab" data-tab="application-guide">
                        <i class="fas fa-file-alt"></i> Application Guide
                    </button>
                    <button class="admissions-nav-tab" data-tab="essay-guide">
                        <i class="fas fa-pen"></i> Essay Guide
                    </button>
                    <button class="admissions-nav-tab" data-tab="college-database">
                        <i class="fas fa-university"></i> College Database
                    </button>
                    <button class="admissions-nav-tab" data-tab="deadline-tracker">
                        <i class="fas fa-calendar-alt"></i> Deadline Tracker
                    </button>
                    <button class="admissions-nav-tab" data-tab="interview-prep">
                        <i class="fas fa-comments"></i> Interview Prep
                    </button>
                </div>

                <!-- Content Panels -->
                <div id="overview-panel" class="admissions-content-panel active">
                    ${this.renderOverviewPanel()}
                </div>
                
                <div id="application-guide-panel" class="admissions-content-panel">
                    ${this.renderApplicationGuidePanel()}
                </div>
                
                <div id="essay-guide-panel" class="admissions-content-panel">
                    ${this.renderEssayGuidePanel()}
                </div>
                
                <div id="college-database-panel" class="admissions-content-panel">
                    ${this.renderCollegeDatabasePanel()}
                </div>
                
                <div id="deadline-tracker-panel" class="admissions-content-panel">
                    ${this.renderDeadlineTrackerPanel()}
                </div>
                
                <div id="interview-prep-panel" class="admissions-content-panel">
                    ${this.renderInterviewPrepPanel()}
                </div>
            </div>
        `;
    }

    /**
     * Render the overview panel
     */
    renderOverviewPanel() {
        try {
            const timeline = CollegeAdmissionsData?.overview?.applicationTimeline;
            if (!timeline) {
                return '<div class="content-placeholder"><p>Timeline data not available</p></div>';
            }
            
            return `
                <div class="essay-guide-section">
                    <div class="essay-guide-header">
                        <h3 class="essay-guide-title">${timeline.title || 'Application Timeline'}</h3>
                        <p class="essay-guide-subtitle">Follow this comprehensive timeline to stay on track with your college applications</p>
                    </div>
                    
                    <div class="application-timeline">
                        ${(timeline.phases || []).map(phase => `
                            <div class="timeline-phase">
                                <div class="timeline-phase-header">
                                    <h4 class="timeline-phase-title">${phase.phase || 'Phase'}</h4>
                                    <span class="timeline-phase-timeframe">${phase.timeframe || ''}</span>
                                </div>
                                <ul class="timeline-tasks">
                                    ${(phase.tasks || []).map(task => `
                                        <li class="timeline-task">
                                            <div class="timeline-task-icon">
                                                <i class="fas fa-check"></i>
                                            </div>
                                            <div class="timeline-task-text">${task}</div>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="essay-guide-section">
                        <h3 class="essay-guide-title">Key Milestones</h3>
                        <div class="essay-process-steps">
                            ${(CollegeAdmissionsData?.overview?.keyMilestones || []).map((milestone, index) => `
                                <div class="essay-step-card">
                                    <div class="essay-step-number">${index + 1}</div>
                                    <h4 class="essay-step-title">${milestone.milestone || 'Milestone'}</h4>
                                    <p class="essay-step-description">${milestone.description || ''}</p>
                                    <div class="timeline-phase-timeframe" style="margin-top: var(--spacing-3);">${milestone.timing || ''}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        } catch (error) {
            console.error('Error rendering overview panel:', error);
            return '<div class="content-placeholder"><p>Error loading overview content</p></div>';
        }
    }

    /**
     * Render the application guide panel
     */
    renderApplicationGuidePanel() {
        try {
            const appTypes = CollegeAdmissionsData?.applicationGuide?.applicationTypes || [];
            const decisionTypes = CollegeAdmissionsData?.applicationGuide?.applicationDecisionTypes || [];
            
            return `
                <div class="essay-guide-section">
                    <div class="essay-guide-header">
                        <h3 class="essay-guide-title">Application Types</h3>
                        <p class="essay-guide-subtitle">Understand the different application platforms and choose the right one for your needs</p>
                    </div>
                    
                    <div class="application-types-grid">
                        ${appTypes.map(type => `
                            <div class="application-type-card">
                                <div class="application-type-header">
                                    <div class="application-type-icon">
                                        <i class="fas fa-file-alt"></i>
                                    </div>
                                    <h4 class="application-type-title">${type.type || 'Application Type'}</h4>
                                </div>
                                <p class="application-type-description">${type.description || ''}</p>
                                <ul class="application-type-features">
                                    ${(type.advantages || []).map(advantage => `
                                        <li class="application-type-feature">
                                            <i class="fas fa-check-circle"></i>
                                            ${advantage}
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="essay-guide-section">
                        <h3 class="essay-guide-title">Application Decision Types</h3>
                        <div class="application-types-grid">
                            ${decisionTypes.map(type => `
                                <div class="application-type-card">
                                    <div class="application-type-header">
                                        <div class="application-type-icon">
                                            <i class="fas fa-calendar-check"></i>
                                        </div>
                                        <h4 class="application-type-title">${type.type || 'Decision Type'}</h4>
                                    </div>
                                    <p class="application-type-description">${type.description || ''}</p>
                                    <div style="margin-bottom: var(--spacing-3);">
                                        <strong>Deadline:</strong> ${type.deadline || 'TBD'}
                                    </div>
                                    <div style="margin-bottom: var(--spacing-3);">
                                        <strong>Best For:</strong> ${type.bestFor || 'Various situations'}
                                    </div>
                                    <ul class="application-type-features">
                                        ${(type.advantages || []).map(advantage => `
                                            <li class="application-type-feature">
                                                <i class="fas fa-plus-circle"></i>
                                                ${advantage}
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        } catch (error) {
            console.error('Error rendering application guide panel:', error);
            return '<div class="content-placeholder"><p>Error loading application guide content</p></div>';
        }
    }

    /**
     * Render the essay guide panel
     */
    renderEssayGuidePanel() {
        try {
            const mistakes = CollegeAdmissionsData?.essayGuide?.essayMistakes;
            
            return `
                <div class="essay-guide-section">
                    <div class="essay-guide-header">
                        <h3 class="essay-guide-title">Essay Writing Process</h3>
                        <p class="essay-guide-subtitle">Master the art of college essay writing with our step-by-step guidance</p>
                    </div>
                    
                    <div class="essay-process-steps">
                        <div class="essay-step-card">
                            <div class="essay-step-number">1</div>
                            <h4 class="essay-step-title">Brainstorming</h4>
                            <p class="essay-step-description">Discover meaningful topics and experiences that showcase your unique perspective</p>
                            <button class="college-action-btn" onclick="collegeAdmissionsManager.showBrainstormingTips()">
                                View Techniques
                            </button>
                        </div>
                        
                        <div class="essay-step-card">
                            <div class="essay-step-number">2</div>
                            <h4 class="essay-step-title">Structure & Organization</h4>
                            <p class="essay-step-description">Learn effective essay structures and storytelling techniques</p>
                            <button class="college-action-btn" onclick="collegeAdmissionsManager.showStructureTips()">
                                View Structures
                            </button>
                        </div>
                        
                        <div class="essay-step-card">
                            <div class="essay-step-number">3</div>
                            <h4 class="essay-step-title">Writing & Voice</h4>
                            <p class="essay-step-description">Develop your authentic voice and compelling narrative</p>
                            <button class="college-action-btn" onclick="collegeAdmissionsManager.showWritingTips()">
                                View Tips
                            </button>
                        </div>
                        
                        <div class="essay-step-card">
                            <div class="essay-step-number">4</div>
                            <h4 class="essay-step-title">Editing & Revision</h4>
                            <p class="essay-step-description">Polish your essay through strategic revision and feedback</p>
                            <button class="college-action-btn" onclick="collegeAdmissionsManager.showEditingTips()">
                                View Process
                            </button>
                        </div>
                    </div>
                    
                    <div class="essay-guide-section">
                        <h3 class="essay-guide-title">Common Essay Mistakes to Avoid</h3>
                        <div class="application-types-grid">
                            ${(mistakes?.contentMistakes || []).slice(0, 4).map(mistake => `
                                <div class="application-type-card">
                                    <div class="application-type-header">
                                        <div class="application-type-icon">
                                            <i class="fas fa-exclamation-triangle"></i>
                                        </div>
                                        <h4 class="application-type-title">${mistake.mistake || 'Common Mistake'}</h4>
                                    </div>
                                    <p class="application-type-description">${mistake.description || ''}</p>
                                    <div style="margin-top: var(--spacing-3); padding: var(--spacing-3); background: var(--gray-50); border-radius: var(--radius-md);">
                                        <strong>Solution:</strong> ${mistake.solution || 'See guidance above'}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        } catch (error) {
            console.error('Error rendering essay guide panel:', error);
            return '<div class="content-placeholder"><p>Error loading essay guide content</p></div>';
        }
    }

    /**
     * Render the college database panel
     */
    renderCollegeDatabasePanel() {
        return `
            <div class="college-search-container">
                <div class="college-search-header">
                    <h3 class="college-search-title">College Search & Comparison</h3>
                    <p>Find and compare colleges that match your preferences and goals</p>
                </div>
                
                <div class="college-search-filters">
                    <div class="filter-group">
                        <label class="filter-label">College Type</label>
                        <select class="filter-select" id="type-filter">
                            <option value="all">All Types</option>
                            <option value="ivy-league">Ivy League</option>
                            <option value="public">Public Universities</option>
                            <option value="liberal-arts">Liberal Arts Colleges</option>
                            <option value="research">Research Universities</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label class="filter-label">Location</label>
                        <select class="filter-select" id="location-filter">
                            <option value="all">All Locations</option>
                            <option value="northeast">Northeast</option>
                            <option value="southeast">Southeast</option>
                            <option value="midwest">Midwest</option>
                            <option value="southwest">Southwest</option>
                            <option value="west">West Coast</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label class="filter-label">Size</label>
                        <select class="filter-select" id="size-filter">
                            <option value="all">All Sizes</option>
                            <option value="small">Small (< 5,000)</option>
                            <option value="medium">Medium (5,000-15,000)</option>
                            <option value="large">Large (> 15,000)</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label class="filter-label">Selectivity</label>
                        <select class="filter-select" id="selectivity-filter">
                            <option value="all">All Levels</option>
                            <option value="most-selective">Most Selective (< 25%)</option>
                            <option value="highly-selective">Highly Selective (25-50%)</option>
                            <option value="selective">Selective (50-75%)</option>
                            <option value="less-selective">Less Selective (> 75%)</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <div id="college-results" class="college-cards-grid">
                ${this.renderCollegeCards()}
            </div>
        `;
    }

    /**
     * Render college cards
     */
    renderCollegeCards() {
        const colleges = this.getFilteredColleges();
        
        return colleges.map(college => `
            <div class="college-card" data-college-id="${college.name.toLowerCase().replace(/\s+/g, '-')}">
                <div class="college-card-header">
                    <div>
                        <h4 class="college-name">${college.name}</h4>
                        <div class="college-location">${college.location}</div>
                    </div>
                    <button class="college-bookmark ${this.bookmarkedColleges.has(college.name) ? 'bookmarked' : ''}" 
                            onclick="collegeAdmissionsManager.toggleBookmark('${college.name}')">
                        <i class="fas fa-bookmark"></i>
                    </button>
                </div>
                
                <div class="college-stats">
                    <div class="college-stat">
                        <span class="college-stat-value">${college.acceptanceRate}</span>
                        <span class="college-stat-label">Acceptance Rate</span>
                    </div>
                    <div class="college-stat">
                        <span class="college-stat-value">${college.satRange}</span>
                        <span class="college-stat-label">SAT Range</span>
                    </div>
                </div>
                
                <div class="college-strengths">
                    <div class="college-strengths-title">Academic Strengths</div>
                    <div class="college-strengths-list">
                        ${college.strengths.map(strength => `
                            <span class="college-strength-tag">${strength}</span>
                        `).join('')}
                    </div>
                </div>
                
                <div class="college-actions">
                    <button class="college-action-btn" onclick="collegeAdmissionsManager.viewCollegeDetails('${college.name}')">
                        View Details
                    </button>
                    <button class="college-action-btn primary" onclick="collegeAdmissionsManager.addToApplicationList('${college.name}')">
                        Add to List
                    </button>
                </div>
            </div>
        `).join('');
    }

    /**
     * Get filtered colleges based on current filters
     */
    getFilteredColleges() {
        try {
            // Get sample colleges from data
            const allColleges = [];
            
            // Add colleges from different categories
            const categories = CollegeAdmissionsData?.collegeDatabase?.collegeCategories || [];
            categories.forEach(category => {
                const schools = category.schools || [];
                schools.forEach(school => {
                    allColleges.push({
                        ...school,
                        category: category.category
                    });
                });
            });
            
            return allColleges.filter(college => {
                if (this.collegeFilters.type !== 'all') {
                    const categoryMap = {
                        'ivy-league': 'Ivy League',
                        'public': 'Public Universities',
                        'liberal-arts': 'Liberal Arts Colleges'
                    };
                    if (college.category !== categoryMap[this.collegeFilters.type]) {
                        return false;
                    }
                }
                
                // Add more filter logic here as needed
                return true;
            });
        } catch (error) {
            console.error('Error filtering colleges:', error);
            return [];
        }
    }

    /**
     * Render the deadline tracker panel
     */
    renderDeadlineTrackerPanel() {
        const deadlines = CollegeAdmissionsData.deadlineTracker.keyDeadlines;
        
        return `
            <div class="deadline-tracker">
                <div class="deadline-tracker-header">
                    <h3 class="deadline-tracker-title">Application Deadline Tracker</h3>
                    <p class="deadline-tracker-subtitle">Stay on top of all your important college application deadlines</p>
                </div>
                
                <div class="deadline-calendar">
                    <div class="deadline-month">
                        <h4 class="deadline-month-title">Early Application Deadlines</h4>
                        <div class="deadline-items">
                            ${deadlines.earlyDeadlines.map(deadline => `
                                <div class="deadline-item ${this.getDeadlineUrgency(deadline.deadline)}">
                                    <div class="deadline-date">
                                        <div class="deadline-date-day">${this.getDeadlineDay(deadline.deadline)}</div>
                                        <div class="deadline-date-month">${this.getDeadlineMonth(deadline.deadline)}</div>
                                    </div>
                                    <div class="deadline-info">
                                        <div class="deadline-title">${deadline.type}</div>
                                        <div class="deadline-description">${deadline.notes}</div>
                                    </div>
                                    <div class="deadline-status pending">Pending</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="deadline-month">
                        <h4 class="deadline-month-title">Regular Decision Deadlines</h4>
                        <div class="deadline-items">
                            ${deadlines.regularDeadlines.map(deadline => `
                                <div class="deadline-item">
                                    <div class="deadline-date">
                                        <div class="deadline-date-day">${this.getDeadlineDay(deadline.deadline)}</div>
                                        <div class="deadline-date-month">${this.getDeadlineMonth(deadline.deadline)}</div>
                                    </div>
                                    <div class="deadline-info">
                                        <div class="deadline-title">${deadline.type}</div>
                                        <div class="deadline-description">${deadline.notes}</div>
                                    </div>
                                    <div class="deadline-status pending">Pending</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="essay-guide-section">
                <h3 class="essay-guide-title">Deadline Management Tips</h3>
                <div class="application-types-grid">
                    ${CollegeAdmissionsData.deadlineTracker.deadlineManagementTips.map(tip => `
                        <div class="application-type-card">
                            <div class="application-type-header">
                                <div class="application-type-icon">
                                    <i class="fas fa-lightbulb"></i>
                                </div>
                                <h4 class="application-type-title">${tip.tip}</h4>
                            </div>
                            <p class="application-type-description">${tip.description}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Render the interview prep panel
     */
    renderInterviewPrepPanel() {
        const interviewTypes = CollegeAdmissionsData.interviewPrep.interviewTypes;
        const commonQuestions = CollegeAdmissionsData.interviewPrep.commonQuestions;
        
        return `
            <div class="essay-guide-section">
                <div class="essay-guide-header">
                    <h3 class="essay-guide-title">Interview Preparation</h3>
                    <p class="essay-guide-subtitle">Master college interviews with our comprehensive preparation guide</p>
                </div>
                
                <div class="interview-prep-grid">
                    ${interviewTypes.map(type => `
                        <div class="interview-type-card">
                            <div class="interview-type-header">
                                <div class="interview-type-icon">
                                    <i class="fas fa-user-tie"></i>
                                </div>
                                <h4 class="interview-type-title">${type.type}</h4>
                            </div>
                            <p class="application-type-description">${type.description}</p>
                            <ul class="application-type-features">
                                ${type.characteristics.map(char => `
                                    <li class="application-type-feature">
                                        <i class="fas fa-check-circle"></i>
                                        ${char}
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
                
                <div class="essay-guide-section">
                    <h3 class="essay-guide-title">Common Interview Questions</h3>
                    <div class="interview-questions-accordion">
                        ${commonQuestions.map((category, index) => `
                            <div class="interview-question-item">
                                <div class="interview-question-header" onclick="collegeAdmissionsManager.toggleQuestionCategory(${index})">
                                    <span class="interview-question-text">${category.category}</span>
                                    <i class="fas fa-chevron-down interview-question-icon"></i>
                                </div>
                                <div class="interview-question-content" id="question-category-${index}">
                                    <ul class="interview-tips-list">
                                        ${category.questions.map(question => `
                                            <li class="interview-tip">
                                                <i class="fas fa-question-circle"></i>
                                                ${question}
                                            </li>
                                        `).join('')}
                                    </ul>
                                    <div style="margin-top: var(--spacing-4);">
                                        <strong>Tips:</strong>
                                        <ul class="interview-tips-list" style="margin-top: var(--spacing-2);">
                                            ${category.tips.map(tip => `
                                                <li class="interview-tip">
                                                    <i class="fas fa-lightbulb"></i>
                                                    ${tip}
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Tab navigation
        Utils.on(document, 'click', (e) => {
            const tab = e.target.getAttribute('data-tab');
            if (tab) {
                this.switchTab(tab);
            }
        }, '.admissions-nav-tab');

        // College search filters
        Utils.on('#type-filter', 'change', (e) => {
            this.collegeFilters.type = e.target.value;
            this.updateCollegeResults();
        });

        Utils.on('#location-filter', 'change', (e) => {
            this.collegeFilters.location = e.target.value;
            this.updateCollegeResults();
        });

        Utils.on('#size-filter', 'change', (e) => {
            this.collegeFilters.size = e.target.value;
            this.updateCollegeResults();
        });

        Utils.on('#selectivity-filter', 'change', (e) => {
            this.collegeFilters.selectivity = e.target.value;
            this.updateCollegeResults();
        });

        // Breadcrumb navigation
        Utils.on(document, 'click', (e) => {
            e.preventDefault();
            const href = e.target.getAttribute('href');
            if (href && href.startsWith('#')) {
                const section = href.substring(1);
                window.navigateTo(section);
            }
        }, '.college-admissions-container .breadcrumb a');
    }

    /**
     * Switch between tabs
     */
    switchTab(tabName) {
        // Update active tab
        Utils.selectAll('.admissions-nav-tab').forEach(tab => {
            Utils.removeClass(tab, 'active');
        });
        Utils.addClass(Utils.select(`[data-tab="${tabName}"]`), 'active');

        // Update active panel
        Utils.selectAll('.admissions-content-panel').forEach(panel => {
            Utils.removeClass(panel, 'active');
        });
        Utils.addClass(Utils.select(`#${tabName}-panel`), 'active');

        this.currentTab = tabName;

        // Track tab usage
        this.trackTabUsage(tabName);
    }

    /**
     * Toggle college bookmark
     */
    toggleBookmark(collegeName) {
        if (this.bookmarkedColleges.has(collegeName)) {
            this.bookmarkedColleges.delete(collegeName);
        } else {
            this.bookmarkedColleges.add(collegeName);
        }
        
        this.saveBookmarkedColleges();
        this.updateBookmarkUI(collegeName);
        
        const action = this.bookmarkedColleges.has(collegeName) ? 'added to' : 'removed from';
        window.showNotification(`${collegeName} ${action} bookmarks`, 'success', 3000);
    }

    /**
     * Update bookmark UI
     */
    updateBookmarkUI(collegeName) {
        const collegeId = collegeName.toLowerCase().replace(/\s+/g, '-');
        const bookmarkBtn = Utils.select(`[data-college-id="${collegeId}"] .college-bookmark`);
        
        if (bookmarkBtn) {
            if (this.bookmarkedColleges.has(collegeName)) {
                Utils.addClass(bookmarkBtn, 'bookmarked');
            } else {
                Utils.removeClass(bookmarkBtn, 'bookmarked');
            }
        }
    }

    /**
     * Update college search results
     */
    updateCollegeResults() {
        const resultsContainer = Utils.select('#college-results');
        if (resultsContainer) {
            resultsContainer.innerHTML = this.renderCollegeCards();
        }
    }

    /**
     * Toggle interview question category
     */
    toggleQuestionCategory(index) {
        const header = Utils.select(`.interview-question-item:nth-child(${index + 1}) .interview-question-header`);
        const content = Utils.select(`#question-category-${index}`);
        
        if (Utils.hasClass(header, 'active')) {
            Utils.removeClass(header, 'active');
            Utils.removeClass(content, 'active');
        } else {
            // Close all other categories
            Utils.selectAll('.interview-question-header.active').forEach(h => {
                Utils.removeClass(h, 'active');
            });
            Utils.selectAll('.interview-question-content.active').forEach(c => {
                Utils.removeClass(c, 'active');
            });
            
            // Open this category
            Utils.addClass(header, 'active');
            Utils.addClass(content, 'active');
        }
    }

    /**
     * Show brainstorming tips modal
     */
    showBrainstormingTips() {
        const techniques = CollegeAdmissionsData.essayGuide.essayBuildingProcess.brainstorming.techniques;
        
        let content = '<div style="max-height: 400px; overflow-y: auto;">';
        techniques.forEach(technique => {
            content += `
                <div style="margin-bottom: var(--spacing-4); padding: var(--spacing-4); background: var(--gray-50); border-radius: var(--radius-md);">
                    <h4 style="color: var(--primary-color); margin-bottom: var(--spacing-2);">${technique.technique}</h4>
                    <p style="margin-bottom: var(--spacing-3);">${technique.description}</p>
                    <ol style="margin-left: var(--spacing-4);">
                        ${technique.steps.map(step => `<li style="margin-bottom: var(--spacing-1);">${step}</li>`).join('')}
                    </ol>
                </div>
            `;
        });
        content += '</div>';
        
        this.showModal('Brainstorming Techniques', content);
    }

    /**
     * Show structure tips modal
     */
    showStructureTips() {
        const structures = CollegeAdmissionsData.essayGuide.essayBuildingProcess.structureAndOrganization.essayStructures;
        
        let content = '<div style="max-height: 400px; overflow-y: auto;">';
        structures.forEach(structure => {
            content += `
                <div style="margin-bottom: var(--spacing-4); padding: var(--spacing-4); background: var(--gray-50); border-radius: var(--radius-md);">
                    <h4 style="color: var(--primary-color); margin-bottom: var(--spacing-2);">${structure.structure}</h4>
                    <p style="margin-bottom: var(--spacing-3);">${structure.description}</p>
                    <ul style="margin-left: var(--spacing-4);">
                        ${structure.components.map(component => `<li style="margin-bottom: var(--spacing-1);">${component}</li>`).join('')}
                    </ul>
                </div>
            `;
        });
        content += '</div>';
        
        this.showModal('Essay Structures', content);
    }

    /**
     * Show writing tips modal
     */
    showWritingTips() {
        const techniques = CollegeAdmissionsData.essayGuide.essayBuildingProcess.structureAndOrganization.writingTechniques;
        
        let content = '<div style="max-height: 400px; overflow-y: auto;">';
        techniques.forEach(technique => {
            content += `
                <div style="margin-bottom: var(--spacing-4); padding: var(--spacing-4); background: var(--gray-50); border-radius: var(--radius-md);">
                    <h4 style="color: var(--primary-color); margin-bottom: var(--spacing-2);">${technique.technique}</h4>
                    <p style="margin-bottom: var(--spacing-3);">${technique.description}</p>
                    ${technique.examples ? `
                        <div style="background: var(--white); padding: var(--spacing-3); border-radius: var(--radius-sm); border-left: 3px solid var(--secondary-color);">
                            ${Array.isArray(technique.examples) ? 
                                technique.examples.map(example => `<p style="margin-bottom: var(--spacing-1); font-style: italic;">${example}</p>`).join('') :
                                `<p style="font-style: italic;">${technique.examples}</p>`
                            }
                        </div>
                    ` : ''}
                </div>
            `;
        });
        content += '</div>';
        
        this.showModal('Writing Techniques', content);
    }

    /**
     * Show editing tips modal
     */
    showEditingTips() {
        const process = CollegeAdmissionsData.essayGuide.editingStrategies.revisionProcess;
        
        let content = '<div style="max-height: 400px; overflow-y: auto;">';
        process.forEach((stage, index) => {
            content += `
                <div style="margin-bottom: var(--spacing-4); padding: var(--spacing-4); background: var(--gray-50); border-radius: var(--radius-md);">
                    <h4 style="color: var(--primary-color); margin-bottom: var(--spacing-2);">Stage ${index + 1}: ${stage.stage}</h4>
                    <p style="margin-bottom: var(--spacing-3);"><strong>Focus:</strong> ${stage.focus}</p>
                    <ul style="margin-left: var(--spacing-4);">
                        ${stage.questions.map(question => `<li style="margin-bottom: var(--spacing-1);">${question}</li>`).join('')}
                    </ul>
                </div>
            `;
        });
        content += '</div>';
        
        this.showModal('Editing Process', content);
    }

    /**
     * Show modal dialog
     */
    showModal(title, content) {
        const modal = Utils.createElement('div', {
            className: 'modal-overlay',
            style: 'position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center;'
        });
        
        modal.innerHTML = `
            <div style="background: white; border-radius: var(--radius-xl); max-width: 600px; width: 90%; max-height: 80vh; overflow: hidden;">
                <div style="padding: var(--spacing-6); border-bottom: 1px solid var(--gray-200); display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="margin: 0; color: var(--gray-900);">${title}</h3>
                    <button onclick="this.closest('.modal-overlay').remove()" style="background: none; border: none; font-size: var(--font-size-xl); color: var(--gray-500); cursor: pointer;">×</button>
                </div>
                <div style="padding: var(--spacing-6);">
                    ${content}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    /**
     * View college details
     */
    viewCollegeDetails(collegeName) {
        window.showNotification(`Viewing details for ${collegeName}`, 'info', 3000);
        // In a real implementation, this would open a detailed college profile
    }

    /**
     * Add college to application list
     */
    addToApplicationList(collegeName) {
        window.showNotification(`${collegeName} added to your application list`, 'success', 3000);
        // In a real implementation, this would add to a persistent application list
    }

    /**
     * Get deadline urgency class
     */
    getDeadlineUrgency(deadline) {
        const now = new Date();
        const deadlineDate = new Date(deadline + ', ' + now.getFullYear());
        const daysUntil = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));
        
        if (daysUntil < 30) return 'urgent';
        return '';
    }

    /**
     * Get deadline day
     */
    getDeadlineDay(deadline) {
        const parts = deadline.split(' ');
        return parts[1] || '1';
    }

    /**
     * Get deadline month
     */
    getDeadlineMonth(deadline) {
        const parts = deadline.split(' ');
        return parts[0].substring(0, 3).toUpperCase();
    }

    /**
     * Load bookmarked colleges from storage
     */
    loadBookmarkedColleges() {
        const bookmarks = StorageUtils.getLocal('college_bookmarks', []);
        this.bookmarkedColleges = new Set(bookmarks);
    }

    /**
     * Save bookmarked colleges to storage
     */
    saveBookmarkedColleges() {
        StorageUtils.setLocal('college_bookmarks', Array.from(this.bookmarkedColleges));
    }

    /**
     * Load deadline reminders from storage
     */
    loadDeadlineReminders() {
        const reminders = StorageUtils.getLocal('deadline_reminders', {});
        this.deadlineReminders = new Map(Object.entries(reminders));
    }

    /**
     * Save deadline reminders to storage
     */
    saveDeadlineReminders() {
        const remindersObj = Object.fromEntries(this.deadlineReminders);
        StorageUtils.setLocal('deadline_reminders', remindersObj);
    }

    /**
     * Track tab usage for analytics
     */
    trackTabUsage(tabName) {
        const usage = StorageUtils.getLocal('admissions_tab_usage', {});
        usage[tabName] = (usage[tabName] || 0) + 1;
        StorageUtils.setLocal('admissions_tab_usage', usage);
    }

    /**
     * Get current tab
     */
    getCurrentTab() {
        return this.currentTab;
    }

    /**
     * Get bookmarked colleges
     */
    getBookmarkedColleges() {
        return Array.from(this.bookmarkedColleges);
    }
}

// Initialize when DOM is loaded and navigation system is ready
document.addEventListener('DOMContentLoaded', () => {
    // Wait for navigation system to be ready
    setTimeout(() => {
        if (window.navigationManager) {
            // Hook into the navigation system
            const originalNavigate = window.navigationManager.navigateToSection.bind(window.navigationManager);
            window.navigationManager.navigateToSection = function(section, updateHistory = true) {
                // Call original navigation
                originalNavigate(section, updateHistory);
                
                // Initialize college admissions if navigating to that section
                if (section === 'college-admissions') {
                    setTimeout(() => {
                        if (!window.collegeAdmissionsManager) {
                            window.collegeAdmissionsManager = new CollegeAdmissionsManager();
                            console.log('College Admissions Manager initialized');
                        }
                    }, 100);
                }
            };
            
            // Check if we're already on college admissions section
            if (window.navigationManager.getCurrentSection() === 'college-admissions') {
                window.collegeAdmissionsManager = new CollegeAdmissionsManager();
                console.log('College Admissions Manager initialized on load');
            }
        }
    }, 200);
});