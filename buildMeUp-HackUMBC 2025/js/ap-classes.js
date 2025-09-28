/**
 * Build Me Up - AP Classes Module
 * Handles all AP classes functionality including navigation, search, and interactive features
 */

class APClassesManager {
    constructor() {
        this.currentView = 'list'; // 'list', 'detail', 'practice'
        this.currentClass = null;
        this.currentSection = 'overview';
        this.searchQuery = '';
        this.selectedCategory = 'all';
        this.userProgress = {};
        this.starredTips = new Set();
        this.practiceResults = {};
        this.init();
    }

    /**
     * Initialize AP Classes functionality
     */
    init() {
        this.loadUserData();
        this.bindEvents();
        this.renderAPClassesList();
        console.log('AP Classes Manager initialized');
    }

    /**
     * Load user data from storage
     */
    loadUserData() {
        this.userProgress = StorageUtils.getLocal('ap_user_progress', {});
        this.starredTips = new Set(StorageUtils.getLocal('ap_starred_tips', []));
        this.practiceResults = StorageUtils.getLocal('ap_practice_results', {});
        
        // Load user's starred tips from session if signed in
        this.loadUserStarredTips();
    }

    /**
     * Save user data to storage
     */
    saveUserData() {
        StorageUtils.setLocal('ap_user_progress', this.userProgress);
        StorageUtils.setLocal('ap_starred_tips', Array.from(this.starredTips));
        StorageUtils.setLocal('ap_practice_results', this.practiceResults);
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Search functionality
        Utils.on(document, 'input', (e) => {
            this.handleSearch(e.target.value);
        }, '#ap-search');

        // Category filter
        Utils.on(document, 'change', (e) => {
            this.handleCategoryFilter(e.target.value);
        }, '#ap-category-filter');

        // Category tab clicks
        Utils.on(document, 'click', (e) => {
            const categoryTab = e.target.closest('.category-tab');
            if (categoryTab) {
                const category = categoryTab.getAttribute('data-category');
                this.handleCategoryFilter(category);
                this.updateCategoryTabs();
            }
        }, '.ap-categories');

        // Class card clicks
        Utils.on(document, 'click', (e) => {
            const classCard = e.target.closest('.ap-class-card');
            if (classCard) {
                const classId = classCard.getAttribute('data-class-id');
                this.showClassDetail(classId);
            }
        }, '.ap-classes-grid');

        // Back to list button
        Utils.on(document, 'click', () => {
            this.showClassesList();
        }, '#back-to-list');

        // Section navigation
        Utils.on(document, 'click', (e) => {
            const section = e.target.getAttribute('data-section');
            if (section) {
                this.showClassSection(section);
            }
        }, '.ap-section-nav a');

        // Star tip functionality
        Utils.on(document, 'click', (e) => {
            const tipId = e.target.closest('.tip-star').getAttribute('data-tip-id');
            this.toggleStarTip(tipId);
        }, '.tip-star');

        // Practice test functionality
        Utils.on(document, 'click', (e) => {
            const testId = e.target.closest('.practice-test-card').getAttribute('data-test-id');
            this.startPracticeTest(testId);
        }, '.start-practice-test');

        // Practice test submission
        Utils.on(document, 'submit', (e) => {
            e.preventDefault();
            this.submitPracticeTest();
        }, '#practice-test-form');

        // Breadcrumb navigation
        Utils.on(document, 'click', (e) => {
            e.preventDefault();
            const target = e.target.getAttribute('data-nav');
            if (target === 'list') {
                this.showClassesList();
            } else if (target === 'detail') {
                this.showClassDetail(this.currentClass);
            }
        }, '.ap-breadcrumb a');
    }

