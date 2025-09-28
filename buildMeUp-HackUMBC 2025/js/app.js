/**
 * Build Me Up - Main Application
 * Main application logic and initialization
 */

class BuildMeUpApp {
    constructor() {
        this.version = '1.0.0';
        this.initialized = false;
        this.features = {
            darkMode: false,
            notifications: true,
            analytics: true
        };
        // Statistics will be managed by StatisticsManager
        this.stats = null;
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        if (this.initialized) return;

        console.log(`Build Me Up v${this.version} - Initializing...`);
        
        this.loadUserPreferences();
        this.initializeComponents();
        this.bindGlobalEvents();
        this.startAnimations();
        this.initializeStats();
        
        this.initialized = true;
        console.log('Build Me Up - Application initialized successfully');
    }

    /**
     * Load user preferences from storage
     */
    loadUserPreferences() {
        const preferences = StorageUtils.getLocal('user_preferences', {});
        this.features = { ...this.features, ...preferences };
        
        // Apply dark mode if enabled
        if (this.features.darkMode) {
            this.toggleDarkMode(true);
        }
    }

    /**
     * Initialize application components
     */
    initializeComponents() {
        this.initializeSignInModal();
        this.initializeNotificationSystem();
        this.initializeSearchFunctionality();
        this.initializeProgressTracking();
        this.initializeAccessibility();
    }

