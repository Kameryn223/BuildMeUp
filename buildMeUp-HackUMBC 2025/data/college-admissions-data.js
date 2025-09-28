/**
 * Build Me Up - College Admissions Data
 * Comprehensive data for college admissions guidance including applications, essays, deadlines, and college information
 */

const CollegeAdmissionsData = {
    overview: {
        title: 'College Admissions Overview',
        description: 'Navigate the college application process with confidence using our comprehensive guidance and tools.',
        
        applicationTimeline: {
            title: 'College Application Timeline',
            phases: [
                {
                    phase: 'Junior Year (11th Grade)',
                    timeframe: 'September - June',
                    tasks: [
                        'Take PSAT/NMSQT in October',
                        'Begin college research and create initial list',
                        'Take SAT/ACT for the first time (spring)',
                        'Start building relationships with teachers for recommendations',
                        'Attend college fairs and information sessions',
                        'Begin visiting colleges if possible',
                        'Focus on maintaining strong grades',
                        'Get involved in meaningful extracurricular activities'
                    ]
                },
                {
                    phase: 'Summer Before Senior Year',
                    timeframe: 'June - August',
                    tasks: [
                        'Finalize college list (8-12 schools recommended)',
                        'Visit colleges and attend summer programs',
                        'Begin working on college essays',
                        'Create Common Application account',
                        'Request official transcripts from school',
                        'Take SAT/ACT again if needed',
                        'Research scholarship opportunities',
                        'Organize application materials and deadlines'
                    ]
                },
                {
                    phase: 'Senior Year Fall',
                    timeframe: 'September - December',
                    tasks: [
                        'Submit Early Decision/Early Action applications (Nov 1-15)',
                        'Request letters of recommendation (by October)',
                        'Complete and submit FAFSA (October 1)',
                        'Finalize and submit college essays',
                        'Take final SAT/ACT if needed',
                        'Apply for scholarships',
                        'Submit Regular Decision applications (Jan 1-15)',
                        'Keep grades up - avoid senioritis!'
                    ]
                },
                {
                    phase: 'Senior Year Spring',
                    timeframe: 'January - June',
                    tasks: [
                        'Submit any remaining applications',
                        'Complete CSS Profile if required',
                        'Apply for additional scholarships',
                        'Receive admission decisions (March-April)',
                        'Visit admitted student days',
                        'Make final college decision (May 1)',
                        'Submit enrollment deposit',
                        'Send final transcripts to chosen college'
                    ]
                }
            ]
        },

        keyMilestones: [
            {
                milestone: 'College List Creation',
                timing: 'Junior Year Spring',
                description: 'Research and create a balanced list of safety, match, and reach schools'
            },
            {
                milestone: 'Standardized Testing',
                timing: 'Junior Year - Senior Year Fall',
                description: 'Complete SAT/ACT testing with time for retakes if needed'
            },
            {
                milestone: 'Essay Writing',
                timing: 'Summer - Senior Year Fall',
                description: 'Craft compelling personal statements and supplemental essays'
            },
            {
                milestone: 'Application Submission',
                timing: 'Senior Year Fall',
                description: 'Submit all applications before deadlines'
            },
            {
                milestone: 'Financial Aid',
                timing: 'Senior Year',
                description: 'Complete FAFSA, CSS Profile, and scholarship applications'
            }
        ]
    },

    applicationGuide: {
        title: 'Application Navigation Guide',
        
        applicationTypes: [
            {
                type: 'Common Application',
                description: 'Standardized application accepted by 900+ colleges',
                advantages: [
                    'Apply to multiple schools with one application',
                    'Streamlined process saves time',
                    'Consistent format across schools',
                    'Built-in essay prompts and guidance'
                ],
                components: [
                    'Personal information and demographics',
                    'Academic history and coursework',
                    'Extracurricular activities (up to 10)',
                    'Personal essay (650 words max)',
                    'Letters of recommendation',
                    'School-specific supplemental essays'
                ],
                tips: [
                    'Start early and save frequently',
                    'Use the activities section strategically',
                    'Proofread everything multiple times',
                    'Submit at least 24 hours before deadline'
                ]
            },
            {
                type: 'Coalition Application',
                description: 'Alternative platform used by 150+ colleges',
                advantages: [
                    'Digital locker for storing work over time',
                    'Collaboration tools with counselors',
                    'Focus on growth and development',
                    'Multimedia portfolio options'
                ],
                uniqueFeatures: [
                    'Virtual locker for essays and projects',
                    'Ability to show work progression',
                    'Collaborative writing tools',
                    'Video and multimedia submissions'
                ]
            },
            {
                type: 'Individual College Applications',
                description: 'School-specific applications for certain universities',
                examples: [
                    'MIT Application',
                    'Georgetown Application',
                    'University of California Application'
                ],
                considerations: [
                    'Each has unique requirements',
                    'May have different essay prompts',
                    'Different deadline structures',
                    'Specific formatting requirements'
                ]
            }
        ],

        requiredDocuments: [
            {
                document: 'High School Transcript',
                description: 'Official record of your academic performance',
                howToObtain: 'Request from your school\'s registrar or guidance office',
                tips: [
                    'Request early - processing can take time',
                    'Ensure all courses and grades are accurate',
                    'Some schools require mid-year reports',
                    'Final transcripts needed after graduation'
                ]
            },
            {
                document: 'Standardized Test Scores',
                description: 'SAT, ACT, or test-optional alternatives',
                howToObtain: 'Send directly from testing agency to colleges',
                tips: [
                    'Use Score Choice strategically',
                    'Check if schools superscore',
                    'Consider test-optional policies',
                    'Plan for multiple test dates if needed'
                ]
            },
            {
                document: 'Letters of Recommendation',
                description: 'Endorsements from teachers, counselors, or mentors',
                howToObtain: 'Request from recommenders 6-8 weeks in advance',
                tips: [
                    'Choose teachers who know you well',
                    'Provide recommenders with your resume',
                    'Give clear deadlines and submission instructions',
                    'Send thank you notes after submission'
                ]
            },
            {
                document: 'Personal Essay',
                description: 'Your opportunity to show personality and voice',
                howToObtain: 'Write yourself using application prompts',
                tips: [
                    'Start with brainstorming and outlining',
                    'Show, don\'t tell your story',
                    'Be authentic and specific',
                    'Get feedback from trusted readers'
                ]
            }
        ],

        applicationDecisionTypes: [
            {
                type: 'Early Decision (ED)',
                description: 'Binding commitment to attend if accepted',
                deadline: 'November 1 or November 15',
                advantages: [
                    'Higher acceptance rates at many schools',
                    'Demonstrates strong interest',
                    'Earlier decision notification',
                    'Less stress during senior year'
                ],
                disadvantages: [
                    'Binding commitment - must attend if accepted',
                    'Cannot compare financial aid offers',
                    'Limited to one ED application',
                    'Must withdraw other applications if accepted'
                ],
                bestFor: 'Students with a clear first choice who don\'t need to compare financial aid'
            },
            {
                type: 'Early Action (EA)',
                description: 'Non-binding early application option',
                deadline: 'November 1 or November 15',
                advantages: [
                    'Earlier decision notification',
                    'Non-binding - can still choose other schools',
                    'Can apply EA to multiple schools',
                    'Demonstrates interest without commitment'
                ],
                disadvantages: [
                    'May have lower acceptance rates than ED',
                    'Still need to meet early deadlines',
                    'Some schools have restrictive EA policies'
                ],
                bestFor: 'Students who want early decisions but need flexibility'
            },
            {
                type: 'Restrictive Early Action (REA)',
                description: 'Non-binding but limits other early applications',
                deadline: 'November 1',
                restrictions: [
                    'Cannot apply ED or EA elsewhere',
                    'May apply to public schools EA',
                    'Can apply to schools with non-binding rolling admission'
                ],
                schools: ['Harvard', 'Yale', 'Princeton', 'Stanford', 'Notre Dame']
            },
            {
                type: 'Regular Decision (RD)',
                description: 'Standard application timeline',
                deadline: 'January 1 or January 15',
                advantages: [
                    'More time to prepare application',
                    'Can include fall semester grades',
                    'Ability to compare multiple offers',
                    'No binding commitments'
                ],
                bestFor: 'Students who need more time or want to compare options'
            },
            {
                type: 'Rolling Admission',
                description: 'Applications reviewed as received',
                timeline: 'Varies by school, often September - May',
                advantages: [
                    'Flexible deadlines',
                    'Earlier decisions possible',
                    'Less competitive as spots fill'
                ],
                strategy: 'Apply early for best chances and housing options'
            }
        ],

        applicationFees: {
            title: 'Application Fees and Fee Waivers',
            typicalCosts: [
                'Common Application: $75 per school',
                'Coalition Application: Varies by school',
                'Individual applications: $50-$100',
                'UC Application: $70 per campus'
            ],
            feeWaivers: {
                eligibility: [
                    'Family income below certain thresholds',
                    'Eligible for free/reduced lunch',
                    'Family receives public assistance',
                    'Student is in foster care or homeless'
                ],
                howToApply: [
                    'Request from school counselor',
                    'Apply through Common App fee waiver',
                    'Contact colleges directly',
                    'Use NACAC fee waiver form'
                ],
                benefits: [
                    'Waived application fees',
                    'Free SAT/ACT score reports',
                    'Reduced CSS Profile fees',
                    'Free college search resources'
                ]
            }
        }
    },

    essayGuide: {
        title: 'Essay Writing Guidance',
        
        essayTypes: [
            {
                type: 'Personal Statement',
                description: 'Main essay that shows who you are',
                wordLimit: '650 words (Common App)',
                purpose: [
                    'Reveal personality and character',
                    'Show growth and self-reflection',
                    'Demonstrate writing ability',
                    'Differentiate from other applicants'
                ],
                commonPrompts: [
                    'Describe a background, identity, interest, or talent so meaningful your application would be incomplete without it',
                    'Reflect on a time when you questioned or challenged a belief or idea',
                    'Describe a problem you\'ve solved or would like to solve',
                    'Discuss an accomplishment, event, or realization that sparked personal growth'
                ]
            },
            {
                type: 'Supplemental Essays',
                description: 'School-specific essays that show fit',
                wordLimit: 'Varies (50-500 words typically)',
                commonTypes: [
                    '"Why This School" essays',
                    '"Why This Major" essays',
                    'Community and diversity essays',
                    'Leadership and service essays',
                    'Creative and quirky prompts'
                ]
            }
        ],

        essayBuildingProcess: {
            title: 'Essay Building Advice',
            
            brainstorming: {
                title: 'Brainstorming Phase',
                techniques: [
                    {
                        technique: 'Life Timeline',
                        description: 'Map significant moments, challenges, and growth',
                        steps: [
                            'Create a timeline of your life',
                            'Mark major events, challenges, achievements',
                            'Identify moments of growth or change',
                            'Look for patterns and themes',
                            'Choose stories that show development'
                        ]
                    },
                    {
                        technique: 'Values Exploration',
                        description: 'Identify your core values and beliefs',
                        steps: [
                            'List your top 5-7 values',
                            'Think of specific examples for each',
                            'Consider how these values guide decisions',
                            'Find stories that demonstrate these values',
                            'Connect values to future goals'
                        ]
                    },
                    {
                        technique: 'The "So What?" Test',
                        description: 'Ensure your topic has deeper meaning',
                        questions: [
                            'Why does this matter to me?',
                            'What did I learn from this experience?',
                            'How did this change me?',
                            'What does this reveal about my character?',
                            'How will this impact my future?'
                        ]
                    }
                ]
            },

            structureAndOrganization: {
                title: 'Structure and Organization Techniques',
                
                essayStructures: [
                    {
                        structure: 'Narrative Arc',
                        description: 'Tell a story with beginning, middle, and end',
                        components: [
                            'Hook: Engaging opening scene or moment',
                            'Context: Background information needed',
                            'Challenge/Conflict: The problem or obstacle',
                            'Action: What you did to address it',
                            'Resolution: Outcome and what you learned',
                            'Reflection: Broader significance and growth'
                        ]
                    },
                    {
                        structure: 'Montage',
                        description: 'Connect multiple experiences around a theme',
                        components: [
                            'Theme introduction',
                            'Multiple brief examples or vignettes',
                            'Connections between examples',
                            'Overall reflection on the theme',
                            'Future implications'
                        ]
                    },
                    {
                        structure: 'Problem-Solution',
                        description: 'Focus on identifying and solving a problem',
                        components: [
                            'Problem identification',
                            'Why this problem matters',
                            'Your approach to solving it',
                            'Implementation and challenges',
                            'Results and lessons learned'
                        ]
                    }
                ],

                writingTechniques: [
                    {
                        technique: 'Show, Don\'t Tell',
                        description: 'Use specific details and scenes instead of general statements',
                        examples: [
                            'Instead of: "I am passionate about music"',
                            'Write: "At 6 AM, while my family slept, I crept to the piano and lost myself in Chopin\'s nocturnes"'
                        ]
                    },
                    {
                        technique: 'Sensory Details',
                        description: 'Engage the reader\'s senses',
                        examples: [
                            'Visual: colors, shapes, movements',
                            'Auditory: sounds, music, voices',
                            'Tactile: textures, temperatures',
                            'Olfactory: smells and scents',
                            'Emotional: feelings and reactions'
                        ]
                    },
                    {
                        technique: 'Dialogue',
                        description: 'Use conversations to reveal character and advance story',
                        tips: [
                            'Keep dialogue natural and purposeful',
                            'Use it to show relationships',
                            'Reveal character through speech patterns',
                            'Advance the narrative'
                        ]
                    }
                ]
            },

            personalStatementStrategies: {
                title: 'Personal Statement Writing Strategies',
                
                topicSelection: [
                    {
                        strategy: 'Choose Meaningful Over Impressive',
                        description: 'Focus on personal significance rather than external recognition',
                        examples: [
                            'A quiet moment of realization over a major award',
                            'A small act of kindness over a large volunteer project',
                            'A personal struggle over a public achievement'
                        ]
                    },
                    {
                        strategy: 'Find Your Unique Angle',
                        description: 'Approach common topics from your unique perspective',
                        commonTopics: [
                            'Sports injury → focus on mental resilience',
                            'Volunteer work → focus on what you learned about yourself',
                            'Family background → focus on specific values gained'
                        ]
                    }
                ],

                voiceAndTone: [
                    {
                        aspect: 'Authenticity',
                        description: 'Write in your natural voice',
                        tips: [
                            'Use vocabulary you would actually use',
                            'Don\'t try to sound overly academic',
                            'Let your personality shine through',
                            'Be honest about your experiences'
                        ]
                    },
                    {
                        aspect: 'Maturity',
                        description: 'Show growth and self-awareness',
                        tips: [
                            'Reflect on lessons learned',
                            'Acknowledge mistakes and growth',
                            'Show how experiences shaped you',
                            'Connect past to future goals'
                        ]
                    }
                ],

                wordCountManagement: [
                    'Start with a longer draft, then cut',
                    'Every sentence should serve a purpose',
                    'Combine related ideas',
                    'Remove redundant information',
                    'Use strong, specific verbs',
                    'Eliminate unnecessary adjectives and adverbs'
                ]
            }
        },

        essayMistakes: {
            title: 'Essay Mistakes to Avoid',
            
            contentMistakes: [
                {
                    mistake: 'The Humble Brag',
                    description: 'Disguising boasts as modesty',
                    example: '"I was surprised to be valedictorian since I barely studied"',
                    solution: 'Be genuine about your efforts and achievements'
                },
                {
                    mistake: 'The Victim Essay',
                    description: 'Focusing only on hardships without growth',
                    example: 'Listing problems without showing resilience or learning',
                    solution: 'Show how challenges led to strength and wisdom'
                },
                {
                    mistake: 'The Resume Repeat',
                    description: 'Simply listing accomplishments',
                    example: 'Recounting activities already in your application',
                    solution: 'Go deeper into one meaningful experience'
                },
                {
                    mistake: 'The Generic Response',
                    description: 'Essays that could apply to anyone',
                    example: '"Hard work pays off" without specific examples',
                    solution: 'Include specific, personal details and insights'
                },
                {
                    mistake: 'The Controversial Stance',
                    description: 'Taking polarizing political or religious positions',
                    example: 'Arguing strongly for divisive political views',
                    solution: 'Focus on personal growth and values instead'
                }
            ],

            writingMistakes: [
                {
                    mistake: 'Overuse of Thesaurus',
                    description: 'Using unnecessarily complex vocabulary',
                    solution: 'Use words you know well and would naturally use'
                },
                {
                    mistake: 'Cliché Openings',
                    description: 'Starting with overused phrases',
                    examples: [
                        '"Ever since I was little..."',
                        '"Webster\'s dictionary defines..."',
                        '"I never thought I would..."'
                    ],
                    solution: 'Start with a specific scene or moment'
                },
                {
                    mistake: 'Weak Conclusions',
                    description: 'Ending without clear reflection or growth',
                    solution: 'Connect your experience to future goals and values'
                },
                {
                    mistake: 'Grammar and Spelling Errors',
                    description: 'Careless mistakes that distract from content',
                    solution: 'Proofread multiple times and have others review'
                }
            ],

            topicsToAvoidOrApproachCarefully: [
                {
                    topic: 'Mission Trips',
                    concern: 'Often come across as privileged or superficial',
                    betterApproach: 'Focus on specific personal growth, not helping others'
                },
                {
                    topic: 'Sports Injuries',
                    concern: 'Very common topic',
                    betterApproach: 'Focus on unique insights or unexpected lessons'
                },
                {
                    topic: 'Death of Loved One',
                    concern: 'Can be too heavy or manipulative',
                    betterApproach: 'Focus on how it changed your perspective or values'
                },
                {
                    topic: 'Mental Health',
                    concern: 'May raise concerns about college readiness',
                    betterApproach: 'Focus on resilience and coping strategies developed'
                },
                {
                    topic: 'Romantic Relationships',
                    concern: 'Usually not substantial enough for college essay',
                    betterApproach: 'Choose topics that show maturity and growth'
                }
            ]
        },

        editingStrategies: {
            title: 'Editing and Revision Strategies',
            
            revisionProcess: [
                {
                    stage: 'Content Review',
                    focus: 'Big picture elements',
                    questions: [
                        'Does this essay reveal something important about me?',
                        'Is there a clear narrative arc or theme?',
                        'Do I show growth and self-reflection?',
                        'Would someone else learn who I am from this essay?'
                    ]
                },
                {
                    stage: 'Structure Review',
                    focus: 'Organization and flow',
                    questions: [
                        'Does each paragraph serve a clear purpose?',
                        'Are transitions smooth and logical?',
                        'Is the opening engaging?',
                        'Does the conclusion tie everything together?'
                    ]
                },
                {
                    stage: 'Language Review',
                    focus: 'Word choice and style',
                    questions: [
                        'Is my voice authentic and consistent?',
                        'Are there unnecessary words I can cut?',
                        'Do I use specific, vivid details?',
                        'Is the tone appropriate?'
                    ]
                },
                {
                    stage: 'Technical Review',
                    focus: 'Grammar and mechanics',
                    questions: [
                        'Are there any spelling or grammar errors?',
                        'Is punctuation correct?',
                        'Do subjects and verbs agree?',
                        'Are sentences clear and well-constructed?'
                    ]
                }
            ],

            feedbackSources: [
                {
                    source: 'English Teachers',
                    strengths: 'Writing mechanics and structure',
                    tips: 'Ask specific questions about clarity and flow'
                },
                {
                    source: 'School Counselors',
                    strengths: 'College admissions perspective',
                    tips: 'Get feedback on how well essay shows fit for colleges'
                },
                {
                    source: 'Family Members',
                    strengths: 'Authenticity and voice',
                    tips: 'Ask if the essay sounds like you'
                },
                {
                    source: 'Peers',
                    strengths: 'Relatability and engagement',
                    tips: 'See if they understand your story and growth'
                }
            ],

            finalChecklist: [
                'Essay answers the prompt completely',
                'Word count is within limits',
                'Opening is engaging and specific',
                'Body shows clear growth or insight',
                'Conclusion connects to future goals',
                'Voice is authentic and mature',
                'No grammar or spelling errors',
                'Formatting is correct',
                'Essay is saved in multiple places'
            ]
        }
    },

    collegeDatabase: {
        title: 'College List and Application Breakdown',
        
        collegeCategories: [
            {
                category: 'Ivy League',
                description: 'Eight highly selective private universities',
                characteristics: [
                    'Extremely competitive admission (5-15% acceptance rates)',
                    'Prestigious academic reputation',
                    'Strong alumni networks',
                    'High tuition with generous financial aid',
                    'Holistic admissions process'
                ],
                schools: [
                    {
                        name: 'Harvard University',
                        location: 'Cambridge, MA',
                        acceptanceRate: '3.4%',
                        satRange: '1460-1580',
                        actRange: '33-35',
                        tuition: '$54,269',
                        undergraduateEnrollment: '6,755',
                        strengths: ['Liberal Arts', 'Business', 'Medicine', 'Law'],
                        applicationDeadline: 'January 1',
                        supplementalEssays: 'Yes - multiple prompts',
                        interviewsOffered: 'Yes - alumni interviews'
                    },
                    {
                        name: 'Yale University',
                        location: 'New Haven, CT',
                        acceptanceRate: '4.6%',
                        satRange: '1460-1580',
                        actRange: '33-35',
                        tuition: '$59,950',
                        undergraduateEnrollment: '6,092',
                        strengths: ['Liberal Arts', 'Drama', 'Political Science', 'History'],
                        applicationDeadline: 'January 1',
                        supplementalEssays: 'Yes - short answer questions',
                        interviewsOffered: 'Yes - alumni interviews'
                    },
                    {
                        name: 'Princeton University',
                        location: 'Princeton, NJ',
                        acceptanceRate: '4.0%',
                        satRange: '1470-1570',
                        actRange: '33-35',
                        tuition: '$56,010',
                        undergraduateEnrollment: '5,321',
                        strengths: ['Engineering', 'Economics', 'Public Policy', 'Physics'],
                        applicationDeadline: 'January 1',
                        supplementalEssays: 'Yes - multiple essays',
                        interviewsOffered: 'Yes - alumni interviews'
                    }
                ]
            },
            {
                category: 'Public Universities',
                description: 'State-funded institutions with diverse programs',
                characteristics: [
                    'Lower tuition for in-state students',
                    'Larger student bodies',
                    'Strong research opportunities',
                    'Diverse academic programs',
                    'School spirit and athletics'
                ],
                schools: [
                    {
                        name: 'University of California, Berkeley',
                        location: 'Berkeley, CA',
                        acceptanceRate: '14.5%',
                        satRange: '1330-1530',
                        actRange: '30-35',
                        tuition: '$14,312 (in-state), $44,066 (out-of-state)',
                        undergraduateEnrollment: '31,348',
                        strengths: ['Engineering', 'Computer Science', 'Business', 'Liberal Arts'],
                        applicationDeadline: 'November 30',
                        supplementalEssays: 'Yes - UC Personal Insight Questions',
                        interviewsOffered: 'No'
                    },
                    {
                        name: 'University of Michigan',
                        location: 'Ann Arbor, MI',
                        acceptanceRate: '20.2%',
                        satRange: '1340-1520',
                        actRange: '31-35',
                        tuition: '$15,948 (in-state), $52,266 (out-of-state)',
                        undergraduateEnrollment: '31,266',
                        strengths: ['Engineering', 'Business', 'Medicine', 'Liberal Arts'],
                        applicationDeadline: 'February 1',
                        supplementalEssays: 'Yes - Why Michigan and community essays',
                        interviewsOffered: 'Limited - by invitation'
                    },
                    {
                        name: 'University of Virginia',
                        location: 'Charlottesville, VA',
                        acceptanceRate: '21.0%',
                        satRange: '1370-1520',
                        actRange: '31-35',
                        tuition: '$17,674 (in-state), $51,940 (out-of-state)',
                        undergraduateEnrollment: '17,299',
                        strengths: ['Business', 'Liberal Arts', 'Engineering', 'Public Policy'],
                        applicationDeadline: 'January 1',
                        supplementalEssays: 'Yes - school-specific prompts',
                        interviewsOffered: 'Yes - alumni interviews'
                    }
                ]
            },
            {
                category: 'Liberal Arts Colleges',
                description: 'Small colleges focused on undergraduate education',
                characteristics: [
                    'Small class sizes and low student-to-faculty ratios',
                    'Focus on critical thinking and writing',
                    'Close relationships with professors',
                    'Strong alumni networks',
                    'Emphasis on well-rounded education'
                ],
                schools: [
                    {
                        name: 'Williams College',
                        location: 'Williamstown, MA',
                        acceptanceRate: '8.7%',
                        satRange: '1440-1570',
                        actRange: '32-35',
                        tuition: '$59,995',
                        undergraduateEnrollment: '2,099',
                        strengths: ['Liberal Arts', 'Economics', 'Art History', 'Psychology'],
                        applicationDeadline: 'January 1',
                        supplementalEssays: 'Yes - Why Williams',
                        interviewsOffered: 'Yes - alumni interviews'
                    },
                    {
                        name: 'Swarthmore College',
                        location: 'Swarthmore, PA',
                        acceptanceRate: '7.2%',
                        satRange: '1380-1560',
                        actRange: '31-35',
                        tuition: '$56,920',
                        undergraduateEnrollment: '1,647',
                        strengths: ['Liberal Arts', 'Engineering', 'Social Sciences', 'Natural Sciences'],
                        applicationDeadline: 'January 1',
                        supplementalEssays: 'Yes - Why Swarthmore and additional prompts',
                        interviewsOffered: 'Yes - alumni interviews'
                    }
                ]
            }
        ],

        admissionFactors: {
            title: 'How Colleges Evaluate Applications',
            
            academicFactors: [
                {
                    factor: 'GPA and Course Rigor',
                    importance: 'Very Important',
                    description: 'Overall academic performance and challenging coursework',
                    tips: [
                        'Take the most rigorous courses available',
                        'Maintain consistent performance across all subjects',
                        'Show improvement over time if possible',
                        'Understand how your school calculates GPA'
                    ]
                },
                {
                    factor: 'Standardized Test Scores',
                    importance: 'Important (but increasingly test-optional)',
                    description: 'SAT, ACT, or other standardized assessments',
                    tips: [
                        'Research each school\'s testing policy',
                        'Submit scores if they strengthen your application',
                        'Consider test-optional schools if scores are below range',
                        'Understand superscoring policies'
                    ]
                },
                {
                    factor: 'Class Rank',
                    importance: 'Considered',
                    description: 'Your academic standing relative to classmates',
                    tips: [
                        'Focus on your own growth rather than comparison',
                        'Understand your school\'s ranking system',
                        'Some schools don\'t rank - that\'s okay',
                        'Top 10% is generally competitive for selective schools'
                    ]
                }
            ],

            extracurricularFactors: [
                {
                    factor: 'Leadership and Initiative',
                    importance: 'Very Important',
                    description: 'Evidence of taking charge and making impact',
                    examples: [
                        'Student government positions',
                        'Club president or founder',
                        'Team captain',
                        'Community organization leadership',
                        'Starting your own initiative or project'
                    ]
                },
                {
                    factor: 'Community Service',
                    importance: 'Important',
                    description: 'Commitment to helping others and your community',
                    tips: [
                        'Focus on sustained involvement over hours',
                        'Show impact and what you learned',
                        'Connect service to your values and interests',
                        'Quality over quantity'
                    ]
                },
                {
                    factor: 'Unique Talents and Interests',
                    importance: 'Important',
                    description: 'Special skills, hobbies, or achievements that set you apart',
                    examples: [
                        'Artistic talents (music, art, theater)',
                        'Athletic achievements',
                        'Research projects',
                        'Entrepreneurial ventures',
                        'Cultural or linguistic skills'
                    ]
                }
            ],

            personalFactors: [
                {
                    factor: 'Essays and Personal Statement',
                    importance: 'Very Important',
                    description: 'Your voice, personality, and unique perspective',
                    evaluation: [
                        'Authenticity and genuine voice',
                        'Insight and self-reflection',
                        'Writing quality and clarity',
                        'Fit with school\'s values and culture'
                    ]
                },
                {
                    factor: 'Letters of Recommendation',
                    importance: 'Important',
                    description: 'Third-party perspectives on your character and abilities',
                    tips: [
                        'Choose recommenders who know you well',
                        'Provide them with context about your goals',
                        'Give plenty of advance notice',
                        'Follow up appropriately'
                    ]
                },
                {
                    factor: 'Demonstrated Interest',
                    importance: 'Considered (varies by school)',
                    description: 'Evidence that you\'re genuinely interested in the school',
                    ways: [
                        'Campus visits and tours',
                        'Attending information sessions',
                        'Engaging with admissions representatives',
                        'Applying Early Decision or Early Action',
                        'Thoughtful supplemental essays'
                    ]
                }
            ],

            holisticReview: {
                title: 'Understanding Holistic Admissions',
                description: 'Most selective colleges use holistic review, considering the whole person',
                principles: [
                    'No single factor determines admission',
                    'Context matters - your opportunities and challenges',
                    'Diversity in all forms is valued',
                    'Fit with the school\'s mission and values',
                    'Potential for growth and contribution'
                ],
                tips: [
                    'Don\'t try to be perfect - be authentic',
                    'Show how you\'ll contribute to campus community',
                    'Explain any challenges or unique circumstances',
                    'Demonstrate growth and learning from experiences'
                ]
            }
        },

        schoolSelection: {
            title: 'Building Your College List',
            
            listStrategy: {
                title: 'Safety, Match, and Reach Schools',
                
                safetySchools: {
                    definition: 'Schools where you\'re very likely to be admitted',
                    criteria: [
                        'Your stats are above the 75th percentile',
                        'High acceptance rates (typically 50%+)',
                        'You meet all requirements easily',
                        'You would be happy to attend'
                    ],
                    recommended: '2-3 schools',
                    tips: [
                        'Don\'t overlook these schools',
                        'Research them thoroughly',
                        'Consider honors programs',
                        'Look at merit scholarship opportunities'
                    ]
                },

                matchSchools: {
                    definition: 'Schools where you have a good chance of admission',
                    criteria: [
                        'Your stats are within the middle 50% range',
                        'Moderate acceptance rates (25-50%)',
                        'You meet most requirements',
                        'Good fit academically and socially'
                    ],
                    recommended: '4-6 schools',
                    tips: [
                        'These should be schools you\'re excited about',
                        'Research specific programs and opportunities',
                        'Consider applying Early Action if available',
                        'Visit if possible'
                    ]
                },

                reachSchools: {
                    definition: 'Highly selective schools where admission is uncertain',
                    criteria: [
                        'Your stats may be below the 25th percentile',
                        'Low acceptance rates (typically under 25%)',
                        'Highly competitive applicant pools',
                        'Dream schools worth trying for'
                    ],
                    recommended: '2-4 schools',
                    tips: [
                        'Apply only if you\'d truly want to attend',
                        'Make sure your essays are exceptional',
                        'Consider Early Decision if it\'s your top choice',
                        'Have realistic expectations'
                    ]
                }
            },

            selectionCriteria: [
                {
                    criterion: 'Academic Programs',
                    questions: [
                        'Does the school offer your intended major?',
                        'How strong is the department?',
                        'Are there research opportunities?',
                        'What about double majors or minors?',
                        'How flexible is the curriculum?'
                    ]
                },
                {
                    criterion: 'Size and Setting',
                    questions: [
                        'Do you prefer small, medium, or large schools?',
                        'Urban, suburban, or rural setting?',
                        'What\'s the student-to-faculty ratio?',
                        'How big are typical class sizes?',
                        'What\'s the campus culture like?'
                    ]
                },
                {
                    criterion: 'Location and Climate',
                    questions: [
                        'How far from home do you want to be?',
                        'What climate do you prefer?',
                        'Are there internship/job opportunities nearby?',
                        'What\'s the cost of living in the area?',
                        'How easy is it to travel home?'
                    ]
                },
                {
                    criterion: 'Cost and Financial Aid',
                    questions: [
                        'What\'s the total cost of attendance?',
                        'What financial aid is available?',
                        'Are there merit scholarships?',
                        'What\'s the average debt of graduates?',
                        'Is the investment worth the outcomes?'
                    ]
                },
                {
                    criterion: 'Student Life',
                    questions: [
                        'What extracurricular activities are available?',
                        'Is there Greek life? How prominent is it?',
                        'What are the housing options?',
                        'How diverse is the student body?',
                        'What do students do for fun?'
                    ]
                }
            ]
        }
    },

    deadlineTracker: {
        title: 'Deadline Management System',
        
        keyDeadlines: {
            title: 'Important Application Deadlines',
            
            earlyDeadlines: [
                {
                    type: 'Early Decision I',
                    deadline: 'November 1',
                    schools: ['Most ED schools'],
                    notes: 'Binding commitment'
                },
                {
                    type: 'Early Action',
                    deadline: 'November 1',
                    schools: ['Most EA schools'],
                    notes: 'Non-binding'
                },
                {
                    type: 'Restrictive Early Action',
                    deadline: 'November 1',
                    schools: ['Harvard', 'Yale', 'Princeton', 'Stanford'],
                    notes: 'Limits other early applications'
                },
                {
                    type: 'Early Decision II',
                    deadline: 'January 1',
                    schools: ['Some schools offer ED II'],
                    notes: 'Second chance for binding commitment'
                },
                {
                    type: 'UC Application',
                    deadline: 'November 30',
                    schools: ['All UC campuses'],
                    notes: 'Single application for all UCs'
                }
            ],

            regularDeadlines: [
                {
                    type: 'Regular Decision',
                    deadline: 'January 1',
                    schools: ['Most private colleges'],
                    notes: 'Most common deadline'
                },
                {
                    type: 'Regular Decision',
                    deadline: 'January 15',
                    schools: ['Some colleges'],
                    notes: 'Slightly later deadline'
                },
                {
                    type: 'State School Deadlines',
                    deadline: 'Varies (Dec 1 - March 1)',
                    schools: ['Public universities'],
                    notes: 'Check each school individually'
                },
                {
                    type: 'Rolling Admission',
                    deadline: 'Varies',
                    schools: ['Many state schools'],
                    notes: 'Apply early for best chances'
                }
            ]
        },

        financialAidDeadlines: [
            {
                form: 'FAFSA',
                deadline: 'October 1 (earliest), varies by state',
                description: 'Federal financial aid application',
                tips: [
                    'File as early as possible',
                    'Use tax information from previous year',
                    'List schools in order of preference',
                    'Complete before state deadlines'
                ]
            },
            {
                form: 'CSS Profile',
                deadline: 'Varies by school (often Nov 1 or Feb 1)',
                description: 'Additional financial aid form for some schools',
                tips: [
                    'Required by many private colleges',
                    'More detailed than FAFSA',
                    'Has a fee but waivers available',
                    'Check each school\'s requirements'
                ]
            },
            {
                form: 'School-Specific Forms',
                deadline: 'Varies by school',
                description: 'Additional forms required by some colleges',
                tips: [
                    'Check each school\'s financial aid website',
                    'May include verification documents',
                    'Business/farm supplements if applicable',
                    'Submit all required documents'
                ]
            }
        ],

        scholarshipDeadlines: [
            {
                type: 'Merit Scholarships',
                timeline: 'Often automatic with admission application',
                tips: [
                    'Apply early for best consideration',
                    'Check if separate application required',
                    'Maintain strong grades through senior year',
                    'Some require interviews or additional essays'
                ]
            },
            {
                type: 'External Scholarships',
                timeline: 'Varies widely (fall through spring)',
                tips: [
                    'Start searching junior year',
                    'Apply to many smaller scholarships',
                    'Watch for local opportunities',
                    'Beware of scholarship scams'
                ]
            },
            {
                type: 'National Scholarships',
                timeline: 'Often fall of senior year',
                examples: [
                    'National Merit (PSAT-based)',
                    'Coca-Cola Scholars',
                    'Gates Scholarship',
                    'QuestBridge'
                ]
            }
        ],

        deadlineManagementTips: [
            {
                tip: 'Create a Master Calendar',
                description: 'Track all deadlines in one place',
                tools: [
                    'Google Calendar with reminders',
                    'Physical planner or wall calendar',
                    'College application tracking spreadsheet',
                    'Phone apps for deadline tracking'
                ]
            },
            {
                tip: 'Set Internal Deadlines',
                description: 'Finish applications 1-2 weeks early',
                benefits: [
                    'Time for final review and edits',
                    'Avoid technical issues on deadline day',
                    'Reduce stress and last-minute panic',
                    'Time to fix any problems'
                ]
            },
            {
                tip: 'Track Application Components',
                description: 'Monitor what\'s been submitted for each school',
                components: [
                    'Application form',
                    'Essays and supplements',
                    'Letters of recommendation',
                    'Transcripts',
                    'Test scores',
                    'Financial aid forms'
                ]
            },
            {
                tip: 'Confirm Receipt',
                description: 'Make sure all materials were received',
                steps: [
                    'Check application portals regularly',
                    'Follow up on missing items',
                    'Keep confirmation emails',
                    'Contact admissions if needed'
                ]
            }
        ]
    },

    interviewPrep: {
        title: 'Interview Preparation',
        
        interviewTypes: [
            {
                type: 'Alumni Interviews',
                description: 'Conducted by graduates of the college',
                characteristics: [
                    'Most common type of college interview',
                    'Usually informal and conversational',
                    'Often held at coffee shops or offices',
                    'Evaluative but also informational'
                ],
                preparation: [
                    'Research the interviewer\'s background if possible',
                    'Prepare questions about their college experience',
                    'Be ready to discuss why you\'re interested in the school',
                    'Practice articulating your goals and interests'
                ]
            },
            {
                type: 'Admissions Officer Interviews',
                description: 'Conducted by college admissions staff',
                characteristics: [
                    'More formal than alumni interviews',
                    'May be on campus or virtual',
                    'Directly impacts admission decision',
                    'Often for highly selective schools'
                ],
                preparation: [
                    'Research the school thoroughly',
                    'Prepare specific examples of your achievements',
                    'Practice answering common questions',
                    'Dress professionally'
                ]
            },
            {
                type: 'Group Interviews',
                description: 'Multiple applicants interviewed together',
                characteristics: [
                    'Less common but used by some schools',
                    'Tests collaboration and leadership',
                    'May include group activities or discussions',
                    'Observes how you interact with peers'
                ],
                preparation: [
                    'Practice active listening',
                    'Be collaborative, not competitive',
                    'Contribute meaningfully to discussions',
                    'Show respect for other applicants'
                ]
            }
        ],

        commonQuestions: [
            {
                category: 'Getting to Know You',
                questions: [
                    'Tell me about yourself',
                    'What are your greatest strengths and weaknesses?',
                    'What do you like to do in your free time?',
                    'Describe a typical day in your life',
                    'What\'s something unique about you?'
                ],
                tips: [
                    'Prepare a 2-minute personal summary',
                    'Choose weaknesses you\'re working to improve',
                    'Show personality and genuine interests',
                    'Be specific and give examples'
                ]
            },
            {
                category: 'Academic and Career Goals',
                questions: [
                    'Why are you interested in [specific major]?',
                    'What are your career goals?',
                    'What\'s your favorite subject and why?',
                    'How do you handle academic challenges?',
                    'What do you want to accomplish in college?'
                ],
                tips: [
                    'Connect interests to experiences',
                    'Show you\'ve thought about your future',
                    'Be honest if you\'re undecided',
                    'Demonstrate intellectual curiosity'
                ]
            },
            {
                category: 'School-Specific Questions',
                questions: [
                    'Why are you interested in our college?',
                    'What can you contribute to our campus?',
                    'How did you learn about our school?',
                    'What questions do you have about our college?',
                    'Why should we accept you?'
                ],
                tips: [
                    'Research specific programs and opportunities',
                    'Mention professors, courses, or initiatives',
                    'Show genuine interest and enthusiasm',
                    'Prepare thoughtful questions to ask'
                ]
            },
            {
                category: 'Personal Experiences',
                questions: [
                    'Tell me about a challenge you\'ve overcome',
                    'Describe a leadership experience',
                    'What\'s your greatest accomplishment?',
                    'Tell me about a time you failed',
                    'How do you handle stress?'
                ],
                tips: [
                    'Use the STAR method (Situation, Task, Action, Result)',
                    'Show growth and learning from experiences',
                    'Be honest about failures and what you learned',
                    'Choose examples that show character'
                ]
            }
        ],

        interviewPreparation: [
            {
                step: 'Research the School',
                description: 'Know the college inside and out',
                tasks: [
                    'Read the college website thoroughly',
                    'Research specific programs and professors',
                    'Learn about campus culture and traditions',
                    'Understand the school\'s mission and values',
                    'Know recent news or developments'
                ]
            },
            {
                step: 'Practice Common Questions',
                description: 'Rehearse your responses but stay natural',
                tasks: [
                    'Write out key points for common questions',
                    'Practice with family or friends',
                    'Record yourself to check body language',
                    'Time your responses (aim for 1-2 minutes)',
                    'Prepare specific examples and stories'
                ]
            },
            {
                step: 'Prepare Questions to Ask',
                description: 'Show genuine interest and engagement',
                goodQuestions: [
                    'What do students love most about this college?',
                    'How would you describe the campus culture?',
                    'What opportunities are there for undergraduate research?',
                    'How does the college support students\' career goals?',
                    'What\'s your favorite memory from your time here?'
                ],
                avoidQuestions: [
                    'Questions easily answered on the website',
                    'Questions about acceptance rates or rankings',
                    'Questions focused only on social life',
                    'Negative questions about the school'
                ]
            },
            {
                step: 'Plan Your Logistics',
                description: 'Handle practical details in advance',
                tasks: [
                    'Confirm date, time, and location',
                    'Plan your route and arrival time',
                    'Test technology for virtual interviews',
                    'Prepare your outfit in advance',
                    'Bring copies of your resume if needed'
                ]
            }
        ],

        interviewEtiquette: [
            {
                aspect: 'Before the Interview',
                guidelines: [
                    'Arrive 10-15 minutes early',
                    'Dress appropriately (business casual)',
                    'Bring a notepad and pen',
                    'Turn off your phone',
                    'Review your application materials'
                ]
            },
            {
                aspect: 'During the Interview',
                guidelines: [
                    'Make eye contact and smile',
                    'Give a firm handshake',
                    'Sit up straight and appear engaged',
                    'Listen carefully to questions',
                    'Take a moment to think before answering',
                    'Be enthusiastic and positive',
                    'Ask thoughtful questions'
                ]
            },
            {
                aspect: 'After the Interview',
                guidelines: [
                    'Thank the interviewer',
                    'Send a thank-you email within 24 hours',
                    'Mention specific topics you discussed',
                    'Reiterate your interest in the school',
                    'Keep it brief and professional'
                ]
            }
        ],

        virtualInterviewTips: [
            {
                category: 'Technical Preparation',
                tips: [
                    'Test your camera, microphone, and internet',
                    'Use a reliable platform (Zoom, Skype, etc.)',
                    'Have a backup plan for technical issues',
                    'Close other applications to avoid distractions',
                    'Charge your device and have a charger nearby'
                ]
            },
            {
                category: 'Environment Setup',
                tips: [
                    'Choose a quiet, well-lit space',
                    'Use a neutral, uncluttered background',
                    'Position camera at eye level',
                    'Ensure good lighting on your face',
                    'Minimize potential interruptions'
                ]
            },
            {
                category: 'Virtual Presence',
                tips: [
                    'Look at the camera, not the screen',
                    'Speak clearly and at a moderate pace',
                    'Use hand gestures naturally',
                    'Maintain good posture',
                    'Have water nearby but off-camera'
                ]
            }
        ]
    },

    resources: {
        title: 'Additional Resources and Tools',
        
        applicationPlatforms: [
            {
                platform: 'Common Application',
                description: 'Used by 900+ colleges and universities',
                website: 'commonapp.org',
                features: [
                    'Single application for multiple schools',
                    'Standardized essay prompts',
                    'Activity and award tracking',
                    'Recommendation management',
                    'Fee waiver options'
                ]
            },
            {
                platform: 'Coalition Application',
                description: 'Alternative platform for 150+ schools',
                website: 'coalitionforcollegeaccess.org',
                features: [
                    'Virtual locker for storing work',
                    'Collaboration tools',
                    'Multimedia submissions',
                    'Focus on growth over time'
                ]
            },
            {
                platform: 'University of California Application',
                description: 'Specific to UC system schools',
                website: 'admission.universityofcalifornia.edu',
                features: [
                    'Single application for all UCs',
                    'Personal Insight Questions',
                    'No letters of recommendation required',
                    'Comprehensive review process'
                ]
            }
        ],

        collegeSearchTools: [
            {
                tool: 'College Board BigFuture',
                description: 'Comprehensive college search and planning',
                website: 'bigfuture.collegeboard.org',
                features: [
                    'College search with detailed filters',
                    'Scholarship search',
                    'Career exploration',
                    'Financial aid calculator',
                    'Application tracking'
                ]
            },
            {
                tool: 'Naviance',
                description: 'School-based college and career planning',
                features: [
                    'College search and comparison',
                    'Application tracking',
                    'Scholarship matching',
                    'Career assessments',
                    'School-specific data'
                ]
            },
            {
                tool: 'Cappex',
                description: 'College matching and scholarship search',
                website: 'cappex.com',
                features: [
                    'Personalized college recommendations',
                    'Scholarship matching',
                    'Application fee waivers',
                    'College comparison tools'
                ]
            }
        ],

        essayResources: [
            {
                resource: 'College Essay Guy',
                description: 'Comprehensive essay writing guidance',
                website: 'collegeessayguy.com',
                features: [
                    'Essay prompts and examples',
                    'Step-by-step writing guides',
                    'Video tutorials',
                    'Supplemental essay database'
                ]
            },
            {
                resource: 'Khan Academy',
                description: 'Free college admissions course',
                website: 'khanacademy.org',
                features: [
                    'College admissions course',
                    'Essay writing modules',
                    'Financial aid guidance',
                    'SAT prep integration'
                ]
            }
        ],

        financialAidResources: [
            {
                resource: 'Federal Student Aid',
                description: 'Official government financial aid information',
                website: 'studentaid.gov',
                features: [
                    'FAFSA completion guide',
                    'Federal aid programs',
                    'Loan information',
                    'Repayment options'
                ]
            },
            {
                resource: 'CSS Profile',
                description: 'Additional financial aid form',
                website: 'cssprofile.collegeboard.org',
                features: [
                    'Institutional aid application',
                    'School-specific requirements',
                    'Fee waiver information',
                    'Deadline tracking'
                ]
            },
            {
                resource: 'Fastweb',
                description: 'Scholarship search engine',
                website: 'fastweb.com',
                features: [
                    'Personalized scholarship matching',
                    'College search tools',
                    'Financial aid articles',
                    'Application tracking'
                ]
            }
        ],

        testPrepResources: [
            {
                resource: 'Khan Academy SAT',
                description: 'Free SAT preparation',
                website: 'khanacademy.org/sat',
                features: [
                    'Personalized practice',
                    'Official practice tests',
                    'Video lessons',
                    'Progress tracking'
                ]
            },
            {
                resource: 'ACT Academy',
                description: 'Free ACT preparation',
                website: 'academy.act.org',
                features: [
                    'Practice questions',
                    'Study guides',
                    'Progress tracking',
                    'Test-taking strategies'
                ]
            }
        ]
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CollegeAdmissionsData;
}