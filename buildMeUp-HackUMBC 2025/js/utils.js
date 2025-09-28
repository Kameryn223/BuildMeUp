/**
 * Build Me Up - Utility Functions
 * Common utility functions used throughout the application
 */

// DOM Utility Functions
const Utils = {
    /**
     * Select a single element from the DOM
     * @param {string} selector - CSS selector
     * @param {Element} parent - Parent element (optional)
     * @returns {Element|null}
     */
    select(selector, parent = document) {
        return parent.querySelector(selector);
    },

    /**
     * Select multiple elements from the DOM
     * @param {string} selector - CSS selector
     * @param {Element} parent - Parent element (optional)
     * @returns {NodeList}
     */
    selectAll(selector, parent = document) {
        return parent.querySelectorAll(selector);
    },

    /**
     * Create a new DOM element with optional attributes and content
     * @param {string} tag - HTML tag name
     * @param {Object} attributes - Element attributes
     * @param {string} content - Inner HTML content
     * @returns {Element}
     */
    createElement(tag, attributes = {}, content = '') {
        const element = document.createElement(tag);
        
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'className') {
                element.className = value;
            } else if (key === 'dataset') {
                Object.entries(value).forEach(([dataKey, dataValue]) => {
                    element.dataset[dataKey] = dataValue;
                });
            } else {
                element.setAttribute(key, value);
            }
        });
        
        if (content) {
            element.innerHTML = content;
        }
        
        return element;
    },

    /**
     * Add event listener with optional delegation
     * @param {Element|string} target - Target element or selector
     * @param {string} event - Event type
     * @param {Function} handler - Event handler
     * @param {string} delegate - Delegation selector (optional)
     */
    on(target, event, handler, delegate = null) {
        const element = typeof target === 'string' ? this.select(target) : target;
        
        if (!element) return;
        
        if (delegate) {
            element.addEventListener(event, (e) => {
                if (e.target.matches(delegate) || e.target.closest(delegate)) {
                    handler.call(e.target.closest(delegate) || e.target, e);
                }
            });
        } else {
            element.addEventListener(event, handler);
        }
    },

    /**
     * Remove event listener
     * @param {Element|string} target - Target element or selector
     * @param {string} event - Event type
     * @param {Function} handler - Event handler
     */
    off(target, event, handler) {
        const element = typeof target === 'string' ? this.select(target) : target;
        if (element) {
            element.removeEventListener(event, handler);
        }
    },

    /**
     * Toggle class on element
     * @param {Element|string} target - Target element or selector
     * @param {string} className - Class name to toggle
     */
    toggleClass(target, className) {
        const element = typeof target === 'string' ? this.select(target) : target;
        if (element) {
            element.classList.toggle(className);
        }
    },

    /**
     * Add class to element
     * @param {Element|string} target - Target element or selector
     * @param {string} className - Class name to add
     */
    addClass(target, className) {
        const element = typeof target === 'string' ? this.select(target) : target;
        if (element) {
            element.classList.add(className);
        }
    },

    /**
     * Remove class from element
     * @param {Element|string} target - Target element or selector
     * @param {string} className - Class name to remove
     */
    removeClass(target, className) {
        const element = typeof target === 'string' ? this.select(target) : target;
        if (element) {
            element.classList.remove(className);
        }
    },

    /**
     * Check if element has class
     * @param {Element|string} target - Target element or selector
     * @param {string} className - Class name to check
     * @returns {boolean}
     */
    hasClass(target, className) {
        const element = typeof target === 'string' ? this.select(target) : target;
        return element ? element.classList.contains(className) : false;
    }
};

