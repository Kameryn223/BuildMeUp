/**
 * Build Me Up - Internships Data
 * Comprehensive database of internship opportunities and guidance
 */

const InternshipsData = {
    overview: {
        title: 'Why Internships Are Essential',
        description: 'Discover how internships can transform your career prospects and academic journey.',
        
        benefits: [
            {
                category: 'Career Development',
                icon: 'fas fa-chart-line',
                benefits: [
                    'Gain real-world experience in your field of interest',
                    'Develop professional skills and competencies',
                    'Build a professional network of contacts and mentors',
                    'Explore different career paths and industries',
                    'Increase employability and job market competitiveness',
                    'Learn industry-specific tools and technologies'
                ]
            },
            {
                category: 'Academic Enhancement',
                icon: 'fas fa-graduation-cap',
                benefits: [
                    'Apply classroom knowledge to real-world situations',
                    'Earn academic credit for practical experience',
                    'Strengthen college applications and resumes',
                    'Gain material for compelling personal statements',
                    'Develop research and analytical skills',
                    'Access to academic and professional references'
                ]
            },
            {
                category: 'Personal Growth',
                icon: 'fas fa-user-plus',
                benefits: [
                    'Build confidence and professional maturity',
                    'Develop communication and teamwork skills',
                    'Learn to navigate workplace dynamics',
                    'Gain independence and responsibility',
                    'Discover personal strengths and interests',
                    'Develop problem-solving abilities'
                ]
            },
            {
                category: 'Future Opportunities',
                icon: 'fas fa-door-open',
                benefits: [
                    'Potential for full-time job offers after graduation',
                    'Access to exclusive job opportunities',
                    'Higher starting salaries for experienced candidates',
                    'Faster career advancement and promotion',
                    'Industry connections for future opportunities',
                    'Enhanced graduate school applications'
                ]
            }
        ],

        statistics: [
            {
                stat: '91%',
                description: 'of employers prefer candidates with work experience'
            },
            {
                stat: '60%',
                description: 'of internships lead to full-time job offers'
            },
            {
                stat: '$18.06',
                description: 'average hourly wage for paid internships'
            },
            {
                stat: '85%',
                description: 'of students report internships helped clarify career goals'
            }
        ]
    },

    types: {
        title: 'Types of Internships',
        description: 'Understanding different internship formats and opportunities.',
        
        categories: [
            {
                type: 'Paid vs. Unpaid Internships',
                description: 'Understanding compensation and legal considerations',
                details: [
                    {
                        subtype: 'Paid Internships',
                        characteristics: [
                            'Provide hourly wages or stipends',
                            'More competitive application process',
                            'Often at larger corporations or established organizations',
                            'May include benefits like housing or transportation',
                            'Average $15-25 per hour depending on field and location'
                        ],
                        legalConsiderations: [
                            'Must comply with minimum wage laws',
                            'Interns are considered employees',
                            'Protected by workplace safety regulations',
                            'Eligible for workers\' compensation'
                        ]
                    },
                    {
                        subtype: 'Unpaid Internships',
                        characteristics: [
                            'No monetary compensation provided',
                            'Must meet strict legal criteria to be lawful',
                            'Often at nonprofits, government agencies, or small organizations',
                            'May offer academic credit instead of pay',
                            'Should provide significant educational value'
                        ],
                        legalConsiderations: [
                            'Must primarily benefit the intern, not the employer',
                            'Cannot replace regular employees',
                            'Must provide educational training similar to academic environment',
                            'Intern and employer must understand no compensation is expected'
                        ]
                    }
                ]
            },
            {
                type: 'Duration and Timing',
                description: 'Different time frames and scheduling options',
                details: [
                    {
                        subtype: 'Summer Internships',
                        characteristics: [
                            'Most common type, typically 10-12 weeks',
                            'Full-time commitment (40 hours per week)',
                            'Often include structured programs and events',
                            'May provide housing for out-of-state students',
                            'Highly competitive application process'
                        ],
                        advantages: [
                            'Intensive, immersive experience',
                            'Opportunity to work on significant projects',
                            'Strong networking opportunities',
                            'Potential for return offers'
                        ]
                    },
                    {
                        subtype: 'Academic Year Internships',
                        characteristics: [
                            'Part-time during school year (10-20 hours per week)',
                            'Flexible scheduling around classes',
                            'May extend over multiple semesters',
                            'Often local to your college or university',
                            'Can earn academic credit'
                        ],
                        advantages: [
                            'Maintain academic progress',
                            'Develop time management skills',
                            'Apply learning in real-time',
                            'Build long-term relationships'
                        ]
                    }
                ]
            },
            {
                type: 'Work Environment',
                description: 'Different settings and work arrangements',
                details: [
                    {
                        subtype: 'Remote Internships',
                        characteristics: [
                            'Work from home or any location',
                            'Communicate via video calls and digital platforms',
                            'Flexible scheduling options',
                            'Access to global opportunities',
                            'Emphasis on digital collaboration skills'
                        ],
                        skills: [
                            'Self-motivation and discipline',
                            'Digital communication proficiency',
                            'Time management and organization',
                            'Technical troubleshooting abilities'
                        ]
                    },
                    {
                        subtype: 'In-Person Internships',
                        characteristics: [
                            'Traditional office or workplace environment',
                            'Direct mentorship and supervision',
                            'Immediate feedback and collaboration',
                            'Access to company culture and networking',
                            'Hands-on experience with equipment and processes'
                        ],
                        advantages: [
                            'Stronger mentorship relationships',
                            'Better understanding of workplace dynamics',
                            'More networking opportunities',
                            'Access to company resources and facilities'
                        ]
                    }
                ]
            }
        ]
    },

    applicationGuide: {
        title: 'How to Find and Apply for Internships',
        description: 'Step-by-step guidance for a successful internship search.',
        
        searchStrategies: [
            {
                strategy: 'Online Job Boards and Platforms',
                description: 'Leverage digital platforms for internship discovery',
                platforms: [
                    {
                        name: 'LinkedIn',
                        features: ['Professional networking', 'Job alerts', 'Company research', 'Alumni connections'],
                        tips: [
                            'Create a complete, professional profile',
                            'Connect with professionals in your field',
                            'Follow companies of interest',
                            'Use relevant keywords in your profile'
                        ]
                    },
                    {
                        name: 'Indeed',
                        features: ['Large database', 'Easy application process', 'Salary information', 'Company reviews'],
                        tips: [
                            'Set up job alerts for internship keywords',
                            'Read company reviews from current employees',
                            'Use location and date filters effectively',
                            'Apply quickly to new postings'
                        ]
                    },
                    {
                        name: 'Glassdoor',
                        features: ['Company insights', 'Interview experiences', 'Salary data', 'Employee reviews'],
                        tips: [
                            'Research company culture before applying',
                            'Read interview experiences from other interns',
                            'Understand compensation expectations',
                            'Use company ratings to prioritize applications'
                        ]
                    },
                    {
                        name: 'Handshake',
                        features: ['College-specific opportunities', 'Career center integration', 'Campus recruiting', 'Alumni network'],
                        tips: [
                            'Complete your profile thoroughly',
                            'Attend virtual career fairs',
                            'Connect with your career services office',
                            'Apply to opportunities exclusive to your school'
                        ]
                    }
                ]
            },
            {
                strategy: 'Company Websites and Direct Applications',
                description: 'Target specific companies and organizations',
                approach: [
                    'Research companies in your field of interest',
                    'Visit career pages regularly for new postings',
                    'Sign up for company newsletters and job alerts',
                    'Follow companies on social media for updates',
                    'Attend company information sessions and career fairs'
                ],
                advantages: [
                    'Access to all available positions',
                    'Better understanding of company culture',
                    'Direct communication with recruiters',
                    'Opportunity to demonstrate genuine interest'
                ]
            },
            {
                strategy: 'Networking and Personal Connections',
                description: 'Leverage relationships for hidden opportunities',
                methods: [
                    'Reach out to alumni in your field',
                    'Connect with professors and academic advisors',
                    'Attend industry conferences and events',
                    'Join professional associations and student organizations',
                    'Participate in informational interviews'
                ],
                tips: [
                    'Be genuine and specific in your outreach',
                    'Offer value in return for assistance',
                    'Follow up appropriately and professionally',
                    'Maintain relationships beyond the internship search'
                ]
            }
        ],

        applicationTimeline: {
            title: 'Internship Application Timeline',
            phases: [
                {
                    phase: 'Early Planning (6-9 months before)',
                    timeframe: 'September - December (for summer internships)',
                    tasks: [
                        'Research potential internship opportunities',
                        'Update and polish your resume',
                        'Identify potential references and recommenders',
                        'Begin networking and informational interviews',
                        'Start building relevant skills and experiences',
                        'Create or update your LinkedIn profile'
                    ]
                },
                {
                    phase: 'Active Application Period (3-6 months before)',
                    timeframe: 'January - March (for summer internships)',
                    tasks: [
                        'Submit applications to target companies',
                        'Customize cover letters for each application',
                        'Request letters of recommendation',
                        'Prepare for interviews and assessments',
                        'Follow up on submitted applications',
                        'Continue networking and relationship building'
                    ]
                },
                {
                    phase: 'Interview and Selection (1-3 months before)',
                    timeframe: 'March - May (for summer internships)',
                    tasks: [
                        'Participate in phone and video interviews',
                        'Complete any required assessments or projects',
                        'Visit companies for final interviews if invited',
                        'Negotiate terms and compensation if applicable',
                        'Make final decisions and accept offers',
                        'Notify other companies of your decision'
                    ]
                },
                {
                    phase: 'Pre-Internship Preparation (1 month before)',
                    timeframe: 'May - June (for summer internships)',
                    tasks: [
                        'Complete any required paperwork or background checks',
                        'Arrange housing and transportation if needed',
                        'Research your assigned team and projects',
                        'Set learning goals and expectations',
                        'Prepare professional wardrobe',
                        'Connect with other interns if possible'
                    ]
                }
            ]
        },

        applicationMaterials: [
            {
                material: 'Resume',
                description: 'Your professional summary and qualifications',
                tips: [
                    'Keep it to one page for internship applications',
                    'Use action verbs and quantify achievements',
                    'Tailor content to each specific internship',
                    'Include relevant coursework, projects, and activities',
                    'Proofread carefully for errors and formatting',
                    'Use a clean, professional format'
                ],
                sections: [
                    'Contact information and professional summary',
                    'Education (GPA if 3.5 or higher)',
                    'Relevant experience (work, volunteer, leadership)',
                    'Technical skills and certifications',
                    'Projects and achievements',
                    'Activities and interests (if space permits)'
                ]
            },
            {
                material: 'Cover Letter',
                description: 'Personalized introduction to your application',
                structure: [
                    'Header with your contact information',
                    'Date and employer contact information',
                    'Professional greeting (research hiring manager name)',
                    'Opening paragraph: position and interest',
                    'Body paragraphs: qualifications and fit',
                    'Closing paragraph: next steps and gratitude',
                    'Professional sign-off'
                ],
                tips: [
                    'Research the company and role thoroughly',
                    'Show genuine enthusiasm and interest',
                    'Provide specific examples of relevant experience',
                    'Explain how you can contribute to the organization',
                    'Keep it concise (3-4 paragraphs maximum)',
                    'Match the tone to the company culture'
                ]
            },
            {
                material: 'Portfolio or Work Samples',
                description: 'Demonstration of your skills and abilities',
                types: [
                    'Design portfolio (graphic design, architecture, etc.)',
                    'Writing samples (journalism, marketing, communications)',
                    'Code repositories (software development, data science)',
                    'Research papers or academic projects',
                    'Presentation slides or case studies',
                    'Creative works (photography, video, art)'
                ],
                tips: [
                    'Choose your best and most relevant work',
                    'Organize materials in a logical, easy-to-navigate format',
                    'Include brief descriptions and context for each piece',
                    'Ensure all work is properly formatted and error-free',
                    'Create both digital and physical versions if needed',
                    'Update regularly with new and improved work'
                ]
            }
        ]
    },

    database: {
        title: 'Comprehensive Internship Database',
        description: 'Explore internship opportunities across various industries and fields.',
        
        opportunities: [
            // Technology/STEM Internships
            {
                id: 'google-swe-intern',
                title: 'Software Engineering Intern',
                company: 'Google',
                industry: 'Technology',
                field: 'Software Engineering',
                location: 'Mountain View, CA',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$7,000-8,500/month',
                applicationDeadline: 'December 15',
                description: 'Work on cutting-edge projects that impact billions of users worldwide. Collaborate with experienced engineers on real Google products.',
                requirements: [
                    'Currently pursuing BS/MS in Computer Science or related field',
                    'Strong programming skills in Java, C++, or Python',
                    'Understanding of data structures and algorithms',
                    'Previous internship or project experience preferred'
                ],
                responsibilities: [
                    'Design and implement software solutions',
                    'Collaborate with cross-functional teams',
                    'Participate in code reviews and technical discussions',
                    'Present project results to senior engineers'
                ],
                benefits: [
                    'Competitive salary and housing stipend',
                    'Mentorship from senior engineers',
                    'Access to Google\'s learning resources',
                    'Networking events and social activities',
                    'Potential for full-time offer'
                ],
                applicationProcess: 'Online application through Google Careers website',
                contactInfo: 'careers@google.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Software Development', 'Machine Learning', 'Mobile Development', 'Web Development']
            },
            {
                id: 'microsoft-pm-intern',
                title: 'Program Manager Intern',
                company: 'Microsoft',
                industry: 'Technology',
                field: 'Product Management',
                location: 'Redmond, WA',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$6,500-7,500/month',
                applicationDeadline: 'January 31',
                description: 'Drive product strategy and execution for Microsoft\'s flagship products. Work closely with engineering, design, and marketing teams.',
                requirements: [
                    'Currently pursuing BS/MS in any field',
                    'Strong analytical and problem-solving skills',
                    'Excellent communication and leadership abilities',
                    'Interest in technology and product development'
                ],
                responsibilities: [
                    'Define product requirements and specifications',
                    'Coordinate with engineering teams on feature development',
                    'Analyze user feedback and market trends',
                    'Present product updates to leadership'
                ],
                benefits: [
                    'Competitive salary and relocation assistance',
                    'Mentorship from senior PMs',
                    'Access to Microsoft\'s internal tools and data',
                    'Professional development workshops',
                    'Strong conversion rate to full-time'
                ],
                applicationProcess: 'Online application through Microsoft University Recruiting',
                contactInfo: 'university@microsoft.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Product Management', 'Strategy', 'Analytics', 'Leadership']
            },
            {
                id: 'spacex-engineering-intern',
                title: 'Aerospace Engineering Intern',
                company: 'SpaceX',
                industry: 'Aerospace',
                field: 'Engineering',
                location: 'Hawthorne, CA',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$5,500-6,500/month',
                applicationDeadline: 'February 1',
                description: 'Contribute to the development of rockets and spacecraft that will enable human exploration of Mars.',
                requirements: [
                    'Currently pursuing BS/MS in Aerospace, Mechanical, or related engineering field',
                    'Strong foundation in engineering fundamentals',
                    'Experience with CAD software (SolidWorks, CATIA)',
                    'U.S. citizenship or permanent residency required'
                ],
                responsibilities: [
                    'Design and analyze aerospace components',
                    'Support testing and validation activities',
                    'Collaborate with senior engineers on critical projects',
                    'Document design decisions and test results'
                ],
                benefits: [
                    'Competitive salary',
                    'Work on cutting-edge space technology',
                    'Mentorship from industry experts',
                    'Access to SpaceX facilities and launches',
                    'Opportunity for full-time employment'
                ],
                applicationProcess: 'Online application through SpaceX careers portal',
                contactInfo: 'careers@spacex.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Aerospace Engineering', 'Mechanical Engineering', 'Design', 'Testing']
            },
            {
                id: 'tesla-data-science-intern',
                title: 'Data Science Intern',
                company: 'Tesla',
                industry: 'Automotive/Technology',
                field: 'Data Science',
                location: 'Palo Alto, CA',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$6,000-7,000/month',
                applicationDeadline: 'January 15',
                description: 'Apply machine learning and data analysis to improve Tesla\'s autonomous driving capabilities and manufacturing processes.',
                requirements: [
                    'Currently pursuing BS/MS in Data Science, Statistics, or related field',
                    'Strong programming skills in Python and R',
                    'Experience with machine learning frameworks',
                    'Knowledge of statistical analysis and modeling'
                ],
                responsibilities: [
                    'Analyze large datasets from Tesla vehicles',
                    'Develop predictive models for various applications',
                    'Create data visualizations and reports',
                    'Collaborate with engineering teams on data-driven solutions'
                ],
                benefits: [
                    'Competitive compensation package',
                    'Work with cutting-edge automotive data',
                    'Access to Tesla\'s advanced computing resources',
                    'Mentorship from senior data scientists',
                    'Employee vehicle purchase program'
                ],
                applicationProcess: 'Online application through Tesla careers website',
                contactInfo: 'internships@tesla.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Data Science', 'Machine Learning', 'Python', 'Autonomous Vehicles']
            },
            {
                id: 'apple-design-intern',
                title: 'User Experience Design Intern',
                company: 'Apple',
                industry: 'Technology',
                field: 'Design',
                location: 'Cupertino, CA',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$6,500-7,500/month',
                applicationDeadline: 'December 1',
                description: 'Design intuitive and beautiful user experiences for Apple\'s products used by millions worldwide.',
                requirements: [
                    'Currently pursuing degree in Design, HCI, or related field',
                    'Strong portfolio demonstrating design thinking',
                    'Proficiency in design tools (Sketch, Figma, Adobe Creative Suite)',
                    'Understanding of user-centered design principles'
                ],
                responsibilities: [
                    'Create wireframes, prototypes, and high-fidelity designs',
                    'Conduct user research and usability testing',
                    'Collaborate with product and engineering teams',
                    'Present design concepts to stakeholders'
                ],
                benefits: [
                    'Competitive salary and housing assistance',
                    'Work on products used by millions',
                    'Access to Apple\'s design resources and tools',
                    'Mentorship from world-class designers',
                    'Employee product discounts'
                ],
                applicationProcess: 'Online application through Apple Jobs portal',
                contactInfo: 'college@apple.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['UX Design', 'UI Design', 'Prototyping', 'User Research']
            },

            // Business/Finance Internships
            {
                id: 'goldman-sachs-analyst',
                title: 'Investment Banking Summer Analyst',
                company: 'Goldman Sachs',
                industry: 'Financial Services',
                field: 'Investment Banking',
                location: 'New York, NY',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$85,000 annualized',
                applicationDeadline: 'November 1',
                description: 'Work on live transactions including mergers, acquisitions, and capital raising for Fortune 500 companies.',
                requirements: [
                    'Currently pursuing BS/BA with strong academic record',
                    'Strong analytical and quantitative skills',
                    'Excellent communication and presentation abilities',
                    'Interest in financial markets and corporate finance'
                ],
                responsibilities: [
                    'Build financial models and perform valuation analysis',
                    'Prepare pitch books and client presentations',
                    'Conduct industry and company research',
                    'Support senior bankers on live transactions'
                ],
                benefits: [
                    'Highly competitive compensation',
                    'Comprehensive training program',
                    'Mentorship from senior professionals',
                    'Networking opportunities with alumni',
                    'Strong full-time conversion rate'
                ],
                applicationProcess: 'Online application through Goldman Sachs careers portal',
                contactInfo: 'campus-recruiting@gs.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Investment Banking', 'Financial Modeling', 'M&A', 'Capital Markets']
            },
            {
                id: 'mckinsey-business-analyst',
                title: 'Business Analyst Intern',
                company: 'McKinsey & Company',
                industry: 'Consulting',
                field: 'Management Consulting',
                location: 'Multiple Locations',
                type: 'Summer',
                duration: '8-10 weeks',
                compensation: 'Paid',
                salaryRange: '$2,000-2,500/week',
                applicationDeadline: 'October 15',
                description: 'Work with Fortune 500 CEOs and senior executives to solve their most critical business challenges.',
                requirements: [
                    'Currently pursuing undergraduate degree',
                    'Exceptional academic performance',
                    'Strong problem-solving and analytical skills',
                    'Leadership experience and teamwork abilities'
                ],
                responsibilities: [
                    'Analyze complex business problems',
                    'Develop recommendations for client leadership',
                    'Create presentations for C-suite executives',
                    'Collaborate with diverse, high-performing teams'
                ],
                benefits: [
                    'Premium compensation and travel allowances',
                    'Work with top-tier clients across industries',
                    'Intensive training and skill development',
                    'Global networking opportunities',
                    'Excellent full-time offer potential'
                ],
                applicationProcess: 'Online application with case study interviews',
                contactInfo: 'recruiting@mckinsey.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Management Consulting', 'Strategy', 'Problem Solving', 'Client Service']
            },
            {
                id: 'jpmorgan-quant-research',
                title: 'Quantitative Research Intern',
                company: 'JPMorgan Chase',
                industry: 'Financial Services',
                field: 'Quantitative Finance',
                location: 'New York, NY',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$7,500-8,500/month',
                applicationDeadline: 'December 15',
                description: 'Develop mathematical models and algorithms for trading strategies and risk management.',
                requirements: [
                    'Currently pursuing BS/MS in Mathematics, Physics, Engineering, or related quantitative field',
                    'Strong programming skills in Python, C++, or R',
                    'Solid foundation in statistics and probability',
                    'Interest in financial markets'
                ],
                responsibilities: [
                    'Build and test quantitative trading models',
                    'Analyze market data and identify patterns',
                    'Implement algorithms for automated trading',
                    'Present research findings to trading teams'
                ],
                benefits: [
                    'Competitive salary and housing stipend',
                    'Work with cutting-edge financial technology',
                    'Mentorship from senior quants',
                    'Access to proprietary trading data',
                    'Strong pathway to full-time roles'
                ],
                applicationProcess: 'Online application through JPMorgan careers site',
                contactInfo: 'campus.recruiting@jpmorgan.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Quantitative Finance', 'Algorithmic Trading', 'Mathematical Modeling', 'Risk Management']
            },
            {
                id: 'deloitte-consulting-intern',
                title: 'Business Technology Analyst Intern',
                company: 'Deloitte',
                industry: 'Consulting',
                field: 'Technology Consulting',
                location: 'Multiple Locations',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$1,800-2,200/week',
                applicationDeadline: 'November 30',
                description: 'Help clients transform their businesses through technology solutions and digital innovation.',
                requirements: [
                    'Currently pursuing degree in Business, Technology, or related field',
                    'Strong analytical and problem-solving skills',
                    'Interest in technology and business transformation',
                    'Excellent communication and teamwork abilities'
                ],
                responsibilities: [
                    'Analyze client business processes and technology needs',
                    'Design solutions for digital transformation initiatives',
                    'Support implementation of technology projects',
                    'Create client presentations and deliverables'
                ],
                benefits: [
                    'Competitive compensation package',
                    'Exposure to diverse industries and clients',
                    'Professional development and training',
                    'Mentorship and networking opportunities',
                    'Clear path to full-time employment'
                ],
                applicationProcess: 'Online application with behavioral interviews',
                contactInfo: 'USCampusRecruiting@deloitte.com',
                companySize: 'Large Corporation',
                remote: 'Hybrid',
                tags: ['Technology Consulting', 'Digital Transformation', 'Business Analysis', 'Client Service']
            },

            // Healthcare/Medicine Internships
            {
                id: 'mayo-clinic-research',
                title: 'Biomedical Research Intern',
                company: 'Mayo Clinic',
                industry: 'Healthcare',
                field: 'Medical Research',
                location: 'Rochester, MN',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$4,000-5,000/month',
                applicationDeadline: 'February 1',
                description: 'Conduct cutting-edge biomedical research alongside world-renowned physicians and scientists.',
                requirements: [
                    'Currently pursuing BS/MS in Biology, Chemistry, or related field',
                    'Strong academic record in science courses',
                    'Previous research experience preferred',
                    'Interest in medical research and healthcare'
                ],
                responsibilities: [
                    'Conduct laboratory experiments and data collection',
                    'Analyze research data using statistical software',
                    'Prepare research presentations and reports',
                    'Collaborate with research teams and clinicians'
                ],
                benefits: [
                    'Stipend and housing assistance',
                    'Work with leading medical researchers',
                    'Access to state-of-the-art facilities',
                    'Networking with healthcare professionals',
                    'Strong preparation for medical/graduate school'
                ],
                applicationProcess: 'Online application through Mayo Clinic careers portal',
                contactInfo: 'internships@mayo.edu',
                companySize: 'Large Healthcare System',
                remote: false,
                tags: ['Medical Research', 'Laboratory Work', 'Data Analysis', 'Healthcare']
            },
            {
                id: 'pfizer-drug-development',
                title: 'Drug Development Intern',
                company: 'Pfizer',
                industry: 'Pharmaceutical',
                field: 'Drug Development',
                location: 'New York, NY',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$5,500-6,500/month',
                applicationDeadline: 'January 31',
                description: 'Support the development of life-saving medications from discovery through clinical trials.',
                requirements: [
                    'Currently pursuing BS/MS in Chemistry, Biology, Pharmacology, or related field',
                    'Strong foundation in organic chemistry and biology',
                    'Laboratory experience preferred',
                    'Interest in pharmaceutical research'
                ],
                responsibilities: [
                    'Support drug discovery and development projects',
                    'Conduct laboratory experiments and assays',
                    'Analyze experimental data and prepare reports',
                    'Participate in project team meetings'
                ],
                benefits: [
                    'Competitive salary and benefits',
                    'Work on potentially life-saving treatments',
                    'Mentorship from senior scientists',
                    'Access to cutting-edge research facilities',
                    'Networking within pharmaceutical industry'
                ],
                applicationProcess: 'Online application through Pfizer careers website',
                contactInfo: 'careers@pfizer.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Drug Development', 'Pharmaceutical Research', 'Laboratory Work', 'Clinical Trials']
            },
            {
                id: 'cdc-public-health',
                title: 'Public Health Intern',
                company: 'Centers for Disease Control and Prevention',
                industry: 'Government/Public Health',
                field: 'Public Health',
                location: 'Atlanta, GA',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$3,500-4,500/month',
                applicationDeadline: 'March 1',
                description: 'Support critical public health initiatives that protect and improve the health of Americans.',
                requirements: [
                    'Currently pursuing degree in Public Health, Epidemiology, or related field',
                    'Strong analytical and research skills',
                    'Interest in public health policy and programs',
                    'U.S. citizenship required'
                ],
                responsibilities: [
                    'Conduct epidemiological research and analysis',
                    'Support disease surveillance and outbreak investigations',
                    'Develop public health communications materials',
                    'Assist with program evaluation and assessment'
                ],
                benefits: [
                    'Federal government salary and benefits',
                    'Work on issues of national importance',
                    'Mentorship from public health experts',
                    'Networking within federal health agencies',
                    'Strong preparation for public health careers'
                ],
                applicationProcess: 'Application through USAJOBS.gov',
                contactInfo: 'cdcinternships@cdc.gov',
                companySize: 'Federal Government Agency',
                remote: false,
                tags: ['Public Health', 'Epidemiology', 'Disease Prevention', 'Government']
            },

            // Government/Public Service Internships
            {
                id: 'state-department-intern',
                title: 'Foreign Affairs Intern',
                company: 'U.S. Department of State',
                industry: 'Government',
                field: 'International Relations',
                location: 'Washington, DC',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Unpaid',
                salaryRange: 'Academic credit available',
                applicationDeadline: 'February 1',
                description: 'Support U.S. foreign policy initiatives and diplomatic efforts around the world.',
                requirements: [
                    'Currently pursuing degree in International Relations, Political Science, or related field',
                    'Strong academic record',
                    'Interest in foreign policy and diplomacy',
                    'U.S. citizenship required'
                ],
                responsibilities: [
                    'Research and analyze international issues',
                    'Support diplomatic communications and reporting',
                    'Assist with policy development and implementation',
                    'Participate in briefings and meetings'
                ],
                benefits: [
                    'Gain insight into U.S. foreign policy',
                    'Network with foreign service officers',
                    'Access to classified briefings and information',
                    'Strong preparation for diplomatic careers',
                    'Potential for overseas assignments'
                ],
                applicationProcess: 'Online application through State Department careers portal',
                contactInfo: 'internships@state.gov',
                companySize: 'Federal Government Agency',
                remote: false,
                tags: ['International Relations', 'Diplomacy', 'Foreign Policy', 'Government']
            },
            {
                id: 'nasa-engineering-intern',
                title: 'Aerospace Engineering Intern',
                company: 'NASA',
                industry: 'Government/Aerospace',
                field: 'Aerospace Engineering',
                location: 'Multiple NASA Centers',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$4,000-6,000/month',
                applicationDeadline: 'March 1',
                description: 'Contribute to America\'s space exploration missions and cutting-edge aerospace research.',
                requirements: [
                    'Currently pursuing BS/MS in Aerospace, Mechanical, Electrical, or related engineering field',
                    'Strong academic performance (3.0 GPA minimum)',
                    'U.S. citizenship required',
                    'Interest in space exploration and aerospace technology'
                ],
                responsibilities: [
                    'Support ongoing NASA missions and projects',
                    'Conduct engineering analysis and testing',
                    'Develop and test aerospace components',
                    'Present research findings to NASA scientists'
                ],
                benefits: [
                    'Competitive government salary',
                    'Work on space exploration missions',
                    'Access to NASA facilities and resources',
                    'Mentorship from NASA engineers and scientists',
                    'Potential for future NASA employment'
                ],
                applicationProcess: 'Application through NASA USRP portal',
                contactInfo: 'nasainterns@nasa.gov',
                companySize: 'Federal Government Agency',
                remote: false,
                tags: ['Aerospace Engineering', 'Space Exploration', 'Research', 'Government']
            },
            {
                id: 'fbi-intelligence-analyst',
                title: 'Intelligence Analyst Intern',
                company: 'Federal Bureau of Investigation',
                industry: 'Government/Law Enforcement',
                field: 'Intelligence Analysis',
                location: 'Washington, DC',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$4,500-5,500/month',
                applicationDeadline: 'January 15',
                description: 'Support national security efforts through intelligence analysis and criminal investigations.',
                requirements: [
                    'Currently pursuing degree in Criminal Justice, International Relations, or related field',
                    'Strong analytical and research skills',
                    'Ability to obtain security clearance',
                    'U.S. citizenship required'
                ],
                responsibilities: [
                    'Analyze intelligence data and information',
                    'Prepare intelligence reports and briefings',
                    'Support ongoing investigations and operations',
                    'Collaborate with law enforcement professionals'
                ],
                benefits: [
                    'Federal government compensation',
                    'Work on matters of national security',
                    'Security clearance and specialized training',
                    'Networking within law enforcement community',
                    'Strong preparation for federal law enforcement careers'
                ],
                applicationProcess: 'Application through FBI careers website with background check',
                contactInfo: 'fbijobs@fbi.gov',
                companySize: 'Federal Government Agency',
                remote: false,
                tags: ['Intelligence Analysis', 'National Security', 'Law Enforcement', 'Government']
            },

            // Media/Communications Internships
            {
                id: 'nyt-journalism-intern',
                title: 'Editorial Intern',
                company: 'The New York Times',
                industry: 'Media/Journalism',
                field: 'Journalism',
                location: 'New York, NY',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$1,200/week',
                applicationDeadline: 'December 1',
                description: 'Work alongside award-winning journalists to report on stories that shape public discourse.',
                requirements: [
                    'Currently pursuing degree in Journalism, Communications, or related field',
                    'Strong writing and reporting skills',
                    'Portfolio of published work',
                    'Knowledge of current events and media landscape'
                ],
                responsibilities: [
                    'Research and report on assigned stories',
                    'Conduct interviews with sources',
                    'Write articles for print and digital publication',
                    'Participate in editorial meetings and discussions'
                ],
                benefits: [
                    'Competitive weekly salary',
                    'Bylines in The New York Times',
                    'Mentorship from experienced journalists',
                    'Access to newsroom resources and contacts',
                    'Strong portfolio development'
                ],
                applicationProcess: 'Online application with writing samples and portfolio',
                contactInfo: 'internships@nytimes.com',
                companySize: 'Large Media Company',
                remote: 'Hybrid',
                tags: ['Journalism', 'Writing', 'Reporting', 'Media']
            },
            {
                id: 'netflix-content-strategy',
                title: 'Content Strategy Intern',
                company: 'Netflix',
                industry: 'Entertainment/Media',
                field: 'Content Strategy',
                location: 'Los Gatos, CA',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$6,000-7,000/month',
                applicationDeadline: 'January 31',
                description: 'Help shape Netflix\'s content strategy and programming decisions for global audiences.',
                requirements: [
                    'Currently pursuing degree in Business, Communications, Film Studies, or related field',
                    'Strong analytical and research skills',
                    'Passion for entertainment and media',
                    'Understanding of global content trends'
                ],
                responsibilities: [
                    'Analyze content performance and audience data',
                    'Research market trends and competitor strategies',
                    'Support content acquisition and development decisions',
                    'Create presentations for content executives'
                ],
                benefits: [
                    'Competitive salary and benefits',
                    'Work with global entertainment content',
                    'Access to Netflix\'s data and analytics tools',
                    'Networking within entertainment industry',
                    'Employee streaming benefits'
                ],
                applicationProcess: 'Online application through Netflix careers portal',
                contactInfo: 'university@netflix.com',
                companySize: 'Large Corporation',
                remote: 'Hybrid',
                tags: ['Content Strategy', 'Entertainment', 'Data Analysis', 'Media']
            },
            {
                id: 'disney-creative-intern',
                title: 'Creative Development Intern',
                company: 'The Walt Disney Company',
                industry: 'Entertainment',
                field: 'Creative Development',
                location: 'Burbank, CA',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$4,500-5,500/month',
                applicationDeadline: 'February 15',
                description: 'Support the development of Disney\'s next generation of films, shows, and entertainment experiences.',
                requirements: [
                    'Currently pursuing degree in Film, Creative Writing, or related field',
                    'Strong creative and storytelling abilities',
                    'Portfolio of creative work',
                    'Passion for Disney brand and storytelling'
                ],
                responsibilities: [
                    'Support script development and story analysis',
                    'Research creative concepts and trends',
                    'Assist with creative presentations and pitches',
                    'Participate in creative brainstorming sessions'
                ],
                benefits: [
                    'Competitive compensation package',
                    'Work on Disney entertainment properties',
                    'Mentorship from creative professionals',
                    'Access to Disney studios and facilities',
                    'Employee park benefits and discounts'
                ],
                applicationProcess: 'Online application through Disney careers website',
                contactInfo: 'disney.internships@disney.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Creative Development', 'Entertainment', 'Storytelling', 'Film']
            },

            // Education Internships
            {
                id: 'teach-america-intern',
                title: 'Education Policy Intern',
                company: 'Teach for America',
                industry: 'Education/Nonprofit',
                field: 'Education Policy',
                location: 'New York, NY',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$3,000-4,000/month',
                applicationDeadline: 'March 15',
                description: 'Support efforts to eliminate educational inequity through policy research and program development.',
                requirements: [
                    'Currently pursuing degree in Education, Public Policy, or related field',
                    'Strong research and analytical skills',
                    'Passion for educational equity and social justice',
                    'Excellent written and verbal communication skills'
                ],
                responsibilities: [
                    'Research education policy issues and trends',
                    'Support program evaluation and assessment',
                    'Assist with grant writing and fundraising efforts',
                    'Create materials for teacher training programs'
                ],
                benefits: [
                    'Stipend and professional development',
                    'Work on educational equity issues',
                    'Networking within education sector',
                    'Experience with nonprofit operations',
                    'Strong preparation for education careers'
                ],
                applicationProcess: 'Online application through TFA careers portal',
                contactInfo: 'internships@teachforamerica.org',
                companySize: 'Large Nonprofit',
                remote: 'Hybrid',
                tags: ['Education Policy', 'Nonprofit', 'Social Justice', 'Research']
            },
            {
                id: 'khan-academy-product',
                title: 'Product Development Intern',
                company: 'Khan Academy',
                industry: 'Education Technology',
                field: 'Product Development',
                location: 'Mountain View, CA',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$5,000-6,000/month',
                applicationDeadline: 'February 1',
                description: 'Help develop educational technology that provides free, world-class education for anyone, anywhere.',
                requirements: [
                    'Currently pursuing degree in Computer Science, Education, or related field',
                    'Interest in educational technology and learning',
                    'Strong problem-solving and analytical skills',
                    'Experience with user research or product development preferred'
                ],
                responsibilities: [
                    'Support product development and feature design',
                    'Conduct user research and testing',
                    'Analyze learning data and user behavior',
                    'Collaborate with engineering and design teams'
                ],
                benefits: [
                    'Competitive salary and benefits',
                    'Work on products used by millions of learners',
                    'Mission-driven work environment',
                    'Mentorship from product and engineering leaders',
                    'Flexible work arrangements'
                ],
                applicationProcess: 'Online application through Khan Academy careers page',
                contactInfo: 'jobs@khanacademy.org',
                companySize: 'Medium Nonprofit',
                remote: 'Hybrid',
                tags: ['Education Technology', 'Product Development', 'User Research', 'EdTech']
            },

            // Arts/Creative Internships
            {
                id: 'moma-curatorial-intern',
                title: 'Curatorial Intern',
                company: 'Museum of Modern Art (MoMA)',
                industry: 'Arts/Culture',
                field: 'Museum Studies',
                location: 'New York, NY',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$2,500-3,500/month',
                applicationDeadline: 'February 15',
                description: 'Support curatorial research and exhibition development at one of the world\'s premier art museums.',
                requirements: [
                    'Currently pursuing degree in Art History, Museum Studies, or related field',
                    'Strong research and writing skills',
                    'Knowledge of modern and contemporary art',
                    'Previous museum or gallery experience preferred'
                ],
                responsibilities: [
                    'Conduct research for upcoming exhibitions',
                    'Assist with artwork cataloging and documentation',
                    'Support educational program development',
                    'Help with exhibition installation and maintenance'
                ],
                benefits: [
                    'Stipend and museum membership',
                    'Work with world-class art collection',
                    'Mentorship from museum curators',
                    'Networking within arts community',
                    'Professional development in museum field'
                ],
                applicationProcess: 'Online application through MoMA careers portal',
                contactInfo: 'internships@moma.org',
                companySize: 'Large Cultural Institution',
                remote: false,
                tags: ['Museum Studies', 'Art History', 'Curation', 'Arts']
            },
            {
                id: 'spotify-music-intern',
                title: 'Music Content Intern',
                company: 'Spotify',
                industry: 'Music/Technology',
                field: 'Music Industry',
                location: 'New York, NY',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$5,500-6,500/month',
                applicationDeadline: 'January 15',
                description: 'Help curate and promote music content for Spotify\'s global audience of music lovers.',
                requirements: [
                    'Currently pursuing degree in Music, Communications, or related field',
                    'Deep knowledge of music across genres and cultures',
                    'Strong analytical and communication skills',
                    'Experience with music streaming platforms'
                ],
                responsibilities: [
                    'Curate playlists and music content',
                    'Analyze music trends and listener data',
                    'Support artist relations and partnerships',
                    'Create content for Spotify\'s editorial features'
                ],
                benefits: [
                    'Competitive salary and benefits',
                    'Work with global music content',
                    'Access to music industry events and networking',
                    'Employee music streaming benefits',
                    'Creative and collaborative work environment'
                ],
                applicationProcess: 'Online application through Spotify careers website',
                contactInfo: 'university@spotify.com',
                companySize: 'Large Corporation',
                remote: 'Hybrid',
                tags: ['Music Industry', 'Content Curation', 'Data Analysis', 'Streaming']
            },

            // Environmental/Sustainability Internships
            {
                id: 'epa-environmental-intern',
                title: 'Environmental Research Intern',
                company: 'Environmental Protection Agency',
                industry: 'Government/Environment',
                field: 'Environmental Science',
                location: 'Research Triangle Park, NC',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$4,000-5,000/month',
                applicationDeadline: 'February 15',
                description: 'Support critical environmental research to protect human health and the environment.',
                requirements: [
                    'Currently pursuing degree in Environmental Science, Chemistry, Biology, or related field',
                    'Strong academic record in science courses',
                    'Interest in environmental protection and sustainability',
                    'U.S. citizenship required'
                ],
                responsibilities: [
                    'Conduct environmental research and data collection',
                    'Analyze air, water, and soil samples',
                    'Support environmental monitoring programs',
                    'Prepare research reports and presentations'
                ],
                benefits: [
                    'Federal government salary and benefits',
                    'Work on environmental protection initiatives',
                    'Access to EPA research facilities',
                    'Mentorship from environmental scientists',
                    'Strong preparation for environmental careers'
                ],
                applicationProcess: 'Application through USAJOBS.gov',
                contactInfo: 'student.services@epa.gov',
                companySize: 'Federal Government Agency',
                remote: false,
                tags: ['Environmental Science', 'Research', 'Sustainability', 'Government']
            },
            {
                id: 'tesla-sustainability-intern',
                title: 'Sustainability Analyst Intern',
                company: 'Tesla',
                industry: 'Automotive/Sustainability',
                field: 'Sustainability',
                location: 'Austin, TX',
                type: 'Summer',
                duration: '12 weeks',
                compensation: 'Paid',
                salaryRange: '$5,500-6,500/month',
                applicationDeadline: 'January 31',
                description: 'Support Tesla\'s mission to accelerate the world\'s transition to sustainable energy.',
                requirements: [
                    'Currently pursuing degree in Environmental Studies, Engineering, or related field',
                    'Strong analytical and quantitative skills',
                    'Interest in renewable energy and sustainability',
                    'Knowledge of environmental regulations and standards'
                ],
                responsibilities: [
                    'Analyze environmental impact of Tesla operations',
                    'Support sustainability reporting and compliance',
                    'Research renewable energy technologies',
                    'Develop sustainability metrics and dashboards'
                ],
                benefits: [
                    'Competitive compensation package',
                    'Work on cutting-edge sustainability initiatives',
                    'Access to Tesla\'s manufacturing facilities',
                    'Employee vehicle purchase program',
                    'Mission-driven work environment'
                ],
                applicationProcess: 'Online application through Tesla careers website',
                contactInfo: 'sustainability@tesla.com',
                companySize: 'Large Corporation',
                remote: false,
                tags: ['Sustainability', 'Renewable Energy', 'Environmental Analysis', 'Clean Technology']
            },

            // Legal Internships
            {
                id: 'aclu-legal-intern',
                title: 'Legal Advocacy Intern',
                company: 'American Civil Liberties Union',
                industry: 'Legal/Nonprofit',
                field: 'Civil Rights Law',
                location: 'New York, NY',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$3,500-4,500/month',
                applicationDeadline: 'March 1',
                description: 'Support civil liberties and civil rights advocacy through legal research and policy work.',
                requirements: [
                    'Currently pursuing undergraduate degree (pre-law preferred)',
                    'Strong research and writing skills',
                    'Interest in civil rights and constitutional law',
                    'Commitment to social justice and equality'
                ],
                responsibilities: [
                    'Conduct legal research on civil rights issues',
                    'Assist with case preparation and documentation',
                    'Support policy advocacy and legislative efforts',
                    'Help with public education and outreach'
                ],
                benefits: [
                    'Stipend and professional development',
                    'Work on landmark civil rights cases',
                    'Mentorship from experienced attorneys',
                    'Networking within legal and advocacy communities',
                    'Strong preparation for law school'
                ],
                applicationProcess: 'Online application through ACLU careers portal',
                contactInfo: 'internships@aclu.org',
                companySize: 'Large Nonprofit',
                remote: 'Hybrid',
                tags: ['Civil Rights', 'Legal Research', 'Advocacy', 'Social Justice']
            },
            {
                id: 'doj-legal-intern',
                title: 'Legal Intern',
                company: 'U.S. Department of Justice',
                industry: 'Government/Legal',
                field: 'Federal Law',
                location: 'Washington, DC',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$4,500-5,500/month',
                applicationDeadline: 'February 1',
                description: 'Support federal law enforcement and legal proceedings at the nation\'s top law enforcement agency.',
                requirements: [
                    'Currently pursuing undergraduate degree or law school',
                    'Strong academic record',
                    'Interest in federal law and law enforcement',
                    'U.S. citizenship required'
                ],
                responsibilities: [
                    'Conduct legal research and case analysis',
                    'Assist with brief writing and legal documentation',
                    'Support federal prosecutors and attorneys',
                    'Participate in court proceedings and depositions'
                ],
                benefits: [
                    'Federal government compensation',
                    'Work on federal legal matters',
                    'Security clearance and specialized training',
                    'Networking within federal legal system',
                    'Excellent preparation for legal careers'
                ],
                applicationProcess: 'Application through USAJOBS.gov with background check',
                contactInfo: 'doj.internships@usdoj.gov',
                companySize: 'Federal Government Agency',
                remote: false,
                tags: ['Federal Law', 'Legal Research', 'Law Enforcement', 'Government']
            },

            // Nonprofit/Social Work Internships
            {
                id: 'red-cross-humanitarian',
                title: 'Humanitarian Services Intern',
                company: 'American Red Cross',
                industry: 'Nonprofit/Humanitarian',
                field: 'Humanitarian Aid',
                location: 'Washington, DC',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$3,000-4,000/month',
                applicationDeadline: 'March 15',
                description: 'Support disaster relief and humanitarian aid efforts that help communities in crisis.',
                requirements: [
                    'Currently pursuing degree in Social Work, International Relations, or related field',
                    'Strong communication and interpersonal skills',
                    'Interest in humanitarian work and disaster relief',
                    'Ability to work in high-stress environments'
                ],
                responsibilities: [
                    'Support disaster response and recovery operations',
                    'Assist with volunteer coordination and training',
                    'Help with community outreach and education',
                    'Support fundraising and donor relations efforts'
                ],
                benefits: [
                    'Stipend and professional development',
                    'Work on life-saving humanitarian programs',
                    'Training in disaster response and emergency management',
                    'Networking within humanitarian sector',
                    'Strong preparation for nonprofit careers'
                ],
                applicationProcess: 'Online application through Red Cross careers portal',
                contactInfo: 'internships@redcross.org',
                companySize: 'Large Nonprofit',
                remote: 'Hybrid',
                tags: ['Humanitarian Aid', 'Disaster Relief', 'Nonprofit', 'Community Service']
            },
            {
                id: 'united-way-program-intern',
                title: 'Community Programs Intern',
                company: 'United Way',
                industry: 'Nonprofit/Community Development',
                field: 'Community Development',
                location: 'Multiple Locations',
                type: 'Summer',
                duration: '10 weeks',
                compensation: 'Paid',
                salaryRange: '$2,500-3,500/month',
                applicationDeadline: 'April 1',
                description: 'Support community development programs that address education, income, and health issues.',
                requirements: [
                    'Currently pursuing degree in Social Work, Public Administration, or related field',
                    'Strong organizational and communication skills',
                    'Interest in community development and social services',
                    'Experience with volunteer work preferred'
                ],
                responsibilities: [
                    'Support program planning and implementation',
                    'Assist with grant writing and reporting',
                    'Help coordinate community partnerships',
                    'Support volunteer recruitment and management'
                ],
                benefits: [
                    'Stipend and professional development',
                    'Work on community impact initiatives',
                    'Networking within nonprofit sector',
                    'Experience with program evaluation',
                    'Strong preparation for social service careers'
                ],
                applicationProcess: 'Application through local United Way chapters',
                contactInfo: 'internships@unitedway.org',
                companySize: 'Large Nonprofit Network',
                remote: 'Hybrid',
                tags: ['Community Development', 'Nonprofit', 'Social Services', 'Program Management']
            }
        ]
    },

    searchAndFilter: {
        title: 'Advanced Search and Filtering',
        description: 'Find the perfect internship opportunities using our comprehensive filtering system.',
        
        filterCategories: [
            {
                category: 'Field/Major',
                options: [
                    'Technology/STEM',
                    'Business/Finance',
                    'Healthcare/Medicine',
                    'Government/Public Service',
                    'Media/Communications',
                    'Education',
                    'Arts/Creative',
                    'Environmental/Sustainability',
                    'Legal',
                    'Nonprofit/Social Work'
                ]
            },
            {
                category: 'Location',
                options: [
                    'California',
                    'New York',
                    'Washington DC',
                    'Texas',
                    'Massachusetts',
                    'Illinois',
                    'Remote',
                    'International'
                ]
            },
            {
                category: 'Duration',
                options: [
                    'Summer (10-12 weeks)',
                    'Semester (15-16 weeks)',
                    'Academic Year',
                    'Flexible'
                ]
            },
            {
                category: 'Compensation',
                options: [
                    'Paid',
                    'Unpaid',
                    'Academic Credit',
                    'Stipend'
                ]
            },
            {
                category: 'Company Size',
                options: [
                    'Startup (< 100 employees)',
                    'Mid-size (100-1000 employees)',
                    'Large Corporation (> 1000 employees)',
                    'Government Agency',
                    'Nonprofit Organization'
                ]
            },
            {
                category: 'Experience Level',
                options: [
                    'High School Students',
                    'College Freshmen/Sophomores',
                    'College Juniors/Seniors',
                    'Graduate Students',
                    'Recent Graduates'
                ]
            },
            {
                category: 'Application Deadline',
                options: [
                    'Rolling Admissions',
                    'Fall Deadlines (Sep-Dec)',
                    'Winter Deadlines (Jan-Mar)',
                    'Spring Deadlines (Apr-Jun)',
                    'Summer Deadlines (Jul-Aug)'
                ]
            },
            {
                category: 'Work Environment',
                options: [
                    'In-Person',
                    'Remote',
                    'Hybrid',
                    'Travel Required',
                    'Laboratory Work',
                    'Field Work'
                ]
            }
        ]
    },

    applicationTracking: {
        title: 'Application Tracking System',
        description: 'Organize and track your internship applications efficiently.',
        
        features: [
            {
                feature: 'Application Dashboard',
                description: 'Centralized view of all your internship applications',
                capabilities: [
                    'Track application status for each opportunity',
                    'Monitor deadlines and important dates',
                    'Store application materials and documents',
                    'Set reminders for follow-up actions',
                    'View application statistics and progress'
                ]
            },
            {
                feature: 'Deadline Management',
                description: 'Never miss an important application deadline',
                capabilities: [
                    'Calendar integration with application deadlines',
                    'Email and push notification reminders',
                    'Customizable reminder schedules',
                    'Priority flagging for urgent deadlines',
                    'Deadline countdown timers'
                ]
            },
            {
                feature: 'Document Organization',
                description: 'Keep all application materials organized and accessible',
                capabilities: [
                    'Upload and store resumes, cover letters, and portfolios',
                    'Version control for document updates',
                    'Template library for common application materials',
                    'Easy sharing and submission tools',
                    'Backup and sync across devices'
                ]
            },
            {
                feature: 'Interview Preparation',
                description: 'Prepare effectively for internship interviews',
                capabilities: [
                    'Company research and interview notes',
                    'Practice question database',
                    'Interview scheduling and reminders',
                    'Post-interview follow-up tracking',
                    'Interview performance analytics'
                ]
            }
        ],

        applicationStatuses: [
            {
                status: 'Researching',
                description: 'Exploring potential opportunities',
                color: 'blue'
            },
            {
                status: 'Preparing',
                description: 'Working on application materials',
                color: 'yellow'
            },
            {
                status: 'Applied',
                description: 'Application submitted',
                color: 'purple'
            },
            {
                status: 'Under Review',
                description: 'Application being reviewed',
                color: 'orange'
            },
            {
                status: 'Interview Scheduled',
                description: 'Interview process initiated',
                color: 'teal'
            },
            {
                status: 'Offer Received',
                description: 'Internship offer extended',
                color: 'green'
            },
            {
                status: 'Accepted',
                description: 'Offer accepted',
                color: 'green'
            },
            {
                status: 'Declined',
                description: 'Application declined',
                color: 'red'
            },
            {
                status: 'Withdrawn',
                description: 'Application withdrawn',
                color: 'gray'
            }
        ]
    },

    successStories: {
        title: 'Success Stories and Tips',
        description: 'Learn from students who have successfully secured and completed internships.',
        
        testimonials: [
            {
                name: 'Sarah Chen',
                school: 'Stanford University',
                major: 'Computer Science',
                internship: 'Software Engineering Intern at Google',
                story: 'My internship at Google completely transformed my understanding of software development at scale. Working on a team that serves billions of users taught me not just technical skills, but also the importance of collaboration and user-centered design. The mentorship I received was invaluable, and I learned more in 12 weeks than I had in entire semesters of coursework.',
                tips: [
                    'Start preparing your application materials early - I began in September for summer internships',
                    'Practice coding problems daily, not just before interviews',
                    'Network with current employees through LinkedIn and university events',
                    'Be genuine in your interviews - they want to see your personality, not just your technical skills'
                ],
                outcome: 'Received a full-time offer and will be joining Google after graduation'
            },
            {
                name: 'Marcus Johnson',
                school: 'Howard University',
                major: 'Finance',
                internship: 'Investment Banking Analyst at Goldman Sachs',
                story: 'The Goldman Sachs internship was incredibly demanding but equally rewarding. I worked on live M&A transactions and learned directly from senior bankers. The program\'s structure provided both challenging work and comprehensive training. While the hours were long, the experience gave me confidence and skills that will benefit my entire career.',
                tips: [
                    'Understand the industry thoroughly before applying - read financial news daily',
                    'Prepare extensively for case study interviews',
                    'Build relationships with alumni in the industry',
                    'Be prepared for the demanding work culture and long hours'
                ],
                outcome: 'Accepted a full-time analyst position and gained valuable industry connections'
            },
            {
                name: 'Emily Rodriguez',
                school: 'University of California, Berkeley',
                major: 'Public Health',
                internship: 'Research Intern at CDC',
                story: 'Working at the CDC during a critical time in public health was both challenging and inspiring. I contributed to epidemiological research that directly informed policy decisions. The experience showed me how academic research translates into real-world impact and solidified my commitment to public health careers.',
                tips: [
                    'Highlight any research experience, even from coursework',
                    'Demonstrate genuine passion for public health issues',
                    'Be prepared for the federal application process - it takes time',
                    'Show how your background brings unique perspectives to the work'
                ],
                outcome: 'Strengthened my graduate school applications and received multiple PhD program acceptances'
            },
            {
                name: 'David Kim',
                school: 'MIT',
                major: 'Aerospace Engineering',
                internship: 'Engineering Intern at SpaceX',
                story: 'SpaceX was my dream internship, and it exceeded all expectations. I worked on actual spacecraft components that will fly to Mars. The pace was incredibly fast, and I learned to adapt quickly and think creatively. The experience taught me that ambitious goals require both technical excellence and innovative thinking.',
                tips: [
                    'Show genuine passion for the company\'s mission',
                    'Highlight hands-on project experience and technical skills',
                    'Be prepared for a rigorous technical interview process',
                    'Demonstrate ability to work in fast-paced, high-pressure environments'
                ],
                outcome: 'Gained invaluable aerospace industry experience and received a return offer'
            }
        ],

        generalTips: [
            {
                category: 'Application Strategy',
                tips: [
                    'Apply broadly but thoughtfully - quality over quantity',
                    'Customize each application to the specific company and role',
                    'Start early and give yourself plenty of time for preparation',
                    'Keep detailed records of all applications and deadlines',
                    'Follow up appropriately but don\'t be pushy'
                ]
            },
            {
                category: 'Making the Most of Your Internship',
                tips: [
                    'Set clear learning goals at the beginning',
                    'Seek feedback regularly from supervisors and mentors',
                    'Network with colleagues across different departments',
                    'Document your projects and achievements for future applications',
                    'Ask about full-time opportunities early in the program'
                ]
            },
            {
                category: 'Building Professional Relationships',
                tips: [
                    'Be proactive in building relationships with colleagues',
                    'Attend company social events and networking opportunities',
                    'Stay in touch with mentors and supervisors after the internship',
                    'Connect with other interns - they\'re your future professional network',
                    'Always express gratitude and maintain professional relationships'
                ]
            },
            {
                category: 'Turning Internships into Job Offers',
                tips: [
                    'Exceed expectations on all assigned projects',
                    'Show initiative by proposing new ideas or improvements',
                    'Be reliable, punctual, and professional at all times',
                    'Express genuine interest in full-time opportunities',
                    'Ask for specific feedback on areas for improvement'
                ]
            }
        ],

        commonChallenges: [
            {
                challenge: 'Rejection and Competition',
                description: 'Dealing with rejection from competitive internship programs',
                solutions: [
                    'Apply to a diverse range of opportunities, not just the most prestigious',
                    'Use rejections as learning opportunities to improve future applications',
                    'Seek feedback when possible to understand areas for improvement',
                    'Remember that rejection often reflects fit, not your worth or abilities',
                    'Stay persistent and maintain a positive attitude throughout the process'
                ]
            },
            {
                challenge: 'Imposter Syndrome',
                description: 'Feeling unqualified or out of place in professional environments',
                solutions: [
                    'Remember that you were selected for a reason - you belong there',
                    'Focus on learning and growth rather than proving yourself',
                    'Ask questions freely - curiosity is valued in internship programs',
                    'Connect with other interns who may be experiencing similar feelings',
                    'Seek support from mentors and supervisors when needed'
                ]
            },
            {
                challenge: 'Work-Life Balance',
                description: 'Managing demanding internship schedules and personal well-being',
                solutions: [
                    'Set boundaries and communicate your limits professionally',
                    'Prioritize self-care and maintain healthy habits',
                    'Use time management techniques to maximize efficiency',
                    'Take advantage of company wellness resources and programs',
                    'Remember that internships are temporary learning experiences'
                ]
            },
            {
                challenge: 'Remote Work Challenges',
                description: 'Succeeding in virtual internship environments',
                solutions: [
                    'Create a dedicated workspace and maintain professional routines',
                    'Be proactive in communication and relationship building',
                    'Participate actively in virtual meetings and team activities',
                    'Seek regular check-ins with supervisors and mentors',
                    'Use technology effectively to collaborate and stay connected'
                ]
            }
        ]
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = InternshipsData;
}