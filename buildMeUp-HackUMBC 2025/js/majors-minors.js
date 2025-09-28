/**
 * Build Me Up - Majors and Minors Module
 * Interactive majors and minors exploration functionality
 */

class MajorsMinorsManager {
    constructor() {
        this.currentView = 'overview';
        this.selectedMajor = null;
        this.selectedCategory = null;
        this.searchQuery = '';
        this.activeFilters = {
            interests: [],
            careerGoals: [],
            workEnvironment: [],
            educationLevel: [],
            jobMarket: []
        };
        this.bookmarkedMajors = StorageUtils.getLocal('bookmarked_majors', []);
        this.comparisonList = [];
        this.init();
    }

    /**
     * Initialize the majors and minors system
     */
    init() {
        this.bindEvents();
        // Only render content if the section is currently active
        if (window.navigationManager && window.navigationManager.getCurrentSection() === 'majors-minors') {
            this.renderContent();
        }
        console.log('Majors and Minors system initialized');
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Listen for section changes
        document.addEventListener('sectionChanged', (e) => {
            if (e.detail.section === 'majors-minors') {
                this.renderContent();
            }
        });

        // Search functionality
        Utils.on(document, 'input', (e) => {
            this.handleSearch(e.target.value);
        }, '#majors-search');

        // Category filters
        Utils.on(document, 'click', (e) => {
            const category = e.target.getAttribute('data-category');
            if (category) {
                this.filterByCategory(category);
            }
        }, '.category-filter');

        // Advanced filters
        Utils.on(document, 'change', (e) => {
            this.handleFilterChange(e);
        }, '.filter-checkbox');

        // View toggles
        Utils.on(document, 'click', (e) => {
            const view = e.target.getAttribute('data-view');
            if (view) {
                this.switchView(view);
            }
        }, '.view-toggle');

        // Major cards
        Utils.on(document, 'click', (e) => {
            const majorCard = e.target.closest('.major-card');
            if (majorCard) {
                const majorId = majorCard.getAttribute('data-major-id');
                this.showMajorDetails(majorId);
            }
        }, '.major-card');

        // Bookmark functionality
        Utils.on(document, 'click', (e) => {
            e.stopPropagation();
            const majorId = e.target.getAttribute('data-major-id');
            this.toggleBookmark(majorId);
        }, '.bookmark-btn');

        // Comparison functionality
        Utils.on(document, 'click', (e) => {
            e.stopPropagation();
            const majorId = e.target.getAttribute('data-major-id');
            this.toggleComparison(majorId);
        }, '.compare-btn');

        // Assessment modal
        Utils.on(document, 'click', () => {
            this.showAssessmentModal();
        }, '#take-assessment-btn');

        // Decision matrix
        Utils.on(document, 'click', () => {
            this.showDecisionMatrix();
        }, '#decision-matrix-btn');

        // Back button
        Utils.on(document, 'click', () => {
            this.goBack();
        }, '.back-btn');

        // Clear filters
        Utils.on(document, 'click', () => {
            this.clearAllFilters();
        }, '#clear-filters-btn');
    }

    /**
     * Render main content based on current view
     */
    renderContent() {
        const container = Utils.select('#majors-minors .container');
        if (!container) return;

        switch (this.currentView) {
            case 'overview':
                this.renderOverview(container);
                break;
            case 'explore':
                this.renderExploration(container);
                break;
            case 'major-details':
                this.renderMajorDetails(container);
                break;
            case 'comparison':
                this.renderComparison(container);
                break;
            case 'assessment':
                this.renderAssessment(container);
                break;
            default:
                this.renderOverview(container);
        }
    }

