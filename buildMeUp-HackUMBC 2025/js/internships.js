/**
 * Build Me Up - Internships JavaScript
 * Interactive functionality for the internships section with advanced filtering and application tracking
 */

class InternshipsManager {
    constructor() {
        this.currentTab = 'overview';
        this.bookmarkedInternships = new Set();
        this.applicationTracker = new Map();
        this.filters = {
            field: 'all',
            location: 'all',
            duration: 'all',
            compensation: 'all',
            companySize: 'all',
            experienceLevel: 'all',
            deadline: 'all',
            workEnvironment: 'all'
        };
        this.sortBy = 'deadline';
        this.sortOrder = 'asc';
        this.searchQuery = '';
        this.init();
    }

    /**
     * Initialize the internships system
     */
    init() {
        this.loadBookmarkedInternships();
        this.loadApplicationTracker();
        this.renderContent();
        this.bindEvents();
        console.log('Internships system initialized');
    }

    /**
     * Render the main internships content
     */
    renderContent() {
        const container = Utils.select('#internships .container');
        if (!container) return;

        container.innerHTML = `
            <div class="internships-container">
                <div class="breadcrumb">
                    <a href="#home">Home</a> > <span>Internships</span>
                </div>
                
                <h2 class="page-title">Internships</h2>
                <p class="page-description">Discover valuable internship opportunities to gain real-world experience and build your career.</p>
                
                <!-- Navigation Tabs -->
                <div class="internships-nav-tabs">
                    <button class="internships-nav-tab active" data-tab="overview">
                        <i class="fas fa-info-circle"></i> Why Internships
                    </button>
                    <button class="internships-nav-tab" data-tab="types">
                        <i class="fas fa-list"></i> Types of Internships
                    </button>
                    <button class="internships-nav-tab" data-tab="application-guide">
                        <i class="fas fa-file-alt"></i> Application Guide
                    </button>
                    <button class="internships-nav-tab" data-tab="database">
                        <i class="fas fa-database"></i> Internship Database
                    </button>
                    <button class="internships-nav-tab" data-tab="tracker">
                        <i class="fas fa-tasks"></i> Application Tracker
                    </button>
                    <button class="internships-nav-tab" data-tab="success-stories">
                        <i class="fas fa-star"></i> Success Stories
                    </button>
                </div>

                <!-- Content Panels -->
                <div id="overview-panel" class="internships-content-panel active">
                    ${this.renderOverviewPanel()}
                </div>
                
                <div id="types-panel" class="internships-content-panel">
                    ${this.renderTypesPanel()}
                </div>
                
                <div id="application-guide-panel" class="internships-content-panel">
                    ${this.renderApplicationGuidePanel()}
                </div>
                
                <div id="database-panel" class="internships-content-panel">
                    ${this.renderDatabasePanel()}
                </div>
                
                <div id="tracker-panel" class="internships-content-panel">
                    ${this.renderTrackerPanel()}
                </div>
                
                <div id="success-stories-panel" class="internships-content-panel">
                    ${this.renderSuccessStoriesPanel()}
                </div>
            </div>
        `;
    }

