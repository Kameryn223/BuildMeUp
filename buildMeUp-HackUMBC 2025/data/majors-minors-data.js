/**
 * Build Me Up - Majors and Minors Data
 * Comprehensive database of academic majors, minors, and career information
 */

const MajorsMinorsData = {
    // Overview information about majors and minors
    overview: {
        whatAreMajors: {
            title: "What are Academic Majors?",
            description: "An academic major is a focused area of study that forms the core of your undergraduate degree. It typically requires 30-40 credit hours of coursework in a specific field and determines your primary area of expertise.",
            keyPoints: [
                "Majors define your primary field of study",
                "Usually require 30-40% of total degree credits",
                "Provide specialized knowledge and skills",
                "Often determine career path opportunities"
            ]
        },
        whatAreMinors: {
            title: "What are Academic Minors?",
            description: "A minor is a secondary area of academic focus that complements your major. It typically requires 15-20 credit hours and allows you to explore additional interests or enhance your primary field of study.",
            keyPoints: [
                "Secondary area of academic focus",
                "Usually require 15-20 credit hours",
                "Complement and enhance your major",
                "Can open additional career opportunities"
            ]
        },
        differences: {
            title: "Understanding the Differences",
            comparisons: [
                {
                    aspect: "Credit Requirements",
                    major: "30-40 credit hours",
                    minor: "15-20 credit hours",
                    doubleMajor: "60-80 credit hours",
                    concentration: "12-18 credit hours within major"
                },
                {
                    aspect: "Time Commitment",
                    major: "Primary focus throughout degree",
                    minor: "Secondary focus, 1-2 courses per semester",
                    doubleMajor: "Intensive, may require extra time",
                    concentration: "Specialized track within major"
                },
                {
                    aspect: "Career Impact",
                    major: "Primary career preparation",
                    minor: "Supplementary skills and knowledge",
                    doubleMajor: "Multiple career paths",
                    concentration: "Specialized expertise in major field"
                }
            ]
        },
        choosingMajor: {
            title: "How to Choose a Major",
            steps: [
                {
                    step: 1,
                    title: "Self-Assessment",
                    description: "Evaluate your interests, strengths, values, and career goals",
                    actions: ["Take career assessments", "Reflect on favorite subjects", "Consider work-life balance preferences"]
                },
                {
                    step: 2,
                    title: "Research Careers",
                    description: "Explore career paths associated with different majors",
                    actions: ["Research job descriptions", "Look at salary ranges", "Consider job market trends"]
                },
                {
                    step: 3,
                    title: "Explore Academic Programs",
                    description: "Investigate curriculum, faculty, and resources",
                    actions: ["Review course catalogs", "Talk to professors", "Connect with current students"]
                },
                {
                    step: 4,
                    title: "Consider Practical Factors",
                    description: "Evaluate program requirements and your circumstances",
                    actions: ["Check prerequisites", "Consider program length", "Assess financial implications"]
                }
            ]
        },
        declaration: {
            title: "When and How to Declare a Major",
            timeline: [
                {
                    period: "Freshman Year",
                    description: "Explore general education requirements and introductory courses",
                    recommendations: ["Take diverse courses", "Meet with academic advisors", "Join clubs and organizations"]
                },
                {
                    period: "Sophomore Year",
                    description: "Most students declare their major by end of sophomore year",
                    recommendations: ["Complete major prerequisites", "Declare by required deadline", "Consider double major or minor"]
                },
                {
                    period: "Junior/Senior Year",
                    description: "Focus on major coursework and career preparation",
                    recommendations: ["Complete major requirements", "Pursue internships", "Plan for post-graduation"]
                }
            ]
        }
    },

    // Categories for organizing majors
    categories: {
        stem: {
            name: "STEM Fields",
            description: "Science, Technology, Engineering, and Mathematics",
            icon: "fas fa-atom",
            color: "#3b82f6"
        },
        business: {
            name: "Business & Economics",
            description: "Business Administration, Finance, and Economic Studies",
            icon: "fas fa-chart-line",
            color: "#10b981"
        },
        liberal_arts: {
            name: "Liberal Arts & Humanities",
            description: "Literature, Arts, Philosophy, and Cultural Studies",
            icon: "fas fa-palette",
            color: "#f59e0b"
        },
        social_sciences: {
            name: "Social Sciences",
            description: "Psychology, Sociology, Political Science, and Human Behavior",
            icon: "fas fa-users",
            color: "#8b5cf6"
        },
        health: {
            name: "Health & Medicine",
            description: "Healthcare, Medical Sciences, and Wellness",
            icon: "fas fa-heartbeat",
            color: "#ef4444"
        },
        education: {
            name: "Education",
            description: "Teaching, Learning, and Educational Leadership",
            icon: "fas fa-chalkboard-teacher",
            color: "#06b6d4"
        }
    },

    // Comprehensive majors database
    majors: {
        // STEM FIELDS
        computer_science: {
            id: "computer_science",
            name: "Computer Science",
            category: "stem",
            description: "Study of computational systems, programming, and software development",
            overview: "Computer Science is a rapidly growing field that combines mathematical rigor with creative problem-solving. Students learn to design, develop, and analyze computational solutions to complex problems.",
            requiredCourses: [
                "Programming Fundamentals (Java/Python/C++)",
                "Data Structures and Algorithms",
                "Computer Systems and Architecture",
                "Database Systems",
                "Software Engineering",
                "Operating Systems",
                "Computer Networks",
                "Discrete Mathematics",
                "Calculus I & II",
                "Statistics and Probability"
            ],
            skillsDeveloped: [
                "Programming and software development",
                "Problem-solving and analytical thinking",
                "System design and architecture",
                "Database management",
                "Project management",
                "Mathematical modeling",
                "Technical communication",
                "Debugging and testing"
            ],
            careerPaths: [
                {
                    title: "Software Developer",
                    description: "Design and develop software applications and systems",
                    entryLevelSalary: "$75,000 - $95,000",
                    midCareerSalary: "$100,000 - $150,000",
                    growth: "22% (Much faster than average)"
                },
                {
                    title: "Data Scientist",
                    description: "Analyze complex data to help organizations make decisions",
                    entryLevelSalary: "$85,000 - $110,000",
                    midCareerSalary: "$120,000 - $180,000",
                    growth: "31% (Much faster than average)"
                },
                {
                    title: "Cybersecurity Analyst",
                    description: "Protect computer networks and systems from security threats",
                    entryLevelSalary: "$70,000 - $90,000",
                    midCareerSalary: "$95,000 - $140,000",
                    growth: "33% (Much faster than average)"
                },
                {
                    title: "Machine Learning Engineer",
                    description: "Develop AI systems and machine learning algorithms",
                    entryLevelSalary: "$90,000 - $120,000",
                    midCareerSalary: "$130,000 - $200,000",
                    growth: "22% (Much faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "Very High",
                growth: "22% through 2030",
                stability: "Excellent",
                description: "Computer science careers are among the fastest-growing and highest-paying fields, with strong demand across all industries."
            },
            graduateSchoolOptions: [
                "Master of Science in Computer Science",
                "Master of Business Administration (MBA)",
                "Master of Science in Data Science",
                "Master of Science in Cybersecurity",
                "Ph.D. in Computer Science"
            ],
            complementaryMinors: [
                "Mathematics",
                "Business Administration",
                "Statistics",
                "Physics",
                "Cognitive Science"
            ],
            notableAlumni: [
                "Bill Gates - Microsoft Founder",
                "Mark Zuckerberg - Facebook Founder",
                "Sundar Pichai - Google CEO",
                "Susan Wojcicki - Former YouTube CEO"
            ]
        },

        software_engineering: {
            id: "software_engineering",
            name: "Software Engineering",
            category: "stem",
            description: "Systematic approach to software design, development, and maintenance",
            overview: "Software Engineering focuses on the systematic approach to designing, developing, and maintaining large-scale software systems. It emphasizes engineering principles, project management, and team collaboration.",
            requiredCourses: [
                "Software Engineering Principles",
                "Requirements Engineering",
                "Software Design and Architecture",
                "Software Testing and Quality Assurance",
                "Project Management",
                "Agile Development Methodologies",
                "Version Control Systems",
                "Programming Languages (Multiple)",
                "Database Design",
                "User Interface Design"
            ],
            skillsDeveloped: [
                "Software architecture and design",
                "Project management",
                "Team collaboration",
                "Quality assurance and testing",
                "Requirements analysis",
                "Agile methodologies",
                "Technical documentation",
                "Risk management"
            ],
            careerPaths: [
                {
                    title: "Software Engineer",
                    description: "Design, develop, and maintain software applications",
                    entryLevelSalary: "$80,000 - $100,000",
                    midCareerSalary: "$110,000 - $160,000",
                    growth: "22% (Much faster than average)"
                },
                {
                    title: "Technical Lead",
                    description: "Lead software development teams and projects",
                    entryLevelSalary: "$95,000 - $120,000",
                    midCareerSalary: "$130,000 - $180,000",
                    growth: "15% (Faster than average)"
                },
                {
                    title: "DevOps Engineer",
                    description: "Bridge development and operations teams",
                    entryLevelSalary: "$85,000 - $110,000",
                    midCareerSalary: "$120,000 - $170,000",
                    growth: "20% (Much faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "Very High",
                growth: "22% through 2030",
                stability: "Excellent",
                description: "Strong demand for software engineers across all industries, with emphasis on scalable and maintainable systems."
            },
            graduateSchoolOptions: [
                "Master of Software Engineering",
                "Master of Science in Computer Science",
                "MBA with Technology Focus",
                "Master of Engineering Management"
            ],
            complementaryMinors: [
                "Business Administration",
                "Project Management",
                "Mathematics",
                "Psychology",
                "Communication"
            ]
        },

        data_science: {
            id: "data_science",
            name: "Data Science",
            category: "stem",
            description: "Interdisciplinary field using scientific methods to extract insights from data",
            overview: "Data Science combines statistics, computer science, and domain expertise to extract meaningful insights from large datasets. Students learn to collect, process, analyze, and visualize data to solve real-world problems.",
            requiredCourses: [
                "Statistics and Probability",
                "Machine Learning",
                "Data Mining",
                "Database Systems",
                "Programming (Python/R)",
                "Data Visualization",
                "Big Data Technologies",
                "Linear Algebra",
                "Calculus",
                "Research Methods"
            ],
            skillsDeveloped: [
                "Statistical analysis",
                "Machine learning algorithms",
                "Data visualization",
                "Programming (Python, R, SQL)",
                "Big data technologies",
                "Critical thinking",
                "Communication of technical concepts",
                "Research methodology"
            ],
            careerPaths: [
                {
                    title: "Data Scientist",
                    description: "Analyze complex data to inform business decisions",
                    entryLevelSalary: "$85,000 - $110,000",
                    midCareerSalary: "$120,000 - $180,000",
                    growth: "31% (Much faster than average)"
                },
                {
                    title: "Data Analyst",
                    description: "Collect, process, and analyze data for insights",
                    entryLevelSalary: "$60,000 - $80,000",
                    midCareerSalary: "$80,000 - $120,000",
                    growth: "25% (Much faster than average)"
                },
                {
                    title: "Machine Learning Engineer",
                    description: "Develop and deploy ML models in production",
                    entryLevelSalary: "$90,000 - $120,000",
                    midCareerSalary: "$130,000 - $200,000",
                    growth: "22% (Much faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "Very High",
                growth: "31% through 2030",
                stability: "Excellent",
                description: "One of the fastest-growing fields with applications across all industries as organizations become increasingly data-driven."
            },
            graduateSchoolOptions: [
                "Master of Science in Data Science",
                "Master of Science in Statistics",
                "Master of Science in Machine Learning",
                "Ph.D. in Data Science"
            ],
            complementaryMinors: [
                "Statistics",
                "Mathematics",
                "Business Administration",
                "Economics",
                "Psychology"
            ]
        },

        biology: {
            id: "biology",
            name: "Biology",
            category: "stem",
            description: "Study of living organisms and their interactions with the environment",
            overview: "Biology is the scientific study of life and living organisms. Students explore everything from molecular biology to ecology, preparing for careers in research, healthcare, education, and environmental science.",
            requiredCourses: [
                "General Biology I & II",
                "General Chemistry I & II",
                "Organic Chemistry",
                "Physics I & II",
                "Genetics",
                "Cell Biology",
                "Ecology",
                "Evolution",
                "Statistics",
                "Research Methods"
            ],
            skillsDeveloped: [
                "Scientific research methods",
                "Laboratory techniques",
                "Data analysis and interpretation",
                "Critical thinking",
                "Scientific writing",
                "Problem-solving",
                "Attention to detail",
                "Ethical reasoning"
            ],
            careerPaths: [
                {
                    title: "Research Scientist",
                    description: "Conduct biological research in laboratories or field settings",
                    entryLevelSalary: "$45,000 - $60,000",
                    midCareerSalary: "$70,000 - $100,000",
                    growth: "7% (As fast as average)"
                },
                {
                    title: "Biotechnology Specialist",
                    description: "Apply biological knowledge to develop products and processes",
                    entryLevelSalary: "$55,000 - $75,000",
                    midCareerSalary: "$80,000 - $120,000",
                    growth: "15% (Much faster than average)"
                },
                {
                    title: "Environmental Consultant",
                    description: "Assess environmental impact and develop conservation strategies",
                    entryLevelSalary: "$50,000 - $65,000",
                    midCareerSalary: "$70,000 - $95,000",
                    growth: "11% (Faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "Moderate to High",
                growth: "7-15% depending on specialization",
                stability: "Good",
                description: "Biology offers diverse career paths with growing opportunities in biotechnology, environmental science, and healthcare."
            },
            graduateSchoolOptions: [
                "Master of Science in Biology",
                "Ph.D. in Biological Sciences",
                "Medical School (M.D.)",
                "Veterinary School (D.V.M.)",
                "Master of Public Health (M.P.H.)"
            ],
            complementaryMinors: [
                "Chemistry",
                "Mathematics",
                "Environmental Science",
                "Psychology",
                "Statistics"
            ]
        },

        // BUSINESS & ECONOMICS
        business_administration: {
            id: "business_administration",
            name: "Business Administration",
            category: "business",
            description: "Comprehensive study of business operations, management, and strategy",
            overview: "Business Administration provides a broad foundation in all aspects of business, including management, marketing, finance, and operations. Students develop leadership skills and business acumen applicable across industries.",
            requiredCourses: [
                "Principles of Management",
                "Marketing Fundamentals",
                "Financial Accounting",
                "Managerial Accounting",
                "Corporate Finance",
                "Business Statistics",
                "Operations Management",
                "Business Law",
                "Strategic Management",
                "Business Ethics"
            ],
            skillsDeveloped: [
                "Leadership and management",
                "Strategic thinking",
                "Financial analysis",
                "Communication skills",
                "Problem-solving",
                "Team collaboration",
                "Decision-making",
                "Project management"
            ],
            careerPaths: [
                {
                    title: "Business Manager",
                    description: "Oversee business operations and manage teams",
                    entryLevelSalary: "$50,000 - $70,000",
                    midCareerSalary: "$80,000 - $120,000",
                    growth: "9% (As fast as average)"
                },
                {
                    title: "Management Consultant",
                    description: "Advise organizations on business strategy and operations",
                    entryLevelSalary: "$70,000 - $90,000",
                    midCareerSalary: "$100,000 - $150,000",
                    growth: "14% (Faster than average)"
                },
                {
                    title: "Business Analyst",
                    description: "Analyze business processes and recommend improvements",
                    entryLevelSalary: "$60,000 - $80,000",
                    midCareerSalary: "$85,000 - $115,000",
                    growth: "11% (Faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "High",
                growth: "9-14% depending on specialization",
                stability: "Good",
                description: "Business administration graduates are in demand across all industries, with opportunities for advancement into executive roles."
            },
            graduateSchoolOptions: [
                "Master of Business Administration (MBA)",
                "Master of Management",
                "Master of Science in Finance",
                "Master of Science in Marketing"
            ],
            complementaryMinors: [
                "Economics",
                "Psychology",
                "Communication",
                "Information Technology",
                "International Studies"
            ]
        },

        finance: {
            id: "finance",
            name: "Finance",
            category: "business",
            description: "Study of money management, investments, and financial markets",
            overview: "Finance focuses on the management of money, investments, and financial risk. Students learn about financial markets, corporate finance, investment analysis, and financial planning.",
            requiredCourses: [
                "Financial Management",
                "Investment Analysis",
                "Financial Markets and Institutions",
                "Corporate Finance",
                "Risk Management",
                "Financial Modeling",
                "Portfolio Management",
                "International Finance",
                "Financial Accounting",
                "Statistics and Econometrics"
            ],
            skillsDeveloped: [
                "Financial analysis",
                "Investment evaluation",
                "Risk assessment",
                "Financial modeling",
                "Quantitative analysis",
                "Market research",
                "Communication skills",
                "Ethical decision-making"
            ],
            careerPaths: [
                {
                    title: "Financial Analyst",
                    description: "Analyze financial data to guide investment decisions",
                    entryLevelSalary: "$65,000 - $85,000",
                    midCareerSalary: "$90,000 - $130,000",
                    growth: "6% (As fast as average)"
                },
                {
                    title: "Investment Banking Analyst",
                    description: "Assist with mergers, acquisitions, and capital raising",
                    entryLevelSalary: "$85,000 - $120,000",
                    midCareerSalary: "$150,000 - $250,000",
                    growth: "10% (Faster than average)"
                },
                {
                    title: "Financial Planner",
                    description: "Help individuals and families plan their financial future",
                    entryLevelSalary: "$50,000 - $70,000",
                    midCareerSalary: "$80,000 - $120,000",
                    growth: "15% (Much faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "High",
                growth: "6-15% depending on specialization",
                stability: "Good",
                description: "Finance professionals are essential in all sectors of the economy, with strong demand for specialized skills in investment management and financial planning."
            },
            graduateSchoolOptions: [
                "Master of Business Administration (MBA)",
                "Master of Science in Finance",
                "Master of Financial Engineering",
                "Chartered Financial Analyst (CFA)"
            ],
            complementaryMinors: [
                "Economics",
                "Mathematics",
                "Statistics",
                "Computer Science",
                "International Business"
            ]
        },

        marketing: {
            id: "marketing",
            name: "Marketing",
            category: "business",
            description: "Study of promoting and selling products or services to consumers",
            overview: "Marketing involves understanding consumer behavior, developing brand strategies, and creating campaigns to promote products and services. Students learn both traditional and digital marketing approaches.",
            requiredCourses: [
                "Principles of Marketing",
                "Consumer Behavior",
                "Market Research",
                "Digital Marketing",
                "Brand Management",
                "Advertising and Promotion",
                "Sales Management",
                "Marketing Analytics",
                "Social Media Marketing",
                "International Marketing"
            ],
            skillsDeveloped: [
                "Creative thinking",
                "Data analysis",
                "Communication skills",
                "Project management",
                "Digital literacy",
                "Consumer psychology understanding",
                "Brand strategy development",
                "Campaign management"
            ],
            careerPaths: [
                {
                    title: "Marketing Manager",
                    description: "Develop and execute marketing strategies and campaigns",
                    entryLevelSalary: "$55,000 - $75,000",
                    midCareerSalary: "$85,000 - $125,000",
                    growth: "10% (Faster than average)"
                },
                {
                    title: "Digital Marketing Specialist",
                    description: "Manage online marketing campaigns and social media",
                    entryLevelSalary: "$45,000 - $65,000",
                    midCareerSalary: "$70,000 - $100,000",
                    growth: "13% (Faster than average)"
                },
                {
                    title: "Brand Manager",
                    description: "Develop and maintain brand identity and positioning",
                    entryLevelSalary: "$60,000 - $80,000",
                    midCareerSalary: "$90,000 - $130,000",
                    growth: "10% (Faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "High",
                growth: "10-13% through 2030",
                stability: "Good",
                description: "Marketing professionals are in high demand as businesses increasingly focus on digital marketing and customer engagement."
            },
            graduateSchoolOptions: [
                "Master of Business Administration (MBA)",
                "Master of Science in Marketing",
                "Master of Science in Digital Marketing",
                "Master of Arts in Advertising"
            ],
            complementaryMinors: [
                "Psychology",
                "Communication",
                "Graphic Design",
                "Statistics",
                "International Business"
            ]
        },

        economics: {
            id: "economics",
            name: "Economics",
            category: "business",
            description: "Study of how societies allocate scarce resources and make decisions",
            overview: "Economics examines how individuals, businesses, and governments make decisions about resource allocation. Students learn to analyze markets, policy impacts, and economic trends using mathematical and statistical tools.",
            requiredCourses: [
                "Microeconomics",
                "Macroeconomics",
                "Econometrics",
                "Statistics",
                "Calculus",
                "International Economics",
                "Public Economics",
                "Labor Economics",
                "Money and Banking",
                "Economic History"
            ],
            skillsDeveloped: [
                "Analytical thinking",
                "Statistical analysis",
                "Mathematical modeling",
                "Research skills",
                "Policy analysis",
                "Critical thinking",
                "Data interpretation",
                "Written communication"
            ],
            careerPaths: [
                {
                    title: "Economist",
                    description: "Research and analyze economic trends and policies",
                    entryLevelSalary: "$60,000 - $80,000",
                    midCareerSalary: "$90,000 - $130,000",
                    growth: "13% (Faster than average)"
                },
                {
                    title: "Policy Analyst",
                    description: "Analyze and develop public policies",
                    entryLevelSalary: "$55,000 - $75,000",
                    midCareerSalary: "$80,000 - $110,000",
                    growth: "12% (Faster than average)"
                },
                {
                    title: "Financial Analyst",
                    description: "Analyze economic data for investment decisions",
                    entryLevelSalary: "$65,000 - $85,000",
                    midCareerSalary: "$90,000 - $130,000",
                    growth: "6% (As fast as average)"
                }
            ],
            jobMarketOutlook: {
                demand: "Moderate to High",
                growth: "6-13% depending on specialization",
                stability: "Good",
                description: "Economics graduates are valued for their analytical skills and are sought after in government, finance, consulting, and research."
            },
            graduateSchoolOptions: [
                "Master of Arts in Economics",
                "Ph.D. in Economics",
                "Master of Public Policy",
                "Master of Business Administration (MBA)"
            ],
            complementaryMinors: [
                "Mathematics",
                "Statistics",
                "Political Science",
                "International Studies",
                "Business Administration"
            ]
        },

        // LIBERAL ARTS & HUMANITIES
        english_literature: {
            id: "english_literature",
            name: "English Literature",
            category: "liberal_arts",
            description: "Study of written works and literary analysis across cultures and time periods",
            overview: "English Literature involves the critical analysis of written works, developing strong communication skills, and understanding cultural and historical contexts. Students explore diverse literary traditions and develop expertise in writing and analysis.",
            requiredCourses: [
                "Introduction to Literature",
                "British Literature Survey",
                "American Literature Survey",
                "World Literature",
                "Literary Theory and Criticism",
                "Shakespeare Studies",
                "Modern and Contemporary Literature",
                "Creative Writing",
                "Research Methods",
                "Senior Seminar"
            ],
            skillsDeveloped: [
                "Critical thinking and analysis",
                "Written communication",
                "Research skills",
                "Cultural awareness",
                "Attention to detail",
                "Creative thinking",
                "Public speaking",
                "Time management"
            ],
            careerPaths: [
                {
                    title: "Editor",
                    description: "Review and revise written content for publication",
                    entryLevelSalary: "$40,000 - $55,000",
                    midCareerSalary: "$60,000 - $85,000",
                    growth: "5% (Slower than average)"
                },
                {
                    title: "Content Writer",
                    description: "Create written content for websites, marketing, and publications",
                    entryLevelSalary: "$35,000 - $50,000",
                    midCareerSalary: "$55,000 - $75,000",
                    growth: "9% (As fast as average)"
                },
                {
                    title: "High School Teacher",
                    description: "Teach English and literature to high school students",
                    entryLevelSalary: "$40,000 - $55,000",
                    midCareerSalary: "$50,000 - $70,000",
                    growth: "8% (As fast as average)"
                }
            ],
            jobMarketOutlook: {
                demand: "Moderate",
                growth: "5-9% depending on specialization",
                stability: "Stable",
                description: "English Literature graduates have versatile skills applicable to many fields, though some areas face increased competition."
            },
            graduateSchoolOptions: [
                "Master of Arts in English",
                "Master of Fine Arts in Creative Writing",
                "Ph.D. in English Literature",
                "Master of Arts in Teaching",
                "Juris Doctor (J.D.)"
            ],
            complementaryMinors: [
                "Creative Writing",
                "History",
                "Philosophy",
                "Communication",
                "Foreign Language"
            ]
        },

        psychology: {
            id: "psychology",
            name: "Psychology",
            category: "social_sciences",
            description: "Scientific study of human behavior and mental processes",
            overview: "Psychology explores how people think, feel, and behave. Students learn about research methods, human development, abnormal psychology, and various therapeutic approaches, preparing for careers in mental health, research, or human services.",
            requiredCourses: [
                "Introduction to Psychology",
                "Research Methods in Psychology",
                "Statistics for Psychology",
                "Developmental Psychology",
                "Abnormal Psychology",
                "Social Psychology",
                "Cognitive Psychology",
                "Biological Psychology",
                "Personality Psychology",
                "Ethics in Psychology"
            ],
            skillsDeveloped: [
                "Research and data analysis",
                "Critical thinking",
                "Communication skills",
                "Empathy and interpersonal skills",
                "Problem-solving",
                "Ethical reasoning",
                "Cultural sensitivity",
                "Observation skills"
            ],
            careerPaths: [
                {
                    title: "Clinical Psychologist",
                    description: "Diagnose and treat mental health disorders (requires graduate degree)",
                    entryLevelSalary: "$80,000 - $100,000",
                    midCareerSalary: "$100,000 - $140,000",
                    growth: "13% (Much faster than average)"
                },
                {
                    title: "Human Resources Specialist",
                    description: "Manage employee relations and organizational behavior",
                    entryLevelSalary: "$45,000 - $60,000",
                    midCareerSalary: "$65,000 - $85,000",
                    growth: "10% (Faster than average)"
                },
                {
                    title: "Market Research Analyst",
                    description: "Study consumer behavior and market trends",
                    entryLevelSalary: "$50,000 - $65,000",
                    midCareerSalary: "$70,000 - $95,000",
                    growth: "22% (Much faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "High",
                growth: "10-22% depending on specialization",
                stability: "Good",
                description: "Psychology graduates are in demand across many fields, with particularly strong growth in mental health services and market research."
            },
            graduateSchoolOptions: [
                "Master of Arts in Psychology",
                "Ph.D. in Psychology",
                "Psy.D. in Clinical Psychology",
                "Master of Social Work (MSW)",
                "Master of Arts in Counseling"
            ],
            complementaryMinors: [
                "Sociology",
                "Biology",
                "Statistics",
                "Philosophy",
                "Anthropology"
            ]
        },

        // HEALTH & MEDICINE
        nursing: {
            id: "nursing",
            name: "Nursing",
            category: "health",
            description: "Healthcare profession focused on patient care and health promotion",
            overview: "Nursing combines scientific knowledge with compassionate care to promote health and treat illness. Students learn clinical skills, patient assessment, and healthcare delivery in various settings.",
            requiredCourses: [
                "Anatomy and Physiology",
                "Microbiology",
                "Pharmacology",
                "Nursing Fundamentals",
                "Medical-Surgical Nursing",
                "Pediatric Nursing",
                "Psychiatric Nursing",
                "Community Health Nursing",
                "Nursing Research",
                "Clinical Rotations"
            ],
            skillsDeveloped: [
                "Clinical assessment",
                "Patient care",
                "Critical thinking",
                "Communication skills",
                "Empathy and compassion",
                "Time management",
                "Stress management",
                "Team collaboration"
            ],
            careerPaths: [
                {
                    title: "Registered Nurse (RN)",
                    description: "Provide direct patient care in hospitals, clinics, and other settings",
                    entryLevelSalary: "$60,000 - $75,000",
                    midCareerSalary: "$75,000 - $95,000",
                    growth: "9% (Faster than average)"
                },
                {
                    title: "Nurse Practitioner",
                    description: "Advanced practice nurse with prescriptive authority (requires graduate degree)",
                    entryLevelSalary: "$95,000 - $115,000",
                    midCareerSalary: "$110,000 - $140,000",
                    growth: "52% (Much faster than average)"
                },
                {
                    title: "Nurse Manager",
                    description: "Supervise nursing staff and manage patient care units",
                    entryLevelSalary: "$80,000 - $100,000",
                    midCareerSalary: "$100,000 - $130,000",
                    growth: "9% (Faster than average)"
                }
            ],
            jobMarketOutlook: {
                demand: "Very High",
                growth: "9-52% depending on specialization",
                stability: "Excellent",
                description: "Nursing is one of the fastest-growing professions with excellent job security and opportunities for advancement."
            },
            graduateSchoolOptions: [
                "Master of Science in Nursing (MSN)",
                "Doctor of Nursing Practice (DNP)",
                "Ph.D. in Nursing",
                "Nurse Practitioner Programs",
                "Nurse Anesthesia Programs"
            ],
            complementaryMinors: [
                "Biology",
                "Chemistry",
                "Psychology",
                "Public Health",
                "Spanish"
            ]
        },

        // EDUCATION
        elementary_education: {
            id: "elementary_education",
            name: "Elementary Education",
            category: "education",
            description: "Preparation for teaching children in grades K-6",
            overview: "Elementary Education prepares students to teach young children across multiple subjects. Students learn child development, curriculum design, classroom management, and teaching methodologies.",
            requiredCourses: [
                "Child Development",
                "Educational Psychology",
                "Curriculum and Instruction",
                "Classroom Management",
                "Reading and Language Arts Methods",
                "Mathematics Methods",
                "Science Methods",
                "Social Studies Methods",
                "Special Education",
                "Student Teaching"
            ],
            skillsDeveloped: [
                "Teaching and instruction",
                "Classroom management",
                "Curriculum development",
                "Child psychology understanding",
                "Communication skills",
                "Patience and empathy",
                "Creativity",
                "Assessment and evaluation"
            ],
            careerPaths: [
                {
                    title: "Elementary School Teacher",
                    description: "Teach multiple subjects to elementary school students",
                    entryLevelSalary: "$40,000 - $55,000",
                    midCareerSalary: "$50,000 - $70,000",
                    growth: "8% (As fast as average)"
                },
                {
                    title: "Curriculum Specialist",
                    description: "Develop and evaluate educational curricula",
                    entryLevelSalary: "$55,000 - $70,000",
                    midCareerSalary: "$70,000 - $90,000",
                    growth: "10% (Faster than average)"
                },
                {
                    title: "Educational Administrator",
                    description: "Manage school operations and educational programs",
                    entryLevelSalary: "$70,000 - $90,000",
                    midCareerSalary: "$90,000 - $120,000",
                    growth: "8% (As fast as average)"
                }
            ],
            jobMarketOutlook: {
                demand: "Moderate to High",
                growth: "8-10% through 2030",
                stability: "Good",
                description: "Elementary education offers stable employment with opportunities for advancement into administration or specialized roles."
            },
            graduateSchoolOptions: [
                "Master of Arts in Teaching",
                "Master of Education",
                "Educational Leadership",
                "Curriculum and Instruction",
                "Special Education"
            ],
            complementaryMinors: [
                "Psychology",
                "Special Education",
                "Art",
                "Music",
                "Spanish"
            ]
        }
    },

    // Popular major-minor combinations
    popularCombinations: [
        {
            major: "Computer Science",
            minor: "Business Administration",
            description: "Combines technical skills with business acumen for entrepreneurship or management roles",
            careerPaths: ["Tech Entrepreneur", "Product Manager", "Technical Consultant"]
        },
        {
            major: "Psychology",
            minor: "Statistics",
            description: "Enhances research capabilities and opens doors to data-driven psychology careers",
            careerPaths: ["Research Psychologist", "Data Analyst", "UX Researcher"]
        },
        {
            major: "Biology",
            minor: "Chemistry",
            description: "Strong foundation for medical school or biochemistry careers",
            careerPaths: ["Medical Doctor", "Biochemist", "Pharmaceutical Researcher"]
        },
        {
            major: "Business Administration",
            minor: "International Studies",
            description: "Prepares for global business opportunities and international careers",
            careerPaths: ["International Business Manager", "Global Consultant", "Import/Export Specialist"]
        },
        {
            major: "English Literature",
            minor: "Digital Media",
            description: "Combines traditional writing skills with modern digital communication",
            careerPaths: ["Content Strategist", "Digital Marketing Manager", "Social Media Manager"]
        }
    ],

    // Decision-making tools
    decisionTools: {
        assessmentQuestions: [
            {
                category: "Interests",
                questions: [
                    "What subjects do you enjoy most in school?",
                    "What activities do you find most engaging?",
                    "What topics do you read about in your free time?",
                    "What problems would you like to help solve?"
                ]
            },
            {
                category: "Skills",
                questions: [
                    "What are your strongest academic subjects?",
                    "What skills do others compliment you on?",
                    "What tasks do you complete easily?",
                    "What would you like to become better at?"
                ]
            },
            {
                category: "Values",
                questions: [
                    "What is most important to you in a career?",
                    "How important is work-life balance?",
                    "Do you prefer working with people or independently?",
                    "How important is salary versus job satisfaction?"
                ]
            },
            {
                category: "Goals",
                questions: [
                    "Where do you see yourself in 10 years?",
                    "What kind of impact do you want to make?",
                    "What lifestyle do you want to maintain?",
                    "How much education are you willing to pursue?"
                ]
            }
        ],
        decisionMatrix: {
            factors: [
                { name: "Interest Level", weight: 25 },
                { name: "Job Market Outlook", weight: 20 },
                { name: "Salary Potential", weight: 20 },
                { name: "Work-Life Balance", weight: 15 },
                { name: "Educational Requirements", weight: 10 },
                { name: "Job Security", weight: 10 }
            ],
            instructions: "Rate each major from 1-5 on each factor, multiply by weight, and sum for total score."
        }
    },

    // Search filters and tags
    searchFilters: {
        interests: [
            "Technology", "Healthcare", "Business", "Education", "Arts", "Science",
            "Social Issues", "Environment", "Communication", "Research"
        ],
        careerGoals: [
            "High Salary", "Job Security", "Creativity", "Helping Others",
            "Leadership", "Travel", "Work-Life Balance", "Entrepreneurship"
        ],
        workEnvironment: [
            "Office", "Laboratory", "Hospital", "School", "Outdoors",
            "Remote Work", "Travel", "Studio", "Field Work"
        ],
        educationLevel: [
            "Bachelor's Degree", "Master's Degree", "Doctoral Degree",
            "Professional Certification", "Continuing Education"
        ],
        jobMarket: [
            "High Demand", "Growing Field", "Stable Employment",
            "Competitive", "Emerging Field", "Traditional Field"
        ]
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MajorsMinorsData;
}