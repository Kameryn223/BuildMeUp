/**
 * Build Me Up - College Database JavaScript
 * Advanced college search, filtering, sorting, and comparison functionality
 */

class CollegeDatabaseManager {
    constructor() {
        this.colleges = [];
        this.filteredColleges = [];
        this.selectedColleges = new Set();
        this.bookmarkedColleges = new Set();
        this.currentView = 'grid';
        this.currentSort = { field: 'name', direction: 'asc' };
        this.activeFilters = {
            type: 'All',
            acceptanceRate: 'All',
            tuition: 'All',
            satRange: 'All',
            gpaRequirement: 'All',
            majors: 'All',
            state: 'All'
        };
        this.searchQuery = '';
        this.comparisonMode = false;
        this.applicationList = new Set();
        this.init();
    }

    /**
     * Initialize the college database system
     */
    init() {
        this.loadData();
        this.loadUserData();
        this.renderContent();
        this.bindEvents();
        console.log('College Database system initialized');
    }

    /**
     * Load college data
     */
    loadData() {
        if (typeof CollegeDatabaseData !== 'undefined') {
            this.colleges = CollegeDatabaseData.colleges || [];
            this.filteredColleges = [...this.colleges];
        } else {
            console.error('College database data not found');
            this.colleges = [];
            this.filteredColleges = [];
        }
    }

    /**
     * Load user data from storage
     */
    loadUserData() {
        try {
            this.bookmarkedColleges = new Set(StorageUtils.getLocal('college_bookmarks', []));
            this.applicationList = new Set(StorageUtils.getLocal('application_list', []));
        } catch (error) {
            console.warn('Failed to load user data from storage:', error);
            this.bookmarkedColleges = new Set();
            this.applicationList = new Set();
        }
    }

