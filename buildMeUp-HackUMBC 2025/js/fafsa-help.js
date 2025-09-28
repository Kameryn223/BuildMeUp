/**
 * Build Me Up - FAFSA Help JavaScript
 * Handles FAFSA help and scholarship database functionality
 */

class FAFSAHelpManager {
    constructor() {
        this.currentTab = 'fafsa-overview';
        this.scholarships = [];
        this.filteredScholarships = [];
        this.bookmarkedScholarships = new Set();
        this.currentFilters = {
            amount: '',
            deadline: '',
            level: '',
            field: '',
            demographic: '',
            location: ''
        };
        this.init();
    }

    /**
     * Initialize FAFSA Help system
     */
    init() {
        this.loadBookmarks();
        this.bindEvents();
        this.renderContent();
        this.loadScholarships();
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Tab navigation
        Utils.on(document, 'click', (e) => {
            const tab = e.target.closest('.fafsa-tab');
            if (tab) {
                const tabId = tab.getAttribute('data-tab');
                this.switchTab(tabId);
            }
        }, '.fafsa-tab');

        // FAFSA step expansion
        Utils.on(document, 'click', (e) => {
            const stepHeader = e.target.closest('.fafsa-step-header');
            if (stepHeader) {
                const step = stepHeader.closest('.fafsa-step');
                this.toggleStep(step);
            }
        }, '.fafsa-step-header');

        // Scholarship search
        Utils.on('#scholarship-search-btn', 'click', () => {
            this.searchScholarships();
        });

        // Clear filters
        Utils.on('#clear-filters-btn', 'click', () => {
            this.clearFilters();
        });

        // Filter changes
        Utils.on(document, 'change', (e) => {
            if (e.target.classList.contains('scholarship-filter')) {
                this.updateFilters();
            }
        }, '.scholarship-filter');

        // Bookmark scholarships
        Utils.on(document, 'click', (e) => {
            const bookmarkBtn = e.target.closest('.btn-bookmark');
            if (bookmarkBtn) {
                const scholarshipId = bookmarkBtn.getAttribute('data-scholarship-id');
                this.toggleBookmark(scholarshipId);
            }
        }, '.btn-bookmark');

        // Apply to scholarship
        Utils.on(document, 'click', (e) => {
            const applyBtn = e.target.closest('.btn-apply');
            if (applyBtn) {
                const scholarshipId = applyBtn.getAttribute('data-scholarship-id');
                this.applyToScholarship(scholarshipId);
            }
        }, '.btn-apply');

        // Calendar navigation
        Utils.on(document, 'click', (e) => {
            if (e.target.classList.contains('calendar-prev')) {
                this.navigateCalendar(-1);
            } else if (e.target.classList.contains('calendar-next')) {
                this.navigateCalendar(1);
            }
        }, '.calendar-nav button');
    }

    /**
     * Switch between tabs
     */
    switchTab(tabId) {
        if (tabId === this.currentTab) return;

        // Update tab buttons
        Utils.selectAll('.fafsa-tab').forEach(tab => {
            Utils.removeClass(tab, 'active');
        });
        Utils.addClass(Utils.select(`[data-tab="${tabId}"]`), 'active');

        // Update tab content
        Utils.selectAll('.fafsa-tab-content').forEach(content => {
            Utils.removeClass(content, 'active');
        });
        Utils.addClass(Utils.select(`#${tabId}`), 'active');

        this.currentTab = tabId;

        // Load specific content if needed
        if (tabId === 'scholarship-search' && this.scholarships.length === 0) {
            this.loadScholarships();
        }
    }

    /**
     * Toggle FAFSA step expansion
     */
    toggleStep(step) {
        const isExpanded = Utils.hasClass(step, 'expanded');
        
        if (isExpanded) {
            Utils.removeClass(step, 'expanded');
        } else {
            // Close other steps
            Utils.selectAll('.fafsa-step.expanded').forEach(expandedStep => {
                Utils.removeClass(expandedStep, 'expanded');
            });
            Utils.addClass(step, 'expanded');
        }
    }