    /**
     * Render overview section
     */
    renderOverview(container) {
        const overviewData = MajorsMinorsData.overview;
        
        container.innerHTML = `
            <div class="breadcrumb">
                <a href="#home">Home</a> > <span>Majors & Minors</span>
            </div>
            
            <div class="majors-header">
                <h2 class="page-title">Majors & Minors Exploration</h2>
                <p class="page-description">
                    Discover academic programs and career paths that align with your interests and goals. 
                    Explore comprehensive information about majors, minors, and their career outcomes.
                </p>
            </div>

            <div class="overview-grid">
                <div class="overview-card">
                    <div class="overview-icon">
                        <i class="fas fa-graduation-cap"></i>
                    </div>
                    <h3>${overviewData.whatAreMajors.title}</h3>
                    <p>${overviewData.whatAreMajors.description}</p>
                    <ul class="key-points">
                        ${overviewData.whatAreMajors.keyPoints.map(point => `<li>${point}</li>`).join('')}
                    </ul>
                </div>

                <div class="overview-card">
                    <div class="overview-icon">
                        <i class="fas fa-plus-circle"></i>
                    </div>
                    <h3>${overviewData.whatAreMinors.title}</h3>
                    <p>${overviewData.whatAreMinors.description}</p>
                    <ul class="key-points">
                        ${overviewData.whatAreMinors.keyPoints.map(point => `<li>${point}</li>`).join('')}
                    </ul>
                </div>
            </div>

            <div class="comparison-table-section">
                <h3>Understanding the Differences</h3>
                <div class="comparison-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Aspect</th>
                                <th>Major</th>
                                <th>Minor</th>
                                <th>Double Major</th>
                                <th>Concentration</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${overviewData.differences.comparisons.map(comp => `
                                <tr>
                                    <td class="aspect-cell">${comp.aspect}</td>
                                    <td>${comp.major}</td>
                                    <td>${comp.minor}</td>
                                    <td>${comp.doubleMajor}</td>
                                    <td>${comp.concentration}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="choosing-major-section">
                <h3>${overviewData.choosingMajor.title}</h3>
                <div class="steps-grid">
                    ${overviewData.choosingMajor.steps.map(step => `
                        <div class="step-card">
                            <div class="step-number">${step.step}</div>
                            <h4>${step.title}</h4>
                            <p>${step.description}</p>
                            <ul class="action-list">
                                ${step.actions.map(action => `<li>${action}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="declaration-timeline">
                <h3>${overviewData.declaration.title}</h3>
                <div class="timeline">
                    ${overviewData.declaration.timeline.map((period, index) => `
                        <div class="timeline-item ${index === 0 ? 'active' : ''}">
                            <div class="timeline-marker"></div>
                            <div class="timeline-content">
                                <h4>${period.period}</h4>
                                <p>${period.description}</p>
                                <ul class="recommendation-list">
                                    ${period.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="action-buttons">
                <button class="btn btn-primary" data-view="explore">
                    <i class="fas fa-search"></i>
                    Explore Majors & Minors
                </button>
                <button class="btn btn-outline" id="take-assessment-btn">
                    <i class="fas fa-clipboard-check"></i>
                    Take Assessment
                </button>
                <button class="btn btn-outline" id="decision-matrix-btn">
                    <i class="fas fa-table"></i>
                    Decision Matrix Tool
                </button>
            </div>
        `;
    }

    /**
     * Render exploration interface
     */
    renderExploration(container) {
        const categories = MajorsMinorsData.categories;
        const majors = this.getFilteredMajors();

        container.innerHTML = `
            <div class="breadcrumb">
                <a href="#home">Home</a> > 
                <span class="breadcrumb-link" data-view="overview">Majors & Minors</span> > 
                <span>Explore</span>
            </div>

            <div class="exploration-header">
                <h2 class="page-title">Explore Majors & Minors</h2>
                <p class="page-description">
                    Browse through our comprehensive database of academic programs. Use filters to find majors that match your interests and career goals.
                </p>
            </div>

            <div class="exploration-controls">
                <div class="search-section">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input type="text" id="majors-search" placeholder="Search majors, careers, or keywords..." value="${this.searchQuery}">
                    </div>
                </div>

                <div class="category-filters">
                    <button class="category-filter ${!this.selectedCategory ? 'active' : ''}" data-category="">
                        All Categories
                    </button>
                    ${Object.entries(categories).map(([key, category]) => `
                        <button class="category-filter ${this.selectedCategory === key ? 'active' : ''}" 
                                data-category="${key}">
                            <i class="${category.icon}"></i>
                            ${category.name}
                        </button>
                    `).join('')}
                </div>

                <div class="view-controls">
                    <div class="results-count">
                        ${majors.length} majors found
                    </div>
                    <div class="view-options">
                        <button class="view-toggle active" data-view-type="grid">
                            <i class="fas fa-th"></i>
                        </button>
                        <button class="view-toggle" data-view-type="list">
                            <i class="fas fa-list"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div class="exploration-content">
                <div class="filters-sidebar">
                    <div class="filters-header">
                        <h3>Filters</h3>
                        <button id="clear-filters-btn" class="clear-filters">Clear All</button>
                    </div>
                    ${this.renderAdvancedFilters()}
                </div>

                <div class="majors-grid">
                    ${this.renderMajorsGrid(majors)}
                </div>
            </div>

            <div class="comparison-bar ${this.comparisonList.length > 0 ? 'visible' : ''}">
                <div class="comparison-content">
                    <span class="comparison-count">${this.comparisonList.length} majors selected for comparison</span>
                    <button class="btn btn-primary" data-view="comparison" ${this.comparisonList.length < 2 ? 'disabled' : ''}>
                        Compare Majors
                    </button>
                </div>
            </div>
        `;

        // Bind additional events for exploration view
        this.bindExplorationEvents();
    }

    /**
     * Render advanced filters
     */
    renderAdvancedFilters() {
        const filters = MajorsMinorsData.searchFilters;
        
        return `
            ${Object.entries(filters).map(([filterType, options]) => `
                <div class="filter-group">
                    <h4 class="filter-title">${this.formatFilterTitle(filterType)}</h4>
                    <div class="filter-options">
                        ${options.map(option => `
                            <label class="filter-option">
                                <input type="checkbox" class="filter-checkbox" 
                                       data-filter-type="${filterType}" 
                                       data-filter-value="${option}"
                                       ${this.activeFilters[filterType].includes(option) ? 'checked' : ''}>
                                <span class="checkmark"></span>
                                ${option}
                            </label>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
        `;
    }

    /**
     * Render majors grid
     */
    renderMajorsGrid(majors) {
        if (majors.length === 0) {
            return `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>No majors found</h3>
                    <p>Try adjusting your search criteria or filters.</p>
                </div>
            `;
        }

        return majors.map(major => `
            <div class="major-card" data-major-id="${major.id}">
                <div class="major-card-header">
                    <div class="major-category" style="background-color: ${MajorsMinorsData.categories[major.category].color}">
                        <i class="${MajorsMinorsData.categories[major.category].icon}"></i>
                    </div>
                    <div class="major-actions">
                        <button class="bookmark-btn ${this.bookmarkedMajors.includes(major.id) ? 'active' : ''}" 
                                data-major-id="${major.id}" title="Bookmark">
                            <i class="fas fa-bookmark"></i>
                        </button>
                        <button class="compare-btn ${this.comparisonList.includes(major.id) ? 'active' : ''}" 
                                data-major-id="${major.id}" title="Add to comparison">
                            <i class="fas fa-balance-scale"></i>
                        </button>
                    </div>
                </div>
                <div class="major-card-body">
                    <h3 class="major-title">${major.name}</h3>
                    <p class="major-description">${major.description}</p>
                    <div class="major-stats">
                        <div class="stat-item">
                            <span class="stat-label">Career Paths:</span>
                            <span class="stat-value">${major.careerPaths.length}+</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Growth:</span>
                            <span class="stat-value">${major.jobMarketOutlook.growth}</span>
                        </div>
                    </div>
                    <div class="major-highlights">
                        ${major.careerPaths.slice(0, 2).map(career => `
                            <div class="career-highlight">
                                <strong>${career.title}</strong>
                                <span>${career.entryLevelSalary}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="major-card-footer">
                    <button class="btn btn-outline btn-sm">Learn More</button>
                </div>
            </div>
        `).join('');
    }

    /**
     * Render major details view
     */
    renderMajorDetails(container) {
        if (!this.selectedMajor) return;

        const major = MajorsMinorsData.majors[this.selectedMajor];
        const category = MajorsMinorsData.categories[major.category];

        container.innerHTML = `
            <div class="breadcrumb">
                <a href="#home">Home</a> > 
                <span class="breadcrumb-link" data-view="overview">Majors & Minors</span> > 
                <span class="breadcrumb-link" data-view="explore">Explore</span> > 
                <span>${major.name}</span>
            </div>

            <div class="major-details-header">
                <button class="back-btn">
                    <i class="fas fa-arrow-left"></i>
                    Back to Explore
                </button>
                <div class="major-title-section">
                    <div class="major-category-badge" style="background-color: ${category.color}">
                        <i class="${category.icon}"></i>
                        ${category.name}
                    </div>
                    <h1 class="major-title">${major.name}</h1>
                    <p class="major-subtitle">${major.description}</p>
                </div>
                <div class="major-actions">
                    <button class="bookmark-btn ${this.bookmarkedMajors.includes(major.id) ? 'active' : ''}" 
                            data-major-id="${major.id}">
                        <i class="fas fa-bookmark"></i>
                        ${this.bookmarkedMajors.includes(major.id) ? 'Bookmarked' : 'Bookmark'}
                    </button>
                    <button class="compare-btn ${this.comparisonList.includes(major.id) ? 'active' : ''}" 
                            data-major-id="${major.id}">
                        <i class="fas fa-balance-scale"></i>
                        ${this.comparisonList.includes(major.id) ? 'Remove from Compare' : 'Add to Compare'}
                    </button>
                </div>
            </div>

            <div class="major-details-content">
                <div class="details-nav">
                    <button class="details-tab active" data-tab="overview">Overview</button>
                    <button class="details-tab" data-tab="curriculum">Curriculum</button>
                    <button class="details-tab" data-tab="careers">Career Paths</button>
                    <button class="details-tab" data-tab="outlook">Job Market</button>
                    <button class="details-tab" data-tab="education">Further Education</button>
                </div>

                <div class="details-panels">
                    <div class="details-panel active" data-panel="overview">
                        ${this.renderOverviewPanel(major)}
                    </div>
                    <div class="details-panel" data-panel="curriculum">
                        ${this.renderCurriculumPanel(major)}
                    </div>
                    <div class="details-panel" data-panel="careers">
                        ${this.renderCareersPanel(major)}
                    </div>
                    <div class="details-panel" data-panel="outlook">
                        ${this.renderOutlookPanel(major)}
                    </div>
                    <div class="details-panel" data-panel="education">
                        ${this.renderEducationPanel(major)}
                    </div>
                </div>
            </div>

            <div class="related-majors">
                <h3>Related Majors You Might Like</h3>
                <div class="related-majors-grid">
                    ${this.renderRelatedMajors(major)}
                </div>
            </div>
        `;

        this.bindDetailsEvents();
    }

    /**
     * Render overview panel for major details
     */
    renderOverviewPanel(major) {
        return `
            <div class="overview-panel">
                <div class="overview-description">
                    <h3>About This Major</h3>
                    <p>${major.overview}</p>
                </div>

                <div class="skills-section">
                    <h3>Skills You'll Develop</h3>
                    <div class="skills-grid">
                        ${major.skillsDeveloped.map(skill => `
                            <div class="skill-tag">
                                <i class="fas fa-check"></i>
                                ${skill}
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="complementary-minors">
                    <h3>Complementary Minors</h3>
                    <div class="minors-list">
                        ${major.complementaryMinors.map(minor => `
                            <div class="minor-tag">${minor}</div>
                        `).join('')}
                    </div>
                </div>

                ${major.notableAlumni ? `
                    <div class="notable-alumni">
                        <h3>Notable Alumni</h3>
                        <div class="alumni-list">
                            ${major.notableAlumni.map(alumni => `
                                <div class="alumni-item">
                                    <i class="fas fa-star"></i>
                                    ${alumni}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    /**
     * Render curriculum panel
     */
    renderCurriculumPanel(major) {
        return `
            <div class="curriculum-panel">
                <div class="required-courses">
                    <h3>Required Courses</h3>
                    <div class="courses-grid">
                        ${major.requiredCourses.map((course, index) => `
                            <div class="course-item">
                                <div class="course-number">${index + 1}</div>
                                <div class="course-name">${course}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="curriculum-info">
                    <div class="info-card">
                        <h4>Typical Program Length</h4>
                        <p>4 years (Bachelor's degree)</p>
                    </div>
                    <div class="info-card">
                        <h4>Credit Hours</h4>
                        <p>30-40 credit hours in major</p>
                    </div>
                    <div class="info-card">
                        <h4>Prerequisites</h4>
                        <p>Varies by institution</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render careers panel
     */
    renderCareersPanel(major) {
        return `
            <div class="careers-panel">
                <div class="careers-grid">
                    ${major.careerPaths.map(career => `
                        <div class="career-card">
                            <h4 class="career-title">${career.title}</h4>
                            <p class="career-description">${career.description}</p>
                            <div class="career-stats">
                                <div class="salary-range">
                                    <div class="salary-item">
                                        <span class="salary-label">Entry Level:</span>
                                        <span class="salary-value">${career.entryLevelSalary}</span>
                                    </div>
                                    <div class="salary-item">
                                        <span class="salary-label">Mid Career:</span>
                                        <span class="salary-value">${career.midCareerSalary}</span>
                                    </div>
                                </div>
                                <div class="growth-rate">
                                    <span class="growth-label">Job Growth:</span>
                                    <span class="growth-value">${career.growth}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Render job market outlook panel
     */
    renderOutlookPanel(major) {
        const outlook = major.jobMarketOutlook;
        return `
            <div class="outlook-panel">
                <div class="outlook-summary">
                    <div class="outlook-stat">
                        <div class="stat-icon demand-${outlook.demand.toLowerCase().replace(' ', '-')}">
                            <i class="fas fa-chart-line"></i>
                        </div>
                        <div class="stat-content">
                            <h4>Demand Level</h4>
                            <p>${outlook.demand}</p>
                        </div>
                    </div>
                    <div class="outlook-stat">
                        <div class="stat-icon">
                            <i class="fas fa-trending-up"></i>
                        </div>
                        <div class="stat-content">
                            <h4>Growth Rate</h4>
                            <p>${outlook.growth}</p>
                        </div>
                    </div>
                    <div class="outlook-stat">
                        <div class="stat-icon">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <div class="stat-content">
                            <h4>Job Security</h4>
                            <p>${outlook.stability}</p>
                        </div>
                    </div>
                </div>
                <div class="outlook-description">
                    <h3>Market Analysis</h3>
                    <p>${outlook.description}</p>
                </div>
            </div>
        `;
    }

    /**
     * Render education panel
     */
    renderEducationPanel(major) {
        return `
            <div class="education-panel">
                <div class="graduate-options">
                    <h3>Graduate School Options</h3>
                    <div class="graduate-programs">
                        ${major.graduateSchoolOptions.map(program => `
                            <div class="program-item">
                                <i class="fas fa-graduation-cap"></i>
                                ${program}
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="education-tips">
                    <h3>Education Planning Tips</h3>
                    <div class="tips-list">
                        <div class="tip-item">
                            <i class="fas fa-lightbulb"></i>
                            <p>Consider your career goals when choosing graduate programs</p>
                        </div>
                        <div class="tip-item">
                            <i class="fas fa-lightbulb"></i>
                            <p>Research funding opportunities and assistantships</p>
                        </div>
                        <div class="tip-item">
                            <i class="fas fa-lightbulb"></i>
                            <p>Gain relevant experience through internships and research</p>
                        </div>
                        <div class="tip-item">
                            <i class="fas fa-lightbulb"></i>
                            <p>Network with professionals in your field of interest</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Get filtered majors based on current filters
     */
    getFilteredMajors() {
        let majors = Object.values(MajorsMinorsData.majors);

        // Apply category filter
        if (this.selectedCategory) {
            majors = majors.filter(major => major.category === this.selectedCategory);
        }

        // Apply search filter
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            majors = majors.filter(major => 
                major.name.toLowerCase().includes(query) ||
                major.description.toLowerCase().includes(query) ||
                major.careerPaths.some(career => 
                    career.title.toLowerCase().includes(query) ||
                    career.description.toLowerCase().includes(query)
                )
            );
        }

        // Apply advanced filters
        // This is a simplified implementation - in a real app, you'd have more sophisticated filtering
        if (this.activeFilters.interests.length > 0) {
            // Filter based on interests (would need more detailed mapping in real implementation)
        }

        return majors;
    }

    /**
     * Handle search input
     */
    handleSearch(query) {
        this.searchQuery = query;
        if (this.currentView === 'explore') {
            this.renderExploration(Utils.select('#majors-minors .container'));
        }
    }

    /**
     * Filter by category
     */
    filterByCategory(category) {
        this.selectedCategory = category || null;
        if (this.currentView === 'explore') {
            this.renderExploration(Utils.select('#majors-minors .container'));
        }
    }

    /**
     * Handle filter changes
     */
    handleFilterChange(e) {
        const filterType = e.target.getAttribute('data-filter-type');
        const filterValue = e.target.getAttribute('data-filter-value');
        
        if (e.target.checked) {
            if (!this.activeFilters[filterType].includes(filterValue)) {
                this.activeFilters[filterType].push(filterValue);
            }
        } else {
            this.activeFilters[filterType] = this.activeFilters[filterType].filter(
                value => value !== filterValue
            );
        }

        if (this.currentView === 'explore') {
            this.renderExploration(Utils.select('#majors-minors .container'));
        }
    }

    /**
     * Switch view
     */
    switchView(view) {
        this.currentView = view;
        this.renderContent();
    }

    /**
     * Show major details
     */
    showMajorDetails(majorId) {
        this.selectedMajor = majorId;
        this.currentView = 'major-details';
        this.renderContent();
    }

    /**
     * Toggle bookmark
     */
    toggleBookmark(majorId) {
        if (this.bookmarkedMajors.includes(majorId)) {
            this.bookmarkedMajors = this.bookmarkedMajors.filter(id => id !== majorId);
            showNotification('Bookmark removed', 'info');
        } else {
            this.bookmarkedMajors.push(majorId);
            showNotification('Major bookmarked', 'success');
        }
        
        StorageUtils.setLocal('bookmarked_majors', this.bookmarkedMajors);
        
        // Update UI
        if (this.currentView === 'explore') {
            this.renderExploration(Utils.select('#majors-minors .container'));
        } else if (this.currentView === 'major-details') {
            this.renderMajorDetails(Utils.select('#majors-minors .container'));
        }
    }

    /**
     * Toggle comparison
     */
    toggleComparison(majorId) {
        if (this.comparisonList.includes(majorId)) {
            this.comparisonList = this.comparisonList.filter(id => id !== majorId);
            showNotification('Removed from comparison', 'info');
        } else {
            if (this.comparisonList.length >= 4) {
                showNotification('Maximum 4 majors can be compared', 'warning');
                return;
            }
            this.comparisonList.push(majorId);
            showNotification('Added to comparison', 'success');
        }
        
        // Update UI
        if (this.currentView === 'explore') {
            this.renderExploration(Utils.select('#majors-minors .container'));
        } else if (this.currentView === 'major-details') {
            this.renderMajorDetails(Utils.select('#majors-minors .container'));
        }
    }

    /**
     * Show assessment modal
     */
    showAssessmentModal() {
        const assessmentData = MajorsMinorsData.decisionTools.assessmentQuestions;
        
        const modalHTML = `
            <div class="modal-overlay" id="assessment-modal">
                <div class="modal assessment-modal">
                    <div class="modal-header">
                        <h3 class="modal-title">Major Selection Assessment</h3>
                        <button class="modal-close" id="close-assessment-modal">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <p class="assessment-intro">
                            Answer these questions to help identify majors that align with your interests, skills, and goals.
                        </p>
                        <div class="assessment-categories">
                            ${assessmentData.map((category, index) => `
                                <div class="assessment-category">
                                    <h4>${category.category}</h4>
                                    <div class="assessment-questions">
                                        ${category.questions.map((question, qIndex) => `
                                            <div class="assessment-question">
                                                <p>${question}</p>
                                                <textarea class="assessment-answer" 
                                                         data-category="${category.category}" 
                                                         data-question="${qIndex}"
                                                         placeholder="Your answer..."></textarea>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-ghost" id="cancel-assessment">Cancel</button>
                        <button type="button" class="btn btn-primary" id="complete-assessment">Get Recommendations</button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Bind modal events
        Utils.on('#close-assessment-modal, #cancel-assessment', 'click', () => {
            this.hideAssessmentModal();
        });

        Utils.on('#assessment-modal', 'click', (e) => {
            if (e.target.id === 'assessment-modal') {
                this.hideAssessmentModal();
            }
        });

        Utils.on('#complete-assessment', 'click', () => {
            this.processAssessment();
        });

        // Show modal
        setTimeout(() => {
            Utils.addClass(Utils.select('#assessment-modal'), 'active');
        }, 100);
    }

    /**
     * Hide assessment modal
     */
    hideAssessmentModal() {
        const modal = Utils.select('#assessment-modal');
        if (modal) {
            Utils.removeClass(modal, 'active');
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    }

    /**
     * Process assessment results
     */
    processAssessment() {
        // In a real implementation, this would analyze the answers and provide recommendations
        showNotification('Assessment completed! Check your recommendations.', 'success');
        this.hideAssessmentModal();
        
        // For demo purposes, show some recommended majors
        this.showRecommendations();
    }

    /**
     * Show recommendations based on assessment
     */
    showRecommendations() {
        // This is a simplified demo implementation
        const recommendedMajors = ['computer_science', 'psychology', 'business_administration'];
        
        showNotification(`Based on your assessment, we recommend exploring: ${recommendedMajors.map(id => MajorsMinorsData.majors[id].name).join(', ')}`, 'info', 8000);
    }

    /**
     * Show decision matrix tool
     */
    showDecisionMatrix() {
        const matrixData = MajorsMinorsData.decisionTools.decisionMatrix;
        
        showNotification('Decision Matrix tool would be implemented here with interactive scoring for different majors based on the factors provided in the data.', 'info', 5000);
    }

    /**
     * Go back to previous view
     */
    goBack() {
        if (this.currentView === 'major-details') {
            this.currentView = 'explore';
        } else if (this.currentView === 'explore') {
            this.currentView = 'overview';
        }
        this.renderContent();
    }

    /**
     * Clear all filters
     */
    clearAllFilters() {
        this.selectedCategory = null;
        this.searchQuery = '';
        this.activeFilters = {
            interests: [],
            careerGoals: [],
            workEnvironment: [],
            educationLevel: [],
            jobMarket: []
        };
        
        if (this.currentView === 'explore') {
            this.renderExploration(Utils.select('#majors-minors .container'));
        }
    }

    /**
     * Format filter title for display
     */
    formatFilterTitle(filterType) {
        return filterType.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
    }

    /**
     * Render related majors
     */
    renderRelatedMajors(currentMajor) {
        // Get majors from the same category
        const relatedMajors = Object.values(MajorsMinorsData.majors)
            .filter(major => major.category === currentMajor.category && major.id !== currentMajor.id)
            .slice(0, 3);

        return relatedMajors.map(major => `
            <div class="related-major-card" data-major-id="${major.id}">
                <h4>${major.name}</h4>
                <p>${major.description}</p>
                <button class="btn btn-outline btn-sm">Learn More</button>
            </div>
        `).join('');
    }

    /**
     * Bind events for exploration view
     */
    bindExplorationEvents() {
        // View type toggle
        Utils.on(document, 'click', (e) => {
            const viewType = e.target.getAttribute('data-view-type');
            if (viewType) {
                Utils.selectAll('.view-toggle').forEach(btn => Utils.removeClass(btn, 'active'));
                Utils.addClass(e.target, 'active');
                
                const majorsGrid = Utils.select('.majors-grid');
                Utils.removeClass(majorsGrid, 'list-view');
                if (viewType === 'list') {
                    Utils.addClass(majorsGrid, 'list-view');
                }
            }
        }, '.view-toggle');

        // Breadcrumb navigation
        Utils.on(document, 'click', (e) => {
            const view = e.target.getAttribute('data-view');
            if (view) {
                this.switchView(view);
            }
        }, '.breadcrumb-link');
    }

    /**
     * Bind events for details view
     */
    bindDetailsEvents() {
        // Tab navigation
        Utils.on(document, 'click', (e) => {
            const tab = e.target.getAttribute('data-tab');
            if (tab) {
                // Update active tab
                Utils.selectAll('.details-tab').forEach(t => Utils.removeClass(t, 'active'));
                Utils.addClass(e.target, 'active');
                
                // Update active panel
                Utils.selectAll('.details-panel').forEach(p => Utils.removeClass(p, 'active'));
                Utils.addClass(Utils.select(`[data-panel="${tab}"]`), 'active');
            }
        }, '.details-tab');

        // Related major cards
        Utils.on(document, 'click', (e) => {
            const majorCard = e.target.closest('.related-major-card');
            if (majorCard) {
                const majorId = majorCard.getAttribute('data-major-id');
                this.showMajorDetails(majorId);
            }
        }, '.related-major-card');
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create global majors-minors manager instance but don't render immediately
    window.majorsMinorsManager = new MajorsMinorsManager();
    
    // Override the init method to not render immediately
    window.majorsMinorsManager.init = function() {
        this.bindEvents();
        console.log('Majors and Minors system initialized');
    };
    
    // Re-initialize without rendering
    window.majorsMinorsManager.init();
    
    // Set up observer to watch for majors-minors section becoming active
    const majorsSection = Utils.select('#majors-minors');
    if (majorsSection) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (majorsSection.classList.contains('active-section')) {
                        // Majors-minors section is now active, render the content
                        setTimeout(() => {
                            window.majorsMinorsManager.renderContent();
                        }, 50);
                    }
                }
            });
        });
        
        observer.observe(majorsSection, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
    
    // Check if we're initially on majors-minors
    const hash = window.location.hash.substring(1);
    if (hash === 'majors-minors') {
        setTimeout(() => {
            if (window.majorsMinorsManager) {
                window.majorsMinorsManager.renderContent();
            }
        }, 100);
    }
    
    console.log('Majors and Minors manager initialized');
});

// Handle navigation changes
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.substring(1);
    if (hash === 'majors-minors') {
        if (window.majorsMinorsManager) {
            window.majorsMinorsManager.renderContent();
        }
    }
});