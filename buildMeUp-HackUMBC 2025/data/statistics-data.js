/**
 * Build Me Up - Statistics Data Configuration
 * Configuration and initial data for the statistics tracking system
 */

// Core Statistics Configuration
const STATISTICS_CONFIG = {
    // Base statistics that appear in hero section
    heroStats: {
        studentsHelped: {
            id: 'students-helped',
            label: 'Students Helped',
            baseValue: 1250,
            increment: 1,
            suffix: '+',
            icon: 'fas fa-users',
            color: '#10b981'
        },
        successRate: {
            id: 'success-rate',
            label: 'Success Rate',
            baseValue: 94,
            increment: 0.1,
            suffix: '%',
            icon: 'fas fa-chart-line',
            color: '#f59e0b'
        },
        resourcesAvailable: {
            id: 'resources-available',
            label: 'Resources Available',
            baseValue: 500,
            increment: 1,
            suffix: '+',
            icon: 'fas fa-book',
            color: '#2563eb'
        }
    },

    // Detailed statistics for dashboard
    detailedStats: {
        // User Engagement Metrics
        questionsAnswered: {
            id: 'questions-answered',
            label: 'Questions Answered',
            category: 'engagement',
            baseValue: 2847,
            increment: 1,
            icon: 'fas fa-question-circle',
            description: 'Total AI assistant interactions'
        },
        practiceTestsTaken: {
            id: 'practice-tests-taken',
            label: 'Practice Tests Taken',
            category: 'engagement',
            baseValue: 1563,
            increment: 1,
            icon: 'fas fa-clipboard-check',
            description: 'Completed practice tests across all subjects'
        },
        studySessions: {
            id: 'study-sessions',
            label: 'Study Sessions',
            category: 'engagement',
            baseValue: 4291,
            increment: 1,
            icon: 'fas fa-clock',
            description: 'Total study sessions tracked'
        },
        scholarshipsFound: {
            id: 'scholarships-found',
            label: 'Scholarships Found',
            category: 'engagement',
            baseValue: 342,
            increment: 1,
            icon: 'fas fa-graduation-cap',
            description: 'Scholarship opportunities discovered'
        },
        collegesExplored: {
            id: 'colleges-explored',
            label: 'Colleges Explored',
            category: 'engagement',
            baseValue: 1876,
            increment: 1,
            icon: 'fas fa-university',
            description: 'College profiles viewed and researched'
        },

        // Academic Performance
        averageScoreImprovement: {
            id: 'average-score-improvement',
            label: 'Average Score Improvement',
            category: 'performance',
            baseValue: 127,
            increment: 1,
            suffix: ' points',
            icon: 'fas fa-arrow-up',
            description: 'Average SAT score improvement'
        },
        apTestsPassRate: {
            id: 'ap-tests-pass-rate',
            label: 'AP Tests Pass Rate',
            category: 'performance',
            baseValue: 87,
            increment: 0.1,
            suffix: '%',
            icon: 'fas fa-medal',
            description: 'Students passing AP exams with 3+ score'
        },
        collegeAcceptanceRate: {
            id: 'college-acceptance-rate',
            label: 'College Acceptance Rate',
            category: 'performance',
            baseValue: 92,
            increment: 0.1,
            suffix: '%',
            icon: 'fas fa-check-circle',
            description: 'Students accepted to their target colleges'
        },

        // Resource Utilization
        totalResources: {
            id: 'total-resources',
            label: 'Total Resources',
            category: 'resources',
            baseValue: 2847,
            increment: 1,
            icon: 'fas fa-folder-open',
            description: 'Educational resources available'
        },
        videoLessons: {
            id: 'video-lessons',
            label: 'Video Lessons',
            category: 'resources',
            baseValue: 456,
            increment: 1,
            icon: 'fas fa-play-circle',
            description: 'Instructional video content'
        },
        practiceQuestions: {
            id: 'practice-questions',
            label: 'Practice Questions',
            category: 'resources',
            baseValue: 12847,
            increment: 1,
            icon: 'fas fa-question',
            description: 'Practice questions across all subjects'
        },
        studyGuides: {
            id: 'study-guides',
            label: 'Study Guides',
            category: 'resources',
            baseValue: 234,
            increment: 1,
            icon: 'fas fa-book-open',
            description: 'Comprehensive study guides'
        },

        // Platform Metrics
        activeUsers: {
            id: 'active-users',
            label: 'Active Users',
            category: 'platform',
            baseValue: 847,
            increment: 1,
            icon: 'fas fa-user-friends',
            description: 'Currently active users'
        },
        totalSessions: {
            id: 'total-sessions',
            label: 'Total Sessions',
            category: 'platform',
            baseValue: 15642,
            increment: 1,
            icon: 'fas fa-chart-bar',
            description: 'Total user sessions'
        },
        averageSessionTime: {
            id: 'average-session-time',
            label: 'Average Session Time',
            category: 'platform',
            baseValue: 23,
            increment: 1,
            suffix: ' min',
            icon: 'fas fa-stopwatch',
            description: 'Average time spent per session'
        }
    },

    // Statistics categories for organization
    categories: {
        engagement: {
            name: 'User Engagement',
            icon: 'fas fa-users',
            color: '#10b981',
            description: 'How users interact with the platform'
        },
        performance: {
            name: 'Academic Performance',
            icon: 'fas fa-chart-line',
            color: '#f59e0b',
            description: 'Student achievement and success metrics'
        },
        resources: {
            name: 'Resource Utilization',
            icon: 'fas fa-book',
            color: '#2563eb',
            description: 'Educational content and materials'
        },
        platform: {
            name: 'Platform Metrics',
            icon: 'fas fa-server',
            color: '#8b5cf6',
            description: 'Overall platform usage statistics'
        }
    },

    // Tracking events configuration
    trackingEvents: {
        // Navigation events
        sectionVisit: {
            event: 'section_visit',
            incrementStats: ['studentsHelped'],
            weight: 1
        },
        firstVisit: {
            event: 'first_visit',
            incrementStats: ['studentsHelped'],
            weight: 1
        },
        
        // Feature usage events
        aiQuestion: {
            event: 'ai_question',
            incrementStats: ['questionsAnswered'],
            weight: 1
        },
        practiceTest: {
            event: 'practice_test',
            incrementStats: ['practiceTestsTaken'],
            weight: 1
        },
        studySession: {
            event: 'study_session',
            incrementStats: ['studySessions', 'totalSessions'],
            weight: 1
        },
        scholarshipView: {
            event: 'scholarship_view',
            incrementStats: ['scholarshipsFound'],
            weight: 1
        },
        collegeView: {
            event: 'college_view',
            incrementStats: ['collegesExplored'],
            weight: 1
        },
        
        // Resource access events
        resourceAccess: {
            event: 'resource_access',
            incrementStats: ['totalResources'],
            weight: 1
        },
        videoWatch: {
            event: 'video_watch',
            incrementStats: ['videoLessons'],
            weight: 1
        },
        
        // User interaction events
        navigation: {
            event: 'navigation',
            incrementStats: ['totalSessions'],
            weight: 0.1
        },
        form_submit: {
            event: 'form_submit',
            incrementStats: ['questionsAnswered'],
            weight: 1
        }
    },

    // Achievement milestones
    achievements: {
        firstVisit: {
            id: 'first_visit',
            name: 'Welcome!',
            description: 'Started your educational journey',
            icon: 'fas fa-star',
            threshold: 1
        },
        explorer: {
            id: 'explorer',
            name: 'Explorer',
            description: 'Visited 5 different sections',
            icon: 'fas fa-compass',
            threshold: 5
        },
        scholar: {
            id: 'scholar',
            name: 'Scholar',
            description: 'Completed 10 practice tests',
            icon: 'fas fa-graduation-cap',
            threshold: 10
        },
        dedicated: {
            id: 'dedicated',
            name: 'Dedicated Learner',
            description: 'Spent over 2 hours studying',
            icon: 'fas fa-medal',
            threshold: 120 // minutes
        }
    },

    // Update intervals (in milliseconds)
    updateIntervals: {
        realTime: 1000,      // 1 second for real-time updates
        periodic: 30000,     // 30 seconds for periodic updates
        background: 300000   // 5 minutes for background updates
    },

    // Animation settings
    animations: {
        counterDuration: 2000,    // 2 seconds for counter animations
        fadeInDuration: 500,      // 0.5 seconds for fade-in effects
        slideInDuration: 300,     // 0.3 seconds for slide-in effects
        pulseInterval: 2000       // 2 seconds between pulse animations
    },

    // Storage keys
    storageKeys: {
        userStats: 'buildmeup_user_stats',
        sessionStats: 'buildmeup_session_stats',
        achievements: 'buildmeup_achievements',
        preferences: 'buildmeup_stats_preferences'
    }
};