    /**
     * Render main content
     */
    renderContent() {
        const container = Utils.select('#fafsa-help .container');
        if (!container) return;

        container.innerHTML = `
            <div class="fafsa-help-container">
                <div class="breadcrumb">
                    <a href="#home">Home</a> > <span>FAFSA Help</span>
                </div>
                <h2 class="page-title">FAFSA Help & Scholarship Database</h2>
                <p class="page-description">Complete guidance for financial aid applications and comprehensive scholarship opportunities.</p>
                
                <!-- Tab Navigation -->
                <div class="fafsa-tabs">
                    <button class="fafsa-tab active" data-tab="fafsa-overview">
                        <i class="fas fa-info-circle"></i>
                        What is FAFSA?
                    </button>
                    <button class="fafsa-tab" data-tab="fafsa-guide">
                        <i class="fas fa-list-ol"></i>
                        How to Fill Out
                    </button>
                    <button class="fafsa-tab" data-tab="fafsa-timeline">
                        <i class="fas fa-calendar-alt"></i>
                        Timeline & Deadlines
                    </button>
                    <button class="fafsa-tab" data-tab="scholarship-search">
                        <i class="fas fa-search"></i>
                        Scholarship Search
                    </button>
                    <button class="fafsa-tab" data-tab="bookmarked-scholarships">
                        <i class="fas fa-bookmark"></i>
                        My Bookmarks
                    </button>
                </div>

                <!-- Tab Content -->
                <div id="fafsa-overview" class="fafsa-tab-content active">
                    ${this.renderFAFSAOverview()}
                </div>
                
                <div id="fafsa-guide" class="fafsa-tab-content">
                    ${this.renderFAFSAGuide()}
                </div>
                
                <div id="fafsa-timeline" class="fafsa-tab-content">
                    ${this.renderFAFSATimeline()}
                </div>
                
                <div id="scholarship-search" class="fafsa-tab-content">
                    ${this.renderScholarshipSearch()}
                </div>
                
                <div id="bookmarked-scholarships" class="fafsa-tab-content">
                    ${this.renderBookmarkedScholarships()}
                </div>
            </div>
        `;
    }

