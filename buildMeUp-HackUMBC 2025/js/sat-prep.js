/**
 * Build Me Up - SAT Prep JavaScript
 * Comprehensive SAT preparation functionality
 */

class SATPrep {
    constructor() {
        this.currentSection = 'overview';
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.practiceTimer = null;
        this.timeRemaining = 0;
        this.userProgress = this.loadProgress();
        this.bookmarkedTips = this.loadBookmarks();
        this.init();
    }

    /**
     * Initialize SAT Prep functionality
     */
    init() {
        if (!this.checkDependencies()) return;
        
        this.bindEvents();
        this.initializeProgressTracking();
        console.log('SAT Prep module initialized');
    }

    /**
     * Check for required dependencies
     */
    checkDependencies() {
        if (typeof SATData === 'undefined') {
            console.error('SATData not loaded. Please include sat-data.js');
            return false;
        }
        if (typeof Utils === 'undefined') {
            console.error('Utils not loaded. Please include utils.js');
            return false;
        }
        return true;
    }

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Navigation tab clicks
        Utils.on(document, 'click', (e) => {
            const tab = e.target.closest('.sat-nav-tab');
            if (tab) {
                const section = tab.getAttribute('data-section');
                this.switchSection(section);
            }
        }, '.sat-nav-tab');

        // Section-specific tab clicks
        Utils.on(document, 'click', (e) => {
            const tab = e.target.closest('.section-tab');
            if (tab) {
                const section = tab.getAttribute('data-section');
                this.switchSectionContent(section);
            }
        }, '.section-tab');

        // Practice question interactions
        Utils.on(document, 'click', (e) => {
            const option = e.target.closest('.answer-option');
            if (option) {
                this.selectAnswer(option);
            }
        }, '.answer-option');

        // Question control buttons
        Utils.on(document, 'click', (e) => {
            if (e.target.matches('.btn-check')) {
                this.checkAnswer();
            } else if (e.target.matches('.btn-next')) {
                this.nextQuestion();
            } else if (e.target.matches('.btn-explanation')) {
                this.toggleExplanation();
            }
        });

        // Score calculator inputs
        Utils.on(document, 'input', (e) => {
            if (e.target.matches('.score-input')) {
                this.updateScoreCalculation();
            }
        }, '.score-input');

        // Timer controls
        Utils.on(document, 'click', (e) => {
            if (e.target.matches('.start-timer')) {
                this.startPracticeTimer();
            } else if (e.target.matches('.pause-timer')) {
                this.pausePracticeTimer();
            } else if (e.target.matches('.reset-timer')) {
                this.resetPracticeTimer();
            }
        });

        // Checklist interactions
        Utils.on(document, 'click', (e) => {
            const checkbox = e.target.closest('.checklist-checkbox');
            if (checkbox) {
                this.toggleChecklistItem(checkbox);
            }
        }, '.checklist-checkbox');