// Initial user statistics template
const INITIAL_USER_STATS = {
    sessionsCount: 0,
    totalTimeSpent: 0,
    sectionsVisited: [],
    questionsAsked: 0,
    testsCompleted: 0,
    resourcesAccessed: [],
    achievements: [],
    lastVisit: null,
    firstVisit: null,
    preferences: {
        showAnimations: true,
        showNotifications: true,
        trackingEnabled: true
    }
};

// Sample trend data for charts
const SAMPLE_TREND_DATA = {
    daily: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Study Sessions',
                data: [12, 19, 15, 25, 22, 18, 24],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)'
            },
            {
                label: 'Questions Asked',
                data: [8, 14, 12, 18, 16, 13, 19],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)'
            }
        ]
    },
    weekly: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [
            {
                label: 'Practice Tests',
                data: [5, 8, 12, 15],
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245, 158, 11, 0.1)'
            }
        ]
    },
    monthly: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Score Improvement',
                data: [0, 25, 45, 78, 102, 127],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)'
            }
        ]
    }
};

// Export configuration for use in other modules
if (typeof window !== 'undefined') {
    window.STATISTICS_CONFIG = STATISTICS_CONFIG;
    window.INITIAL_USER_STATS = INITIAL_USER_STATS;
    window.SAMPLE_TREND_DATA = SAMPLE_TREND_DATA;
}

// For Node.js environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        STATISTICS_CONFIG,
        INITIAL_USER_STATS,
        SAMPLE_TREND_DATA
    };
}