    /**
     * Bind global event listeners
     */
    bindGlobalEvents() {
        // Sign in button
        Utils.on('#signin-btn, .mobile-signin-btn', 'click', () => {
            this.showSignInModal();
        });

        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });

        // Window focus/blur events
        window.addEventListener('focus', () => {
            this.handleWindowFocus();
        });

        window.addEventListener('blur', () => {
            this.handleWindowBlur();
        });

        // Online/offline status
        window.addEventListener('online', () => {
            this.handleOnlineStatus(true);
        });

        window.addEventListener('offline', () => {
            this.handleOnlineStatus(false);
        });

        // Scroll events for header behavior
        let lastScrollY = window.scrollY;
        window.addEventListener('scroll', TimingUtils.throttle(() => {
            this.handleScroll(lastScrollY);
            lastScrollY = window.scrollY;
        }, 100));

        // Error handling
        window.addEventListener('error', (e) => {
            this.handleGlobalError(e);
        });

        // Unhandled promise rejections
        window.addEventListener('unhandledrejection', (e) => {
            this.handleUnhandledRejection(e);
        });
    }

    /**
     * Start animations and counters
     */
    startAnimations() {
        // Animate hero stats when they come into view
        this.observeElements('.stat-number', (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                }
            });
        });

        // Animate action cards
        this.observeElements('.action-card', (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        Utils.addClass(entry.target, 'animate-fade-in');
                    }, index * 100);
                }
            });
        });
    }

    /**
     * Initialize statistics display
     */
    initializeStats() {
        // Wait for statistics manager to be available
        if (window.statisticsManager) {
            const stats = window.statisticsManager.getStats();
            
            // Update hero stats with real values
            const studentsElement = Utils.select('#students-helped');
            const successElement = Utils.select('#success-rate');
            const resourcesElement = Utils.select('#resources-available');

            if (studentsElement && stats.studentsHelped) {
                studentsElement.textContent = `${stats.studentsHelped}+`;
            }
            if (successElement && stats.successRate) {
                successElement.textContent = `${stats.successRate}%`;
            }
            if (resourcesElement && stats.resourcesAvailable) {
                resourcesElement.textContent = `${stats.resourcesAvailable}+`;
            }
        } else {
            // Use default values if statistics manager not available
            const studentsElement = Utils.select('#students-helped');
            const successElement = Utils.select('#success-rate');
            const resourcesElement = Utils.select('#resources-available');

            if (studentsElement) studentsElement.textContent = '10,000+';
            if (successElement) successElement.textContent = '95%';
            if (resourcesElement) resourcesElement.textContent = '500+';
        }
    }

    /**
     * Initialize sign-in modal
     */
    initializeSignInModal() {
        // Create modal HTML
        const modalHTML = `
            <div class="modal-overlay" id="signin-modal">
                <div class="modal">
                    <div class="modal-header">
                        <h3 class="modal-title">Welcome to Build Me Up</h3>
                        <button class="modal-close" id="close-signin-modal">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="auth-tabs">
                            <button class="auth-tab active" data-tab="signin">Sign In</button>
                            <button class="auth-tab" data-tab="signup">Create Account</button>
                        </div>
                        
                        <!-- Sign In Form -->
                        <form id="signin-form" class="auth-form active">
                            <div class="form-group">
                                <label class="form-label" for="signin-email">Email Address</label>
                                <input type="email" id="signin-email" class="form-input" required>
                                <div class="form-error" id="signin-email-error"></div>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="signin-password">Password</label>
                                <input type="password" id="signin-password" class="form-input" required>
                                <div class="form-error" id="signin-password-error"></div>
                            </div>
                            <div class="form-group">
                                <label class="flex items-center gap-2">
                                    <input type="checkbox" id="remember-me">
                                    <span>Remember me</span>
                                </label>
                            </div>
                            <button type="submit" class="btn btn-primary full-width">Sign In</button>
                        </form>
                        
                        <!-- Sign Up Form -->
                        <form id="signup-form" class="auth-form">
                            <div class="form-group">
                                <label class="form-label" for="signup-first-name">First Name</label>
                                <input type="text" id="signup-first-name" class="form-input" required>
                                <div class="form-error" id="signup-first-name-error"></div>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="signup-last-name">Last Name</label>
                                <input type="text" id="signup-last-name" class="form-input" required>
                                <div class="form-error" id="signup-last-name-error"></div>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="signup-email">Email Address</label>
                                <input type="email" id="signup-email" class="form-input" required>
                                <div class="form-error" id="signup-email-error"></div>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="signup-password">Password</label>
                                <input type="password" id="signup-password" class="form-input" required>
                                <div class="form-error" id="signup-password-error"></div>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="school-name">School Name</label>
                                <input type="text" id="school-name" class="form-input" placeholder="Enter your current school" required>
                                <div class="form-error" id="school-name-error"></div>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="grade-level">Grade Level</label>
                                <select id="grade-level" class="form-input" required>
                                    <option value="">Select your grade level</option>
                                    <option value="9th Grade">9th Grade (Freshman)</option>
                                    <option value="10th Grade">10th Grade (Sophomore)</option>
                                    <option value="11th Grade">11th Grade (Junior)</option>
                                    <option value="12th Grade">12th Grade (Senior)</option>
                                    <option value="College Freshman">College Freshman</option>
                                    <option value="College Sophomore">College Sophomore</option>
                                    <option value="College Junior">College Junior</option>
                                    <option value="College Senior">College Senior</option>
                                    <option value="Graduate Student">Graduate Student</option>
                                    <option value="Other">Other</option>
                                </select>
                                <div class="form-error" id="grade-level-error"></div>
                            </div>
                            <div class="form-group">
                                <label class="form-label" for="graduation-year">Expected Graduation Year</label>
                                <select id="graduation-year" class="form-input" required>
                                    <option value="">Select graduation year</option>
                                    ${this.generateGraduationYears()}
                                </select>
                                <div class="form-error" id="graduation-year-error"></div>
                            </div>
                            <button type="submit" class="btn btn-primary full-width">Create Account</button>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-ghost" id="cancel-auth">Cancel</button>
                    </div>
                </div>
            </div>
        `;

        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Bind modal events
        Utils.on('#close-signin-modal, #cancel-auth', 'click', () => {
            this.hideSignInModal();
        });

        Utils.on('#signin-modal', 'click', (e) => {
            if (e.target.id === 'signin-modal') {
                this.hideSignInModal();
            }
        });

        // Auth tab switching
        Utils.on(document, 'click', (e) => {
            const tab = e.target.getAttribute('data-tab');
            if (tab) {
                this.switchAuthTab(tab);
            }
        }, '.auth-tab');

        Utils.on('#signin-form', 'submit', (e) => {
            e.preventDefault();
            this.handleSignIn();
        });

        Utils.on('#signup-form', 'submit', (e) => {
            e.preventDefault();
            this.handleSignUp();
        });
    }

    /**
     * Initialize notification system
     */
    initializeNotificationSystem() {
        this.notifications = [];
        
        // Create notification container
        const notificationContainer = Utils.createElement('div', {
            id: 'notification-container',
            className: 'notification-container'
        });
        
        document.body.appendChild(notificationContainer);
    }

    /**
     * Initialize search functionality
     */
    initializeSearchFunctionality() {
        // Add search functionality to be implemented later
        console.log('Search functionality initialized');
    }

    /**
     * Initialize progress tracking
     */
    initializeProgressTracking() {
        // Track user progress through sections
        this.userProgress = StorageUtils.getLocal('user_progress', {});
        console.log('Progress tracking initialized');
    }

    /**
     * Initialize accessibility features
     */
    initializeAccessibility() {
        // Add skip navigation link
        const skipLink = Utils.createElement('a', {
            href: '#main-content',
            className: 'skip-link',
            style: 'position: absolute; left: -9999px; z-index: 999; padding: 8px; background: #000; color: #fff; text-decoration: none;'
        }, 'Skip to main content');

        skipLink.addEventListener('focus', () => {
            skipLink.style.left = '0';
        });

        skipLink.addEventListener('blur', () => {
            skipLink.style.left = '-9999px';
        });

        document.body.insertBefore(skipLink, document.body.firstChild);

        // Add ARIA labels and roles where needed
        this.enhanceAccessibility();
    }

    /**
     * Handle keyboard shortcuts
     */
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + K for search (to be implemented)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            console.log('Search shortcut triggered');
        }

        // Alt + H for home
        if (e.altKey && e.key === 'h') {
            e.preventDefault();
            window.navigateTo('home');
        }

        // Alt + S for sign in
        if (e.altKey && e.key === 's') {
            e.preventDefault();
            this.showSignInModal();
        }
    }

    /**
     * Handle window focus
     */
    handleWindowFocus() {
        // Resume any paused animations or processes
        console.log('Window focused');
    }

    /**
     * Handle window blur
     */
    handleWindowBlur() {
        // Pause non-essential processes
        console.log('Window blurred');
    }

    /**
     * Handle online/offline status
     */
    handleOnlineStatus(isOnline) {
        if (isOnline) {
            this.showNotification('You are back online!', 'success');
        } else {
            this.showNotification('You are offline. Some features may not work.', 'warning');
        }
    }

    /**
     * Handle scroll events
     */
    handleScroll(lastScrollY) {
        const header = Utils.select('.header');
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // Scrolling down - hide header
            Utils.addClass(header, 'header-hidden');
        } else {
            // Scrolling up - show header
            Utils.removeClass(header, 'header-hidden');
        }

        // Add shadow to header when scrolled
        if (currentScrollY > 10) {
            Utils.addClass(header, 'header-scrolled');
        } else {
            Utils.removeClass(header, 'header-scrolled');
        }
    }

    /**
     * Handle global errors
     */
    handleGlobalError(error) {
        console.error('Global error:', error);
        if (this.features.notifications) {
            this.showNotification('An error occurred. Please try again.', 'error');
        }
    }

    /**
     * Handle unhandled promise rejections
     */
    handleUnhandledRejection(event) {
        console.error('Unhandled promise rejection:', event.reason);
        event.preventDefault();
    }

    /**
     * Switch between auth tabs
     */
    switchAuthTab(tab) {
        // Update tab buttons
        Utils.selectAll('.auth-tab').forEach(tabBtn => {
            Utils.removeClass(tabBtn, 'active');
        });
        Utils.addClass(Utils.select(`[data-tab="${tab}"]`), 'active');

        // Update forms
        Utils.selectAll('.auth-form').forEach(form => {
            Utils.removeClass(form, 'active');
        });
        Utils.addClass(Utils.select(`#${tab}-form`), 'active');

        // Update modal title
        const title = tab === 'signin' ? 'Sign In to Build Me Up' : 'Create Your Account';
        Utils.select('.modal-title').textContent = title;
    }

    /**
     * Generate graduation years for dropdown
     */
    generateGraduationYears() {
        const currentYear = new Date().getFullYear();
        const years = [];
        for (let i = currentYear; i <= currentYear + 10; i++) {
            years.push(`<option value="${i}">${i}</option>`);
        }
        return years.join('');
    }

    /**
     * Show sign-in modal
     */
    showSignInModal() {
        const modal = Utils.select('#signin-modal');
        if (modal) {
            Utils.addClass(modal, 'active');
            const emailInput = Utils.select('#signin-email');
            if (emailInput) emailInput.focus();
        }
    }

    /**
     * Hide sign-in modal
     */
    hideSignInModal() {
        const modal = Utils.select('#signin-modal');
        if (modal) {
            Utils.removeClass(modal, 'active');
        }
    }

    /**
     * Handle sign-in form submission
     */
    handleSignIn() {
        const email = Utils.select('#signin-email').value;
        const password = Utils.select('#signin-password').value;
        const rememberMe = Utils.select('#remember-me').checked;

        // Clear previous errors
        Utils.select('#signin-email-error').textContent = '';
        Utils.select('#signin-password-error').textContent = '';

        // Validate inputs
        let hasErrors = false;

        if (!ValidationUtils.isValidEmail(email)) {
            Utils.select('#signin-email-error').textContent = 'Please enter a valid email address';
            hasErrors = true;
        }

        if (password.length < 6) {
            Utils.select('#signin-password-error').textContent = 'Password must be at least 6 characters';
            hasErrors = true;
        }

        if (hasErrors) return;

        // Check if user exists in storage
        const existingUsers = StorageUtils.getLocal('registered_users', []);
        const user = existingUsers.find(u => u.email === email);

        if (!user) {
            Utils.select('#signin-email-error').textContent = 'No account found with this email address';
            return;
        }

        // Simulate password check (in real app, this would be properly hashed)
        if (user.password !== password) {
            Utils.select('#signin-password-error').textContent = 'Incorrect password';
            return;
        }

        // Simulate sign-in process
        this.showNotification('Signing in...', 'info');
        
        setTimeout(() => {
            this.showNotification(`Welcome back, ${user.firstName}!`, 'success');
            this.hideSignInModal();
            
            // Store user session
            StorageUtils.setLocal('user_session', {
                ...user,
                signedInAt: new Date().toISOString(),
                rememberMe
            });
            
            this.updateUIForSignedInUser(user);
        }, 1500);
    }

    /**
     * Handle sign-up form submission
     */
    handleSignUp() {
        const firstName = Utils.select('#signup-first-name').value.trim();
        const lastName = Utils.select('#signup-last-name').value.trim();
        const email = Utils.select('#signup-email').value.trim();
        const password = Utils.select('#signup-password').value;
        const schoolName = Utils.select('#school-name').value.trim();
        const gradeLevel = Utils.select('#grade-level').value;
        const graduationYear = Utils.select('#graduation-year').value;

        // Clear previous errors
        Utils.selectAll('.form-error').forEach(error => error.textContent = '');

        // Validate inputs
        let hasErrors = false;

        if (firstName.length < 2) {
            Utils.select('#signup-first-name-error').textContent = 'First name must be at least 2 characters';
            hasErrors = true;
        }

        if (lastName.length < 2) {
            Utils.select('#signup-last-name-error').textContent = 'Last name must be at least 2 characters';
            hasErrors = true;
        }

        if (!ValidationUtils.isValidEmail(email)) {
            Utils.select('#signup-email-error').textContent = 'Please enter a valid email address';
            hasErrors = true;
        }

        const passwordValidation = ValidationUtils.validatePassword(password);
        if (!passwordValidation.isValid) {
            Utils.select('#signup-password-error').textContent = passwordValidation.feedback[0];
            hasErrors = true;
        }

        if (schoolName.length < 2) {
            Utils.select('#school-name-error').textContent = 'Please enter your school name';
            hasErrors = true;
        }

        if (!gradeLevel) {
            Utils.select('#grade-level-error').textContent = 'Please select your grade level';
            hasErrors = true;
        }

        if (!graduationYear) {
            Utils.select('#graduation-year-error').textContent = 'Please select your graduation year';
            hasErrors = true;
        }

        // Check if email already exists
        const existingUsers = StorageUtils.getLocal('registered_users', []);
        if (existingUsers.find(u => u.email === email)) {
            Utils.select('#signup-email-error').textContent = 'An account with this email already exists';
            hasErrors = true;
        }

        if (hasErrors) return;

        // Create new user account
        const newUser = {
            id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            firstName,
            lastName,
            email,
            password, // In real app, this would be hashed
            schoolName,
            gradeLevel,
            graduationYear,
            createdAt: new Date().toISOString(),
            starredTips: [],
            preferences: {
                notifications: true,
                darkMode: false,
                emailUpdates: true
            }
        };

        // Save user to storage
        existingUsers.push(newUser);
        StorageUtils.setLocal('registered_users', existingUsers);

        // Simulate account creation process
        this.showNotification('Creating your account...', 'info');
        
        setTimeout(() => {
            this.showNotification(`Welcome to Build Me Up, ${firstName}!`, 'success');
            this.hideSignInModal();
            
            // Store user session
            StorageUtils.setLocal('user_session', {
                ...newUser,
                signedInAt: new Date().toISOString(),
                rememberMe: true
            });
            
            this.updateUIForSignedInUser(newUser);
        }, 2000);
    }

    /**
     * Update UI for signed-in user
     */
    updateUIForSignedInUser(user) {
        const signinButtons = Utils.selectAll('#signin-btn, .mobile-signin-btn');
        const displayName = typeof user === 'string' ? user.split('@')[0] : user.firstName;
        
        signinButtons.forEach(btn => {
            btn.innerHTML = `<i class="fas fa-user-circle"></i><span>${displayName}</span>`;
            btn.onclick = () => this.showUserProfile();
        });
    }

    /**
     * Show user profile
     */
    showUserProfile() {
        const userSession = StorageUtils.getLocal('user_session', null);
        if (!userSession) return;

        const profileHTML = `
            <div class="user-profile-modal">
                <h3>User Profile</h3>
                <div class="profile-info">
                    <p><strong>Name:</strong> ${userSession.firstName} ${userSession.lastName}</p>
                    <p><strong>Email:</strong> ${userSession.email}</p>
                    <p><strong>School:</strong> ${userSession.schoolName}</p>
                    <p><strong>Grade Level:</strong> ${userSession.gradeLevel}</p>
                    <p><strong>Graduation Year:</strong> ${userSession.graduationYear}</p>
                    <p><strong>Member Since:</strong> ${FormatUtils.formatDate(userSession.createdAt)}</p>
                </div>
                <div class="profile-stats">
                    <h4>Your Activity</h4>
                    <p><strong>Starred Tips:</strong> ${userSession.starredTips?.length || 0}</p>
                </div>
                <div class="profile-actions">
                    <button class="btn btn-ghost" onclick="buildMeUpApp.signOut()">Sign Out</button>
                </div>
            </div>
        `;

        this.showModal('User Profile', profileHTML);
    }

    /**
     * Sign out user
     */
    signOut() {
        StorageUtils.removeLocal('user_session');
        
        // Reset UI
        const signinButtons = Utils.selectAll('#signin-btn, .mobile-signin-btn');
        signinButtons.forEach(btn => {
            btn.innerHTML = `<i class="fas fa-user"></i><span>Sign In</span>`;
            btn.onclick = () => this.showSignInModal();
        });

        this.showNotification('You have been signed out', 'info');
        
        // Close any open modals
        const modals = Utils.selectAll('.modal-overlay');
        modals.forEach(modal => modal.remove());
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
            <div style="background: white; border-radius: var(--radius-xl); max-width: 500px; width: 90%; max-height: 80vh; overflow: hidden;">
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
     * Show notification
     */
    showNotification(message, type = 'info', duration = 5000) {
        if (!this.features.notifications) return;

        const notification = Utils.createElement('div', {
            className: `notification ${type}`
        }, `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `);

        const container = Utils.select('#notification-container');
        container.appendChild(notification);

        // Show notification
        setTimeout(() => {
            Utils.addClass(notification, 'show');
        }, 100);

        // Auto-hide notification
        const hideTimeout = setTimeout(() => {
            this.hideNotification(notification);
        }, duration);

        // Manual close
        Utils.on(notification, 'click', (e) => {
            if (e.target.closest('.notification-close')) {
                clearTimeout(hideTimeout);
                this.hideNotification(notification);
            }
        });

        this.notifications.push({ element: notification, timeout: hideTimeout });
    }

    /**
     * Hide notification
     */
    hideNotification(notification) {
        Utils.removeClass(notification, 'show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    /**
     * Animate counter elements
     */
    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
        const duration = 2000;
        const start = 0;
        let startTime = null;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const current = Math.floor(progress * target);
            
            const suffix = element.textContent.replace(/[\d,]/g, '');
            element.textContent = FormatUtils.formatNumber(current) + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    /**
     * Observe elements for intersection
     */
    observeElements(selector, callback) {
        const observer = new IntersectionObserver(callback, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        Utils.selectAll(selector).forEach(element => {
            observer.observe(element);
        });
    }

    /**
     * Toggle dark mode
     */
    toggleDarkMode(enable = null) {
        const shouldEnable = enable !== null ? enable : !this.features.darkMode;
        
        if (shouldEnable) {
            Utils.addClass(document.body, 'dark-mode');
            this.features.darkMode = true;
        } else {
            Utils.removeClass(document.body, 'dark-mode');
            this.features.darkMode = false;
        }

        // Save preference
        StorageUtils.setLocal('user_preferences', this.features);
    }

    /**
     * Enhance accessibility
     */
    enhanceAccessibility() {
        // Add ARIA labels to navigation
        const navLinks = Utils.selectAll('.nav-link, .mobile-nav-link');
        navLinks.forEach(link => {
            const text = link.textContent.trim();
            link.setAttribute('aria-label', `Navigate to ${text}`);
        });

        // Add ARIA labels to action cards
        const actionCards = Utils.selectAll('.action-card');
        actionCards.forEach(card => {
            const title = card.querySelector('.action-title')?.textContent;
            if (title) {
                card.setAttribute('aria-label', `Learn more about ${title}`);
                card.setAttribute('role', 'button');
                card.setAttribute('tabindex', '0');
            }
        });

        // Add keyboard navigation to action cards
        Utils.on(document, 'keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const card = e.target.closest('.action-card');
                if (card) {
                    e.preventDefault();
                    card.click();
                }
            }
        }, '.action-card');
    }

    /**
     * Get application info
     */
    getAppInfo() {
        return {
            version: this.version,
            initialized: this.initialized,
            features: this.features,
            stats: this.stats
        };
    }

    /**
     * Update application stats (delegated to StatisticsManager)
     */
    updateStats(newStats) {
        if (window.statisticsManager) {
            // Update through statistics manager
            Object.entries(newStats).forEach(([key, value]) => {
                window.statisticsManager.incrementStat(key, value);
            });
        }
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create global app instance
    window.buildMeUpApp = new BuildMeUpApp();
    
    // Expose app methods globally
    window.showNotification = (message, type, duration) => 
        window.buildMeUpApp.showNotification(message, type, duration);
    
    window.toggleDarkMode = () => window.buildMeUpApp.toggleDarkMode();
    
    // Add CSS for header scroll behavior
    const style = document.createElement('style');
    style.textContent = `
        .header-hidden {
            transform: translateY(-100%);
        }
        
        .header-scrolled {
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .notification-container {
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 1100;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            padding: 4px;
            border-radius: 4px;
            opacity: 0.8;
        }
        
        .notification-close:hover {
            opacity: 1;
            background: rgba(255, 255, 255, 0.2);
        }
    `;
    document.head.appendChild(style);
    
    console.log('Build Me Up application ready!');
});