    /**
     * Render the overview panel
     */
    renderOverviewPanel() {
        try {
            const overview = InternshipsData?.overview;
            if (!overview) {
                return '<div class="content-placeholder"><p>Overview data not available</p></div>';
            }
            
            return `
                <div class="internships-overview">
                    <div class="overview-header">
                        <h3 class="overview-title">${overview.title}</h3>
                        <p class="overview-description">${overview.description}</p>
                    </div>
                    
                    <!-- Statistics Section -->
                    <div class="internships-stats">
                        <h4 class="stats-title">Internship Impact Statistics</h4>
                        <div class="stats-grid">
                            ${overview.statistics.map(stat => `
                                <div class="stat-card">
                                    <div class="stat-number">${stat.stat}</div>
                                    <div class="stat-description">${stat.description}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Benefits Section -->
                    <div class="benefits-section">
                        <h4 class="benefits-title">Why Internships Are Essential</h4>
                        <div class="benefits-grid">
                            ${overview.benefits.map(benefit => `
                                <div class="benefit-card">
                                    <div class="benefit-header">
                                        <div class="benefit-icon">
                                            <i class="${benefit.icon}"></i>
                                        </div>
                                        <h5 class="benefit-category">${benefit.category}</h5>
                                    </div>
                                    <ul class="benefit-list">
                                        ${benefit.benefits.map(item => `
                                            <li class="benefit-item">
                                                <i class="fas fa-check-circle"></i>
                                                ${item}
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
            console.error('Error rendering overview panel:', error);
            return '<div class="content-placeholder"><p>Error loading overview content</p></div>';
        }
    }

    /**
     * Render the types panel
     */
    renderTypesPanel() {
        try {
            const types = InternshipsData?.types;
            if (!types) {
                return '<div class="content-placeholder"><p>Types data not available</p></div>';
            }
            
            return `
                <div class="types-section">
                    <div class="types-header">
                        <h3 class="types-title">${types.title}</h3>
                        <p class="types-description">${types.description}</p>
                    </div>
                    
                    <div class="types-content">
                        ${types.categories.map(category => `
                            <div class="type-category">
                                <div class="category-header">
                                    <h4 class="category-title">${category.type}</h4>
                                    <p class="category-description">${category.description}</p>
                                </div>
                                
                                <div class="category-details">
                                    ${category.details.map(detail => `
                                        <div class="detail-card">
                                            <div class="detail-header">
                                                <h5 class="detail-subtype">${detail.subtype}</h5>
                                            </div>
                                            
                                            <div class="detail-content">
                                                <div class="detail-section">
                                                    <h6 class="detail-section-title">Characteristics</h6>
                                                    <ul class="detail-list">
                                                        ${detail.characteristics.map(char => `
                                                            <li class="detail-item">
                                                                <i class="fas fa-arrow-right"></i>
                                                                ${char}
                                                            </li>
                                                        `).join('')}
                                                    </ul>
                                                </div>
                                                
                                                ${detail.advantages ? `
                                                    <div class="detail-section">
                                                        <h6 class="detail-section-title">Advantages</h6>
                                                        <ul class="detail-list">
                                                            ${detail.advantages.map(adv => `
                                                                <li class="detail-item">
                                                                    <i class="fas fa-plus-circle"></i>
                                                                    ${adv}
                                                                </li>
                                                            `).join('')}
                                                        </ul>
                                                    </div>
                                                ` : ''}
                                                
                                                ${detail.legalConsiderations ? `
                                                    <div class="detail-section">
                                                        <h6 class="detail-section-title">Legal Considerations</h6>
                                                        <ul class="detail-list">
                                                            ${detail.legalConsiderations.map(legal => `
                                                                <li class="detail-item">
                                                                    <i class="fas fa-gavel"></i>
                                                                    ${legal}
                                                                </li>
                                                            `).join('')}
                                                        </ul>
                                                    </div>
                                                ` : ''}
                                                
                                                ${detail.skills ? `
                                                    <div class="detail-section">
                                                        <h6 class="detail-section-title">Required Skills</h6>
                                                        <ul class="detail-list">
                                                            ${detail.skills.map(skill => `
                                                                <li class="detail-item">
                                                                    <i class="fas fa-cog"></i>
                                                                    ${skill}
                                                                </li>
                                                            `).join('')}
                                                        </ul>
                                                    </div>
                                                ` : ''}
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } catch (error) {
            console.error('Error rendering types panel:', error);
            return '<div class="content-placeholder"><p>Error loading types content</p></div>';
        }
    }

    /**
     * Render the application guide panel
     */
    renderApplicationGuidePanel() {
        try {
            const guide = InternshipsData?.applicationGuide;
            if (!guide) {
                return '<div class="content-placeholder"><p>Application guide data not available</p></div>';
            }
            
            return `
                <div class="application-guide">
                    <div class="guide-header">
                        <h3 class="guide-title">${guide.title}</h3>
                        <p class="guide-description">${guide.description}</p>
                    </div>
                    
                    <!-- Search Strategies -->
                    <div class="guide-section">
                        <h4 class="guide-section-title">Search Strategies</h4>
                        <div class="strategies-grid">
                            ${guide.searchStrategies.map(strategy => `
                                <div class="strategy-card">
                                    <div class="strategy-header">
                                        <h5 class="strategy-title">${strategy.strategy}</h5>
                                        <p class="strategy-description">${strategy.description}</p>
                                    </div>
                                    
                                    ${strategy.platforms ? `
                                        <div class="platforms-section">
                                            ${strategy.platforms.map(platform => `
                                                <div class="platform-card">
                                                    <h6 class="platform-name">${platform.name}</h6>
                                                    <div class="platform-features">
                                                        <strong>Features:</strong>
                                                        <ul class="feature-list">
                                                            ${platform.features.map(feature => `
                                                                <li>${feature}</li>
                                                            `).join('')}
                                                        </ul>
                                                    </div>
                                                    <div class="platform-tips">
                                                        <strong>Tips:</strong>
                                                        <ul class="tip-list">
                                                            ${platform.tips.map(tip => `
                                                                <li>${tip}</li>
                                                            `).join('')}
                                                        </ul>
                                                    </div>
                                                </div>
                                            `).join('')}
                                        </div>
                                    ` : ''}
                                    
                                    ${strategy.approach ? `
                                        <div class="approach-section">
                                            <strong>Approach:</strong>
                                            <ul class="approach-list">
                                                ${strategy.approach.map(item => `
                                                    <li>${item}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                    
                                    ${strategy.methods ? `
                                        <div class="methods-section">
                                            <strong>Methods:</strong>
                                            <ul class="methods-list">
                                                ${strategy.methods.map(method => `
                                                    <li>${method}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Application Timeline -->
                    <div class="guide-section">
                        <h4 class="guide-section-title">${guide.applicationTimeline.title}</h4>
                        <div class="timeline-container">
                            ${guide.applicationTimeline.phases.map((phase, index) => `
                                <div class="timeline-phase">
                                    <div class="timeline-phase-number">${index + 1}</div>
                                    <div class="timeline-phase-content">
                                        <h5 class="timeline-phase-title">${phase.phase}</h5>
                                        <div class="timeline-phase-timeframe">${phase.timeframe}</div>
                                        <ul class="timeline-tasks">
                                            ${phase.tasks.map(task => `
                                                <li class="timeline-task">
                                                    <i class="fas fa-check-circle"></i>
                                                    ${task}
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Application Materials -->
                    <div class="guide-section">
                        <h4 class="guide-section-title">Application Materials</h4>
                        <div class="materials-grid">
                            ${guide.applicationMaterials.map(material => `
                                <div class="material-card">
                                    <div class="material-header">
                                        <h5 class="material-title">${material.material}</h5>
                                        <p class="material-description">${material.description}</p>
                                    </div>
                                    
                                    ${material.sections ? `
                                        <div class="material-sections">
                                            <strong>Key Sections:</strong>
                                            <ul class="sections-list">
                                                ${material.sections.map(section => `
                                                    <li>${section}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                    
                                    ${material.structure ? `
                                        <div class="material-structure">
                                            <strong>Structure:</strong>
                                            <ul class="structure-list">
                                                ${material.structure.map(item => `
                                                    <li>${item}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                    
                                    ${material.types ? `
                                        <div class="material-types">
                                            <strong>Types:</strong>
                                            <ul class="types-list">
                                                ${material.types.map(type => `
                                                    <li>${type}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                    
                                    <div class="material-tips">
                                        <strong>Tips:</strong>
                                        <ul class="tips-list">
                                            ${material.tips.map(tip => `
                                                <li>
                                                    <i class="fas fa-lightbulb"></i>
                                                    ${tip}
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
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
     * Render the database panel
     */
    renderDatabasePanel() {
        return `
            <div class="database-container">
                <div class="database-header">
                    <h3 class="database-title">Internship Database</h3>
                    <p class="database-description">Search and filter through our comprehensive database of internship opportunities.</p>
                </div>
                
                <!-- Search and Filter Controls -->
                <div class="search-filter-container">
                    <div class="search-section">
                        <div class="search-input-container">
                            <input type="text" id="internship-search" class="search-input" placeholder="Search internships by company, title, or keywords...">
                            <button class="search-btn" onclick="internshipsManager.performSearch()">
                                <i class="fas fa-search"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class="filters-section">
                        <div class="filters-grid">
                            <div class="filter-group">
                                <label class="filter-label">Field/Major</label>
                                <select class="filter-select" id="field-filter">
                                    <option value="all">All Fields</option>
                                    <option value="Technology">Technology/STEM</option>
                                    <option value="Business">Business/Finance</option>
                                    <option value="Healthcare">Healthcare/Medicine</option>
                                    <option value="Government">Government/Public Service</option>
                                    <option value="Media">Media/Communications</option>
                                    <option value="Education">Education</option>
                                    <option value="Arts">Arts/Creative</option>
                                    <option value="Environmental">Environmental/Sustainability</option>
                                    <option value="Legal">Legal</option>
                                    <option value="Nonprofit">Nonprofit/Social Work</option>
                                </select>
                            </div>
                            
                            <div class="filter-group">
                                <label class="filter-label">Location</label>
                                <select class="filter-select" id="location-filter">
                                    <option value="all">All Locations</option>
                                    <option value="California">California</option>
                                    <option value="New York">New York</option>
                                    <option value="Washington">Washington DC</option>
                                    <option value="Texas">Texas</option>
                                    <option value="Massachusetts">Massachusetts</option>
                                    <option value="Remote">Remote</option>
                                    <option value="Multiple">Multiple Locations</option>
                                </select>
                            </div>
                            
                            <div class="filter-group">
                                <label class="filter-label">Duration</label>
                                <select class="filter-select" id="duration-filter">
                                    <option value="all">All Durations</option>
                                    <option value="Summer">Summer (10-12 weeks)</option>
                                    <option value="Semester">Semester (15-16 weeks)</option>
                                    <option value="Academic Year">Academic Year</option>
                                    <option value="Flexible">Flexible</option>
                                </select>
                            </div>
                            
                            <div class="filter-group">
                                <label class="filter-label">Compensation</label>
                                <select class="filter-select" id="compensation-filter">
                                    <option value="all">All Types</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Unpaid">Unpaid</option>
                                    <option value="Academic Credit">Academic Credit</option>
                                    <option value="Stipend">Stipend</option>
                                </select>
                            </div>
                            
                            <div class="filter-group">
                                <label class="filter-label">Company Size</label>
                                <select class="filter-select" id="company-size-filter">
                                    <option value="all">All Sizes</option>
                                    <option value="Large Corporation">Large Corporation</option>
                                    <option value="Medium">Mid-size Company</option>
                                    <option value="Startup">Startup</option>
                                    <option value="Government">Government Agency</option>
                                    <option value="Nonprofit">Nonprofit Organization</option>
                                </select>
                            </div>
                            
                            <div class="filter-group">
                                <label class="filter-label">Work Environment</label>
                                <select class="filter-select" id="work-environment-filter">
                                    <option value="all">All Environments</option>
                                    <option value="false">In-Person</option>
                                    <option value="true">Remote</option>
                                    <option value="Hybrid">Hybrid</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="filter-actions">
                            <button class="filter-btn clear-btn" onclick="internshipsManager.clearFilters()">
                                <i class="fas fa-times"></i> Clear Filters
                            </button>
                            <button class="filter-btn apply-btn" onclick="internshipsManager.applyFilters()">
                                <i class="fas fa-filter"></i> Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Sort Controls -->
                <div class="sort-container">
                    <div class="sort-controls">
                        <label class="sort-label">Sort by:</label>
                        <select class="sort-select" id="sort-by">
                            <option value="deadline">Application Deadline</option>
                            <option value="company">Company Name</option>
                            <option value="title">Job Title</option>
                            <option value="location">Location</option>
                            <option value="compensation">Compensation</option>
                        </select>
                        <button class="sort-order-btn" id="sort-order" onclick="internshipsManager.toggleSortOrder()">
                            <i class="fas fa-sort-amount-down"></i>
                        </button>
                    </div>
                    
                    <div class="results-info">
                        <span id="results-count">Loading internships...</span>
                    </div>
                </div>
                
                <!-- Internship Results -->
                <div id="internship-results" class="internships-grid">
                    ${this.renderInternshipCards()}
                </div>
            </div>
        `;
    }

    /**
     * Render internship cards
     */
    renderInternshipCards() {
        const internships = this.getFilteredInternships();
        
        if (internships.length === 0) {
            return `
                <div class="no-results">
                    <div class="no-results-icon">
                        <i class="fas fa-search"></i>
                    </div>
                    <h4 class="no-results-title">No internships found</h4>
                    <p class="no-results-description">Try adjusting your search criteria or filters to find more opportunities.</p>
                </div>
            `;
        }
        
        return internships.map(internship => `
            <div class="internship-card" data-internship-id="${internship.id}">
                <div class="internship-card-header">
                    <div class="internship-basic-info">
                        <h4 class="internship-title">${internship.title}</h4>
                        <div class="internship-company">${internship.company}</div>
                        <div class="internship-location">
                            <i class="fas fa-map-marker-alt"></i>
                            ${internship.location}
                            ${internship.remote ? '<span class="remote-badge">Remote</span>' : ''}
                        </div>
                    </div>
                    <div class="internship-actions">
                        <button class="internship-bookmark ${this.bookmarkedInternships.has(internship.id) ? 'bookmarked' : ''}" 
                                onclick="internshipsManager.toggleBookmark('${internship.id}')">
                            <i class="fas fa-bookmark"></i>
                        </button>
                    </div>
                </div>
                
                <div class="internship-details">
                    <div class="internship-meta">
                        <div class="meta-item">
                            <span class="meta-label">Industry:</span>
                            <span class="meta-value">${internship.industry}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Duration:</span>
                            <span class="meta-value">${internship.duration}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Compensation:</span>
                            <span class="meta-value compensation-${internship.compensation.toLowerCase()}">
                                ${internship.compensation}
                                ${internship.salaryRange ? ` (${internship.salaryRange})` : ''}
                            </span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Deadline:</span>
                            <span class="meta-value deadline ${this.getDeadlineUrgency(internship.applicationDeadline)}">
                                ${internship.applicationDeadline}
                            </span>
                        </div>
                    </div>
                    
                    <div class="internship-description">
                        <p>${internship.description}</p>
                    </div>
                    
                    <div class="internship-tags">
                        ${internship.tags.map(tag => `
                            <span class="internship-tag">${tag}</span>
                        `).join('')}
                    </div>
                </div>
                
                <div class="internship-card-footer">
                    <button class="internship-btn secondary" onclick="internshipsManager.viewInternshipDetails('${internship.id}')">
                        View Details
                    </button>
                    <button class="internship-btn primary" onclick="internshipsManager.addToTracker('${internship.id}')">
                        Add to Tracker
                    </button>
                </div>
            </div>
        `).join('');
    }

    /**
     * Get filtered internships based on current filters and search
     */
    getFilteredInternships() {
        try {
            let internships = InternshipsData?.database?.opportunities || [];
            
            // Apply search filter
            if (this.searchQuery) {
                const query = this.searchQuery.toLowerCase();
                internships = internships.filter(internship => 
                    internship.title.toLowerCase().includes(query) ||
                    internship.company.toLowerCase().includes(query) ||
                    internship.description.toLowerCase().includes(query) ||
                    internship.tags.some(tag => tag.toLowerCase().includes(query))
                );
            }
            
            // Apply filters
            if (this.filters.field !== 'all') {
                internships = internships.filter(internship => 
                    internship.industry.includes(this.filters.field) ||
                    internship.field.includes(this.filters.field)
                );
            }
            
            if (this.filters.location !== 'all') {
                internships = internships.filter(internship => 
                    internship.location.includes(this.filters.location) ||
                    (this.filters.location === 'Remote' && internship.remote) ||
                    (this.filters.location === 'Multiple' && internship.location.includes('Multiple'))
                );
            }
            
            if (this.filters.duration !== 'all') {
                internships = internships.filter(internship => 
                    internship.type === this.filters.duration ||
                    internship.duration.includes(this.filters.duration)
                );
            }
            
            if (this.filters.compensation !== 'all') {
                internships = internships.filter(internship => 
                    internship.compensation === this.filters.compensation
                );
            }
            
            if (this.filters.companySize !== 'all') {
                internships = internships.filter(internship => 
                    internship.companySize === this.filters.companySize
                );
            }
            
            if (this.filters.workEnvironment !== 'all') {
                if (this.filters.workEnvironment === 'true') {
                    internships = internships.filter(internship => internship.remote === true);
                } else if (this.filters.workEnvironment === 'false') {
                    internships = internships.filter(internship => internship.remote === false);
                } else {
                    internships = internships.filter(internship => 
                        internship.remote === this.filters.workEnvironment
                    );
                }
            }
            
            // Sort internships
            internships.sort((a, b) => {
                let aValue, bValue;
                
                switch (this.sortBy) {
                    case 'deadline':
                        aValue = new Date(a.applicationDeadline + ', 2024');
                        bValue = new Date(b.applicationDeadline + ', 2024');
                        break;
                    case 'company':
                        aValue = a.company.toLowerCase();
                        bValue = b.company.toLowerCase();
                        break;
                    case 'title':
                        aValue = a.title.toLowerCase();
                        bValue = b.title.toLowerCase();
                        break;
                    case 'location':
                        aValue = a.location.toLowerCase();
                        bValue = b.location.toLowerCase();
                        break;
                    case 'compensation':
                        aValue = a.compensation.toLowerCase();
                        bValue = b.compensation.toLowerCase();
                        break;
                    default:
                        aValue = a.company.toLowerCase();
                        bValue = b.company.toLowerCase();
                }
                
                if (this.sortOrder === 'asc') {
                    return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
                } else {
                    return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
                }
            });
            
            return internships;
        } catch (error) {
            console.error('Error filtering internships:', error);
            return [];
        }
    }

    /**
     * Render the tracker panel
     */
    renderTrackerPanel() {
        const trackedApplications = Array.from(this.applicationTracker.values());
        
        return `
            <div class="tracker-container">
                <div class="tracker-header">
                    <h3 class="tracker-title">Application Tracker</h3>
                    <p class="tracker-description">Keep track of your internship applications and deadlines.</p>
                </div>
                
                <div class="tracker-stats">
                    <div class="tracker-stat-card">
                        <div class="stat-number">${trackedApplications.length}</div>
                        <div class="stat-label">Total Applications</div>
                    </div>
                    <div class="tracker-stat-card">
                        <div class="stat-number">${trackedApplications.filter(app => app.status === 'Applied').length}</div>
                        <div class="stat-label">Submitted</div>
                    </div>
                    <div class="tracker-stat-card">
                        <div class="stat-number">${trackedApplications.filter(app => app.status === 'Interview Scheduled').length}</div>
                        <div class="stat-label">Interviews</div>
                    </div>
                    <div class="tracker-stat-card">
                        <div class="stat-number">${trackedApplications.filter(app => app.status === 'Offer Received').length}</div>
                        <div class="stat-label">Offers</div>
                    </div>
                </div>
                
                ${trackedApplications.length === 0 ? `
                    <div class="empty-tracker">
                        <div class="empty-tracker-icon">
                            <i class="fas fa-clipboard-list"></i>
                        </div>
                        <h4 class="empty-tracker-title">No applications tracked yet</h4>
                        <p class="empty-tracker-description">Start tracking your internship applications by adding them from the database.</p>
                        <button class="empty-tracker-btn" onclick="internshipsManager.switchTab('database')">
                            Browse Internships
                        </button>
                    </div>
                ` : `
                    <div class="applications-list">
                        ${trackedApplications.map(app => `
                            <div class="application-card">
                                <div class="application-header">
                                    <div class="application-info">
                                        <h4 class="application-title">${app.title}</h4>
                                        <div class="application-company">${app.company}</div>
                                        <div class="application-deadline">Deadline: ${app.deadline}</div>
                                    </div>
                                    <div class="application-status">
                                        <select class="status-select" onchange="internshipsManager.updateApplicationStatus('${app.id}', this.value)">
                                            ${InternshipsData.applicationTracking.applicationStatuses.map(status => `
                                                <option value="${status.status}" ${app.status === status.status ? 'selected' : ''}>
                                                    ${status.status}
                                                </option>
                                            `).join('')}
                                        </select>
                                    </div>
                                </div>
                                
                                <div class="application-progress">
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: ${this.getApplicationProgress(app.status)}%"></div>
                                    </div>
                                </div>
                                
                                <div class="application-actions">
                                    <button class="application-btn" onclick="internshipsManager.viewApplicationDetails('${app.id}')">
                                        View Details
                                    </button>
                                    <button class="application-btn" onclick="internshipsManager.addApplicationNote('${app.id}')">
                                        Add Note
                                    </button>
                                    <button class="application-btn danger" onclick="internshipsManager.removeFromTracker('${app.id}')">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
        `;
    }

    /**
     * Render the success stories panel
     */
    renderSuccessStoriesPanel() {
        try {
            const stories = InternshipsData?.successStories;
            if (!stories) {
                return '<div class="content-placeholder"><p>Success stories data not available</p></div>';
            }
            
            return `
                <div class="success-stories">
                    <div class="stories-header">
                        <h3 class="stories-title">${stories.title}</h3>
                        <p class="stories-description">${stories.description}</p>
                    </div>
                    
                    <!-- Testimonials -->
                    <div class="testimonials-section">
                        <h4 class="testimonials-title">Student Success Stories</h4>
                        <div class="testimonials-grid">
                            ${stories.testimonials.map(testimonial => `
                                <div class="testimonial-card">
                                    <div class="testimonial-header">
                                        <div class="testimonial-avatar">
                                            <i class="fas fa-user-graduate"></i>
                                        </div>
                                        <div class="testimonial-info">
                                            <h5 class="testimonial-name">${testimonial.name}</h5>
                                            <div class="testimonial-school">${testimonial.school}</div>
                                            <div class="testimonial-major">${testimonial.major}</div>
                                        </div>
                                    </div>
                                    
                                    <div class="testimonial-internship">
                                        <strong>${testimonial.internship}</strong>
                                    </div>
                                    
                                    <div class="testimonial-story">
                                        <p>"${testimonial.story}"</p>
                                    </div>
                                    
                                    <div class="testimonial-tips">
                                        <h6 class="tips-title">Key Tips:</h6>
                                        <ul class="tips-list">
                                            ${testimonial.tips.map(tip => `
                                                <li class="tip-item">
                                                    <i class="fas fa-lightbulb"></i>
                                                    ${tip}
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                    
                                    <div class="testimonial-outcome">
                                        <strong>Outcome:</strong> ${testimonial.outcome}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- General Tips -->
                    <div class="general-tips-section">
                        <h4 class="tips-section-title">General Success Tips</h4>
                        <div class="tips-categories">
                            ${stories.generalTips.map(category => `
                                <div class="tips-category">
                                    <h5 class="category-title">${category.category}</h5>
                                    <ul class="category-tips">
                                        ${category.tips.map(tip => `
                                            <li class="category-tip">
                                                <i class="fas fa-check-circle"></i>
                                                ${tip}
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Common Challenges -->
                    <div class="challenges-section">
                        <h4 class="challenges-title">Common Challenges and Solutions</h4>
                        <div class="challenges-grid">
                            ${stories.commonChallenges.map(challenge => `
                                <div class="challenge-card">
                                    <div class="challenge-header">
                                        <h5 class="challenge-title">${challenge.challenge}</h5>
                                        <p class="challenge-description">${challenge.description}</p>
                                    </div>
                                    
                                    <div class="challenge-solutions">
                                        <h6 class="solutions-title">Solutions:</h6>
                                        <ul class="solutions-list">
                                            ${challenge.solutions.map(solution => `
                                                <li class="solution-item">
                                                    <i class="fas fa-arrow-right"></i>
                                                    ${solution}
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        } catch (error) {
            console.error('Error rendering success stories panel:', error);
            return '<div class="content-placeholder"><p>Error loading success stories content</p></div>';
        }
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
        }, '.internships-nav-tab');

        // Search functionality
        Utils.on('#internship-search', 'input', TimingUtils.debounce((e) => {
            this.searchQuery = e.target.value;
            this.updateResults();
        }, 300));

        // Filter controls
        Utils.on('#field-filter', 'change', (e) => {
            this.filters.field = e.target.value;
            this.updateResults();
        });

        Utils.on('#location-filter', 'change', (e) => {
            this.filters.location = e.target.value;
            this.updateResults();
        });

        Utils.on('#duration-filter', 'change', (e) => {
            this.filters.duration = e.target.value;
            this.updateResults();
        });

        Utils.on('#compensation-filter', 'change', (e) => {
            this.filters.compensation = e.target.value;
            this.updateResults();
        });

        Utils.on('#company-size-filter', 'change', (e) => {
            this.filters.companySize = e.target.value;
            this.updateResults();
        });

        Utils.on('#work-environment-filter', 'change', (e) => {
            this.filters.workEnvironment = e.target.value;
            this.updateResults();
        });

        // Sort controls
        Utils.on('#sort-by', 'change', (e) => {
            this.sortBy = e.target.value;
            this.updateResults();
        });

        // Breadcrumb navigation
        Utils.on(document, 'click', (e) => {
            e.preventDefault();
            const href = e.target.getAttribute('href');
            if (href && href.startsWith('#')) {
                const section = href.substring(1);
                window.navigateTo(section);
            }
        }, '.internships-container .breadcrumb a');
    }

    /**
     * Switch between tabs
     */
    switchTab(tabName) {
        // Update active tab
        Utils.selectAll('.internships-nav-tab').forEach(tab => {
            Utils.removeClass(tab, 'active');
        });
        Utils.addClass(Utils.select(`[data-tab="${tabName}"]`), 'active');

        // Update active panel
        Utils.selectAll('.internships-content-panel').forEach(panel => {
            Utils.removeClass(panel, 'active');
        });
        Utils.addClass(Utils.select(`#${tabName}-panel`), 'active');

        this.currentTab = tabName;

        // Update results count if on database tab
        if (tabName === 'database') {
            setTimeout(() => this.updateResultsCount(), 100);
        }

        // Track tab usage
        this.trackTabUsage(tabName);
    }

    /**
     * Perform search
     */
    performSearch() {
        const searchInput = Utils.select('#internship-search');
        if (searchInput) {
            this.searchQuery = searchInput.value;
            this.updateResults();
        }
    }

    /**
     * Clear all filters
     */
    clearFilters() {
        this.filters = {
            field: 'all',
            location: 'all',
            duration: 'all',
            compensation: 'all',
            companySize: 'all',
            experienceLevel: 'all',
            deadline: 'all',
            workEnvironment: 'all'
        };
        this.searchQuery = '';
        this.sortBy = 'deadline';
        this.sortOrder = 'asc';

        // Reset UI controls
        const searchInput = Utils.select('#internship-search');
        if (searchInput) searchInput.value = '';

        Utils.selectAll('.filter-select').forEach(select => {
            select.value = 'all';
        });

        const sortSelect = Utils.select('#sort-by');
        if (sortSelect) sortSelect.value = 'deadline';

        this.updateSortOrderIcon();
        this.updateResults();
    }

    /**
     * Apply filters
     */
    applyFilters() {
        this.updateResults();
        window.showNotification('Filters applied successfully', 'success', 3000);
    }

    /**
     * Toggle sort order
     */
    toggleSortOrder() {
        this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
        this.updateSortOrderIcon();
        this.updateResults();
    }

    /**
     * Update sort order icon
     */
    updateSortOrderIcon() {
        const sortOrderBtn = Utils.select('#sort-order');
        if (sortOrderBtn) {
            const icon = sortOrderBtn.querySelector('i');
            if (icon) {
                icon.className = this.sortOrder === 'asc' ? 'fas fa-sort-amount-down' : 'fas fa-sort-amount-up';
            }
        }
    }

    /**
     * Update results display
     */
    updateResults() {
        const resultsContainer = Utils.select('#internship-results');
        if (resultsContainer) {
            resultsContainer.innerHTML = this.renderInternshipCards();
        }
        this.updateResultsCount();
    }

    /**
     * Update results count
     */
    updateResultsCount() {
        const countElement = Utils.select('#results-count');
        if (countElement) {
            const count = this.getFilteredInternships().length;
            countElement.textContent = `${count} internship${count !== 1 ? 's' : ''} found`;
        }
    }

    /**
     * Toggle internship bookmark
     */
    toggleBookmark(internshipId) {
        if (this.bookmarkedInternships.has(internshipId)) {
            this.bookmarkedInternships.delete(internshipId);
        } else {
            this.bookmarkedInternships.add(internshipId);
        }
        
        this.saveBookmarkedInternships();
        this.updateBookmarkUI(internshipId);
        
        const action = this.bookmarkedInternships.has(internshipId) ? 'added to' : 'removed from';
        window.showNotification(`Internship ${action} bookmarks`, 'success', 3000);
    }

    /**
     * Update bookmark UI
     */
    updateBookmarkUI(internshipId) {
        const bookmarkBtn = Utils.select(`[data-internship-id="${internshipId}"] .internship-bookmark`);
        
        if (bookmarkBtn) {
            if (this.bookmarkedInternships.has(internshipId)) {
                Utils.addClass(bookmarkBtn, 'bookmarked');
            } else {
                Utils.removeClass(bookmarkBtn, 'bookmarked');
            }
        }
    }

    /**
     * View internship details
     */
    viewInternshipDetails(internshipId) {
        const internship = InternshipsData.database.opportunities.find(i => i.id === internshipId);
        if (!internship) return;

        const modalContent = `
            <div class="internship-details-modal">
                <div class="modal-header">
                    <h3>${internship.title}</h3>
                    <h4>${internship.company}</h4>
                </div>
                
                <div class="modal-content">
                    <div class="details-section">
                        <h5>Overview</h5>
                        <p>${internship.description}</p>
                    </div>
                    
                    <div class="details-section">
                        <h5>Requirements</h5>
                        <ul>
                            ${internship.requirements.map(req => `<li>${req}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="details-section">
                        <h5>Responsibilities</h5>
                        <ul>
                            ${internship.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="details-section">
                        <h5>Benefits</h5>
                        <ul>
                            ${internship.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="details-section">
                        <h5>Application Information</h5>
                        <p><strong>Deadline:</strong> ${internship.applicationDeadline}</p>
                        <p><strong>Process:</strong> ${internship.applicationProcess}</p>
                        <p><strong>Contact:</strong> ${internship.contactInfo}</p>
                    </div>
                </div>
            </div>
        `;

        this.showModal(`${internship.title} - ${internship.company}`, modalContent);
    }

    /**
     * Add internship to application tracker
     */
    addToTracker(internshipId) {
        const internship = InternshipsData.database.opportunities.find(i => i.id === internshipId);
        if (!internship) return;

        if (this.applicationTracker.has(internshipId)) {
            window.showNotification('Internship already in tracker', 'info', 3000);
            return;
        }

        const application = {
            id: internshipId,
            title: internship.title,
            company: internship.company,
            deadline: internship.applicationDeadline,
            status: 'Researching',
            dateAdded: new Date().toISOString(),
            notes: []
        };

        this.applicationTracker.set(internshipId, application);
        this.saveApplicationTracker();
        
        window.showNotification('Added to application tracker', 'success', 3000);
    }

    /**
     * Update application status
     */
    updateApplicationStatus(internshipId, newStatus) {
        const application = this.applicationTracker.get(internshipId);
        if (application) {
            application.status = newStatus;
            application.lastUpdated = new Date().toISOString();
            this.saveApplicationTracker();
            
            // Update progress bar
            const progressBar = Utils.select(`[data-internship-id="${internshipId}"] .progress-fill`);
            if (progressBar) {
                progressBar.style.width = `${this.getApplicationProgress(newStatus)}%`;
            }
            
            window.showNotification('Application status updated', 'success', 3000);
        }
    }

    /**
     * Get application progress percentage
     */
    getApplicationProgress(status) {
        const progressMap = {
            'Researching': 10,
            'Preparing': 25,
            'Applied': 50,
            'Under Review': 60,
            'Interview Scheduled': 75,
            'Offer Received': 90,
            'Accepted': 100,
            'Declined': 0,
            'Withdrawn': 0
        };
        return progressMap[status] || 0;
    }

    /**
     * Remove from application tracker
     */
    removeFromTracker(internshipId) {
        if (this.applicationTracker.has(internshipId)) {
            this.applicationTracker.delete(internshipId);
            this.saveApplicationTracker();
            
            // Re-render tracker panel if currently active
            if (this.currentTab === 'tracker') {
                const trackerPanel = Utils.select('#tracker-panel');
                if (trackerPanel) {
                    trackerPanel.innerHTML = this.renderTrackerPanel();
                }
            }
            
            window.showNotification('Removed from application tracker', 'success', 3000);
        }
    }

    /**
     * Get deadline urgency class
     */
    getDeadlineUrgency(deadline) {
        try {
            const now = new Date();
            const deadlineDate = new Date(deadline + ', ' + now.getFullYear());
            const daysUntil = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));
            
            if (daysUntil < 0) return 'expired';
            if (daysUntil < 7) return 'urgent';
            if (daysUntil < 30) return 'soon';
            return '';
        } catch (error) {
            return '';
        }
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
            <div style="background: white; border-radius: var(--radius-xl); max-width: 800px; width: 90%; max-height: 80vh; overflow: hidden;">
                <div style="padding: var(--spacing-6); border-bottom: 1px solid var(--gray-200); display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="margin: 0; color: var(--gray-900);">${title}</h3>
                    <button onclick="this.closest('.modal-overlay').remove()" style="background: none; border: none; font-size: var(--font-size-xl); color: var(--gray-500); cursor: pointer;">×</button>
                </div>
                <div style="padding: var(--spacing-6); overflow-y: auto; max-height: 60vh;">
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
     * Load bookmarked internships from storage
     */
    loadBookmarkedInternships() {
        const bookmarks = StorageUtils.getLocal('internship_bookmarks', []);
        this.bookmarkedInternships = new Set(bookmarks);
    }

    /**
     * Save bookmarked internships to storage
     */
    saveBookmarkedInternships() {
        StorageUtils.setLocal('internship_bookmarks', Array.from(this.bookmarkedInternships));
    }

    /**
     * Load application tracker from storage
     */
    loadApplicationTracker() {
        const tracker = StorageUtils.getLocal('internship_tracker', {});
        this.applicationTracker = new Map(Object.entries(tracker));
    }

    /**
     * Save application tracker to storage
     */
    saveApplicationTracker() {
        const trackerObj = Object.fromEntries(this.applicationTracker);
        StorageUtils.setLocal('internship_tracker', trackerObj);
    }

    /**
     * Track tab usage for analytics
     */
    trackTabUsage(tabName) {
        const usage = StorageUtils.getLocal('internships_tab_usage', {});
        usage[tabName] = (usage[tabName] || 0) + 1;
        StorageUtils.setLocal('internships_tab_usage', usage);
    }

    /**
     * Get current tab
     */
    getCurrentTab() {
        return this.currentTab;
    }

    /**
     * Get bookmarked internships
     */
    getBookmarkedInternships() {
        return Array.from(this.bookmarkedInternships);
    }

    /**
     * Get application tracker data
     */
    getApplicationTracker() {
        return Object.fromEntries(this.applicationTracker);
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
                
                // Initialize internships if navigating to that section
                if (section === 'internships') {
                    setTimeout(() => {
                        if (!window.internshipsManager) {
                            window.internshipsManager = new InternshipsManager();
                            console.log('Internships Manager initialized');
                        }
                    }, 100);
                }
            };
            
            // Check if we're already on internships section
            if (window.navigationManager.getCurrentSection() === 'internships') {
                window.internshipsManager = new InternshipsManager();
                console.log('Internships Manager initialized on load');
            }
        }
    }, 200);
});