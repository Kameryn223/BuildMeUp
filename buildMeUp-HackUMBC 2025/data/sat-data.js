/**
 * Build Me Up - SAT Prep Data
 * Comprehensive data for SAT preparation including strategies, practice questions, and resources
 */

const SATData = {
    overview: {
        title: 'SAT Overview',
        description: 'The SAT is a standardized test widely used for college admissions in the United States.',
        
        examStructure: {
            totalTime: '3 hours',
            sections: [
                {
                    name: 'Reading',
                    time: '65 minutes',
                    questions: 52,
                    description: 'Reading comprehension passages from literature, history, social studies, and science'
                },
                {
                    name: 'Writing and Language',
                    time: '35 minutes',
                    questions: 44,
                    description: 'Grammar, usage, and rhetorical skills in context'
                },
                {
                    name: 'Math (No Calculator)',
                    time: '25 minutes',
                    questions: 20,
                    description: 'Focus on fluency and conceptual understanding'
                },
                {
                    name: 'Math (Calculator)',
                    time: '55 minutes',
                    questions: 38,
                    description: 'Problem solving and data analysis'
                }
            ]
        },

        scoringSystem: {
            totalRange: '400-1600',
            sectionRanges: {
                'Evidence-Based Reading and Writing': '200-800',
                'Math': '200-800'
            },
            subscoreRanges: {
                'Reading': '10-40',
                'Writing and Language': '10-40',
                'Math': '10-40'
            }
        },

        testDates: [
            'August', 'October', 'November', 'December', 'March', 'May', 'June'
        ],

        digitalVsPaper: {
            digital: {
                features: [
                    'Adaptive testing - questions adjust to your performance',
                    'Shorter test duration (2 hours 14 minutes)',
                    'Built-in calculator and reference sheet',
                    'Immediate score reporting',
                    'Enhanced security features'
                ],
                availability: 'Primary format starting 2024'
            },
            paper: {
                features: [
                    'Traditional fixed-form testing',
                    'Longer test duration (3 hours)',
                    'Physical calculator required',
                    'Score reporting in 2-8 weeks'
                ],
                availability: 'Limited availability for accommodations'
            }
        },

        testDayChecklist: [
            'Valid photo ID (driver\'s license, passport, etc.)',
            'Admission ticket printed from College Board account',
            'No. 2 pencils (for paper test) or charged device (for digital)',
            'Approved calculator for math sections',
            'Snacks and water for breaks',
            'Watch (without smart features)',
            'Arrive 30 minutes early',
            'Dress in layers for temperature comfort'
        ]
    },

    generalTips: {
        title: 'General SAT Preparation Tips',
        
        studyStrategies: [
            {
                strategy: 'Create a Study Schedule',
                description: 'Plan 3-6 months of consistent preparation',
                tips: [
                    'Study 1-2 hours daily, 5-6 days per week',
                    'Focus on one section per study session',
                    'Take full practice tests weekly',
                    'Review mistakes thoroughly after each practice session',
                    'Adjust schedule based on score improvements'
                ]
            },
            {
                strategy: 'Know Your Baseline',
                description: 'Take a diagnostic test to identify strengths and weaknesses',
                tips: [
                    'Use official College Board practice tests',
                    'Simulate real test conditions',
                    'Analyze results by section and question type',
                    'Focus 60% of study time on weakest areas',
                    'Track progress with regular practice tests'
                ]
            },
            {
                strategy: 'Master Test-Taking Strategies',
                description: 'Learn efficient approaches for different question types',
                tips: [
                    'Process of elimination for multiple choice',
                    'Strategic guessing when unsure',
                    'Time management techniques',
                    'Reading questions before passages',
                    'Identifying key words and phrases'
                ]
            }
        ],

        timeManagement: [
            {
                section: 'Reading',
                strategy: 'Spend 13 minutes per passage (including questions)',
                tips: [
                    'Read passage first, then questions',
                    'Mark key information while reading',
                    'Don\'t get stuck on difficult questions',
                    'Save hardest passage for last if needed'
                ]
            },
            {
                section: 'Writing and Language',
                strategy: 'Spend 8-9 minutes per passage',
                tips: [
                    'Read for context, not just grammar',
                    'Trust your ear for what sounds right',
                    'Check answer choices systematically',
                    'Don\'t overthink simple corrections'
                ]
            },
            {
                section: 'Math',
                strategy: 'Budget time based on question difficulty',
                tips: [
                    'Start with easier questions first',
                    'Use calculator strategically',
                    'Show work for grid-in questions',
                    'Check answers if time permits'
                ]
            }
        ],

        studyTimeline: {
            '6months': {
                title: '6-Month Preparation Plan',
                phases: [
                    {
                        phase: 'Months 1-2: Foundation Building',
                        goals: [
                            'Take diagnostic test',
                            'Review basic concepts in weak areas',
                            'Learn test format and question types',
                            'Begin vocabulary building',
                            'Practice 30 minutes daily'
                        ]
                    },
                    {
                        phase: 'Months 3-4: Skill Development',
                        goals: [
                            'Take practice tests bi-weekly',
                            'Focus on specific strategies for each section',
                            'Increase study time to 1 hour daily',
                            'Work on timing and pacing',
                            'Review and analyze all mistakes'
                        ]
                    },
                    {
                        phase: 'Months 5-6: Test Mastery',
                        goals: [
                            'Take weekly full-length practice tests',
                            'Fine-tune test-taking strategies',
                            'Focus on remaining weak areas',
                            'Practice under timed conditions',
                            'Maintain consistent performance'
                        ]
                    }
                ]
            },
            '3months': {
                title: '3-Month Intensive Plan',
                phases: [
                    {
                        phase: 'Month 1: Assessment and Foundation',
                        goals: [
                            'Take diagnostic test',
                            'Identify top 3 improvement areas',
                            'Study 1.5 hours daily',
                            'Learn essential strategies',
                            'Take 2 practice tests'
                        ]
                    },
                    {
                        phase: 'Month 2: Intensive Practice',
                        goals: [
                            'Study 2 hours daily',
                            'Take practice tests twice weekly',
                            'Focus heavily on weak sections',
                            'Master timing strategies',
                            'Review all practice test mistakes'
                        ]
                    },
                    {
                        phase: 'Month 3: Final Preparation',
                        goals: [
                            'Take practice tests 3 times weekly',
                            'Perfect test-day routine',
                            'Review key formulas and strategies',
                            'Focus on consistency',
                            'Taper study intensity before test day'
                        ]
                    }
                ]
            }
        },

        commonMistakes: [
            {
                mistake: 'Not Reading Questions Carefully',
                solution: 'Underline key words and read all answer choices before selecting'
            },
            {
                mistake: 'Spending Too Much Time on Hard Questions',
                solution: 'Skip difficult questions and return if time permits'
            },
            {
                mistake: 'Not Using Process of Elimination',
                solution: 'Cross out obviously wrong answers to improve guessing odds'
            },
            {
                mistake: 'Ignoring Context in Reading',
                solution: 'Always consider the passage\'s main idea and tone'
            },
            {
                mistake: 'Making Careless Math Errors',
                solution: 'Double-check calculations and re-read questions'
            },
            {
                mistake: 'Not Managing Time Effectively',
                solution: 'Practice with strict time limits and develop pacing strategies'
            }
        ],

        scoreImprovement: {
            'below1000': {
                title: 'Score Range: Below 1000',
                focus: 'Build fundamental skills and test familiarity',
                strategies: [
                    'Focus on basic math concepts and formulas',
                    'Build core vocabulary through reading',
                    'Practice identifying main ideas in passages',
                    'Learn basic grammar rules',
                    'Take untimed practice to build confidence'
                ]
            },
            '1000to1200': {
                title: 'Score Range: 1000-1200',
                focus: 'Develop test-taking strategies and reduce errors',
                strategies: [
                    'Master process of elimination techniques',
                    'Practice time management strategies',
                    'Focus on medium-difficulty questions',
                    'Learn to identify question types quickly',
                    'Review algebra and geometry concepts'
                ]
            },
            '1200to1400': {
                title: 'Score Range: 1200-1400',
                focus: 'Refine skills and tackle harder questions',
                strategies: [
                    'Practice advanced reading comprehension',
                    'Master complex grammar rules',
                    'Solve harder math problems efficiently',
                    'Improve accuracy on medium questions',
                    'Learn advanced test strategies'
                ]
            },
            'above1400': {
                title: 'Score Range: Above 1400',
                focus: 'Perfect performance and eliminate remaining errors',
                strategies: [
                    'Focus on the hardest questions in each section',
                    'Eliminate all careless errors',
                    'Master advanced reading strategies',
                    'Perfect timing and pacing',
                    'Maintain consistency across practice tests'
                ]
            }
        }
    },

    sectionStrategies: {
        reading: {
            title: 'Reading Section Strategies',
            overview: 'The Reading section tests your ability to understand and analyze written passages from various sources.',
            
            passageTypes: [
                {
                    type: 'Literature',
                    description: 'Fiction passages from classic and contemporary works',
                    strategies: [
                        'Pay attention to character development and relationships',
                        'Identify the narrator\'s point of view',
                        'Look for themes and literary devices',
                        'Consider the historical context'
                    ]
                },
                {
                    type: 'History/Social Studies',
                    description: 'Passages from historical documents, speeches, and essays',
                    strategies: [
                        'Identify the author\'s main argument',
                        'Look for evidence supporting claims',
                        'Consider the historical context',
                        'Pay attention to cause and effect relationships'
                    ]
                },
                {
                    type: 'Science',
                    description: 'Passages about scientific discoveries, experiments, and theories',
                    strategies: [
                        'Focus on the scientific method and process',
                        'Understand data and experimental results',
                        'Identify hypotheses and conclusions',
                        'Look for cause and effect in scientific processes'
                    ]
                }
            ],

            questionTypes: [
                {
                    type: 'Main Idea',
                    strategy: 'Look for the central theme that ties the entire passage together',
                    tips: [
                        'Often found in the introduction or conclusion',
                        'Eliminate answers that are too specific or too broad',
                        'The correct answer should encompass the whole passage'
                    ]
                },
                {
                    type: 'Detail Questions',
                    strategy: 'Find specific information directly stated in the passage',
                    tips: [
                        'Use line references to locate information',
                        'Read a few lines before and after the reference',
                        'Look for exact matches or paraphrases'
                    ]
                },
                {
                    type: 'Inference Questions',
                    strategy: 'Draw logical conclusions based on passage information',
                    tips: [
                        'The answer must be supported by the passage',
                        'Don\'t make assumptions beyond what\'s given',
                        'Look for implied meanings and suggestions'
                    ]
                },
                {
                    type: 'Vocabulary in Context',
                    strategy: 'Determine word meaning based on surrounding context',
                    tips: [
                        'Substitute answer choices into the sentence',
                        'Consider the tone and meaning of the passage',
                        'Look for context clues in nearby sentences'
                    ]
                },
                {
                    type: 'Evidence Questions',
                    strategy: 'Find text that best supports the previous answer',
                    tips: [
                        'Review your previous answer first',
                        'Look for direct support or strong implications',
                        'Choose the most specific and relevant evidence'
                    ]
                }
            ],

            readingStrategies: [
                {
                    strategy: 'Active Reading',
                    description: 'Engage with the text while reading',
                    techniques: [
                        'Underline key points and main ideas',
                        'Make brief notes in margins',
                        'Identify the author\'s tone and purpose',
                        'Track the flow of arguments or narrative'
                    ]
                },
                {
                    strategy: 'Question Preview',
                    description: 'Skim questions before reading the passage',
                    techniques: [
                        'Identify what to look for while reading',
                        'Note line references and key terms',
                        'Don\'t read answer choices yet',
                        'Keep questions in mind while reading'
                    ]
                },
                {
                    strategy: 'Passage Mapping',
                    description: 'Create a mental or written outline of the passage',
                    techniques: [
                        'Identify the main idea of each paragraph',
                        'Note transitions between ideas',
                        'Track the author\'s argument development',
                        'Understand the overall structure'
                    ]
                }
            ],

            timeManagement: [
                'Spend 2-3 minutes reading each passage',
                'Allow 10-11 minutes for questions per passage',
                'Don\'t get stuck on vocabulary you don\'t know',
                'Skip difficult questions and return later',
                'Use remaining time to review flagged questions'
            ],

            vocabularyBuilding: [
                {
                    method: 'Context-Based Learning',
                    description: 'Learn words through reading and context',
                    tips: [
                        'Read diverse, challenging texts daily',
                        'Keep a vocabulary journal',
                        'Practice using new words in sentences',
                        'Focus on words that appear frequently'
                    ]
                },
                {
                    method: 'Root Words and Prefixes',
                    description: 'Learn common word parts to decode unfamiliar words',
                    examples: [
                        'pre- (before): preview, predict, prevent',
                        'anti- (against): antibiotic, antisocial',
                        '-ology (study of): biology, psychology',
                        'bene- (good): benefit, benevolent'
                    ]
                }
            ]
        },

        writing: {
            title: 'Writing and Language Section Strategies',
            overview: 'The Writing section tests grammar, usage, and rhetorical skills in the context of passages.',

            questionCategories: [
                {
                    category: 'Standard English Conventions',
                    percentage: '51-57%',
                    topics: [
                        'Sentence structure and formation',
                        'Usage and agreement',
                        'Punctuation'
                    ]
                },
                {
                    category: 'Expression of Ideas',
                    percentage: '43-49%',
                    topics: [
                        'Development and organization',
                        'Effective language use'
                    ]
                }
            ],

            grammarRules: [
                {
                    rule: 'Subject-Verb Agreement',
                    explanation: 'Subjects and verbs must agree in number',
                    examples: [
                        'Correct: The student studies hard.',
                        'Incorrect: The student study hard.',
                        'Tricky: The box of cookies is empty. (box is singular)'
                    ],
                    tips: [
                        'Identify the true subject, ignoring prepositional phrases',
                        'Watch for compound subjects joined by "and" (usually plural)',
                        'Be careful with collective nouns (team, family, etc.)'
                    ]
                },
                {
                    rule: 'Pronoun Agreement',
                    explanation: 'Pronouns must agree with their antecedents',
                    examples: [
                        'Correct: Each student brought his or her book.',
                        'Incorrect: Each student brought their book.',
                        'Better: Students brought their books.'
                    ],
                    tips: [
                        'Identify what the pronoun refers to',
                        'Match singular pronouns with singular antecedents',
                        'Use "their" only with plural antecedents'
                    ]
                },
                {
                    rule: 'Comma Usage',
                    explanation: 'Use commas to separate elements and clarify meaning',
                    examples: [
                        'Lists: red, white, and blue',
                        'Before coordinating conjunctions: I studied, but I still failed.',
                        'After introductory elements: After the game, we went home.'
                    ],
                    tips: [
                        'Don\'t use commas to separate subjects from verbs',
                        'Use commas around non-essential information',
                        'Read sentences aloud to check for natural pauses'
                    ]
                },
                {
                    rule: 'Apostrophes',
                    explanation: 'Use apostrophes for possession and contractions',
                    examples: [
                        'Possession: Sarah\'s book, students\' desks',
                        'Contractions: don\'t, it\'s (it is)',
                        'NOT for plurals: CDs not CD\'s'
                    ],
                    tips: [
                        'Its = possessive, It\'s = it is',
                        'Add \'s to singular nouns, \' to plural nouns ending in s',
                        'Never use apostrophes for plural nouns'
                    ]
                }
            ],

            rhetoricalSkills: [
                {
                    skill: 'Organization and Development',
                    description: 'Improve the logical flow and development of ideas',
                    strategies: [
                        'Add or delete sentences based on relevance',
                        'Rearrange sentences for better flow',
                        'Choose the best introduction or conclusion',
                        'Identify the main focus of paragraphs'
                    ]
                },
                {
                    skill: 'Effective Language Use',
                    description: 'Choose the most precise and concise language',
                    strategies: [
                        'Eliminate wordiness and redundancy',
                        'Choose more precise vocabulary',
                        'Maintain consistent tone and style',
                        'Combine sentences for better flow'
                    ]
                }
            ],

            strategies: [
                {
                    strategy: 'Read for Context',
                    description: 'Always consider the surrounding sentences and paragraphs',
                    tips: [
                        'Read the entire sentence, not just the underlined portion',
                        'Consider how changes affect the paragraph\'s meaning',
                        'Look for clues about tone and style',
                        'Check that your answer fits the passage\'s purpose'
                    ]
                },
                {
                    strategy: 'Trust Your Ear',
                    description: 'Use your natural sense of language',
                    tips: [
                        'Read sentences aloud mentally',
                        'Listen for awkward phrasing',
                        'Choose answers that sound natural',
                        'But verify with grammar rules'
                    ]
                },
                {
                    strategy: 'Process of Elimination',
                    description: 'Systematically eliminate wrong answers',
                    tips: [
                        'Cross out obviously incorrect choices',
                        'Look for grammar errors in remaining choices',
                        'Choose the most concise correct option',
                        'When in doubt, choose "NO CHANGE" if it sounds right'
                    ]
                }
            ]
        },

        math: {
            title: 'Math Section Strategies',
            overview: 'The Math section tests algebra, geometry, trigonometry, and data analysis skills.',

            topics: [
                {
                    topic: 'Heart of Algebra',
                    percentage: '33%',
                    concepts: [
                        'Linear equations and inequalities',
                        'Systems of equations',
                        'Graphing linear equations',
                        'Word problems involving linear relationships'
                    ],
                    keySkills: [
                        'Solving for variables',
                        'Interpreting graphs',
                        'Setting up equations from word problems',
                        'Understanding slope and y-intercept'
                    ]
                },
                {
                    topic: 'Problem Solving and Data Analysis',
                    percentage: '29%',
                    concepts: [
                        'Ratios, proportions, and percentages',
                        'Statistics and probability',
                        'Data interpretation',
                        'Scatterplots and correlation'
                    ],
                    keySkills: [
                        'Calculating percentages and percent change',
                        'Interpreting charts and graphs',
                        'Understanding mean, median, and mode',
                        'Analyzing trends in data'
                    ]
                },
                {
                    topic: 'Passport to Advanced Math',
                    percentage: '28%',
                    concepts: [
                        'Quadratic equations',
                        'Exponential functions',
                        'Polynomial operations',
                        'Rational expressions'
                    ],
                    keySkills: [
                        'Factoring quadratics',
                        'Working with exponents',
                        'Simplifying complex expressions',
                        'Understanding function notation'
                    ]
                },
                {
                    topic: 'Additional Topics',
                    percentage: '10%',
                    concepts: [
                        'Geometry and trigonometry',
                        'Complex numbers',
                        'Volume and surface area',
                        'Circle equations'
                    ],
                    keySkills: [
                        'Using trigonometric ratios',
                        'Calculating area and volume',
                        'Working with circles',
                        'Understanding geometric relationships'
                    ]
                }
            ],

            keyFormulas: [
                {
                    category: 'Algebra',
                    formulas: [
                        'Slope: m = (y₂ - y₁)/(x₂ - x₁)',
                        'Point-slope form: y - y₁ = m(x - x₁)',
                        'Quadratic formula: x = (-b ± √(b² - 4ac))/2a',
                        'Distance formula: d = √((x₂-x₁)² + (y₂-y₁)²)'
                    ]
                },
                {
                    category: 'Geometry',
                    formulas: [
                        'Area of triangle: A = ½bh',
                        'Area of circle: A = πr²',
                        'Circumference: C = 2πr',
                        'Volume of cylinder: V = πr²h',
                        'Pythagorean theorem: a² + b² = c²'
                    ]
                },
                {
                    category: 'Statistics',
                    formulas: [
                        'Mean: sum of values / number of values',
                        'Percent change: (new - old)/old × 100%',
                        'Probability: favorable outcomes / total outcomes'
                    ]
                }
            ],

            calculatorStrategies: {
                noCalculator: {
                    title: 'No Calculator Section Strategy',
                    focus: 'Test fluency with basic operations and mental math',
                    tips: [
                        'Practice mental math and estimation',
                        'Look for patterns and shortcuts',
                        'Use factoring and simplification',
                        'Work with fractions in simplest form',
                        'Focus on conceptual understanding'
                    ]
                },
                calculator: {
                    title: 'Calculator Section Strategy',
                    focus: 'Solve complex problems efficiently',
                    tips: [
                        'Use calculator for complex computations',
                        'Graph functions to visualize problems',
                        'Check answers when possible',
                        'Don\'t rely on calculator for simple operations',
                        'Know your calculator\'s functions well'
                    ]
                }
            },

            problemSolvingSteps: [
                {
                    step: '1. Read Carefully',
                    description: 'Understand what the question is asking',
                    tips: [
                        'Identify what you need to find',
                        'Note any given information',
                        'Look for key words and phrases',
                        'Check units and labels'
                    ]
                },
                {
                    step: '2. Plan Your Approach',
                    description: 'Choose the best method to solve',
                    tips: [
                        'Decide if you need to set up an equation',
                        'Consider if a diagram would help',
                        'Think about what formulas might apply',
                        'Estimate the answer if possible'
                    ]
                },
                {
                    step: '3. Execute Your Plan',
                    description: 'Solve the problem step by step',
                    tips: [
                        'Show your work clearly',
                        'Double-check calculations',
                        'Keep track of units',
                        'Don\'t skip steps'
                    ]
                },
                {
                    step: '4. Check Your Answer',
                    description: 'Verify that your solution makes sense',
                    tips: [
                        'Substitute back into original equation',
                        'Check if answer is reasonable',
                        'Verify units are correct',
                        'Compare to your estimate'
                    ]
                }
            ],

            gridInStrategies: [
                'Write your answer in the boxes at the top',
                'Fill in the corresponding bubbles below',
                'Don\'t include commas in large numbers',
                'Mixed numbers must be converted to decimals or improper fractions',
                'If multiple answers are possible, grid in any one correct answer',
                'Fractions don\'t need to be reduced unless they don\'t fit'
            ]
        }
    },

    practiceResources: {
        title: 'Practice Resources and Tools',
        
        practiceTests: [
            {
                id: 'diagnostic',
                title: 'Diagnostic Practice Test',
                description: 'Identify your strengths and weaknesses',
                difficulty: 'Mixed',
                timeLimit: 180,
                sections: ['Reading', 'Writing', 'Math No Calc', 'Math Calc'],
                questions: {
                    reading: 52,
                    writing: 44,
                    mathNoCalc: 20,
                    mathCalc: 38
                }
            },
            {
                id: 'reading-practice',
                title: 'Reading Comprehension Practice',
                description: 'Focus on reading strategies and question types',
                difficulty: 'Medium',
                timeLimit: 65,
                sections: ['Reading'],
                questions: {
                    reading: 52
                }
            },
            {
                id: 'writing-practice',
                title: 'Writing and Language Practice',
                description: 'Grammar, usage, and rhetorical skills',
                difficulty: 'Medium',
                timeLimit: 35,
                sections: ['Writing'],
                questions: {
                    writing: 44
                }
            },
            {
                id: 'math-practice',
                title: 'Math Section Practice',
                description: 'Comprehensive math problem solving',
                difficulty: 'Medium',
                timeLimit: 80,
                sections: ['Math No Calc', 'Math Calc'],
                questions: {
                    mathNoCalc: 20,
                    mathCalc: 38
                }
            }
        ],

        sampleQuestions: {
            reading: [
                {
                    id: 1,
                    passage: `The following passage is adapted from a speech by Frederick Douglass delivered in 1852.

What, to the American slave, is your 4th of July? I answer: a day that reveals to him, more than all other days in the year, the gross injustice and cruelty of which he is the constant victim. To him, your celebration is a sham; your boasted liberty, an unholy license; your national greatness, swelling vanity; your sounds of rejoicing are empty and heartless; your denunciations of tyrants, brass fronted impudence; your shouts of liberty and equality, hollow mockery.`,
                    question: 'The primary purpose of this passage is to:',
                    options: [
                        'Celebrate the achievements of American independence',
                        'Highlight the contradiction between American ideals and slavery',
                        'Encourage slaves to rebel against their masters',
                        'Propose solutions to end slavery in America'
                    ],
                    correct: 1,
                    explanation: 'Douglass contrasts the celebration of freedom with the reality of slavery, highlighting the hypocrisy and contradiction in American society.',
                    difficulty: 'Medium',
                    questionType: 'Main Idea'
                },
                {
                    id: 2,
                    passage: `Recent studies in marine biology have revealed that coral reefs are experiencing unprecedented bleaching events due to rising ocean temperatures. When water temperatures increase by just 1-2 degrees Celsius above normal, corals expel the symbiotic algae living in their tissues, causing them to turn white or "bleach." Without these algae, which provide up to 90% of the coral's energy through photosynthesis, the coral becomes stressed and may die if conditions don't improve quickly.`,
                    question: 'According to the passage, coral bleaching occurs when:',
                    options: [
                        'Symbiotic algae multiply too rapidly in coral tissues',
                        'Ocean temperatures rise 1-2 degrees above normal',
                        'Corals are exposed to too much sunlight',
                        'Marine pollution kills the coral\'s food source'
                    ],
                    correct: 1,
                    explanation: 'The passage directly states that coral bleaching happens when water temperatures increase by 1-2 degrees Celsius above normal.',
                    difficulty: 'Easy',
                    questionType: 'Detail'
                }
            ],

            writing: [
                {
                    id: 1,
                    passage: 'The students were excited about their upcoming field trip, they had been planning it for months.',
                    question: 'Which choice best corrects the underlined portion?',
                    options: [
                        'NO CHANGE',
                        'trip; they had been',
                        'trip. They had been',
                        'trip, and they had been'
                    ],
                    correct: 2,
                    explanation: 'The original sentence is a comma splice. Option C correctly separates the two independent clauses with a period.',
                    difficulty: 'Easy',
                    questionType: 'Sentence Structure'
                },
                {
                    id: 2,
                    passage: 'Each of the students have submitted their final projects on time.',
                    question: 'Which choice best corrects the underlined portion?',
                    options: [
                        'NO CHANGE',
                        'has submitted their',
                        'have submitted his or her',
                        'has submitted his or her'
                    ],
                    correct: 3,
                    explanation: '"Each" is singular, so it requires the singular verb "has" and singular pronouns "his or her."',
                    difficulty: 'Medium',
                    questionType: 'Agreement'
                }
            ],

            math: [
                {
                    id: 1,
                    question: 'If 3x + 7 = 22, what is the value of x?',
                    options: ['3', '5', '7', '15'],
                    correct: 1,
                    explanation: 'Subtract 7 from both sides: 3x = 15. Divide by 3: x = 5.',
                    difficulty: 'Easy',
                    topic: 'Linear Equations',
                    calculator: false
                },
                {
                    id: 2,
                    question: 'A circle has a radius of 6 units. What is its area?',
                    options: ['12π', '36π', '6π', '18π'],
                    correct: 1,
                    explanation: 'Area of circle = πr² = π(6)² = 36π square units.',
                    difficulty: 'Easy',
                    topic: 'Geometry',
                    calculator: true
                },
                {
                    id: 3,
                    question: 'If f(x) = 2x² - 3x + 1, what is f(3)?',
                    options: ['10', '16', '18', '28'],
                    correct: 0,
                    explanation: 'f(3) = 2(3)² - 3(3) + 1 = 2(9) - 9 + 1 = 18 - 9 + 1 = 10.',
                    difficulty: 'Medium',
                    topic: 'Functions',
                    calculator: true
                }
            ]
        },

        diagnosticTools: {
            title: 'Diagnostic and Progress Tracking Tools',
            features: [
                'Identify weak areas by section and topic',
                'Track score improvements over time',
                'Generate personalized study recommendations',
                'Compare performance to target scores',
                'Analyze question types that need work'
            ]
        },

        adaptivePractice: {
            title: 'Adaptive Practice System',
            description: 'Questions adjust to your performance level',
            features: [
                'Focuses on your specific weak areas',
                'Increases difficulty as you improve',
                'Provides immediate feedback and explanations',
                'Tracks mastery of individual concepts',
                'Optimizes study time efficiency'
            ]
        }
    },

    scoreImprovement: {
        title: 'Score Improvement Tools',
        
        scoreCalculator: {
            title: 'SAT Score Calculator',
            description: 'Calculate your total SAT score from section scores',
            ranges: {
                reading: { min: 10, max: 40 },
                writing: { min: 10, max: 40 },
                math: { min: 10, max: 40 }
            }
        },

        goalSetting: {
            title: 'Score Goal Setting',
            description: 'Set realistic score goals based on college requirements',
            categories: [
                {
                    category: 'Highly Competitive Colleges',
                    scoreRange: '1450-1600',
                    examples: ['Harvard', 'MIT', 'Stanford', 'Yale'],
                    percentile: '99th percentile'
                },
                {
                    category: 'Competitive Colleges',
                    scoreRange: '1350-1450',
                    examples: ['UCLA', 'NYU', 'Boston University'],
                    percentile: '92nd-99th percentile'
                },
                {
                    category: 'Moderately Competitive',
                    scoreRange: '1200-1350',
                    examples: ['Penn State', 'University of Arizona'],
                    percentile: '75th-92nd percentile'
                },
                {
                    category: 'Less Competitive',
                    scoreRange: '1000-1200',
                    examples: ['Many state universities'],
                    percentile: '50th-75th percentile'
                }
            ]
        },

        improvementTracking: {
            title: 'Progress Tracking',
            metrics: [
                'Score trends over time',
                'Section-specific improvements',
                'Question type accuracy rates',
                'Time management improvements',
                'Consistency across practice tests'
            ]
        },

        personalizedRecommendations: {
            title: 'Personalized Study Recommendations',
            factors: [
                'Current score level',
                'Target score goals',
                'Time until test date',
                'Strongest and weakest sections',
                'Learning style preferences'
            ]
        }
    },

    testDayPreparation: {
        title: 'Test Day Preparation',
        
        whatToBring: [
            {
                item: 'Admission Ticket',
                description: 'Print from your College Board account',
                required: true
            },
            {
                item: 'Photo ID',
                description: 'Driver\'s license, passport, or school ID',
                required: true
            },
            {
                item: 'Approved Calculator',
                description: 'For math sections only',
                required: true
            },
            {
                item: 'No. 2 Pencils',
                description: 'Several sharpened pencils with erasers',
                required: true
            },
            {
                item: 'Watch',
                description: 'Non-smart watch for time management',
                required: false
            },
            {
                item: 'Snacks and Water',
                description: 'For breaks between sections',
                required: false
            }
        ],

        testCenterProcedures: [
            'Arrive 30 minutes before test time',
            'Check in with photo ID and admission ticket',
            'Store prohibited items in designated area',
            'Follow proctor instructions carefully',
            'Raise hand if you have questions during test',
            'Stay in your seat during sections',
            'Use breaks to rest and refocus'
        ],

        stressManagement: [
            {
                technique: 'Deep Breathing',
                description: 'Calm nerves and improve focus',
                steps: [
                    'Breathe in slowly for 4 counts',
                    'Hold breath for 4 counts',
                    'Exhale slowly for 6 counts',
                    'Repeat 3-5 times as needed'
                ]
            },
            {
                technique: 'Positive Visualization',
                description: 'Build confidence and reduce anxiety',
                steps: [
                    'Imagine yourself succeeding on the test',
                    'Visualize staying calm and focused',
                    'Picture achieving your target score',
                    'Practice this regularly before test day'
                ]
            },
            {
                technique: 'Progressive Muscle Relaxation',
                description: 'Release physical tension',
                steps: [
                    'Tense and release muscle groups',
                    'Start with feet and work upward',
                    'Hold tension for 5 seconds, then relax',
                    'Focus on the contrast between tension and relaxation'
                ]
            }
        ],

        lastMinuteReview: [
            'Review key formulas and strategies',
            'Don\'t try to learn new material',
            'Get a good night\'s sleep',
            'Eat a healthy breakfast',
            'Arrive early and stay calm',
            'Trust your preparation'
        ],

        postTestSteps: [
            'Scores available online in 2-3 weeks',
            'Consider retaking if below target score',
            'Send scores to colleges through College Board',
            'Use Score Choice to send best scores',
            'Plan for future test dates if needed'
        ]
    },

    resources: {
        title: 'Additional Resources',
        
        officialResources: [
            {
                name: 'Khan Academy SAT Practice',
                description: 'Free, personalized practice in partnership with College Board',
                url: 'https://www.khanacademy.org/sat',
                type: 'Practice'
            },
            {
                name: 'College Board Official Practice Tests',
                description: 'Full-length practice tests created by test makers',
                url: 'https://collegereadiness.collegeboard.org/sat/practice',
                type: 'Practice Tests'
            },
            {
                name: 'College Board Daily Practice',
                description: 'Daily practice questions sent to your phone',
                url: 'https://collegereadiness.collegeboard.org/sat/practice/daily-practice-app',
                type: 'Mobile App'
            }
        ],

        studyMaterials: [
            {
                type: 'Books',
                recommendations: [
                    'The Official SAT Study Guide (College Board)',
                    'SAT Prep Black Book (Mike Barrett)',
                    'Barron\'s SAT Study Guide',
                    'Princeton Review SAT Prep'
                ]
            },
            {
                type: 'Online Courses',
                recommendations: [
                    'Khan Academy (Free)',
                    'Magoosh SAT Prep',
                    'PrepScholar SAT',
                    'Kaplan SAT Prep'
                ]
            },
            {
                type: 'Mobile Apps',
                recommendations: [
                    'College Board Daily Practice',
                    'Magoosh SAT Prep',
                    'Ready4 SAT',
                    'SAT Up'
                ]
            }
        ],

        collegeRequirements: {
            title: 'College SAT Score Requirements',
            note: 'These are middle 50% ranges - 25% of admitted students score below and 25% score above',
            schools: [
                { name: 'Harvard University', range: '1460-1580', type: 'Ivy League' },
                { name: 'Stanford University', range: '1420-1570', type: 'Highly Selective' },
                { name: 'MIT', range: '1510-1580', type: 'Highly Selective' },
                { name: 'UCLA', range: '1280-1530', type: 'Competitive' },
                { name: 'University of Michigan', range: '1340-1520', type: 'Competitive' },
                { name: 'Penn State', range: '1160-1360', type: 'Moderately Competitive' },
                { name: 'Arizona State University', range: '1120-1360', type: 'Moderately Competitive' }
            ]
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SATData;
}