    /**
     * Render the main AP classes list
     */
    renderAPClassesList() {
        const container = Utils.select('#ap-classes');
        if (!container) return;

        this.currentView = 'list';
        
        const html = `
            <div class="container">
                <div class="ap-breadcrumb">
                    <a href="#home">Home</a> > <span>AP Classes</span>
                </div>
                
                <div class="ap-header">
                    <h2 class="page-title">AP Classes</h2>
                    <p class="page-description">
                        Master Advanced Placement courses with comprehensive study materials, expert tips, and practice tests.
                        Choose from ${Object.keys(APClassesData.classes).length} AP courses across multiple subjects.
                    </p>
                </div>

                <div class="ap-controls">
                    <div class="ap-search-container">
                        <i class="fas fa-search"></i>
                        <input type="text" id="ap-search" placeholder="Search AP classes..." value="${this.searchQuery}">
                    </div>
                    <div class="ap-filter-container">
                        <select id="ap-category-filter">
                            <option value="all">All Categories</option>
                            ${Object.entries(APClassesData.categories).map(([key, category]) => 
                                `<option value="${key}" ${this.selectedCategory === key ? 'selected' : ''}>${category.name}</option>`
                            ).join('')}
                        </select>
                    </div>
                </div>

                <div class="ap-categories">
                    ${this.renderCategoryTabs()}
                </div>

                <div class="ap-classes-grid">
                    ${this.renderClassCards()}
                </div>
            </div>
        `;

        container.innerHTML = html;
        this.updateClassCardAnimations();
    }

    /**
     * Render category tabs
     */
    renderCategoryTabs() {
        return Object.entries(APClassesData.categories).map(([key, category]) => `
            <div class="category-tab ${this.selectedCategory === key ? 'active' : ''}" 
                 data-category="${key}">
                <i class="${category.icon}"></i>
                <span>${category.name}</span>
                <div class="category-count">${this.getClassCountByCategory(key)}</div>
            </div>
        `).join('');
    }

    /**
     * Render AP class cards
     */
    renderClassCards() {
        const filteredClasses = this.getFilteredClasses();
        
        if (filteredClasses.length === 0) {
            return `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>No classes found</h3>
                    <p>Try adjusting your search or filter criteria.</p>
                </div>
            `;
        }

        return filteredClasses.map(classData => `
            <div class="ap-class-card" data-class-id="${classData.id}">
                <div class="class-card-header">
                    <div class="class-icon">
                        <i class="${APClassesData.categories[classData.category].icon}"></i>
                    </div>
                    <div class="class-difficulty ${classData.difficulty.toLowerCase().replace(' ', '-')}">
                        ${classData.difficulty}
                    </div>
                </div>
                <div class="class-card-body">
                    <h3 class="class-title">${classData.name}</h3>
                    <p class="class-description">${classData.description}</p>
                    <div class="class-meta">
                        <span class="class-category">
                            <i class="fas fa-tag"></i>
                            ${APClassesData.categories[classData.category].name}
                        </span>
                        <span class="class-exam-date">
                            <i class="fas fa-calendar"></i>
                            ${classData.examDate}
                        </span>
                    </div>
                </div>
                <div class="class-card-footer">
                    <div class="class-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${this.getUserProgress(classData.id)}%"></div>
                        </div>
                        <span class="progress-text">${this.getUserProgress(classData.id)}% Complete</span>
                    </div>
                    <button class="btn btn-primary class-enter-btn" data-track="resourceAccess" data-track-data='{"type":"ap_class","classId":"${classData.id}"}'>
                        <i class="fas fa-arrow-right"></i>
                        Enter Class
                    </button>
                </div>
            </div>
        `).join('');
    }