    /**
     * Render FAFSA Overview tab
     */
    renderFAFSAOverview() {
        const data = FAFSAScholarshipsData.fafsaHelp.whatIsFAFSA;
        
        return `
            <div class="fafsa-overview-grid">
                <div class="fafsa-overview-card">
                    <h3><i class="fas fa-graduation-cap"></i>What is FAFSA?</h3>
                    <p><strong>${data.overview.fullName}</strong></p>
                    <p>${data.overview.purpose}</p>
                    <p><strong>Importance:</strong> ${data.overview.importance}</p>
                    <p><strong>Cost:</strong> ${data.overview.cost}</p>
                </div>
                
                <div class="fafsa-overview-card">
                    <h3><i class="fas fa-chart-line"></i>Student Aid Index (SAI)</h3>
                    <p>${data.expectedFamilyContribution.overview}</p>
                    <ul>
                        ${data.expectedFamilyContribution.saiCalculation.factors.map(factor => 
                            `<li>${factor}</li>`
                        ).join('')}
                    </ul>
                </div>
                
                <div class="fafsa-overview-card">
                    <h3><i class="fas fa-balance-scale"></i>FAFSA vs CSS Profile</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <h4>FAFSA</h4>
                            <p><strong>Purpose:</strong> ${data.fafsaVsCSSProfile.fafsa.purpose}</p>
                            <p><strong>Cost:</strong> ${data.fafsaVsCSSProfile.fafsa.cost}</p>
                            <p><strong>Schools:</strong> ${data.fafsaVsCSSProfile.fafsa.schools}</p>
                        </div>
                        <div>
                            <h4>CSS Profile</h4>
                            <p><strong>Purpose:</strong> ${data.fafsaVsCSSProfile.cssProfile.purpose}</p>
                            <p><strong>Cost:</strong> ${data.fafsaVsCSSProfile.cssProfile.cost}</p>
                            <p><strong>Schools:</strong> ${data.fafsaVsCSSProfile.cssProfile.schools}</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <h3>Types of Financial Aid Available</h3>
            <div class="aid-types-grid">
                ${data.typesOfAid.map(aid => `
                    <div class="aid-type-card">
                        <div class="aid-type-header">
                            <div class="aid-type-icon">
                                <i class="fas fa-dollar-sign"></i>
                            </div>
                            <div>
                                <h4 class="aid-type-title">${aid.type}</h4>
                                <div class="aid-type-amount">${aid.maxAmount}</div>
                            </div>
                        </div>
                        <p>${aid.description}</p>
                        <p><strong>Eligibility:</strong> ${aid.eligibility}</p>
                        <p><strong>Renewable:</strong> ${aid.renewable}</p>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Render FAFSA Guide tab
     */
    renderFAFSAGuide() {
        const data = FAFSAScholarshipsData.fafsaHelp.howToFillOut;
        
        return `
            <h3>Before You Start</h3>
            <div class="fafsa-overview-grid">
                <div class="fafsa-overview-card">
                    <h4><i class="fas fa-id-card"></i>FSA ID</h4>
                    <p><strong>What:</strong> ${data.beforeYouStart.fsaId.what}</p>
                    <p><strong>Who:</strong> ${data.beforeYouStart.fsaId.who}</p>
                    <p><strong>Create:</strong> ${data.beforeYouStart.fsaId.create}</p>
                    <p><strong>Requirements:</strong> ${data.beforeYouStart.fsaId.requirements}</p>
                </div>
                
                <div class="fafsa-overview-card">
                    <h4><i class="fas fa-file-alt"></i>Required Documents</h4>
                    <ul>
                        ${data.beforeYouStart.requiredDocuments.slice(0, 4).map(doc => 
                            `<li><strong>${doc.document}:</strong> ${doc.purpose}</li>`
                        ).join('')}
                    </ul>
                </div>
            </div>
            
            <h3>Step-by-Step FAFSA Guide</h3>
            <div class="fafsa-steps">
                ${data.stepByStepGuide.map(step => `
                    <div class="fafsa-step">
                        <div class="fafsa-step-header">
                            <div class="fafsa-step-number">${step.step}</div>
                            <h4 class="fafsa-step-title">${step.title}</h4>
                            <i class="fas fa-chevron-down fafsa-step-toggle"></i>
                        </div>
                        <div class="fafsa-step-content">
                            <p>${step.description}</p>
                            ${step.includes ? `
                                <h5>Includes:</h5>
                                <ul>
                                    ${step.includes.map(item => `<li>${item}</li>`).join('')}
                                </ul>
                            ` : ''}
                            ${step.tips ? `
                                <h5>Tips:</h5>
                                <ul>
                                    ${step.tips.map(tip => `<li>${tip}</li>`).join('')}
                                </ul>
                            ` : ''}
                            ${step.dependentIf ? `
                                <h5>You are dependent if:</h5>
                                <ul>
                                    ${step.dependentIf.map(condition => `<li>${condition}</li>`).join('')}
                                </ul>
                            ` : ''}
                            ${step.finalSteps ? `
                                <h5>Final Steps:</h5>
                                <ul>
                                    ${step.finalSteps.map(finalStep => `<li>${finalStep}</li>`).join('')}
                                </ul>
                            ` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <h3>Common Mistakes to Avoid</h3>
            <div class="aid-types-grid">
                ${data.commonMistakes.map(mistake => `
                    <div class="aid-type-card">
                        <div class="aid-type-header">
                            <div class="aid-type-icon">
                                <i class="fas fa-exclamation-triangle"></i>
                            </div>
                            <div>
                                <h4 class="aid-type-title">${mistake.mistake}</h4>
                            </div>
                        </div>
                        <p>${mistake.description}</p>
                        <p><strong>Solution:</strong> ${mistake.solution}</p>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Render FAFSA Timeline tab
     */
    renderFAFSATimeline() {
        const data = FAFSAScholarshipsData.fafsaHelp.timelineAndDeadlines;
        
        return `
            <h3>FAFSA Timeline</h3>
            <div class="fafsa-timeline">
                ${data.fafsaCycle.keyDates.map(dateInfo => `
                    <div class="timeline-item">
                        <div class="timeline-date">${dateInfo.date.split(' ')[0]}<br>${dateInfo.date.split(' ')[1] || ''}</div>
                        <div class="timeline-content">
                            <h4 class="timeline-title">${dateInfo.event}</h4>
                            <p>${dateInfo.description}</p>
                            <p><strong>Action:</strong> ${dateInfo.action}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <h3>State-Specific Deadlines</h3>
            <div class="aid-types-grid">
                ${data.stateDeadlines.slice(0, 8).map(state => `
                    <div class="aid-type-card">
                        <div class="aid-type-header">
                            <div class="aid-type-icon">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>
                            <div>
                                <h4 class="aid-type-title">${state.state}</h4>
                                <div class="aid-type-amount">${state.deadline}</div>
                            </div>
                        </div>
                        <p>${state.notes}</p>
                    </div>
                `).join('')}
            </div>
            
            <h3>FAFSA Renewal</h3>
            <div class="fafsa-overview-card">
                <h4><i class="fas fa-redo"></i>Annual Renewal Process</h4>
                <p>${data.renewalFAFSA.overview}</p>
                <h5>Renewal Steps:</h5>
                <ol>
                    ${data.renewalFAFSA.renewalSteps.map(step => `<li>${step}</li>`).join('')}
                </ol>
                <h5>Advantages:</h5>
                <ul>
                    ${data.renewalFAFSA.advantages.map(advantage => `<li>${advantage}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    /**
     * Render Scholarship Search tab
     */
    renderScholarshipSearch() {
        return `
            <div class="scholarship-search">
                <h3><i class="fas fa-search"></i>Find Scholarships</h3>
                <div class="search-filters">
                    <div class="filter-group">
                        <label for="amount-filter">Award Amount</label>
                        <select id="amount-filter" class="filter-select scholarship-filter">
                            <option value="">Any Amount</option>
                            <option value="under-1000">Under $1,000</option>
                            <option value="1000-5000">$1,000 - $5,000</option>
                            <option value="5000-10000">$5,000 - $10,000</option>
                            <option value="over-10000">Over $10,000</option>
                            <option value="full-tuition">Full Tuition</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label for="deadline-filter">Deadline</label>
                        <select id="deadline-filter" class="filter-select scholarship-filter">
                            <option value="">Any Deadline</option>
                            <option value="this-month">This Month</option>
                            <option value="next-month">Next Month</option>
                            <option value="next-3-months">Next 3 Months</option>
                            <option value="next-6-months">Next 6 Months</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label for="level-filter">Academic Level</label>
                        <select id="level-filter" class="filter-select scholarship-filter">
                            <option value="">Any Level</option>
                            <option value="high-school">High School</option>
                            <option value="undergraduate">Undergraduate</option>
                            <option value="graduate">Graduate</option>
                            <option value="all-levels">All Levels</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label for="field-filter">Field of Study</label>
                        <select id="field-filter" class="filter-select scholarship-filter">
                            <option value="">Any Field</option>
                            <option value="stem">STEM</option>
                            <option value="business">Business</option>
                            <option value="arts">Arts & Humanities</option>
                            <option value="education">Education</option>
                            <option value="healthcare">Healthcare</option>
                            <option value="social-sciences">Social Sciences</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label for="demographic-filter">Demographics</label>
                        <select id="demographic-filter" class="filter-select scholarship-filter">
                            <option value="">Any Background</option>
                            <option value="minority">Minority Students</option>
                            <option value="women">Women</option>
                            <option value="first-generation">First Generation</option>
                            <option value="low-income">Low Income</option>
                            <option value="disability">Students with Disabilities</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label for="location-filter">Location</label>
                        <select id="location-filter" class="filter-select scholarship-filter">
                            <option value="">Any Location</option>
                            <option value="national">National</option>
                            <option value="state-specific">State Specific</option>
                            <option value="local">Local</option>
                        </select>
                    </div>
                </div>
                
                <div class="search-actions">
                    <button id="scholarship-search-btn" class="btn-search">
                        <i class="fas fa-search"></i>
                        Search Scholarships
                    </button>
                    <button id="clear-filters-btn" class="btn-clear">
                        <i class="fas fa-times"></i>
                        Clear Filters
                    </button>
                </div>
            </div>
            
            <div class="scholarship-results">
                <div id="scholarship-count" class="results-count"></div>
                <div id="scholarship-grid" class="scholarship-grid">
                    <!-- Scholarships will be populated here -->
                </div>
            </div>
        `;
    }

    /**
     * Render Bookmarked Scholarships tab
     */
    renderBookmarkedScholarships() {
        const bookmarkedCount = this.bookmarkedScholarships.size;
        
        return `
            <div class="bookmarked-scholarships">
                <div class="bookmark-header">
                    <h3><i class="fas fa-bookmark"></i>My Bookmarked Scholarships</h3>
                    <div class="bookmark-count">${bookmarkedCount} saved</div>
                </div>
                
                ${bookmarkedCount === 0 ? `
                    <div class="content-placeholder">
                        <i class="fas fa-bookmark"></i>
                        <p>No scholarships bookmarked yet. Start searching and bookmark scholarships you're interested in!</p>
                        <button class="btn-search" onclick="window.fafsaHelpManager.switchTab('scholarship-search')">
                            <i class="fas fa-search"></i>
                            Search Scholarships
                        </button>
                    </div>
                ` : `
                    <div id="bookmarked-grid" class="scholarship-grid">
                        <!-- Bookmarked scholarships will be populated here -->
                    </div>
                `}
                
                <div class="application-progress">
                    <h4><i class="fas fa-chart-line"></i>Application Progress</h4>
                    <div class="progress-stats">
                        <div class="progress-stat">
                            <div class="progress-number">${bookmarkedCount}</div>
                            <div class="progress-label">Bookmarked</div>
                        </div>
                        <div class="progress-stat">
                            <div class="progress-number">0</div>
                            <div class="progress-label">Applied</div>
                        </div>
                        <div class="progress-stat">
                            <div class="progress-number">0</div>
                            <div class="progress-label">Pending</div>
                        </div>
                        <div class="progress-stat">
                            <div class="progress-number">0</div>
                            <div class="progress-label">Awarded</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Load scholarships from data
     */
    loadScholarships() {
        const data = FAFSAScholarshipsData.scholarshipDatabase;
        this.scholarships = [
            ...data.nationalScholarships.map(s => ({...s, category: 'National'})),
            ...data.stemScholarships.map(s => ({...s, category: 'STEM'})),
            ...data.minorityScholarships.map(s => ({...s, category: 'Minority'})),
            ...data.corporateScholarships.map(s => ({...s, category: 'Corporate'}))
        ];
        
        // Add IDs to scholarships
        this.scholarships.forEach((scholarship, index) => {
            scholarship.id = `scholarship-${index}`;
        });
        
        this.filteredScholarships = [...this.scholarships];
        this.renderScholarships();
    }

    /**
     * Update filters based on form inputs
     */
    updateFilters() {
        this.currentFilters = {
            amount: Utils.select('#amount-filter')?.value || '',
            deadline: Utils.select('#deadline-filter')?.value || '',
            level: Utils.select('#level-filter')?.value || '',
            field: Utils.select('#field-filter')?.value || '',
            demographic: Utils.select('#demographic-filter')?.value || '',
            location: Utils.select('#location-filter')?.value || ''
        };
    }

    /**
     * Search scholarships based on filters
     */
    searchScholarships() {
        this.updateFilters();
        
        this.filteredScholarships = this.scholarships.filter(scholarship => {
            // Amount filter
            if (this.currentFilters.amount) {
                const amount = this.parseAmount(scholarship.amount);
                if (!this.matchesAmountFilter(amount, this.currentFilters.amount)) {
                    return false;
                }
            }
            
            // Category/field filter
            if (this.currentFilters.field) {
                if (this.currentFilters.field === 'stem' && scholarship.category !== 'STEM') {
                    return false;
                }
            }
            
            // Demographic filter
            if (this.currentFilters.demographic) {
                if (this.currentFilters.demographic === 'minority' && scholarship.category !== 'Minority') {
                    return false;
                }
            }
            
            // Location filter
            if (this.currentFilters.location) {
                if (this.currentFilters.location === 'national' && scholarship.category !== 'National') {
                    return false;
                }
            }
            
            return true;
        });
        
        this.renderScholarships();
    }

    /**
     * Clear all filters
     */
    clearFilters() {
        Utils.selectAll('.scholarship-filter').forEach(filter => {
            filter.value = '';
        });
        
        this.currentFilters = {
            amount: '',
            deadline: '',
            level: '',
            field: '',
            demographic: '',
            location: ''
        };
        
        this.filteredScholarships = [...this.scholarships];
        this.renderScholarships();
    }

    /**
     * Render scholarships grid
     */
    renderScholarships() {
        const grid = Utils.select('#scholarship-grid');
        const count = Utils.select('#scholarship-count');
        
        if (!grid) return;
        
        if (count) {
            count.textContent = `${this.filteredScholarships.length} scholarships found`;
        }
        
        if (this.filteredScholarships.length === 0) {
            grid.innerHTML = `
                <div class="content-placeholder">
                    <i class="fas fa-search"></i>
                    <p>No scholarships match your current filters. Try adjusting your search criteria.</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = this.filteredScholarships.map(scholarship => 
            this.renderScholarshipCard(scholarship)
        ).join('');
    }

    /**
     * Render individual scholarship card
     */
    renderScholarshipCard(scholarship) {
        const isBookmarked = this.bookmarkedScholarships.has(scholarship.id);
        
        return `
            <div class="scholarship-card">
                <div class="scholarship-header">
                    <div>
                        <h4 class="scholarship-title">${scholarship.name}</h4>
                        <p class="scholarship-sponsor">${scholarship.sponsor}</p>
                    </div>
                    <div class="scholarship-amount">${scholarship.amount}</div>
                </div>
                
                <div class="scholarship-details">
                    <div class="scholarship-deadline">
                        <i class="fas fa-calendar-alt"></i>
                        Deadline: ${scholarship.deadline}
                    </div>
                    
                    <div class="scholarship-eligibility">
                        <h4>Eligibility Requirements:</h4>
                        <div class="eligibility-tags">
                            ${scholarship.eligibility.slice(0, 3).map(req => 
                                `<span class="eligibility-tag">${req}</span>`
                            ).join('')}
                            ${scholarship.eligibility.length > 3 ? 
                                `<span class="eligibility-tag">+${scholarship.eligibility.length - 3} more</span>` : ''
                            }
                        </div>
                    </div>
                </div>
                
                <div class="scholarship-actions">
                    <button class="btn-bookmark ${isBookmarked ? 'bookmarked' : ''}" 
                            data-scholarship-id="${scholarship.id}">
                        <i class="fas fa-bookmark"></i>
                        ${isBookmarked ? 'Bookmarked' : 'Bookmark'}
                    </button>
                    <button class="btn-apply" data-scholarship-id="${scholarship.id}">
                        <i class="fas fa-external-link-alt"></i>
                        Learn More
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Toggle bookmark for scholarship
     */
    toggleBookmark(scholarshipId) {
        if (this.bookmarkedScholarships.has(scholarshipId)) {
            this.bookmarkedScholarships.delete(scholarshipId);
        } else {
            this.bookmarkedScholarships.add(scholarshipId);
        }
        
        this.saveBookmarks();
        this.updateBookmarkButtons();
        
        // Update bookmarked tab if currently active
        if (this.currentTab === 'bookmarked-scholarships') {
            this.renderBookmarkedTab();
        }
    }

    /**
     * Apply to scholarship (open external link)
     */
    applyToScholarship(scholarshipId) {
        const scholarship = this.scholarships.find(s => s.id === scholarshipId);
        if (scholarship && scholarship.website) {
            window.open(scholarship.website, '_blank');
        } else {
            // Show modal with application information
            this.showScholarshipDetails(scholarship);
        }
    }

    /**
     * Show scholarship details modal
     */
    showScholarshipDetails(scholarship) {
        // This would typically open a modal with detailed information
        alert(`Scholarship Details:\n\nName: ${scholarship.name}\nSponsor: ${scholarship.sponsor}\nAmount: ${scholarship.amount}\nDeadline: ${scholarship.deadline}\n\nApplication Requirements:\n${scholarship.applicationRequirements.join('\n')}\n\nTips:\n${scholarship.tips.join('\n')}`);
    }

    /**
     * Update bookmark button states
     */
    updateBookmarkButtons() {
        Utils.selectAll('.btn-bookmark').forEach(btn => {
            const scholarshipId = btn.getAttribute('data-scholarship-id');
            const isBookmarked = this.bookmarkedScholarships.has(scholarshipId);
            
            if (isBookmarked) {
                Utils.addClass(btn, 'bookmarked');
                btn.innerHTML = '<i class="fas fa-bookmark"></i>Bookmarked';
            } else {
                Utils.removeClass(btn, 'bookmarked');
                btn.innerHTML = '<i class="fas fa-bookmark"></i>Bookmark';
            }
        });
    }

    /**
     * Render bookmarked scholarships tab
     */
    renderBookmarkedTab() {
        const content = Utils.select('#bookmarked-scholarships');
        if (!content) return;
        
        content.innerHTML = this.renderBookmarkedScholarships();
        
        if (this.bookmarkedScholarships.size > 0) {
            const bookmarkedGrid = Utils.select('#bookmarked-grid');
            const bookmarkedScholarships = this.scholarships.filter(s => 
                this.bookmarkedScholarships.has(s.id)
            );
            
            bookmarkedGrid.innerHTML = bookmarkedScholarships.map(scholarship => 
                this.renderScholarshipCard(scholarship)
            ).join('');
        }
    }

    /**
     * Parse scholarship amount for filtering
     */
    parseAmount(amountStr) {
        const match = amountStr.match(/\$?([\d,]+)/);
        return match ? parseInt(match[1].replace(/,/g, '')) : 0;
    }

    /**
     * Check if amount matches filter
     */
    matchesAmountFilter(amount, filter) {
        switch (filter) {
            case 'under-1000':
                return amount < 1000;
            case '1000-5000':
                return amount >= 1000 && amount <= 5000;
            case '5000-10000':
                return amount >= 5000 && amount <= 10000;
            case 'over-10000':
                return amount > 10000;
            case 'full-tuition':
                return amountStr.toLowerCase().includes('tuition') || amount > 20000;
            default:
                return true;
        }
    }

    /**
     * Navigate calendar (placeholder for future implementation)
     */
    navigateCalendar(direction) {
        // This would implement calendar navigation
        console.log(`Navigate calendar: ${direction}`);
    }

    /**
     * Save bookmarks to localStorage
     */
    saveBookmarks() {
        StorageUtils.setLocal('fafsa_bookmarked_scholarships', Array.from(this.bookmarkedScholarships));
    }

    /**
     * Load bookmarks from localStorage
     */
    loadBookmarks() {
        const saved = StorageUtils.getLocal('fafsa_bookmarked_scholarships', []);
        this.bookmarkedScholarships = new Set(saved);
    }
}

// Initialize FAFSA Help when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if we're on the FAFSA help section
    if (Utils.select('#fafsa-help')) {
        window.fafsaHelpManager = new FAFSAHelpManager();
        console.log('FAFSA Help system initialized');
    }
});

// Initialize when navigating to FAFSA help section
document.addEventListener('sectionChanged', (e) => {
    if (e.detail?.section === 'fafsa-help' && !window.fafsaHelpManager) {
        setTimeout(() => {
            window.fafsaHelpManager = new FAFSAHelpManager();
        }, 100);
    }
});