// Animation Utilities
const AnimationUtils = {
    /**
     * Smooth scroll to element
     * @param {Element|string} target - Target element or selector
     * @param {number} offset - Offset from top (optional)
     */
    scrollTo(target, offset = 0) {
        const element = typeof target === 'string' ? Utils.select(target) : target;
        if (element) {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    },

    /**
     * Fade in element
     * @param {Element|string} target - Target element or selector
     * @param {number} duration - Animation duration in ms
     */
    fadeIn(target, duration = 300) {
        const element = typeof target === 'string' ? Utils.select(target) : target;
        if (!element) return;
        
        element.style.opacity = '0';
        element.style.display = 'block';
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const opacity = Math.min(progress / duration, 1);
            
            element.style.opacity = opacity;
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },

    /**
     * Fade out element
     * @param {Element|string} target - Target element or selector
     * @param {number} duration - Animation duration in ms
     */
    fadeOut(target, duration = 300) {
        const element = typeof target === 'string' ? Utils.select(target) : target;
        if (!element) return;
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const opacity = Math.max(1 - (progress / duration), 0);
            
            element.style.opacity = opacity;
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                element.style.display = 'none';
            }
        };
        
        requestAnimationFrame(animate);
    },

    /**
     * Slide down element
     * @param {Element|string} target - Target element or selector
     * @param {number} duration - Animation duration in ms
     */
    slideDown(target, duration = 300) {
        const element = typeof target === 'string' ? Utils.select(target) : target;
        if (!element) return;
        
        element.style.height = '0';
        element.style.overflow = 'hidden';
        element.style.display = 'block';
        
        const targetHeight = element.scrollHeight;
        let start = null;
        
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const height = Math.min((progress / duration) * targetHeight, targetHeight);
            
            element.style.height = height + 'px';
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                element.style.height = '';
                element.style.overflow = '';
            }
        };
        
        requestAnimationFrame(animate);
    },

    /**
     * Slide up element
     * @param {Element|string} target - Target element or selector
     * @param {number} duration - Animation duration in ms
     */
    slideUp(target, duration = 300) {
        const element = typeof target === 'string' ? Utils.select(target) : target;
        if (!element) return;
        
        const startHeight = element.scrollHeight;
        element.style.height = startHeight + 'px';
        element.style.overflow = 'hidden';
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const height = Math.max(startHeight - (progress / duration) * startHeight, 0);
            
            element.style.height = height + 'px';
            
            if (progress < duration) {
                requestAnimationFrame(animate);
            } else {
                element.style.display = 'none';
                element.style.height = '';
                element.style.overflow = '';
            }
        };
        
        requestAnimationFrame(animate);
    }
};

// Storage Utilities
const StorageUtils = {
    /**
     * Set item in localStorage
     * @param {string} key - Storage key
     * @param {*} value - Value to store
     */
    setLocal(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    },

    /**
     * Get item from localStorage
     * @param {string} key - Storage key
     * @param {*} defaultValue - Default value if key doesn't exist
     * @returns {*}
     */
    getLocal(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    },

    /**
     * Remove item from localStorage
     * @param {string} key - Storage key
     */
    removeLocal(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removing from localStorage:', error);
        }
    },

    /**
     * Clear all localStorage
     */
    clearLocal() {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Error clearing localStorage:', error);
        }
    },

    /**
     * Set item in sessionStorage
     * @param {string} key - Storage key
     * @param {*} value - Value to store
     */
    setSession(key, value) {
        try {
            sessionStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Error saving to sessionStorage:', error);
        }
    },

    /**
     * Get item from sessionStorage
     * @param {string} key - Storage key
     * @param {*} defaultValue - Default value if key doesn't exist
     * @returns {*}
     */
    getSession(key, defaultValue = null) {
        try {
            const item = sessionStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Error reading from sessionStorage:', error);
            return defaultValue;
        }
    }
};