    /**
     * Show detailed view for a specific AP class
     */
    showClassDetail(classId) {
        const classData = APClassesData.classes[classId];
        if (!classData) return;

        // Track resource access
        if (window.statisticsManager) {
            window.statisticsManager.trackEvent('resourceAccess');
        }

        this.currentView = 'detail';
        this.currentClass = classId;
        this.currentSection = 'overview';

        const container = Utils.select('#ap-classes');
        const html = `
            <div class="container">
                <div class="ap-breadcrumb">
                    <a href="#home">Home</a> > 
                    <a href="#" data-nav="list">AP Classes</a> > 
                    <span>${classData.name}</span>
                </div>

                <div class="ap-class-detail">
                    <div class="class-detail-header">
                        <button id="back-to-list" class="btn btn-ghost">
                            <i class="fas fa-arrow-left"></i>
                            Back to Classes
                        </button>
                        <div class="class-header-content">
                            <div class="class-header-main">
                                <h1 class="class-detail-title">${classData.name}</h1>
                                <div class="class-badges">
                                    <span class="badge badge-${classData.difficulty.toLowerCase().replace(' ', '-')}">
                                        ${classData.difficulty}
                                    </span>
                                    <span class="badge badge-category">
                                        ${APClassesData.categories[classData.category].name}
                                    </span>
                                </div>
                            </div>
                            <div class="class-stats">
                                <div class="stat-item">
                                    <span class="stat-value">${classData.examDate}</span>
                                    <span class="stat-label">Exam Date</span>
                                </div>
                                <div class="stat-item">
                                    <span class="stat-value">${this.getUserProgress(classId)}%</span>
                                    <span class="stat-label">Progress</span>
                                </div>
                                <div class="stat-item">
                                    <span class="stat-value">${this.getStarredTipsCount(classId)}</span>
                                    <span class="stat-label">Starred Tips</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <nav class="ap-section-nav">
                        <a href="#" data-section="overview" class="nav-item active">
                            <i class="fas fa-info-circle"></i>
                            Overview
                        </a>
                        <a href="#" data-section="general-tips" class="nav-item">
                            <i class="fas fa-lightbulb"></i>
                            General Tips
                        </a>
                        <a href="#" data-section="community-tips" class="nav-item">
                            <i class="fas fa-users"></i>
                            Community Tips
                        </a>
                        <a href="#" data-section="study-guides" class="nav-item">
                            <i class="fas fa-book"></i>
                            Study Guides
                        </a>
                        <a href="#" data-section="practice-tests" class="nav-item">
                            <i class="fas fa-clipboard-check"></i>
                            Practice Tests
                        </a>
                    </nav>

                    <div class="ap-section-content">
                        ${this.renderClassSection('overview', classData)}
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
        this.updateSectionNavigation();
    }

    /**
     * Show a specific section of the class detail
     */
    showClassSection(section) {
        this.currentSection = section;
        const classData = APClassesData.classes[this.currentClass];
        
        const contentContainer = Utils.select('.ap-section-content');
        contentContainer.innerHTML = this.renderClassSection(section, classData);
        
        this.updateSectionNavigation();
    }

    /**
     * Render content for a specific class section
     */
    renderClassSection(section, classData) {
        switch (section) {
            case 'overview':
                return this.renderOverviewSection(classData);
            case 'general-tips':
                return this.renderGeneralTipsSection(classData);
            case 'community-tips':
                return this.renderCommunityTipsSection(classData);
            case 'study-guides':
                return this.renderStudyGuidesSection(classData);
            case 'practice-tests':
                return this.renderPracticeTestsSection(classData);
            default:
                return '<div class="section-error">Section not found</div>';
        }
    }

    /**
     * Render overview section
     */
    renderOverviewSection(classData) {
        return `
            <div class="overview-section">
                <div class="overview-grid">
                    <div class="overview-main">
                        <h3>About This Course</h3>
                        <p class="course-description">${classData.description}</p>
                        
                        <div class="exam-format">
                            <h4>Exam Format</h4>
                            <div class="format-grid">
                                <div class="format-item">
                                    <strong>Multiple Choice:</strong>
                                    <span>${classData.generalTips.examFormat.multipleChoice}</span>
                                </div>
                                <div class="format-item">
                                    <strong>Free Response:</strong>
                                    <span>${classData.generalTips.examFormat.freeResponse}</span>
                                </div>
                                ${classData.generalTips.examFormat.calculatorPolicy ? `
                                <div class="format-item">
                                    <strong>Calculator:</strong>
                                    <span>${classData.generalTips.examFormat.calculatorPolicy}</span>
                                </div>
                                ` : ''}
                            </div>
                        </div>

                        <div class="key-focus-areas">
                            <h4>Key Focus Areas</h4>
                            <ul class="focus-list">
                                ${classData.generalTips.keyFocusAreas.map(area => `
                                    <li>${area}</li>
                                `).join('')}
                            </ul>
                        </div>
                    </div>

                    <div class="overview-sidebar">
                        <div class="quick-stats">
                            <h4>Quick Stats</h4>
                            <div class="stat-grid">
                                <div class="stat">
                                    <span class="stat-number">${Object.keys(classData.studyGuides).length}</span>
                                    <span class="stat-label">Study Guides</span>
                                </div>
                                <div class="stat">
                                    <span class="stat-number">${classData.communityTips.length}</span>
                                    <span class="stat-label">Community Tips</span>
                                </div>
                                <div class="stat">
                                    <span class="stat-number">${classData.practiceTests.length}</span>
                                    <span class="stat-label">Practice Tests</span>
                                </div>
                            </div>
                        </div>

                        <div class="getting-started">
                            <h4>Getting Started</h4>
                            <div class="start-steps">
                                <div class="step">
                                    <div class="step-number">1</div>
                                    <div class="step-content">
                                        <strong>Read General Tips</strong>
                                        <p>Start with study strategies and exam format</p>
                                    </div>
                                </div>
                                <div class="step">
                                    <div class="step-number">2</div>
                                    <div class="step-content">
                                        <strong>Review Study Guides</strong>
                                        <p>Master key concepts and formulas</p>
                                    </div>
                                </div>
                                <div class="step">
                                    <div class="step-number">3</div>
                                    <div class="step-content">
                                        <strong>Take Practice Tests</strong>
                                        <p>Test your knowledge and track progress</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render general tips section
     */
    renderGeneralTipsSection(classData) {
        const tips = classData.generalTips;
        
        return `
            <div class="general-tips-section">
                <div class="tips-grid">
                    <div class="tip-category">
                        <h3><i class="fas fa-brain"></i> Study Strategies</h3>
                        <ul class="tip-list">
                            ${tips.studyStrategies.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="tip-category">
                        <h3><i class="fas fa-clock"></i> Time Management</h3>
                        <ul class="tip-list">
                            ${tips.timeManagement.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="tip-category">
                        <h3><i class="fas fa-exclamation-triangle"></i> Common Mistakes</h3>
                        <ul class="tip-list mistake-list">
                            ${tips.commonMistakes.map(mistake => `<li>${mistake}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render community tips section
     */
    renderCommunityTipsSection(classData) {
        return `
            <div class="community-tips-section">
                <div class="tips-header">
                    <h3>Community Tips</h3>
                    <p>Real advice from students who aced the exam</p>
                    <div class="tips-filters">
                        <select id="tips-difficulty-filter" onchange="apClassesManager.filterCommunityTips()">
                            <option value="all">All Levels</option>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                        <select id="tips-topic-filter" onchange="apClassesManager.filterCommunityTips()">
                            <option value="all">All Topics</option>
                            <option value="memorization">Memorization</option>
                            <option value="problem-solving">Problem Solving</option>
                            <option value="exam-prep">Exam Prep</option>
                            <option value="resources">Resources</option>
                            <option value="series">Series</option>
                            <option value="parametric">Parametric</option>
                            <option value="processes">Processes</option>
                            <option value="equilibrium">Equilibrium</option>
                            <option value="debugging">Debugging</option>
                            <option value="rhetorical-analysis">Rhetorical Analysis</option>
                            <option value="literary-devices">Literary Devices</option>
                            <option value="themes">Themes</option>
                            <option value="comparison">Comparison</option>
                            <option value="psychologists">Psychologists</option>
                        </select>
                    </div>
                </div>

                <div class="community-tips-grid" id="community-tips-grid">
                    ${classData.communityTips.map(tip => this.renderCommunityTip(tip)).join('')}
                </div>
                
                <div class="starred-tips-section">
                    <h4>Your Starred Tips</h4>
                    <div id="user-starred-tips">
                        ${this.renderUserStarredTips()}
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render a single community tip
     */
    renderCommunityTip(tip) {
        const isStarred = this.starredTips.has(`${this.currentClass}-${tip.id}`);
        
        return `
            <div class="community-tip-card" data-difficulty="${tip.difficulty}" data-topic="${tip.topic}">
                <div class="tip-header">
                    <div class="tip-author">
                        <div class="author-avatar">
                            ${tip.author.charAt(0)}
                        </div>
                        <div class="author-info">
                            <span class="author-name">${tip.author}</span>
                            <div class="author-score">
                                ${Array(tip.score).fill().map(() => '<i class="fas fa-star"></i>').join('')}
                            </div>
                        </div>
                    </div>
                    <button class="tip-star ${isStarred ? 'starred' : ''}" data-tip-id="${this.currentClass}-${tip.id}">
                        <i class="fas fa-star"></i>
                        <span>${tip.stars}</span>
                    </button>
                </div>
                <div class="tip-content">
                    <p>${tip.tip}</p>
                </div>
                <div class="tip-footer">
                    <span class="tip-difficulty badge badge-${tip.difficulty}">${tip.difficulty}</span>
                    <span class="tip-topic">${tip.topic.replace('-', ' ')}</span>
                </div>
            </div>
        `;
    }

    /**
     * Render study guides section
     */
    renderStudyGuidesSection(classData) {
        return `
            <div class="study-guides-section">
                <div class="guides-header">
                    <h3>Study Guides</h3>
                    <p>Comprehensive materials organized by topic</p>
                </div>

                <div class="study-guides-grid">
                    ${Object.entries(classData.studyGuides).map(([key, guide]) => `
                        <div class="study-guide-card" data-guide="${key}">
                            <div class="guide-header">
                                <h4>${guide.title}</h4>
                                <div class="guide-progress">
                                    <div class="progress-circle">
                                        <span>${this.getGuideProgress(key)}%</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="guide-content">
                                <div class="guide-section">
                                    <h5>Topics Covered</h5>
                                    <ul class="topic-list">
                                        ${guide.topics.map(topic => `<li>${topic}</li>`).join('')}
                                    </ul>
                                </div>

                                ${guide.keyFormulas ? `
                                <div class="guide-section">
                                    <h5>Key Formulas</h5>
                                    <div class="formula-list">
                                        ${guide.keyFormulas.map(formula => `
                                            <div class="formula-item">${formula}</div>
                                        `).join('')}
                                    </div>
                                </div>
                                ` : ''}

                                ${guide.keyTerms ? `
                                <div class="guide-section">
                                    <h5>Key Terms</h5>
                                    <div class="terms-list">
                                        ${guide.keyTerms.map(term => `
                                            <div class="term-item">${term}</div>
                                        `).join('')}
                                    </div>
                                </div>
                                ` : ''}

                                <div class="guide-section">
                                    <h5>Study Checklist</h5>
                                    <div class="checklist">
                                        ${guide.studyChecklist.map((item, index) => `
                                            <label class="checklist-item">
                                                <input type="checkbox" data-guide="${key}" data-item="${index}">
                                                <span class="checkmark"></span>
                                                <span class="item-text">${item}</span>
                                            </label>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Render practice tests section
     */
    renderPracticeTestsSection(classData) {
        return `
            <div class="practice-tests-section">
                <div class="tests-header">
                    <h3>Practice Tests</h3>
                    <p>Test your knowledge and track your progress</p>
                </div>

                <div class="practice-tests-grid">
                    ${classData.practiceTests.map(test => `
                        <div class="practice-test-card" data-test-id="${test.id}">
                            <div class="test-header">
                                <h4>${test.title}</h4>
                                <div class="test-badges">
                                    <span class="badge badge-${test.difficulty.toLowerCase()}">${test.difficulty}</span>
                                    <span class="test-time">
                                        <i class="fas fa-clock"></i>
                                        ${test.timeLimit} min
                                    </span>
                                </div>
                            </div>
                            
                            <div class="test-content">
                                <div class="test-stats">
                                    <div class="stat">
                                        <span class="stat-number">${test.questions.length}</span>
                                        <span class="stat-label">Questions</span>
                                    </div>
                                    <div class="stat">
                                        <span class="stat-number">${this.getTestScore(test.id) || 'Not taken'}</span>
                                        <span class="stat-label">Best Score</span>
                                    </div>
                                    <div class="stat">
                                        <span class="stat-number">${this.getTestAttempts(test.id)}</span>
                                        <span class="stat-label">Attempts</span>
                                    </div>
                                </div>
                                
                                <button class="btn btn-primary start-practice-test" data-track="practiceTest" data-track-data='{"testId":"${test.id}","class":"${this.currentClass}"}'>
                                    <i class="fas fa-play"></i>
                                    ${this.getTestScore(test.id) ? 'Retake Test' : 'Start Test'}
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Handle search functionality
     */
    handleSearch(query) {
        this.searchQuery = query.toLowerCase();
        if (this.currentView === 'list') {
            this.updateClassCards();
        }
    }

    /**
     * Handle category filter
     */
    handleCategoryFilter(category) {
        this.selectedCategory = category;
        if (this.currentView === 'list') {
            this.updateClassCards();
        }
    }

    /**
     * Get filtered classes based on search and category
     */
    getFilteredClasses() {
        return Object.values(APClassesData.classes).filter(classData => {
            const matchesSearch = !this.searchQuery || 
                classData.name.toLowerCase().includes(this.searchQuery) ||
                classData.description.toLowerCase().includes(this.searchQuery);
            
            const matchesCategory = this.selectedCategory === 'all' || 
                classData.category === this.selectedCategory;
            
            return matchesSearch && matchesCategory;
        });
    }

    /**
     * Get class count by category
     */
    getClassCountByCategory(category) {
        return Object.values(APClassesData.classes).filter(
            classData => classData.category === category
        ).length;
    }

    /**
     * Update class cards display
     */
    updateClassCards() {
        const grid = Utils.select('.ap-classes-grid');
        if (grid) {
            grid.innerHTML = this.renderClassCards();
            this.updateClassCardAnimations();
        }
    }

    /**
     * Update class card animations
     */
    updateClassCardAnimations() {
        const cards = Utils.selectAll('.ap-class-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                Utils.addClass(card, 'animate-fade-in');
            }, index * 100);
        });
    }

    /**
     * Update category tabs display
     */
    updateCategoryTabs() {
        const tabs = Utils.selectAll('.category-tab');
        tabs.forEach(tab => {
            const category = tab.getAttribute('data-category');
            if (category === this.selectedCategory) {
                Utils.addClass(tab, 'active');
            } else {
                Utils.removeClass(tab, 'active');
            }
        });
        
        // Also update the select dropdown
        const select = Utils.select('#ap-category-filter');
        if (select) {
            select.value = this.selectedCategory;
        }
    }

    /**
     * Update section navigation
     */
    updateSectionNavigation() {
        Utils.selectAll('.ap-section-nav .nav-item').forEach(item => {
            Utils.removeClass(item, 'active');
        });
        
        const activeItem = Utils.select(`[data-section="${this.currentSection}"]`);
        if (activeItem) {
            Utils.addClass(activeItem, 'active');
        }
    }

    /**
     * Toggle star on community tip
     */
    toggleStarTip(tipId) {
        // Check if user is signed in
        const userSession = StorageUtils.getLocal('user_session', null);
        if (!userSession) {
            window.showNotification('Please sign in to star tips', 'warning');
            return;
        }

        if (this.starredTips.has(tipId)) {
            this.starredTips.delete(tipId);
            // Remove from user's starred tips
            if (userSession.starredTips) {
                userSession.starredTips = userSession.starredTips.filter(id => id !== tipId);
                StorageUtils.setLocal('user_session', userSession);
            }
            window.showNotification('Tip removed from starred', 'info');
        } else {
            this.starredTips.add(tipId);
            // Add to user's starred tips
            if (!userSession.starredTips) {
                userSession.starredTips = [];
            }
            userSession.starredTips.push(tipId);
            StorageUtils.setLocal('user_session', userSession);
            
            // Track resource access when starring tips
            if (window.statisticsManager) {
                window.statisticsManager.trackEvent('resourceAccess');
            }
            window.showNotification('Tip starred successfully!', 'success');
        }
        
        this.saveUserData();
        this.updateStarDisplay(tipId);
        this.updateStarredTipsCount();
    }

    /**
     * Update star display
     */
    updateStarDisplay(tipId) {
        const starButton = Utils.select(`[data-tip-id="${tipId}"]`);
        if (starButton) {
            if (this.starredTips.has(tipId)) {
                Utils.addClass(starButton, 'starred');
                const starCount = starButton.querySelector('span');
                if (starCount) {
                    const currentCount = parseInt(starCount.textContent) || 0;
                    starCount.textContent = currentCount + 1;
                }
            } else {
                Utils.removeClass(starButton, 'starred');
                const starCount = starButton.querySelector('span');
                if (starCount) {
                    const currentCount = parseInt(starCount.textContent) || 0;
                    starCount.textContent = Math.max(0, currentCount - 1);
                }
            }
        }
    }

    /**
     * Update starred tips count in header
     */
    updateStarredTipsCount() {
        const userSession = StorageUtils.getLocal('user_session', null);
        if (userSession && userSession.starredTips) {
            const count = userSession.starredTips.length;
            // Update any starred tips counter in the UI
            const counters = Utils.selectAll('.starred-tips-count');
            counters.forEach(counter => {
                counter.textContent = count;
            });
        }
    }

    /**
     * Load user's starred tips
     */
    loadUserStarredTips() {
        const userSession = StorageUtils.getLocal('user_session', null);
        if (userSession && userSession.starredTips) {
            this.starredTips = new Set(userSession.starredTips);
        }
    }

    /**
     * Get user's starred tips for display
     */
    getUserStarredTips() {
        const userSession = StorageUtils.getLocal('user_session', null);
        if (!userSession || !userSession.starredTips) {
            return [];
        }

        const starredTips = [];
        userSession.starredTips.forEach(tipId => {
            const [classId, tipIndex] = tipId.split('-');
            const classData = APClassesData.classes[classId];
            if (classData && classData.communityTips[tipIndex - 1]) {
                const tip = classData.communityTips[tipIndex - 1];
                starredTips.push({
                    ...tip,
                    classId,
                    className: classData.name,
                    tipId
                });
            }
        });

        return starredTips;
    }

    /**
     * Start practice test
     */
    startPracticeTest(testId) {
        const classData = APClassesData.classes[this.currentClass];
        const test = classData.practiceTests.find(t => t.id == testId);
        
        if (!test) return;

        this.currentView = 'practice';
        this.renderPracticeTest(test);
    }

    /**
     * Render practice test interface
     */
    renderPracticeTest(test) {
        const container = Utils.select('#ap-classes');
        const html = `
            <div class="container">
                <div class="ap-breadcrumb">
                    <a href="#home">Home</a> > 
                    <a href="#" data-nav="list">AP Classes</a> > 
                    <a href="#" data-nav="detail">${APClassesData.classes[this.currentClass].name}</a> >
                    <span>${test.title}</span>
                </div>

                <div class="practice-test-interface">
                    <div class="test-header">
                        <h2>${test.title}</h2>
                        <div class="test-timer">
                            <i class="fas fa-clock"></i>
                            <span id="timer">${test.timeLimit}:00</span>
                        </div>
                    </div>

                    <form id="practice-test-form">
                        <div class="test-questions">
                            ${test.questions.map((question, index) => `
                                <div class="question-card">
                                    <div class="question-header">
                                        <span class="question-number">Question ${index + 1}</span>
                                    </div>
                                    <div class="question-content">
                                        <p class="question-text">${question.question}</p>
                                        <div class="question-options">
                                            ${question.options.map((option, optionIndex) => `
                                                <label class="option-label">
                                                    <input type="radio" name="question-${question.id}" value="${optionIndex}">
                                                    <span class="option-text">${option}</span>
                                                </label>
                                            `).join('')}
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>

                        <div class="test-footer">
                            <button type="button" class="btn btn-ghost" onclick="apClassesManager.showClassDetail('${this.currentClass}')">
                                Cancel Test
                            </button>
                            <button type="submit" class="btn btn-primary">
                                Submit Test
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        container.innerHTML = html;
        this.startTimer(test.timeLimit);
    }

    /**
     * Start test timer
     */
    startTimer(minutes) {
        let timeLeft = minutes * 60;
        const timerElement = Utils.select('#timer');
        
        const timer = setInterval(() => {
            const mins = Math.floor(timeLeft / 60);
            const secs = timeLeft % 60;
            timerElement.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
            
            if (timeLeft <= 0) {
                clearInterval(timer);
                this.submitPracticeTest();
            }
            
            timeLeft--;
        }, 1000);
    }

    /**
     * Submit practice test
     */
    submitPracticeTest() {
        // Track practice test completion
        if (window.statisticsManager) {
            window.statisticsManager.trackEvent('practiceTest');
        }
        
        // Implementation for test submission and scoring
        console.log('Practice test submitted');
        this.showClassDetail(this.currentClass);
    }

    /**
     * Get user progress for a class
     */
    getUserProgress(classId) {
        return this.userProgress[classId] || 0;
    }

    /**
     * Get starred tips count for a class
     */
    getStarredTipsCount(classId) {
        return Array.from(this.starredTips).filter(tip => tip.startsWith(classId)).length;
    }

    /**
     * Get guide progress
     */
    getGuideProgress(guideKey) {
        return this.userProgress[`${this.currentClass}-${guideKey}`] || 0;
    }

    /**
     * Get test score
     */
    getTestScore(testId) {
        return this.practiceResults[`${this.currentClass}-${testId}`]?.score;
    }

    /**
     * Get test attempts
     */
    getTestAttempts(testId) {
        return this.practiceResults[`${this.currentClass}-${testId}`]?.attempts || 0;
    }

    /**
     * Show classes list
     */
    showClassesList() {
        this.renderAPClassesList();
    }
}

// Initialize AP Classes Manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create global AP classes manager instance but don't render immediately
    window.apClassesManager = new APClassesManager();
    
    // Override the init method to not render immediately
    window.apClassesManager.init = function() {
        this.loadUserData();
        this.bindEvents();
        console.log('AP Classes Manager initialized');
    };
    
    // Re-initialize without rendering
    window.apClassesManager.init();
    
    // Set up observer to watch for AP classes section becoming active
    const apSection = Utils.select('#ap-classes');
    if (apSection) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (apSection.classList.contains('active-section')) {
                        // AP classes section is now active, render the content
                        setTimeout(() => {
                            window.apClassesManager.renderAPClassesList();
                        }, 50);
                    }
                }
            });
        });
        
        observer.observe(apSection, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
    
    // Check if we're initially on AP classes
    const hash = window.location.hash.substring(1);
    if (hash === 'ap-classes') {
        setTimeout(() => {
            if (window.apClassesManager) {
                window.apClassesManager.renderAPClassesList();
            }
        }, 100);
    }
});