    /**
     * Render the main college database content
     */
    renderContent() {
        const container = Utils.select('#college-database .container');
        if (!container) return;

        container.innerHTML = `
            <div class="college-database-container">
                <div class="breadcrumb">
                    <a href="#home">Home</a> > <span>College Database</span>
                </div>
                
                <div class="college-database-header">
                    <h2 class="page-title">College Database</h2>
                    <p class="page-description">Search, compare, and explore colleges nationwide to find your perfect match.</p>
                    
                    <div class="database-stats">
                        <div class="database-stat">
                            <span class="database-stat-number">${this.colleges.length}</span>
                            <span class="database-stat-label">Colleges</span>
                        </div>
                        <div class="database-stat">
                            <span class="database-stat-number">${this.bookmarkedColleges.size}</span>
                            <span class="database-stat-label">Bookmarked</span>
                        </div>
                        <div class="database-stat">
                            <span class="database-stat-number">${this.applicationList.size}</span>
                            <span class="database-stat-label">Application List</span>
                        </div>
                    </div>
                </div>

                <!-- Search and Filter Section -->
                <div class="college-search-section">
                    <div class="search-bar-container">
                        <div class="search-input-wrapper">
                            <i class="fas fa-search search-icon"></i>
                            <input type="text" id="college-search" class="search-input" 
                                   placeholder="Search colleges by name, location, or major..." 
                                   value="${this.searchQuery}">
                            <button class="search-clear-btn" id="clear-search" style="display: ${this.searchQuery ? 'block' : 'none'}">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                        <button class="advanced-search-toggle" id="toggle-filters">
                            <i class="fas fa-sliders-h"></i>
                            Advanced Filters
                        </button>
                    </div>

                    <div class="advanced-filters" id="advanced-filters">
                        ${this.renderAdvancedFilters()}
                    </div>
                </div>

                <!-- Results Header -->
                <div class="results-header">
                    <div class="results-info">
                        <span class="results-count">${this.filteredColleges.length} ${this.filteredColleges.length === 1 ? 'college' : 'colleges'} found</span>
                        <div class="view-controls">
                            <button class="view-btn ${this.currentView === 'grid' ? 'active' : ''}" 
                                    data-view="grid" title="Grid View">
                                <i class="fas fa-th"></i>
                            </button>
                            <button class="view-btn ${this.currentView === 'list' ? 'active' : ''}" 
                                    data-view="list" title="List View">
                                <i class="fas fa-list"></i>
                            </button>
                            <button class="view-btn ${this.currentView === 'map' ? 'active' : ''}" 
                                    data-view="map" title="Map View">
                                <i class="fas fa-map"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class="sort-controls">
                        <label class="sort-label">Sort by:</label>
                        <select class="sort-select" id="sort-select">
                            <option value="name">Name (A-Z)</option>
                            <option value="name-desc">Name (Z-A)</option>
                            <option value="acceptance-rate">Acceptance Rate (Lowest First)</option>
                            <option value="acceptance-rate-desc">Acceptance Rate (Highest First)</option>
                            <option value="tuition">Tuition (Lowest First)</option>
                            <option value="tuition-desc">Tuition (Highest First)</option>
                            <option value="sat-score">SAT Score (Highest First)</option>
                            <option value="sat-score-desc">SAT Score (Lowest First)</option>
                            <option value="gpa">GPA Requirement (Lowest First)</option>
                            <option value="gpa-desc">GPA Requirement (Highest First)</option>
                        </select>
                    </div>

                    <div class="action-controls">
                        <button class="comparison-toggle-btn ${this.comparisonMode ? 'active' : ''}" 
                                id="toggle-comparison">
                            <i class="fas fa-balance-scale"></i>
                            Compare (${this.selectedColleges.size})
                        </button>
                        <button class="export-btn" id="export-results">
                            <i class="fas fa-download"></i>
                            Export
                        </button>
                    </div>
                </div>

                <!-- College Results -->
                <div class="college-results" id="college-results">
                    ${this.renderCollegeResults()}
                </div>

                <!-- Comparison Panel -->
                <div class="comparison-panel ${this.comparisonMode && this.selectedColleges.size > 0 ? 'active' : ''}" 
                     id="comparison-panel">
                    ${this.renderComparisonPanel()}
                </div>

                <!-- College Planning Tools -->
                <div class="planning-tools-section">
                    <h3 class="section-title">College Planning Tools</h3>
                    <div class="planning-tools-grid">
                        <div class="planning-tool-card" data-action="application-tracker">
                            <div class="planning-tool-icon">
                                <i class="fas fa-calendar-check"></i>
                            </div>
                            <h4 class="planning-tool-title">Application Tracker</h4>
                            <p class="planning-tool-description">Track deadlines and requirements for your college applications</p>
                        </div>
                        
                        <div class="planning-tool-card" data-action="cost-calculator">
                            <div class="planning-tool-icon">
                                <i class="fas fa-calculator"></i>
                            </div>
                            <h4 class="planning-tool-title">Cost Calculator</h4>
                            <p class="planning-tool-description">Estimate the total cost of attendance and financial aid</p>
                        </div>
                        
                        <div class="planning-tool-card" data-action="admission-chances">
                            <div class="planning-tool-icon">
                                <i class="fas fa-chart-line"></i>
                            </div>
                            <h4 class="planning-tool-title">Admission Chances</h4>
                            <p class="planning-tool-description">Calculate your probability of admission based on your stats</p>
                        </div>
                        
                        <div class="planning-tool-card" data-action="college-list-builder">
                            <div class="planning-tool-icon">
                                <i class="fas fa-list-alt"></i>
                            </div>
                            <h4 class="planning-tool-title">College List Builder</h4>
                            <p class="planning-tool-description">Create and manage your personalized college list</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render advanced filters
     */
    renderAdvancedFilters() {
        const filters = CollegeDatabaseData.searchFilters;
        
        return `
            <div class="filter-grid">
                <div class="filter-group">
                    <label class="filter-label">Type</label>
                    <select class="filter-select" data-filter="type">
                        ${filters.type.map(option =>
                            `<option value="${option}" ${this.activeFilters.type === option ? 'selected' : ''}>${option}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="filter-group">
                    <label class="filter-label">Acceptance Rate</label>
                    <select class="filter-select" data-filter="acceptanceRate">
                        ${filters.acceptanceRate.map(option =>
                            `<option value="${option}" ${this.activeFilters.acceptanceRate === option ? 'selected' : ''}>${option}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="filter-group">
                    <label class="filter-label">Tuition Range</label>
                    <select class="filter-select" data-filter="tuition">
                        ${filters.tuition.map(option =>
                            `<option value="${option}" ${this.activeFilters.tuition === option ? 'selected' : ''}>${option}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="filter-group">
                    <label class="filter-label">SAT Range</label>
                    <select class="filter-select" data-filter="satRange">
                        ${filters.satRange.map(option =>
                            `<option value="${option}" ${this.activeFilters.satRange === option ? 'selected' : ''}>${option}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="filter-group">
                    <label class="filter-label">GPA Requirement</label>
                    <select class="filter-select" data-filter="gpaRequirement">
                        ${filters.gpaRequirement.map(option =>
                            `<option value="${option}" ${this.activeFilters.gpaRequirement === option ? 'selected' : ''}>${option}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="filter-group">
                    <label class="filter-label">Popular Majors</label>
                    <select class="filter-select" data-filter="majors">
                        ${filters.majors.map(option =>
                            `<option value="${option}" ${this.activeFilters.majors === option ? 'selected' : ''}>${option}</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div class="filter-group">
                    <label class="filter-label">State</label>
                    <select class="filter-select" data-filter="state">
                        ${filters.state.map(option =>
                            `<option value="${option}" ${this.activeFilters.state === option ? 'selected' : ''}>${option}</option>`
                        ).join('')}
                    </select>
                </div>
            </div>
            
            <div class="filter-actions">
                <button class="filter-clear-btn" id="clear-filters">
                    <i class="fas fa-times"></i>
                    Clear All Filters
                </button>
                <button class="filter-apply-btn" id="apply-filters">
                    <i class="fas fa-search"></i>
                    Apply Filters
                </button>
            </div>
        `;
    }

    /**
     * Render college results based on current view
     */
    renderCollegeResults() {
        if (this.filteredColleges.length === 0) {
            return this.renderNoResults();
        }

        switch (this.currentView) {
            case 'grid':
                return this.renderGridView();
            case 'list':
                return this.renderListView();
            case 'map':
                return this.renderMapView();
            default:
                return this.renderGridView();
        }
    }

    /**
     * Render grid view of colleges
     */
    renderGridView() {
        return `
            <div class="college-grid">
                ${this.filteredColleges.map(college => this.renderCollegeCard(college)).join('')}
            </div>
        `;
    }

    /**
     * Render individual college card
     */
    renderCollegeCard(college) {
        const isBookmarked = this.bookmarkedColleges.has(college.id);
        const isSelected = this.selectedColleges.has(college.id);
        const isInApplicationList = this.applicationList.has(college.id);

        return `
            <div class="college-card ${isSelected ? 'selected' : ''}" data-college-id="${college.id}">
                <div class="college-card-header">
                    <div class="college-card-image">
                        <img src="https://via.placeholder.com/300x200?text=${encodeURIComponent(college.name)}"
                             alt="${college.name}" loading="lazy">
                        <div class="college-card-overlay">
                            <button class="college-bookmark-btn ${isBookmarked ? 'bookmarked' : ''}"
                                    title="Bookmark">
                                <i class="fas fa-bookmark"></i>
                            </button>
                            ${this.comparisonMode ? `
                                <button class="college-select-btn ${isSelected ? 'selected' : ''}"
                                        title="Select for Comparison">
                                    <i class="fas fa-check"></i>
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>
                
                <div class="college-card-content">
                    <div class="college-card-title">
                        <h3 class="college-name">${college.name}</h3>
                        <div class="college-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${college.state}
                        </div>
                    </div>
                    
                    <div class="college-card-stats">
                        <div class="college-stat">
                            <span class="college-stat-label">Acceptance Rate</span>
                            <span class="college-stat-value">${college.acceptanceRate}%</span>
                        </div>
                        <div class="college-stat">
                            <span class="college-stat-label">SAT Range</span>
                            <span class="college-stat-value">${college.satRange.min}-${college.satRange.max}</span>
                        </div>
                        <div class="college-stat">
                            <span class="college-stat-label">GPA Requirement</span>
                            <span class="college-stat-value">${college.gpaRequirement}</span>
                        </div>
                        <div class="college-stat">
                            <span class="college-stat-label">Tuition</span>
                            <span class="college-stat-value">$${this.formatNumber(college.tuition)}</span>
                        </div>
                    </div>
                    
                    <div class="college-card-tags">
                        <span class="college-tag college-tag-type">${college.type}</span>
                        <span class="college-tag college-tag-state">${college.state}</span>
                    </div>
                    
                    <div class="college-card-majors">
                        <div class="college-majors-title">Top Majors:</div>
                        <div class="college-majors-list">
                            ${college.topMajors.slice(0, 3).map(major =>
                                `<span class="college-major-tag">${major}</span>`
                            ).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="college-card-actions">
                    <button class="college-action-btn college-action-btn-secondary">
                        <i class="fas fa-info-circle"></i>
                        View Details
                    </button>
                    <button class="college-action-btn college-action-btn-primary ${isInApplicationList ? 'added' : ''}">
                        <i class="fas ${isInApplicationList ? 'fa-check' : 'fa-plus'}"></i>
                        ${isInApplicationList ? 'Added' : 'Add to List'}
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Render list view of colleges
     */
    renderListView() {
        return `
            <div class="college-list">
                <div class="college-list-header">
                    <div class="college-list-header-cell">College</div>
                    <div class="college-list-header-cell">Location</div>
                    <div class="college-list-header-cell">Type</div>
                    <div class="college-list-header-cell">Acceptance Rate</div>
                    <div class="college-list-header-cell">SAT Range</div>
                    <div class="college-list-header-cell">Tuition</div>
                    <div class="college-list-header-cell">Actions</div>
                </div>
                ${this.filteredColleges.map(college => this.renderCollegeListItem(college)).join('')}
            </div>
        `;
    }

    /**
     * Render individual college list item
     */
    renderCollegeListItem(college) {
        const isBookmarked = this.bookmarkedColleges.has(college.id);
        const isSelected = this.selectedColleges.has(college.id);
        const isInApplicationList = this.applicationList.has(college.id);

        return `
            <div class="college-list-item ${isSelected ? 'selected' : ''}" data-college-id="${college.id}">
                <div class="college-list-cell college-list-cell-name">
                    <div class="college-list-name">
                        <h4>${college.name}</h4>
                        <div class="college-list-category">${college.type}</div>
                    </div>
                </div>
                <div class="college-list-cell">
                    ${college.state}
                </div>
                <div class="college-list-cell">
                    <span class="college-tag college-tag-type">${college.type}</span>
                </div>
                <div class="college-list-cell">
                    <span class="college-stat-highlight">${college.acceptanceRate}%</span>
                </div>
                <div class="college-list-cell">
                    ${college.satRange.min}-${college.satRange.max}
                </div>
                <div class="college-list-cell">
                    $${this.formatNumber(college.tuition)}
                </div>
                <div class="college-list-cell college-list-actions">
                    <button class="college-list-action-btn ${isBookmarked ? 'bookmarked' : ''}"
                            title="Bookmark">
                        <i class="fas fa-bookmark"></i>
                    </button>
                    ${this.comparisonMode ? `
                        <button class="college-list-action-btn ${isSelected ? 'selected' : ''}"
                                title="Select for Comparison">
                            <i class="fas fa-check"></i>
                        </button>
                    ` : ''}
                    <button class="college-list-action-btn"
                            title="View Details">
                        <i class="fas fa-info-circle"></i>
                    </button>
                    <button class="college-list-action-btn ${isInApplicationList ? 'added' : ''}"
                            title="${isInApplicationList ? 'Remove from List' : 'Add to Application List'}">
                        <i class="fas ${isInApplicationList ? 'fa-check' : 'fa-plus'}"></i>
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Render map view placeholder
     */
    renderMapView() {
        return `
            <div class="college-map-container">
                <div class="map-placeholder">
                    <i class="fas fa-map"></i>
                    <h3>Interactive College Map</h3>
                    <p>Map view would show colleges plotted on an interactive map with clustering and filtering capabilities.</p>
                    <button class="college-action-btn college-action-btn-primary" data-view="grid">
                        Switch to Grid View
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Render no results message
     */
    renderNoResults() {
        return `
            <div class="no-results">
                <div class="no-results-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3 class="no-results-title">No colleges found</h3>
                <p class="no-results-message">Try adjusting your search criteria or filters to find more colleges.</p>
                <button class="college-action-btn college-action-btn-primary" id="clear-all-filters-no-results">
                    Clear All Filters
                </button>
            </div>
        `;
    }

    /**
     * Render comparison panel
     */
    renderComparisonPanel() {
        if (this.selectedColleges.size === 0) {
            return `
                <div class="comparison-empty">
                    <i class="fas fa-balance-scale"></i>
                    <h3>College Comparison</h3>
                    <p>Select colleges to compare side by side</p>
                </div>
            `;
        }

        const selectedCollegeData = Array.from(this.selectedColleges)
            .map(id => this.colleges.find(c => c.id === id))
            .filter(Boolean);

        return `
            <div class="comparison-header">
                <h3>Comparing ${selectedCollegeData.length} Colleges</h3>
                <button class="comparison-close-btn" id="comparison-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="comparison-table">
                ${this.renderComparisonTable(selectedCollegeData)}
            </div>
            
            <div class="comparison-actions">
                <button class="college-action-btn college-action-btn-secondary"
                        id="export-comparison">
                    <i class="fas fa-download"></i>
                    Export Comparison
                </button>
                <button class="college-action-btn college-action-btn-primary"
                        id="clear-selection">
                    <i class="fas fa-trash"></i>
                    Clear Selection
                </button>
            </div>
        `;
    }

    /**
     * Render comparison table
     */
    renderComparisonTable(colleges) {
        return `
            <div class="comparison-table-container">
                <table class="comparison-table-content">
                    <thead>
                        <tr>
                            <th class="comparison-category-header">Category</th>
                            ${colleges.map(college => `
                                <th class="comparison-college-header">
                                    <div class="comparison-college-name">${college.name}</div>
                                    <div class="comparison-college-location">${college.state}</div>
                                </th>
                            `).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${this.renderComparisonRows(colleges)}
                    </tbody>
                </table>
            </div>
        `;
    }

    /**
     * Render comparison table rows
     */
    renderComparisonRows(colleges) {
        const comparisonData = [
            {
                category: 'Basic Information',
                rows: [
                    { label: 'Type', getValue: (c) => c.type },
                    { label: 'State', getValue: (c) => c.state },
                    { label: 'Acceptance Rate', getValue: (c) => `${c.acceptanceRate}%` },
                    { label: 'GPA Requirement', getValue: (c) => c.gpaRequirement }
                ]
            },
            {
                category: 'Academics',
                rows: [
                    { label: 'SAT Range', getValue: (c) => `${c.satRange.min}-${c.satRange.max}` },
                    { label: 'Min SAT Score', getValue: (c) => c.satRange.min },
                    { label: 'Max SAT Score', getValue: (c) => c.satRange.max },
                    { label: 'Required GPA', getValue: (c) => c.gpaRequirement }
                ]
            },
            {
                category: 'Financial',
                rows: [
                    { label: 'Annual Tuition', getValue: (c) => `$${this.formatNumber(c.tuition)}` }
                ]
            },
            {
                category: 'Top Majors',
                rows: [
                    { label: 'Major 1', getValue: (c) => c.topMajors[0] || 'N/A' },
                    { label: 'Major 2', getValue: (c) => c.topMajors[1] || 'N/A' },
                    { label: 'Major 3', getValue: (c) => c.topMajors[2] || 'N/A' },
                    { label: 'Major 4', getValue: (c) => c.topMajors[3] || 'N/A' },
                    { label: 'Major 5', getValue: (c) => c.topMajors[4] || 'N/A' }
                ]
            }
        ];

        return comparisonData.map(section => `
            <tr class="comparison-section-header">
                <td colspan="${colleges.length + 1}" class="comparison-section-title">${section.category}</td>
            </tr>
            ${section.rows.map(row => `
                <tr class="comparison-row">
                    <td class="comparison-row-label">${row.label}</td>
                    ${colleges.map(college => `
                        <td class="comparison-row-value">${row.getValue(college)}</td>
                    `).join('')}
                </tr>
            `).join('')}
        `).join('');
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Search functionality
        Utils.on('#college-search', 'input', TimingUtils.debounce((e) => {
            this.searchQuery = e.target.value;
            this.updateSearchClearButton();
            this.applyFiltersAndSearch();
        }, 300));

        Utils.on('#clear-search', 'click', () => {
            this.clearSearch();
        });

        // Advanced filters toggle
        Utils.on('#toggle-filters', 'click', () => {
            this.toggleAdvancedFilters();
        });

        // Filter controls
        Utils.on(document, 'change', (e) => {
            const filterType = e.target.getAttribute('data-filter');
            if (filterType) {
                this.activeFilters[filterType] = e.target.value;
                this.applyFiltersAndSearch();
            }
        }, '.filter-select');

        Utils.on('#clear-filters', 'click', () => {
            this.clearAllFilters();
        });

        Utils.on('#apply-filters', 'click', () => {
            this.applyFiltersAndSearch();
        });

        // View controls
        Utils.on(document, 'click', (e) => {
            const view = e.target.getAttribute('data-view');
            if (view) {
                this.switchView(view);
            }
        }, '.view-btn');

        // Sort controls
        Utils.on('#sort-select', 'change', (e) => {
            this.applySorting(e.target.value);
        });

        // Comparison mode
        Utils.on('#toggle-comparison', 'click', () => {
            this.toggleComparisonMode();
        });

        // Export functionality
        Utils.on('#export-results', 'click', () => {
            this.exportResults();
        });

        // Additional button event listeners
        Utils.on('#clear-all-filters-no-results', 'click', () => {
            this.clearAllFilters();
        });

        Utils.on('#comparison-close', 'click', () => {
            this.toggleComparisonMode();
        });

        Utils.on('#export-comparison', 'click', () => {
            this.exportComparison();
        });

        Utils.on('#clear-selection', 'click', () => {
            this.clearSelection();
        });

        // Planning tool cards
        Utils.on(document, 'click', (e) => {
            const card = e.target.closest('.planning-tool-card');
            if (card) {
                const action = card.getAttribute('data-action');
                this.handlePlanningToolAction(action);
            }
        }, '.planning-tool-card');

        // College action buttons (using event delegation for dynamic content)
        Utils.on(document, 'click', (e) => {
            const target = e.target.closest('button');
            if (!target) return;

            // Handle bookmark buttons
            if (target.classList.contains('college-bookmark-btn')) {
                const collegeCard = target.closest('[data-college-id]');
                if (collegeCard) {
                    const collegeId = collegeCard.getAttribute('data-college-id');
                    this.toggleBookmark(collegeId);
                }
            }
            
            // Handle selection buttons
            else if (target.classList.contains('college-select-btn')) {
                const collegeCard = target.closest('[data-college-id]');
                if (collegeCard) {
                    const collegeId = collegeCard.getAttribute('data-college-id');
                    this.toggleSelection(collegeId);
                }
            }
            
            // Handle view details buttons
            else if (target.classList.contains('college-action-btn-secondary') ||
                     target.textContent.includes('View Details')) {
                const collegeCard = target.closest('[data-college-id]');
                if (collegeCard) {
                    const collegeId = collegeCard.getAttribute('data-college-id');
                    this.viewCollegeDetails(collegeId);
                }
            }
            
            // Handle add to list buttons
            else if (target.classList.contains('college-action-btn-primary') &&
                     (target.textContent.includes('Add to List') || target.textContent.includes('Added'))) {
                const collegeCard = target.closest('[data-college-id]');
                if (collegeCard) {
                    const collegeId = collegeCard.getAttribute('data-college-id');
                    this.toggleApplicationList(collegeId);
                }
            }
            
            // Handle list action buttons
            else if (target.classList.contains('college-list-action-btn')) {
                const collegeItem = target.closest('[data-college-id]');
                if (collegeItem) {
                    const collegeId = collegeItem.getAttribute('data-college-id');
                    
                    if (target.title === 'Bookmark' || target.querySelector('.fa-bookmark')) {
                        this.toggleBookmark(collegeId);
                    } else if (target.title === 'Select for Comparison' || target.querySelector('.fa-check')) {
                        this.toggleSelection(collegeId);
                    } else if (target.title === 'View Details' || target.querySelector('.fa-info-circle')) {
                        this.viewCollegeDetails(collegeId);
                    } else if (target.title?.includes('Application List') || target.querySelector('.fa-plus')) {
                        this.toggleApplicationList(collegeId);
                    }
                }
            }
        });

        // Breadcrumb navigation
        Utils.on(document, 'click', (e) => {
            e.preventDefault();
            const href = e.target.getAttribute('href');
            if (href && href.startsWith('#')) {
                const section = href.substring(1);
                window.navigateTo(section);
            }
        }, '.college-database-container .breadcrumb a');
    }

    /**
     * Apply filters and search
     */
    applyFiltersAndSearch() {
        let filtered = [...this.colleges];

        // Apply search query
        if (this.searchQuery.trim()) {
            const query = this.searchQuery.toLowerCase();
            filtered = filtered.filter(college => 
                college.name.toLowerCase().includes(query) ||
                college.state.toLowerCase().includes(query) ||
                college.topMajors.some(major => major.toLowerCase().includes(query))
            );
        }

        // Apply filters
        Object.entries(this.activeFilters).forEach(([filterType, filterValue]) => {
            if (filterValue === 'All') return;

            switch (filterType) {
                case 'type':
                    filtered = filtered.filter(college => college.type === filterValue);
                    break;
                case 'acceptanceRate':
                    filtered = this.filterByAcceptanceRate(filtered, filterValue);
                    break;
                case 'tuition':
                    filtered = this.filterByTuition(filtered, filterValue);
                    break;
                case 'satRange':
                    filtered = this.filterBySATRange(filtered, filterValue);
                    break;
                case 'gpaRequirement':
                    filtered = this.filterByGPA(filtered, filterValue);
                    break;
                case 'majors':
                    filtered = this.filterByMajors(filtered, filterValue);
                    break;
                case 'state':
                    filtered = filtered.filter(college => college.state === filterValue);
                    break;
            }
        });

        this.filteredColleges = filtered;
        this.applySorting(this.currentSort.field + (this.currentSort.direction === 'desc' ? '-desc' : ''));
        this.updateResults();
    }

    /**
     * Filter colleges by size (removed - not available in simplified data)
     */
    filterBySize(colleges, sizeFilter) {
        // Size filtering not available in simplified data structure
        return colleges;
    }

    /**
     * Filter colleges by selectivity
     */
    filterByAcceptanceRate(colleges, acceptanceRateFilter) {
        switch (acceptanceRateFilter) {
            case 'Most Selective (< 10%)':
                return colleges.filter(c => c.acceptanceRate < 10);
            case 'Highly Selective (10-25%)':
                return colleges.filter(c => c.acceptanceRate >= 10 && c.acceptanceRate <= 25);
            case 'Selective (25-50%)':
                return colleges.filter(c => c.acceptanceRate > 25 && c.acceptanceRate <= 50);
            case 'Moderately Selective (50-75%)':
                return colleges.filter(c => c.acceptanceRate > 50 && c.acceptanceRate <= 75);
            case 'Less Selective (> 75%)':
                return colleges.filter(c => c.acceptanceRate > 75);
            default:
                return colleges;
        }
    }

    /**
     * Filter colleges by tuition
     */
    filterByTuition(colleges, tuitionFilter) {
        switch (tuitionFilter) {
            case 'Under $10,000':
                return colleges.filter(c => c.tuition < 10000);
            case '$10,000-$30,000':
                return colleges.filter(c => c.tuition >= 10000 && c.tuition <= 30000);
            case '$30,000-$50,000':
                return colleges.filter(c => c.tuition > 30000 && c.tuition <= 50000);
            case 'Over $50,000':
                return colleges.filter(c => c.tuition > 50000);
            default:
                return colleges;
        }
    }

    /**
     * Filter colleges by SAT range
     */
    filterBySATRange(colleges, satFilter) {
        switch (satFilter) {
            case '800-1000':
                return colleges.filter(c => c.satRange.min >= 800 && c.satRange.max <= 1000);
            case '1000-1200':
                return colleges.filter(c => c.satRange.min >= 1000 && c.satRange.max <= 1200);
            case '1200-1400':
                return colleges.filter(c => c.satRange.min >= 1200 && c.satRange.max <= 1400);
            case '1400-1600':
                return colleges.filter(c => c.satRange.min >= 1400 && c.satRange.max <= 1600);
            default:
                return colleges;
        }
    }

    /**
     * Filter colleges by GPA requirement
     */
    filterByGPA(colleges, gpaFilter) {
        switch (gpaFilter) {
            case '2.0-2.5':
                return colleges.filter(c => c.gpaRequirement >= 2.0 && c.gpaRequirement <= 2.5);
            case '2.5-3.0':
                return colleges.filter(c => c.gpaRequirement > 2.5 && c.gpaRequirement <= 3.0);
            case '3.0-3.5':
                return colleges.filter(c => c.gpaRequirement > 3.0 && c.gpaRequirement <= 3.5);
            case '3.5-4.0':
                return colleges.filter(c => c.gpaRequirement > 3.5 && c.gpaRequirement <= 4.0);
            case '4.0+':
                return colleges.filter(c => c.gpaRequirement > 4.0);
            default:
                return colleges;
        }
    }

    /**
     * Filter colleges by majors
     */
    filterByMajors(colleges, majorFilter) {
        return colleges.filter(college =>
            college.topMajors.some(major =>
                major.toLowerCase().includes(majorFilter.toLowerCase())
            )
        );
    }

    /**
     * Apply sorting to filtered colleges
     */
    applySorting(sortValue) {
        const [field, direction] = sortValue.includes('-desc') ? 
            [sortValue.replace('-desc', ''), 'desc'] : [sortValue, 'asc'];

        this.currentSort = { field, direction };

        this.filteredColleges.sort((a, b) => {
            let aValue, bValue;

            switch (field) {
                case 'name':
                    aValue = a.name;
                    bValue = b.name;
                    break;
                case 'acceptance-rate':
                    aValue = a.acceptanceRate;
                    bValue = b.acceptanceRate;
                    break;
                case 'tuition':
                    aValue = a.tuition;
                    bValue = b.tuition;
                    break;
                case 'sat-score':
                    aValue = (a.satRange.min + a.satRange.max) / 2;
                    bValue = (b.satRange.min + b.satRange.max) / 2;
                    break;
                case 'gpa':
                    aValue = a.gpaRequirement;
                    bValue = b.gpaRequirement;
                    break;
                default:
                    aValue = a.name;
                    bValue = b.name;
            }

            if (typeof aValue === 'string') {
                return direction === 'asc' ? 
                    aValue.localeCompare(bValue) : 
                    bValue.localeCompare(aValue);
            } else {
                return direction === 'asc' ? aValue - bValue : bValue - aValue;
            }
        });

        this.updateResults();
    }

    /**
     * Switch view mode
     */
    switchView(view) {
        this.currentView = view;
        this.updateViewControls();
        this.updateResults();
    }

    /**
     * Toggle advanced filters visibility
     */
    toggleAdvancedFilters() {
        const filtersPanel = Utils.select('#advanced-filters');
        const toggleBtn = Utils.select('#toggle-filters');
        
        if (Utils.hasClass(filtersPanel, 'active')) {
            Utils.removeClass(filtersPanel, 'active');
            Utils.removeClass(toggleBtn, 'active');
        } else {
            Utils.addClass(filtersPanel, 'active');
            Utils.addClass(toggleBtn, 'active');
        }
    }

    /**
     * Toggle comparison mode
     */
    toggleComparisonMode() {
        this.comparisonMode = !this.comparisonMode;
        this.updateComparisonControls();
        this.updateResults();
        this.updateComparisonPanel();
    }

    /**
     * Toggle college selection for comparison
     */
    toggleSelection(collegeId) {
        if (this.selectedColleges.has(collegeId)) {
            this.selectedColleges.delete(collegeId);
        } else {
            if (this.selectedColleges.size >= 5) {
                this.showNotification('You can compare up to 5 colleges at once', 'warning', 3000);
                return;
            }
            this.selectedColleges.add(collegeId);
        }
        
        this.updateComparisonControls();
        this.updateComparisonPanel();
        this.updateCollegeSelectionUI(collegeId);
    }

    /**
     * Toggle college bookmark
     */
    toggleBookmark(collegeId) {
        if (this.bookmarkedColleges.has(collegeId)) {
            this.bookmarkedColleges.delete(collegeId);
        } else {
            this.bookmarkedColleges.add(collegeId);
        }
        
        this.saveBookmarks();
        this.updateBookmarkUI(collegeId);
        this.updateDatabaseStats();
        
        const college = this.colleges.find(c => c.id === collegeId);
        const action = this.bookmarkedColleges.has(collegeId) ? 'added to' : 'removed from';
        this.showNotification(`${college.name} ${action} bookmarks`, 'success', 3000);
    }

    /**
     * Toggle application list
     */
    toggleApplicationList(collegeId) {
        if (this.applicationList.has(collegeId)) {
            this.applicationList.delete(collegeId);
        } else {
            this.applicationList.add(collegeId);
        }
        
        this.saveApplicationList();
        this.updateApplicationListUI(collegeId);
        this.updateDatabaseStats();
        
        const college = this.colleges.find(c => c.id === collegeId);
        const action = this.applicationList.has(collegeId) ? 'added to' : 'removed from';
        this.showNotification(`${college.name} ${action} application list`, 'success', 3000);
    }

    /**
     * Clear search
     */
    clearSearch() {
        this.searchQuery = '';
        Utils.select('#college-search').value = '';
        this.updateSearchClearButton();
        this.applyFiltersAndSearch();
    }

    /**
     * Clear all filters
     */
    clearAllFilters() {
        this.activeFilters = {
            type: 'All',
            acceptanceRate: 'All',
            tuition: 'All',
            satRange: 'All',
            gpaRequirement: 'All',
            majors: 'All',
            state: 'All'
        };
        
        this.searchQuery = '';
        Utils.select('#college-search').value = '';
        
        // Update filter selects
        Utils.selectAll('.filter-select').forEach(select => {
            const filterType = select.getAttribute('data-filter');
            if (filterType && this.activeFilters[filterType]) {
                select.value = this.activeFilters[filterType];
            }
        });
        
        this.updateSearchClearButton();
        this.applyFiltersAndSearch();
    }

    /**
     * Clear selection
     */
    clearSelection() {
        this.selectedColleges.clear();
        this.updateComparisonControls();
        this.updateComparisonPanel();
        this.updateResults();
    }

    /**
     * View college details
     */
    viewCollegeDetails(collegeId) {
        const college = this.colleges.find(c => c.id === collegeId);
        if (!college) {
            console.error('College not found:', collegeId);
            this.showNotification('College details not found', 'error', 3000);
            return;
        }

        try {
            this.showCollegeDetailsModal(college);
        } catch (error) {
            console.error('Error showing college details modal:', error);
            this.showNotification('Error loading college details', 'error', 3000);
        }
    }

    /**
     * Show college details modal
     */
    showCollegeDetailsModal(college) {
        // Remove any existing modals first
        const existingModals = document.querySelectorAll('.college-details-modal');
        existingModals.forEach(modal => modal.remove());

        const modal = document.createElement('div');
        modal.className = 'modal-overlay college-details-modal';
        modal.style.cssText = 'position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px;';

        modal.innerHTML = `
            <div class="college-details-content" style="background: white; border-radius: 12px; max-width: 900px; width: 100%; max-height: 90vh; overflow-y: auto;">
                <div class="college-details-header" style="padding: 24px; border-bottom: 1px solid #e5e7eb; position: sticky; top: 0; background: white; z-index: 1;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div>
                            <h2 style="margin: 0 0 8px 0; color: #111827; font-size: 24px;">${college.name}</h2>
                            <div style="color: #6b7280; font-size: 16px;">
                                <i class="fas fa-map-marker-alt" style="margin-right: 8px;"></i>
                                ${college.state}
                            </div>
                        </div>
                        <button class="modal-close-btn"
                                style="background: none; border: none; font-size: 24px; color: #6b7280; cursor: pointer; padding: 4px;">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>
                
                <div class="college-details-body" style="padding: 24px;">
                    ${this.renderCollegeDetailsContent(college)}
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Add event listeners
        const closeBtn = modal.querySelector('.modal-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => modal.remove());
        }

        // Add tab switching functionality
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('college-details-tab')) {
                const tabName = e.target.getAttribute('data-tab');
                this.switchModalTab(modal, tabName);
            }
        });

        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // Close on escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);

        // Show modal with animation
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }

    /**
     * Render college details content
     */
    renderCollegeDetailsContent(college) {
        return `
            <div class="college-details-tabs">
                <div class="college-details-tab-nav">
                    <button class="college-details-tab active" data-tab="overview">Overview</button>
                    <button class="college-details-tab" data-tab="academics">Academics</button>
                    <button class="college-details-tab" data-tab="admissions">Admissions</button>
                    <button class="college-details-tab" data-tab="financial">Financial</button>
                    <button class="college-details-tab" data-tab="campus">Campus Life</button>
                    <button class="college-details-tab" data-tab="careers">Careers</button>
                </div>
                
                <div class="college-details-tab-content">
                    <div class="college-details-tab-panel active" data-panel="overview">
                        ${this.renderOverviewTab(college)}
                    </div>
                    <div class="college-details-tab-panel" data-panel="academics">
                        ${this.renderAcademicsTab(college)}
                    </div>
                    <div class="college-details-tab-panel" data-panel="admissions">
                        ${this.renderAdmissionsTab(college)}
                    </div>
                    <div class="college-details-tab-panel" data-panel="financial">
                        ${this.renderFinancialTab(college)}
                    </div>
                    <div class="college-details-tab-panel" data-panel="campus">
                        ${this.renderCampusTab(college)}
                    </div>
                    <div class="college-details-tab-panel" data-panel="careers">
                        ${this.renderCareersTab(college)}
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render overview tab
     */
    renderOverviewTab(college) {
        return `
            <div class="college-overview">
                <div class="college-overview-stats">
                    <div class="college-overview-stat">
                        <div class="college-overview-stat-value">${college.acceptanceRate}%</div>
                        <div class="college-overview-stat-label">Acceptance Rate</div>
                    </div>
                    <div class="college-overview-stat">
                        <div class="college-overview-stat-value">${college.satRange.min}-${college.satRange.max}</div>
                        <div class="college-overview-stat-label">SAT Range</div>
                    </div>
                    <div class="college-overview-stat">
                        <div class="college-overview-stat-value">${college.gpaRequirement}</div>
                        <div class="college-overview-stat-label">GPA Requirement</div>
                    </div>
                    <div class="college-overview-stat">
                        <div class="college-overview-stat-value">$${this.formatNumber(college.tuition)}</div>
                        <div class="college-overview-stat-label">Annual Tuition</div>
                    </div>
                </div>
                
                <div class="college-overview-info">
                    <div class="college-info-section">
                        <h4>About ${college.name}</h4>
                        <p>${college.name} is a ${college.type.toLowerCase()} institution located in ${college.state}. The college offers strong programs in various fields of study.</p>
                    </div>
                    
                    <div class="college-info-section">
                        <h4>Top Academic Programs</h4>
                        <div class="college-majors-grid">
                            ${college.topMajors.map(major => `
                                <div class="college-major-item">${major}</div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render academics tab
     */
    renderAcademicsTab(college) {
        return `
            <div class="college-academics">
                <div class="college-academics-stats">
                    <div class="college-academics-stat">
                        <div class="college-academics-stat-label">SAT Range</div>
                        <div class="college-academics-stat-value">${college.satRange.min}-${college.satRange.max}</div>
                    </div>
                    <div class="college-academics-stat">
                        <div class="college-academics-stat-label">GPA Requirement</div>
                        <div class="college-academics-stat-value">${college.gpaRequirement}</div>
                    </div>
                    <div class="college-academics-stat">
                        <div class="college-academics-stat-label">Acceptance Rate</div>
                        <div class="college-academics-stat-value">${college.acceptanceRate}%</div>
                    </div>
                    <div class="college-academics-stat">
                        <div class="college-academics-stat-label">Institution Type</div>
                        <div class="college-academics-stat-value">${college.type}</div>
                    </div>
                </div>
                
                <div class="college-academics-info">
                    <div class="college-info-section">
                        <h4>Popular Majors</h4>
                        <div class="college-majors-grid">
                            ${college.topMajors.map(major => `
                                <div class="college-major-item">${major}</div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="college-info-section">
                        <h4>Academic Excellence</h4>
                        <p>This institution offers strong academic programs with a ${college.acceptanceRate}% acceptance rate, requiring a minimum GPA of ${college.gpaRequirement}.</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render admissions tab
     */
    renderAdmissionsTab(college) {
        return `
            <div class="college-admissions">
                <div class="college-admissions-requirements">
                    <h4>Admission Requirements</h4>
                    <div class="college-requirements-grid">
                        <div class="college-requirement-item">
                            <div class="college-requirement-label">Minimum GPA</div>
                            <div class="college-requirement-value">${college.gpaRequirement}</div>
                        </div>
                        <div class="college-requirement-item">
                            <div class="college-requirement-label">SAT Range</div>
                            <div class="college-requirement-value">${college.satRange.min}-${college.satRange.max}</div>
                        </div>
                        <div class="college-requirement-item">
                            <div class="college-requirement-label">Institution Type</div>
                            <div class="college-requirement-value">${college.type}</div>
                        </div>
                        <div class="college-requirement-item">
                            <div class="college-requirement-label">Location</div>
                            <div class="college-requirement-value">${college.state}</div>
                        </div>
                    </div>
                </div>
                
                <div class="college-admissions-stats">
                    <h4>Admission Statistics</h4>
                    <div class="college-stats-grid">
                        <div class="college-stat-item">
                            <div class="college-stat-value">${college.acceptanceRate}%</div>
                            <div class="college-stat-label">Acceptance Rate</div>
                        </div>
                        <div class="college-stat-item">
                            <div class="college-stat-value">${college.gpaRequirement}</div>
                            <div class="college-stat-label">Required GPA</div>
                        </div>
                        <div class="college-stat-item">
                            <div class="college-stat-value">${college.satRange.min}</div>
                            <div class="college-stat-label">Min SAT Score</div>
                        </div>
                        <div class="college-stat-item">
                            <div class="college-stat-value">${college.satRange.max}</div>
                            <div class="college-stat-label">Max SAT Score</div>
                        </div>
                    </div>
                </div>
                
                <div class="college-admissions-tips">
                    <h4>Application Tips</h4>
                    <div class="college-tips-list">
                        <div class="college-tip-item">
                            <i class="fas fa-lightbulb"></i>
                            <span>Aim for SAT scores within the ${college.satRange.min}-${college.satRange.max} range</span>
                        </div>
                        <div class="college-tip-item">
                            <i class="fas fa-chart-line"></i>
                            <span>Maintain a GPA of ${college.gpaRequirement} or higher</span>
                        </div>
                        <div class="college-tip-item">
                            <i class="fas fa-clock"></i>
                            <span>Apply early to improve your chances (acceptance rate: ${college.acceptanceRate}%)</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render financial tab
     */
    renderFinancialTab(college) {
        return `
            <div class="college-financial">
                <div class="college-financial-costs">
                    <h4>Cost of Attendance</h4>
                    <div class="college-costs-breakdown">
                        <div class="college-cost-item total-cost">
                            <div class="college-cost-label">Annual Tuition</div>
                            <div class="college-cost-value">$${this.formatNumber(college.tuition)}</div>
                        </div>
                    </div>
                </div>
                
                <div class="college-financial-info">
                    <h4>Financial Information</h4>
                    <p>The annual tuition for ${college.name} is $${this.formatNumber(college.tuition)}. This is a ${college.type.toLowerCase()} institution located in ${college.state}.</p>
                    <p>Additional costs such as room, board, books, and personal expenses are not included in this tuition figure. Contact the institution directly for comprehensive cost information.</p>
                </div>
                
                <div class="college-financial-calculator">
                    <h4>Cost Planning</h4>
                    <p>Consider this tuition cost when planning your college budget. Remember to factor in additional expenses and potential financial aid opportunities.</p>
                </div>
            </div>
        `;
    }

    /**
     * Render campus tab
     */
    renderCampusTab(college) {
        return `
            <div class="college-campus">
                <div class="college-campus-info">
                    <div class="college-info-section">
                        <h4>Campus Overview</h4>
                        <div class="college-campus-stats">
                            <div class="college-campus-stat">
                                <div class="college-campus-stat-label">Institution Type</div>
                                <div class="college-campus-stat-value">${college.type}</div>
                            </div>
                            <div class="college-campus-stat">
                                <div class="college-campus-stat-label">Location</div>
                                <div class="college-campus-stat-value">${college.state}</div>
                            </div>
                            <div class="college-campus-stat">
                                <div class="college-campus-stat-label">Acceptance Rate</div>
                                <div class="college-campus-stat-value">${college.acceptanceRate}%</div>
                            </div>
                            <div class="college-campus-stat">
                                <div class="college-campus-stat-label">GPA Requirement</div>
                                <div class="college-campus-stat-value">${college.gpaRequirement}</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="college-info-section">
                        <h4>Academic Programs</h4>
                        <p>${college.name} offers strong programs in the following areas:</p>
                        <div class="college-majors-grid">
                            ${college.topMajors.map(major => `
                                <div class="college-major-item">${major}</div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="college-info-section">
                        <h4>Campus Life</h4>
                        <p>As a ${college.type.toLowerCase()} institution in ${college.state}, ${college.name} provides a comprehensive college experience with various academic and extracurricular opportunities.</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render careers tab
     */
    renderCareersTab(college) {
        return `
            <div class="college-careers">
                <div class="college-careers-info">
                    <div class="college-info-section">
                        <h4>Career Preparation</h4>
                        <p>${college.name} prepares students for successful careers through its strong academic programs in:</p>
                        <div class="college-majors-grid">
                            ${college.topMajors.map(major => `
                                <div class="college-major-item">${major}</div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="college-info-section">
                        <h4>Academic Excellence</h4>
                        <p>With a ${college.acceptanceRate}% acceptance rate and a minimum GPA requirement of ${college.gpaRequirement}, ${college.name} maintains high academic standards that prepare graduates for competitive career opportunities.</p>
                    </div>
                    
                    <div class="college-info-section">
                        <h4>Career Services</h4>
                        <p>Students benefit from comprehensive career services including career counseling, internship opportunities, job placement assistance, and networking events with alumni and industry professionals.</p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Update results display
     */
    updateResults() {
        const resultsContainer = Utils.select('#college-results');
        const resultsCount = Utils.select('.results-count');
        
        if (resultsContainer) {
            resultsContainer.innerHTML = this.renderCollegeResults();
        }
        
        if (resultsCount) {
            const count = this.filteredColleges.length;
            const collegeText = count === 1 ? 'college' : 'colleges';
            resultsCount.textContent = `${count} ${collegeText} found`;
        }
    }

    /**
     * Update view controls
     */
    updateViewControls() {
        Utils.selectAll('.view-btn').forEach(btn => {
            Utils.removeClass(btn, 'active');
        });
        Utils.addClass(Utils.select(`[data-view="${this.currentView}"]`), 'active');
    }

    /**
     * Update comparison controls
     */
    updateComparisonControls() {
        const toggleBtn = Utils.select('#toggle-comparison');
        if (toggleBtn) {
            toggleBtn.innerHTML = `
                <i class="fas fa-balance-scale"></i>
                Compare (${this.selectedColleges.size})
            `;
            
            if (this.comparisonMode) {
                Utils.addClass(toggleBtn, 'active');
            } else {
                Utils.removeClass(toggleBtn, 'active');
            }
        }
    }

    /**
     * Update comparison panel
     */
    updateComparisonPanel() {
        const panel = Utils.select('#comparison-panel');
        if (panel) {
            panel.innerHTML = this.renderComparisonPanel();
            
            if (this.comparisonMode && this.selectedColleges.size > 0) {
                Utils.addClass(panel, 'active');
            } else {
                Utils.removeClass(panel, 'active');
            }
        }
    }

    /**
     * Update search clear button
     */
    updateSearchClearButton() {
        const clearBtn = Utils.select('#clear-search');
        if (clearBtn) {
            clearBtn.style.display = this.searchQuery ? 'block' : 'none';
        }
    }

    /**
     * Update database stats
     */
    updateDatabaseStats() {
        const bookmarkedStat = Utils.select('.database-stat:nth-child(2) .database-stat-number');
        const applicationStat = Utils.select('.database-stat:nth-child(3) .database-stat-number');
        
        if (bookmarkedStat) {
            bookmarkedStat.textContent = this.bookmarkedColleges.size;
        }
        
        if (applicationStat) {
            applicationStat.textContent = this.applicationList.size;
        }
    }

    /**
     * Update college selection UI
     */
    updateCollegeSelectionUI(collegeId) {
        const collegeCard = Utils.select(`[data-college-id="${collegeId}"]`);
        if (collegeCard) {
            if (this.selectedColleges.has(collegeId)) {
                Utils.addClass(collegeCard, 'selected');
            } else {
                Utils.removeClass(collegeCard, 'selected');
            }
        }
    }

    /**
     * Update bookmark UI
     */
    updateBookmarkUI(collegeId) {
        const bookmarkBtn = Utils.select(`[data-college-id="${collegeId}"] .college-bookmark-btn`);
        if (bookmarkBtn) {
            if (this.bookmarkedColleges.has(collegeId)) {
                Utils.addClass(bookmarkBtn, 'bookmarked');
            } else {
                Utils.removeClass(bookmarkBtn, 'bookmarked');
            }
        }
    }

    /**
     * Update application list UI
     */
    updateApplicationListUI(collegeId) {
        const actionBtn = Utils.select(`[data-college-id="${collegeId}"] .college-action-btn-primary`);
        if (actionBtn) {
            const isInList = this.applicationList.has(collegeId);
            actionBtn.innerHTML = `
                <i class="fas ${isInList ? 'fa-check' : 'fa-plus'}"></i>
                ${isInList ? 'Added' : 'Add to List'}
            `;
            
            if (isInList) {
                Utils.addClass(actionBtn, 'added');
            } else {
                Utils.removeClass(actionBtn, 'added');
            }
        }
    }

    /**
     * Save bookmarks to storage
     */
    saveBookmarks() {
        try {
            StorageUtils.setLocal('college_bookmarks', Array.from(this.bookmarkedColleges));
        } catch (error) {
            console.warn('Failed to save bookmarks:', error);
            this.showNotification('Failed to save bookmark', 'error', 3000);
        }
    }

    /**
     * Save application list to storage
     */
    saveApplicationList() {
        try {
            StorageUtils.setLocal('application_list', Array.from(this.applicationList));
        } catch (error) {
            console.warn('Failed to save application list:', error);
            this.showNotification('Failed to save to application list', 'error', 3000);
        }
    }

    /**
     * Export results
     */
    exportResults() {
        const data = this.filteredColleges.map(college => ({
            name: college.name,
            state: college.state,
            type: college.type,
            acceptanceRate: college.acceptanceRate,
            satRange: `${college.satRange.min}-${college.satRange.max}`,
            tuition: college.tuition,
            gpaRequirement: college.gpaRequirement,
            topMajors: college.topMajors.join(', ')
        }));

        this.downloadCSV(data, 'college-search-results.csv');
        this.showNotification('Results exported successfully', 'success', 3000);
    }

    /**
     * Export comparison
     */
    exportComparison() {
        const selectedCollegeData = Array.from(this.selectedColleges)
            .map(id => this.colleges.find(c => c.id === id))
            .filter(Boolean);

        if (selectedCollegeData.length === 0) {
            this.showNotification('No colleges selected for comparison', 'warning', 3000);
            return;
        }

        this.downloadCSV(selectedCollegeData, 'college-comparison.csv');
        this.showNotification('Comparison exported successfully', 'success', 3000);
    }

    /**
     * Download CSV file
     */
    downloadCSV(data, filename) {
        if (data.length === 0) return;

        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        window.URL.revokeObjectURL(url);
    }

    /**
     * Handle planning tool actions
     */
    handlePlanningToolAction(action) {
        switch (action) {
            case 'application-tracker':
                this.openApplicationTracker();
                break;
            case 'cost-calculator':
                this.openCostCalculator();
                break;
            case 'admission-chances':
                this.openAdmissionChances();
                break;
            case 'college-list-builder':
                this.openCollegeListBuilder();
                break;
            default:
                console.warn('Unknown planning tool action:', action);
        }
    }

    /**
     * Open planning tools
     */
    openApplicationTracker() {
        this.showNotification('Application Tracker coming soon!', 'info', 3000);
    }

    openCostCalculator(collegeId = null) {
        this.showNotification('Cost Calculator coming soon!', 'info', 3000);
    }

    openAdmissionChances() {
        this.showNotification('Admission Chances Calculator coming soon!', 'info', 3000);
    }

    openCollegeListBuilder() {
        this.showNotification('College List Builder coming soon!', 'info', 3000);
    }

    /**
     * Show notification with fallback
     */
    showNotification(message, type = 'info', duration = 3000) {
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type, duration);
        } else if (typeof window.buildMeUpApp?.showNotification === 'function') {
            window.buildMeUpApp.showNotification(message, type, duration);
        } else {
            // Fallback to console log if notification system not available
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }

    /**
     * Format number with commas
     */
    formatNumber(num) {
        return num.toLocaleString();
    }

    /**
     * Get current filters
     */
    getCurrentFilters() {
        return { ...this.activeFilters };
    }

    /**
     * Get filtered colleges
     */
    getFilteredColleges() {
        return [...this.filteredColleges];
    }

    /**
     * Get selected colleges
     */
    getSelectedColleges() {
        return Array.from(this.selectedColleges);
    }

    /**
     * Get bookmarked colleges
     */
    getBookmarkedColleges() {
        return Array.from(this.bookmarkedColleges);
    }

    /**
     * Get application list
     */
    getApplicationList() {
        return Array.from(this.applicationList);
    }

    /**
     * Switch modal tab
     */
    switchModalTab(modal, tabName) {
        // Remove active class from all tabs and panels
        modal.querySelectorAll('.college-details-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        modal.querySelectorAll('.college-details-tab-panel').forEach(panel => {
            panel.classList.remove('active');
        });

        // Add active class to selected tab and panel
        const selectedTab = modal.querySelector(`[data-tab="${tabName}"]`);
        const selectedPanel = modal.querySelector(`[data-panel="${tabName}"]`);
        
        if (selectedTab) selectedTab.classList.add('active');
        if (selectedPanel) selectedPanel.classList.add('active');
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
                
                // Initialize college database if navigating to that section
                if (section === 'college-database') {
                    setTimeout(() => {
                        if (!window.collegeDatabaseManager) {
                            window.collegeDatabaseManager = new CollegeDatabaseManager();
                            console.log('College Database Manager initialized');
                        }
                    }, 100);
                }
            };
            
            // Check if we're already on college database section
            if (window.navigationManager.getCurrentSection() === 'college-database') {
                window.collegeDatabaseManager = new CollegeDatabaseManager();
                console.log('College Database Manager initialized on load');
            }
        }
    }, 200);
});