// Validation Utilities
const ValidationUtils = {
    /**
     * Validate email address
     * @param {string} email - Email to validate
     * @returns {boolean}
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Validate password strength
     * @param {string} password - Password to validate
     * @returns {Object} - Validation result with score and feedback
     */
    validatePassword(password) {
        const result = {
            score: 0,
            feedback: [],
            isValid: false
        };

        if (password.length >= 8) {
            result.score += 1;
        } else {
            result.feedback.push('Password must be at least 8 characters long');
        }

        if (/[a-z]/.test(password)) {
            result.score += 1;
        } else {
            result.feedback.push('Password must contain lowercase letters');
        }

        if (/[A-Z]/.test(password)) {
            result.score += 1;
        } else {
            result.feedback.push('Password must contain uppercase letters');
        }

        if (/\d/.test(password)) {
            result.score += 1;
        } else {
            result.feedback.push('Password must contain numbers');
        }

        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            result.score += 1;
        } else {
            result.feedback.push('Password must contain special characters');
        }

        result.isValid = result.score >= 4;
        return result;
    },

    /**
     * Validate phone number
     * @param {string} phone - Phone number to validate
     * @returns {boolean}
     */
    isValidPhone(phone) {
        const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    },

    /**
     * Validate URL
     * @param {string} url - URL to validate
     * @returns {boolean}
     */
    isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }
};

// Format Utilities
const FormatUtils = {
    /**
     * Format number with commas
     * @param {number} num - Number to format
     * @returns {string}
     */
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },

    /**
     * Format currency
     * @param {number} amount - Amount to format
     * @param {string} currency - Currency code (default: USD)
     * @returns {string}
     */
    formatCurrency(amount, currency = 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(amount);
    },

    /**
     * Format date
     * @param {Date|string} date - Date to format
     * @param {Object} options - Formatting options
     * @returns {string}
     */
    formatDate(date, options = {}) {
        const defaultOptions = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        
        const formatOptions = { ...defaultOptions, ...options };
        const dateObj = typeof date === 'string' ? new Date(date) : date;
        
        return new Intl.DateTimeFormat('en-US', formatOptions).format(dateObj);
    },

    /**
     * Format relative time (e.g., "2 hours ago")
     * @param {Date|string} date - Date to format
     * @returns {string}
     */
    formatRelativeTime(date) {
        const dateObj = typeof date === 'string' ? new Date(date) : date;
        const now = new Date();
        const diffInSeconds = Math.floor((now - dateObj) / 1000);

        const intervals = [
            { label: 'year', seconds: 31536000 },
            { label: 'month', seconds: 2592000 },
            { label: 'week', seconds: 604800 },
            { label: 'day', seconds: 86400 },
            { label: 'hour', seconds: 3600 },
            { label: 'minute', seconds: 60 },
            { label: 'second', seconds: 1 }
        ];

        for (const interval of intervals) {
            const count = Math.floor(diffInSeconds / interval.seconds);
            if (count >= 1) {
                return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
            }
        }

        return 'just now';
    },

    /**
     * Truncate text
     * @param {string} text - Text to truncate
     * @param {number} maxLength - Maximum length
     * @param {string} suffix - Suffix to add (default: '...')
     * @returns {string}
     */
    truncateText(text, maxLength, suffix = '...') {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength - suffix.length) + suffix;
    },

    /**
     * Capitalize first letter
     * @param {string} str - String to capitalize
     * @returns {string}
     */
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },

    /**
     * Convert to title case
     * @param {string} str - String to convert
     * @returns {string}
     */
    toTitleCase(str) {
        return str.replace(/\w\S*/g, (txt) => 
            txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
    }
};

// Debounce and Throttle Utilities
const TimingUtils = {
    /**
     * Debounce function execution
     * @param {Function} func - Function to debounce
     * @param {number} wait - Wait time in milliseconds
     * @param {boolean} immediate - Execute immediately on first call
     * @returns {Function}
     */
    debounce(func, wait, immediate = false) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func.apply(this, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(this, args);
        };
    },

    /**
     * Throttle function execution
     * @param {Function} func - Function to throttle
     * @param {number} limit - Time limit in milliseconds
     * @returns {Function}
     */
    throttle(func, limit) {
        let inThrottle;
        return function executedFunction(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    /**
     * Create a delay/sleep function using Promise
     * @param {number} ms - Milliseconds to delay
     * @returns {Promise}
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};

// Export utilities for use in other modules
window.Utils = Utils;
window.AnimationUtils = AnimationUtils;
window.StorageUtils = StorageUtils;
window.ValidationUtils = ValidationUtils;
window.FormatUtils = FormatUtils;
window.TimingUtils = TimingUtils;