// Handle navigation changes
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.substring(1);
    if (hash === 'ap-classes') {
        if (window.apClassesManager) {
            window.apClassesManager.renderAPClassesList();
        }
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = APClassesManager;
}

    /**
     * Filter community tips based on difficulty and topic
     */
    filterCommunityTips() {
        const difficultyFilter = Utils.select('#tips-difficulty-filter')?.value || 'all';
        const topicFilter = Utils.select('#tips-topic-filter')?.value || 'all';
        
        const classData = APClassesData.classes[this.currentClass];
        if (!classData) return;

        let filteredTips = classData.communityTips;

        if (difficultyFilter !== 'all') {
            filteredTips = filteredTips.filter(tip => tip.difficulty === difficultyFilter);
        }

        if (topicFilter !== 'all') {
            filteredTips = filteredTips.filter(tip => tip.topic === topicFilter);
        }

        const tipsGrid = Utils.select('#community-tips-grid');
        if (tipsGrid) {
            tipsGrid.innerHTML = filteredTips.map(tip => this.renderCommunityTip(tip)).join('');
        }
    }

    /**
     * Render user's starred tips
     */
    renderUserStarredTips() {
        const starredTips = this.getUserStarredTips();
        
        if (starredTips.length === 0) {
            return `
                <div class="no-starred-tips">
                    <i class="fas fa-star"></i>
                    <p>No starred tips yet. Star tips to save them for later!</p>
                </div>
            `;
        }

        return `
            <div class="starred-tips-list">
                ${starredTips.map(tip => `
                    <div class="starred-tip-item">
                        <div class="starred-tip-header">
                            <span class="starred-tip-class">${tip.className}</span>
                            <button class="tip-star starred" data-tip-id="${tip.tipId}">
                                <i class="fas fa-star"></i>
                            </button>
                        </div>
                        <div class="starred-tip-content">
                            <p>${tip.tip}</p>
                            <div class="starred-tip-meta">
                                <span class="tip-author">by ${tip.author}</span>
                                <span class="tip-difficulty badge badge-${tip.difficulty}">${tip.difficulty}</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

// Add the missing methods to the APClassesManager class
if (window.apClassesManager) {
    window.apClassesManager.filterCommunityTips = APClassesManager.prototype.filterCommunityTips;
    window.apClassesManager.renderUserStarredTips = APClassesManager.prototype.renderUserStarredTips;
}