        // Bookmark functionality
        Utils.on(document, 'click', (e) => {
            if (e.target.matches('.bookmark-tip')) {
                this.toggleBookmark(e.target);
            }
        });
    }

    /**
     * Render main SAT content
     */
    renderSATContent() {
        const satSection = Utils.select('#sat-prep');
        if (!satSection) return;

        satSection.innerHTML = `
            <div class="sat-prep-container">
                <div class="breadcrumb">
                    <a href="#home">Home</a> > <span>SAT Prep</span>
                </div>
                <h2 class="page-title">SAT Preparation</h2>
                <p class="page-description">Master the SAT with our comprehensive preparation materials and proven strategies.</p>
                
                ${this.renderNavigationTabs()}
                ${this.renderContentSections()}
            </div>
        `;

        this.switchSection('overview');
    }

    /**
     * Render navigation tabs
     */
    renderNavigationTabs() {
        const tabs = [
            { id: 'overview', title: 'SAT Overview', icon: 'fas fa-info-circle' },
            { id: 'general-tips', title: 'General Tips', icon: 'fas fa-lightbulb' },
            { id: 'section-strategies', title: 'Section Strategies', icon: 'fas fa-chess' },
            { id: 'practice', title: 'Practice Questions', icon: 'fas fa-pencil-alt' },
            { id: 'score-tools', title: 'Score Tools', icon: 'fas fa-calculator' },
            { id: 'test-day', title: 'Test Day Prep', icon: 'fas fa-calendar-check' }
        ];

        return `
            <div class="sat-nav-tabs">
                ${tabs.map(tab => `
                    <button class="sat-nav-tab" data-section="${tab.id}">
                        <i class="${tab.icon}"></i>
                        <span>${tab.title}</span>
                    </button>
                `).join('')}
            </div>
        `;
    }

    /**
     * Render content sections
     */
    renderContentSections() {
        return `
            <div id="sat-overview" class="sat-content-section">
                ${this.renderOverviewSection()}
            </div>
            <div id="sat-general-tips" class="sat-content-section">
                ${this.renderGeneralTipsSection()}
            </div>
            <div id="sat-section-strategies" class="sat-content-section">
                ${this.renderSectionStrategiesSection()}
            </div>
            <div id="sat-practice" class="sat-content-section">
                ${this.renderPracticeSection()}
            </div>
            <div id="sat-score-tools" class="sat-content-section">
                ${this.renderScoreToolsSection()}
            </div>
            <div id="sat-test-day" class="sat-content-section">
                ${this.renderTestDaySection()}
            </div>
        `;
    }

    /**
     * Render overview section
     */
    renderOverviewSection() {
        const overview = SATData.overview;
        
        return `
            <div class="sat-overview-grid">
                <div class="sat-overview-card">
                    <h3><i class="fas fa-clock"></i>Test Structure</h3>
                    <p><strong>Total Time:</strong> ${overview.examStructure.totalTime}</p>
                    ${this.renderExamStructureTable(overview.examStructure.sections)}
                </div>
                
                <div class="sat-overview-card">
                    <h3><i class="fas fa-chart-line"></i>Scoring System</h3>
                    <div class="score-range-container">
                        <div class="score-range-card">
                            <h4>Total Score</h4>
                            <div class="score-range-number">${overview.scoringSystem.totalRange}</div>
                        </div>
                        <div class="score-range-card">
                            <h4>Section Scores</h4>
                            <div class="score-range-number">200-800</div>
                            <p>Each section</p>
                        </div>
                    </div>
                </div>
                
                <div class="sat-overview-card">
                    <h3><i class="fas fa-calendar-alt"></i>Test Dates</h3>
                    <p>The SAT is offered multiple times per year:</p>
                    <div class="test-dates">
                        ${overview.testDates.map(date => `<span class="test-date-badge">${date}</span>`).join('')}
                    </div>
                </div>
                
                <div class="sat-overview-card">
                    <h3><i class="fas fa-laptop"></i>Digital vs Paper</h3>
                    <div class="format-comparison">
                        <div class="format-section">
                            <h4>Digital SAT (Primary)</h4>
                            <ul class="strategy-list">
                                ${overview.digitalVsPaper.digital.features.map(feature => `<li>${feature}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="sat-overview-card">
                <h3><i class="fas fa-check-circle"></i>Test Day Checklist</h3>
                <div class="checklist-container">
                    ${overview.testDayChecklist.map((item, index) => `
                        <div class="checklist-item">
                            <div class="checklist-checkbox" data-item="${index}"></div>
                            <div class="checklist-content">
                                <div class="checklist-title">${item}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Render exam structure table
     */
    renderExamStructureTable(sections) {
        return `
            <table class="exam-structure-table">
                <thead>
                    <tr>
                        <th>Section</th>
                        <th>Time</th>
                        <th>Questions</th>
                    </tr>
                </thead>
                <tbody>
                    ${sections.map(section => `
                        <tr>
                            <td><strong>${section.name}</strong><br><small>${section.description}</small></td>
                            <td>${section.time}</td>
                            <td>${section.questions}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    /**
     * Render general tips section
     */
    renderGeneralTipsSection() {
        const tips = SATData.generalTips;
        
        return `
            <div class="strategy-grid">
                ${tips.studyStrategies.map(strategy => `
                    <div class="strategy-card">
                        <h4>${strategy.strategy}</h4>
                        <p>${strategy.description}</p>
                        <ul class="strategy-list">
                            ${strategy.tips.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
            
            <div class="sat-overview-card">
                <h3><i class="fas fa-clock"></i>Time Management Strategies</h3>
                <div class="strategy-grid">
                    ${tips.timeManagement.map(section => `
                        <div class="strategy-card">
                            <h4>${section.section}</h4>
                            <p><strong>Strategy:</strong> ${section.strategy}</p>
                            <ul class="strategy-list">
                                ${section.tips.map(tip => `<li>${tip}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="sat-overview-card">
                <h3><i class="fas fa-exclamation-triangle"></i>Common Mistakes to Avoid</h3>
                <div class="strategy-grid">
                    ${tips.commonMistakes.map(mistake => `
                        <div class="strategy-card">
                            <h4>${mistake.mistake}</h4>
                            <p><strong>Solution:</strong> ${mistake.solution}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            ${this.renderStudyTimeline(tips.studyTimeline)}
        `;
    }

    /**
     * Render study timeline
     */
    renderStudyTimeline(timeline) {
        return `
            <div class="sat-overview-card">
                <h3><i class="fas fa-calendar-alt"></i>Study Timeline</h3>
                <div class="section-tabs">
                    <button class="section-tab active" data-section="6months">6-Month Plan</button>
                    <button class="section-tab" data-section="3months">3-Month Plan</button>
                </div>
                
                <div id="timeline-6months" class="section-content active">
                    <h4>${timeline['6months'].title}</h4>
                    ${timeline['6months'].phases.map(phase => `
                        <div class="strategy-card">
                            <h5>${phase.phase}</h5>
                            <ul class="strategy-list">
                                ${phase.goals.map(goal => `<li>${goal}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
                
                <div id="timeline-3months" class="section-content">
                    <h4>${timeline['3months'].title}</h4>
                    ${timeline['3months'].phases.map(phase => `
                        <div class="strategy-card">
                            <h5>${phase.phase}</h5>
                            <ul class="strategy-list">
                                ${phase.goals.map(goal => `<li>${goal}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Render section strategies
     */
    renderSectionStrategiesSection() {
        const strategies = SATData.sectionStrategies;
        
        return `
            <div class="section-strategy-container">
                <div class="section-tabs">
                    <button class="section-tab active" data-section="reading">Reading</button>
                    <button class="section-tab" data-section="writing">Writing & Language</button>
                    <button class="section-tab" data-section="math">Math</button>
                </div>
                
                <div id="strategy-reading" class="section-content active">
                    ${this.renderReadingStrategies(strategies.reading)}
                </div>
                
                <div id="strategy-writing" class="section-content">
                    ${this.renderWritingStrategies(strategies.writing)}
                </div>
                
                <div id="strategy-math" class="section-content">
                    ${this.renderMathStrategies(strategies.math)}
                </div>
            </div>
        `;
    }

    /**
     * Render reading strategies
     */
    renderReadingStrategies(reading) {
        return `
            <h3>${reading.title}</h3>
            <p>${reading.overview}</p>
            
            <h4>Passage Types</h4>
            <div class="question-types-grid">
                ${reading.passageTypes.map(type => `
                    <div class="question-type-card">
                        <h5>${type.type}</h5>
                        <p>${type.description}</p>
                        <ul class="strategy-list">
                            ${type.strategies.map(strategy => `<li>${strategy}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
            
            <h4>Question Types</h4>
            <div class="question-types-grid">
                ${reading.questionTypes.map(type => `
                    <div class="question-type-card">
                        <h5>${type.type}</h5>
                        <p><strong>Strategy:</strong> ${type.strategy}</p>
                        <ul class="strategy-list">
                            ${type.tips.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
            
            <h4>Reading Strategies</h4>
            <div class="strategy-grid">
                ${reading.readingStrategies.map(strategy => `
                    <div class="strategy-card">
                        <h4>${strategy.strategy}</h4>
                        <p>${strategy.description}</p>
                        <ul class="strategy-list">
                            ${strategy.techniques.map(technique => `<li>${technique}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Render writing strategies
     */
    renderWritingStrategies(writing) {
        return `
            <h3>${writing.title}</h3>
            <p>${writing.overview}</p>
            
            <h4>Question Categories</h4>
            <div class="question-types-grid">
                ${writing.questionCategories.map(category => `
                    <div class="question-type-card">
                        <h5>${category.category} (${category.percentage})</h5>
                        <ul class="strategy-list">
                            ${category.topics.map(topic => `<li>${topic}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
            
            <h4>Key Grammar Rules</h4>
            <div class="strategy-grid">
                ${writing.grammarRules.map(rule => `
                    <div class="strategy-card">
                        <h4>${rule.rule}</h4>
                        <p>${rule.explanation}</p>
                        <div class="examples">
                            ${rule.examples.map(example => `<p><em>${example}</em></p>`).join('')}
                        </div>
                        <ul class="strategy-list">
                            ${rule.tips.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Render math strategies
     */
    renderMathStrategies(math) {
        return `
            <h3>${math.title}</h3>
            <p>${math.overview}</p>
            
            <h4>Math Topics</h4>
            <div class="question-types-grid">
                ${math.topics.map(topic => `
                    <div class="question-type-card">
                        <h5>${topic.topic} (${topic.percentage})</h5>
                        <p><strong>Concepts:</strong></p>
                        <ul class="strategy-list">
                            ${topic.concepts.map(concept => `<li>${concept}</li>`).join('')}
                        </ul>
                        <p><strong>Key Skills:</strong></p>
                        <ul class="strategy-list">
                            ${topic.keySkills.map(skill => `<li>${skill}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
            
            <h4>Key Formulas</h4>
            <div class="strategy-grid">
                ${math.keyFormulas.map(category => `
                    <div class="strategy-card">
                        <h4>${category.category}</h4>
                        <ul class="strategy-list">
                            ${category.formulas.map(formula => `<li><code>${formula}</code></li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
            
            <h4>Problem Solving Steps</h4>
            <div class="strategy-grid">
                ${math.problemSolvingSteps.map(step => `
                    <div class="strategy-card">
                        <h4>${step.step}</h4>
                        <p>${step.description}</p>
                        <ul class="strategy-list">
                            ${step.tips.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Render practice section
     */
    renderPracticeSection() {
        return `
            <div class="practice-timer">
                <i class="fas fa-clock timer-icon"></i>
                <span class="timer-display" id="practice-timer-display">00:00</span>
                <button class="question-btn start-timer">Start Timer</button>
                <button class="question-btn pause-timer">Pause</button>
                <button class="question-btn reset-timer">Reset</button>
            </div>
            
            <div class="section-tabs">
                <button class="section-tab active" data-section="reading-practice">Reading</button>
                <button class="section-tab" data-section="writing-practice">Writing</button>
                <button class="section-tab" data-section="math-practice">Math</button>
                <button class="section-tab" data-section="full-test">Full Test</button>
            </div>
            
            <div id="practice-reading-practice" class="section-content active">
                ${this.renderPracticeQuestions('reading')}
            </div>
            
            <div id="practice-writing-practice" class="section-content">
                ${this.renderPracticeQuestions('writing')}
            </div>
            
            <div id="practice-math-practice" class="section-content">
                ${this.renderPracticeQuestions('math')}
            </div>
            
            <div id="practice-full-test" class="section-content">
                ${this.renderFullPracticeTest()}
            </div>
            
            ${this.renderProgressTracking()}
        `;
    }

    /**
     * Render practice questions for a section
     */
    renderPracticeQuestions(section) {
        const questions = SATData.practiceResources.sampleQuestions[section] || [];
        
        if (questions.length === 0) {
            return `<p>Practice questions for ${section} will be available soon.</p>`;
        }

        return `
            <div class="practice-questions-container">
                ${questions.map((question, index) => this.renderSingleQuestion(question, index, section)).join('')}
            </div>
        `;
    }

    /**
     * Render a single practice question
     */
    renderSingleQuestion(question, index, section) {
        const questionId = `${section}-${question.id}`;
        const userAnswer = this.userAnswers[questionId];
        const isAnswered = userAnswer !== undefined;
        
        return `
            <div class="practice-question-container" data-question-id="${questionId}">
                <div class="question-header">
                    <span class="question-number">Question ${index + 1}</span>
                    <span class="question-difficulty difficulty-${question.difficulty.toLowerCase()}">${question.difficulty}</span>
                </div>
                
                ${question.passage ? `<div class="question-passage">${question.passage}</div>` : ''}
                
                <div class="question-text">${question.question}</div>
                
                <div class="answer-options">
                    ${question.options.map((option, optionIndex) => `
                        <div class="answer-option ${userAnswer === optionIndex ? 'selected' : ''}" 
                             data-option="${optionIndex}">
                            <span class="option-letter">${String.fromCharCode(65 + optionIndex)}</span>
                            <span class="option-text">${option}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="question-controls">
                    <button class="question-btn btn-check" ${!isAnswered ? 'disabled' : ''}>Check Answer</button>
                    <button class="question-btn btn-explanation">Show Explanation</button>
                    <button class="question-btn btn-next">Next Question</button>
                </div>
                
                <div class="explanation-panel" id="explanation-${questionId}">
                    <div class="explanation-title">
                        <i class="fas fa-lightbulb"></i>
                        Explanation
                    </div>
                    <div class="explanation-text">${question.explanation}</div>
                </div>
            </div>
        `;
    }

    /**
     * Render full practice test
     */
    renderFullPracticeTest() {
        const practiceTests = SATData.practiceResources.practiceTests;
        
        return `
            <div class="practice-tests-grid">
                ${practiceTests.map(test => `
                    <div class="sat-overview-card">
                        <h4>${test.title}</h4>
                        <p>${test.description}</p>
                        <div class="test-details">
                            <p><strong>Difficulty:</strong> ${test.difficulty}</p>
                            <p><strong>Time Limit:</strong> ${test.timeLimit} minutes</p>
                            <p><strong>Sections:</strong> ${test.sections.join(', ')}</p>
                        </div>
                        <button class="question-btn btn-check" onclick="satPrep.startPracticeTest('${test.id}')">
                            Start Test
                        </button>
                    </div>
                `).join('')}
            </div>
        `;
    }

    /**
     * Render progress tracking
     */
    renderProgressTracking() {
        const progress = this.userProgress;
        
        return `
            <div class="progress-container">
                <div class="progress-header">
                    <h3 class="progress-title">Your Progress</h3>
                    <span class="progress-score">${progress.totalScore || 0}/1600</span>
                </div>
                
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: ${((progress.totalScore || 0) / 1600) * 100}%"></div>
                </div>
                
                <div class="progress-stats">
                    <div class="progress-stat">
                        <span class="stat-number">${progress.questionsAnswered || 0}</span>
                        <span class="stat-label">Questions Answered</span>
                    </div>
                    <div class="progress-stat">
                        <span class="stat-number">${progress.correctAnswers || 0}</span>
                        <span class="stat-label">Correct Answers</span>
                    </div>
                    <div class="progress-stat">
                        <span class="stat-number">${progress.practiceTests || 0}</span>
                        <span class="stat-label">Practice Tests</span>
                    </div>
                    <div class="progress-stat">
                        <span class="stat-number">${Math.round(((progress.correctAnswers || 0) / (progress.questionsAnswered || 1)) * 100)}%</span>
                        <span class="stat-label">Accuracy</span>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render score tools section
     */
    renderScoreToolsSection() {
        return `
            <div class="score-calculator">
                <h3><i class="fas fa-calculator"></i>SAT Score Calculator</h3>
                <p>Calculate your total SAT score from section scores</p>
                
                <div class="calculator-inputs">
                    <div class="input-group">
                        <label class="input-label">Reading Score (10-40)</label>
                        <input type="number" class="score-input" id="reading-score" min="10" max="40" placeholder="35">
                    </div>
                    <div class="input-group">
                        <label class="input-label">Writing Score (10-40)</label>
                        <input type="number" class="score-input" id="writing-score" min="10" max="40" placeholder="35">
                    </div>
                    <div class="input-group">
                        <label class="input-label">Math Score (10-40)</label>
                        <input type="number" class="score-input" id="math-score" min="10" max="40" placeholder="35">
                    </div>
                </div>
                
                <div class="calculator-result">
                    <div class="total-score" id="calculated-total-score">1050</div>
                    <div class="score-breakdown">
                        <span>Evidence-Based Reading & Writing: <span id="ebrw-score">700</span></span>
                        <span>Math: <span id="math-section-score">350</span></span>
                    </div>
                </div>
            </div>
            
            ${this.renderCollegeRequirements()}
            ${this.renderGoalSetting()}
        `;
    }

    /**
     * Render college requirements
     */
    renderCollegeRequirements() {
        const requirements = SATData.resources.collegeRequirements;
        
        return `
            <div class="college-requirements">
                <h3><i class="fas fa-university"></i>College Score Requirements</h3>
                <p>${requirements.note}</p>
                
                <div class="college-grid">
                    ${requirements.schools.map(school => `
                        <div class="college-card">
                            <div class="college-name">${school.name}</div>
                            <div class="college-score-range">${school.range}</div>
                            <div class="college-type">${school.type}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Render goal setting
     */
    renderGoalSetting() {
        const goalSetting = SATData.scoreImprovement.goalSetting;
        
        return `
            <div class="sat-overview-card">
                <h3><i class="fas fa-target"></i>Set Your Score Goals</h3>
                <div class="strategy-grid">
                    ${goalSetting.categories.map(category => `
                        <div class="strategy-card">
                            <h4>${category.category}</h4>
                            <p><strong>Score Range:</strong> ${category.scoreRange}</p>
                            <p><strong>Percentile:</strong> ${category.percentile}</p>
                            <p><strong>Examples:</strong> ${category.examples.join(', ')}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    /**
     * Render test day section
     */
    renderTestDaySection() {
        const testDay = SATData.testDayPreparation;
        
        return `
            <div class="checklist-container">
                <h3><i class="fas fa-suitcase"></i>What to Bring</h3>
                ${testDay.whatToBring.map((item, index) => `
                    <div class="checklist-item">
                        <div class="checklist-checkbox" data-item="bring-${index}"></div>
                        <div class="checklist-content">
                            <div class="checklist-title">
                                ${item.item}
                                ${item.required ? '<span class="required-badge">Required</span>' : ''}
                            </div>
                            <div class="checklist-description">${item.description}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="sat-overview-card">
                <h3><i class="fas fa-building"></i>Test Center Procedures</h3>
                <ul class="strategy-list">
                    ${testDay.testCenterProcedures.map(procedure => `<li>${procedure}</li>`).join('')}
                </ul>
            </div>
            
            <div class="sat-overview-card">
                <h3><i class="fas fa-heart"></i>Stress Management</h3>
                <div class="strategy-grid">
                    ${testDay.stressManagement.map(technique => `
                        <div class="strategy-card">
                            <h4>${technique.technique}</h4>
                            <p>${technique.description}</p>
                            <ol>
                                ${technique.steps.map(step => `<li>${step}</li>`).join('')}
                            </ol>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="sat-overview-card">
                <h3><i class="fas fa-clock"></i>Last-Minute Review</h3>
                <ul class="strategy-list">
                    ${testDay.lastMinuteReview.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    /**
     * Switch between main sections
     */
    switchSection(sectionId) {
        // Update active tab
        Utils.selectAll('.sat-nav-tab').forEach(tab => {
            Utils.removeClass(tab, 'active');
        });
        Utils.addClass(Utils.select(`[data-section="${sectionId}"]`), 'active');

        // Update active content
        Utils.selectAll('.sat-content-section').forEach(section => {
            Utils.removeClass(section, 'active');
        });
        Utils.addClass(Utils.select(`#sat-${sectionId}`), 'active');

        this.currentSection = sectionId;
        
        // Initialize section-specific functionality
        if (sectionId === 'practice') {
            this.initializePracticeSection();
        } else if (sectionId === 'score-tools') {
            this.initializeScoreCalculator();
        }
    }

    /**
     * Switch between section content tabs
     */
    switchSectionContent(contentId) {
        const container = Utils.select('.section-strategy-container, .sat-content-section.active');
        if (!container) return;

        // Update active tab
        container.querySelectorAll('.section-tab').forEach(tab => {
            Utils.removeClass(tab, 'active');
        });
        Utils.addClass(container.querySelector(`[data-section="${contentId}"]`), 'active');

        // Update active content
        container.querySelectorAll('.section-content').forEach(content => {
            Utils.removeClass(content, 'active');
        });
        
        const activeContent = container.querySelector(`#strategy-${contentId}, #timeline-${contentId}, #practice-${contentId}`);
        if (activeContent) {
            Utils.addClass(activeContent, 'active');
        }
    }

    /**
     * Select an answer option
     */
    selectAnswer(option) {
        const container = option.closest('.practice-question-container');
        const questionId = container.getAttribute('data-question-id');
        const optionIndex = parseInt(option.getAttribute('data-option'));

        // Clear previous selections
        container.querySelectorAll('.answer-option').forEach(opt => {
            Utils.removeClass(opt, 'selected');
        });

        // Select current option
        Utils.addClass(option, 'selected');
        this.userAnswers[questionId] = optionIndex;

        // Enable check button
        const checkBtn = container.querySelector('.btn-check');
        checkBtn.disabled = false;

        // Save progress
        this.saveProgress();
    }

    /**
     * Check the selected answer
     */
    checkAnswer() {
        const activeQuestion = Utils.select('.practice-question-container:hover, .practice-question-container:focus-within');
        if (!activeQuestion) return;

        const questionId = activeQuestion.getAttribute('data-question-id');
        const userAnswer = this.userAnswers[questionId];
        
        if (userAnswer === undefined) return;

        // Find the correct answer from the data
        const [section, id] = questionId.split('-');
        const questions = SATData.practiceResources.sampleQuestions[section];
        const question = questions.find(q => q.id == id);
        
        if (!question) return;

        const isCorrect = userAnswer === question.correct;
        
        // Update answer options styling
        activeQuestion.querySelectorAll('.answer-option').forEach((option, index) => {
            Utils.removeClass(option, 'correct', 'incorrect');
            
            if (index === question.correct) {
                Utils.addClass(option, 'correct');
            } else if (index === userAnswer && !isCorrect) {
                Utils.addClass(option, 'incorrect');
            }
        });

        // Update progress
        this.updateProgress(questionId, isCorrect);
        
        // Show explanation
        this.showExplanation(questionId);
    }

    /**
     * Show/hide explanation
     */
    toggleExplanation() {
        const activeQuestion = Utils.select('.practice-question-container:hover, .practice-question-container:focus-within');
        if (!activeQuestion) return;

        const questionId = activeQuestion.getAttribute('data-question-id');
        const explanation = Utils.select(`#explanation-${questionId}`);
        
        if (explanation) {
            Utils.toggleClass(explanation, 'show');
        }
    }

    /**
     * Show explanation for a question
     */
    showExplanation(questionId) {
        const explanation = Utils.select(`#explanation-${questionId}`);
        if (explanation) {
            Utils.addClass(explanation, 'show');
        }
    }

    /**
     * Move to next question
     */
    nextQuestion() {
        // This would implement navigation between questions
        // For now, just scroll to next question
        const currentQuestion = Utils.select('.practice-question-container:hover, .practice-question-container:focus-within');
        if (currentQuestion) {
            const nextQuestion = currentQuestion.nextElementSibling;
            if (nextQuestion && nextQuestion.classList.contains('practice-question-container')) {
                nextQuestion.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }

    /**
     * Initialize practice section
     */
    initializePracticeSection() {
        // Reset timer if needed
        this.resetPracticeTimer();
    }

    /**
     * Start practice timer
     */
    startPracticeTimer() {
        if (this.practiceTimer) {
            clearInterval(this.practiceTimer);
        }

        // Set default time if not set (25 minutes for practice)
        if (this.timeRemaining === 0) {
            this.timeRemaining = 25 * 60; // 25 minutes in seconds
        }

        this.practiceTimer = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();

            if (this.timeRemaining <= 0) {
                this.pausePracticeTimer();
                this.showNotification('Time\'s up!', 'warning');
            }
        }, 1000);

        // Update button states
        Utils.select('.start-timer').textContent = 'Resume';
    }

    /**
     * Pause practice timer
     */
    pausePracticeTimer() {
        if (this.practiceTimer) {
            clearInterval(this.practiceTimer);
            this.practiceTimer = null;
        }
        Utils.select('.start-timer').textContent = 'Resume';
    }

    /**
     * Reset practice timer
     */
    resetPracticeTimer() {
        if (this.practiceTimer) {
            clearInterval(this.practiceTimer);
            this.practiceTimer = null;
        }
        this.timeRemaining = 25 * 60; // Reset to 25 minutes
        this.updateTimerDisplay();
        Utils.select('.start-timer').textContent = 'Start Timer';
    }

    /**
     * Update timer display
     */
    updateTimerDisplay() {
        const display = Utils.select('#practice-timer-display');
        if (!display) return;

        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        display.textContent = timeString;

        // Update styling based on time remaining
        Utils.removeClass(display, 'warning', 'danger');
        if (this.timeRemaining <= 300) { // 5 minutes
            Utils.addClass(display, 'danger');
        } else if (this.timeRemaining <= 600) { // 10 minutes
            Utils.addClass(display, 'warning');
        }
    }

    /**
     * Initialize score calculator
     */
    initializeScoreCalculator() {
        // Set default values
        Utils.select('#reading-score').value = 35;
        Utils.select('#writing-score').value = 35;
        Utils.select('#math-score').value = 35;
        
        this.updateScoreCalculation();
    }

    /**
     * Update score calculation
     */
    updateScoreCalculation() {
        const readingScore = parseInt(Utils.select('#reading-score').value) || 0;
        const writingScore = parseInt(Utils.select('#writing-score').value) || 0;
        const mathScore = parseInt(Utils.select('#math-score').value) || 0;

        // Calculate EBRW score (Reading + Writing) * 10
        const ebrwScore = (readingScore + writingScore) * 10;
        
        // Calculate Math section score
        const mathSectionScore = mathScore * 20;
        
        // Calculate total score
        const totalScore = ebrwScore + mathSectionScore;

        // Update display
        Utils.select('#calculated-total-score').textContent = totalScore;
        Utils.select('#ebrw-score').textContent = ebrwScore;
        Utils.select('#math-section-score').textContent = mathSectionScore;
    }

    /**
     * Toggle checklist item
     */
    toggleChecklistItem(checkbox) {
        Utils.toggleClass(checkbox, 'checked');
        
        // Save checklist state
        const itemId = checkbox.getAttribute('data-item');
        const isChecked = checkbox.classList.contains('checked');
        
        let checklist = StorageUtils.getLocal('sat_checklist', {});
        checklist[itemId] = isChecked;
        StorageUtils.setLocal('sat_checklist', checklist);
    }

    /**
     * Load checklist state
     */
    loadChecklistState() {
        const checklist = StorageUtils.getLocal('sat_checklist', {});
        
        Object.keys(checklist).forEach(itemId => {
            const checkbox = Utils.select(`[data-item="${itemId}"]`);
            if (checkbox && checklist[itemId]) {
                Utils.addClass(checkbox, 'checked');
            }
        });
    }

    /**
     * Update progress tracking
     */
    updateProgress(questionId, isCorrect) {
        this.userProgress.questionsAnswered = (this.userProgress.questionsAnswered || 0) + 1;
        
        if (isCorrect) {
            this.userProgress.correctAnswers = (this.userProgress.correctAnswers || 0) + 1;
        }

        this.saveProgress();
        
        // Update progress display if visible
        const progressContainer = Utils.select('.progress-container');
        if (progressContainer) {
            const accuracy = Math.round((this.userProgress.correctAnswers / this.userProgress.questionsAnswered) * 100);
            
            Utils.select('.progress-stat .stat-number').textContent = this.userProgress.questionsAnswered;
            Utils.selectAll('.progress-stat .stat-number')[1].textContent = this.userProgress.correctAnswers;
            Utils.selectAll('.progress-stat .stat-number')[3].textContent = `${accuracy}%`;
        }
    }

    /**
     * Initialize progress tracking
     */
    initializeProgressTracking() {
        // Load saved progress
        this.userProgress = this.loadProgress();
        
        // Load checklist state
        setTimeout(() => {
            this.loadChecklistState();
        }, 500);
    }

    /**
     * Load user progress from storage
     */
    loadProgress() {
        return StorageUtils.getLocal('sat_progress', {
            totalScore: 0,
            questionsAnswered: 0,
            correctAnswers: 0,
            practiceTests: 0,
            lastStudyDate: null
        });
    }

    /**
     * Save user progress to storage
     */
    saveProgress() {
        this.userProgress.lastStudyDate = new Date().toISOString();
        StorageUtils.setLocal('sat_progress', this.userProgress);
    }

    /**
     * Load bookmarked tips
     */
    loadBookmarks() {
        return StorageUtils.getLocal('sat_bookmarks', []);
    }

    /**
     * Save bookmarks
     */
    saveBookmarks() {
        StorageUtils.setLocal('sat_bookmarks', this.bookmarkedTips);
    }

    /**
     * Toggle bookmark for a tip
     */
    toggleBookmark(element) {
        const tipId = element.getAttribute('data-tip-id');
        const index = this.bookmarkedTips.indexOf(tipId);
        
        if (index > -1) {
            this.bookmarkedTips.splice(index, 1);
            Utils.removeClass(element, 'bookmarked');
        } else {
            this.bookmarkedTips.push(tipId);
            Utils.addClass(element, 'bookmarked');
        }
        
        this.saveBookmarks();
    }

    /**
     * Start a practice test
     */
    startPracticeTest(testId) {
        // This would implement full practice test functionality
        this.showNotification(`Starting ${testId} practice test...`, 'info');
        
        // Switch to practice section
        this.switchSection('practice');
        
        // Set appropriate timer based on test
        const test = SATData.practiceResources.practiceTests.find(t => t.id === testId);
        if (test) {
            this.timeRemaining = test.timeLimit * 60;
            this.updateTimerDisplay();
        }
    }

    /**
     * Show notification
     */
    showNotification(message, type = 'info') {
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            console.log(`${type.toUpperCase()}: ${message}`);
        }
    }

    /**
     * Get user statistics
     */
    getUserStats() {
        return {
            progress: this.userProgress,
            bookmarks: this.bookmarkedTips.length,
            currentSection: this.currentSection,
            questionsAnswered: Object.keys(this.userAnswers).length
        };
    }

    /**
     * Reset all progress
     */
    resetProgress() {
        this.userProgress = {
            totalScore: 0,
            questionsAnswered: 0,
            correctAnswers: 0,
            practiceTests: 0,
            lastStudyDate: null
        };
        this.userAnswers = {};
        this.bookmarkedTips = [];
        
        StorageUtils.removeLocal('sat_progress');
        StorageUtils.removeLocal('sat_bookmarks');
        StorageUtils.removeLocal('sat_checklist');
        
        this.showNotification('Progress reset successfully', 'success');
    }
}

// Initialize SAT Prep when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if we're on a page that has the SAT prep section
    if (Utils.select('#sat-prep')) {
        // Create instance but don't render content immediately
        window.satPrep = new SATPrep();
        console.log('SAT Prep module loaded');
        
        // Listen for hash changes to render content when SAT prep is accessed
        const checkAndRenderSAT = () => {
            const hash = window.location.hash.substring(1);
            if (hash === 'sat-prep' && window.satPrep) {
                setTimeout(() => {
                    window.satPrep.renderSATContent();
                }, 100);
            }
        };
        
        // Listen for hash changes
        window.addEventListener('hashchange', checkAndRenderSAT);
        
        // Check initial hash
        checkAndRenderSAT();
        
        // Also listen for programmatic navigation
        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-section="sat-prep"], [href="#sat-prep"]');
            if (link) {
                setTimeout(() => {
                    if (window.location.hash === '#sat-prep') {
                        window.satPrep.renderSATContent();
                    }
                }, 200);
            }
        });
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SATPrep;
}