/**
 * Build Me Up - AP Classes Data
 * Comprehensive data for all AP classes including tips, study guides, and practice tests
 */

const APClassesData = {
    categories: {
        'math-cs': {
            name: 'Math & Computer Science',
            icon: 'fas fa-calculator',
            color: '#2563eb'
        },
        'sciences': {
            name: 'Sciences',
            icon: 'fas fa-flask',
            color: '#10b981'
        },
        'social-studies': {
            name: 'Social Studies',
            icon: 'fas fa-globe-americas',
            color: '#f59e0b'
        },
        'english': {
            name: 'English',
            icon: 'fas fa-book',
            color: '#8b5cf6'
        },
        'world-languages': {
            name: 'World Languages',
            icon: 'fas fa-language',
            color: '#ef4444'
        },
        'arts': {
            name: 'Arts',
            icon: 'fas fa-palette',
            color: '#06b6d4'
        }
    },

    classes: {
        'ap-calculus-ab': {
            id: 'ap-calculus-ab',
            name: 'AP Calculus AB',
            category: 'math-cs',
            difficulty: 'Hard',
            examDate: 'May 2024',
            description: 'Introductory college-level calculus course covering limits, derivatives, integrals, and the Fundamental Theorem of Calculus.',
            
            generalTips: {
                studyStrategies: [
                    'Practice problems daily - consistency is key in calculus',
                    'Master the fundamentals before moving to complex applications',
                    'Use graphing calculators effectively but don\'t rely on them completely',
                    'Understand concepts conceptually, not just procedurally',
                    'Work through past FRQ (Free Response Questions) regularly'
                ],
                timeManagement: [
                    'Start studying at least 3 months before the exam',
                    'Dedicate 1-2 hours daily to calculus practice',
                    'Review previous topics weekly to maintain retention',
                    'Take practice tests monthly to track progress'
                ],
                keyFocusAreas: [
                    'Limits and Continuity (10-12% of exam)',
                    'Differentiation: Definition and Fundamental Properties (10-12%)',
                    'Differentiation: Composite, Implicit, and Inverse Functions (9-13%)',
                    'Contextual Applications of Differentiation (10-15%)',
                    'Analytical Applications of Differentiation (15-18%)',
                    'Integration and Accumulation of Change (17-20%)',
                    'Differential Equations (6-12%)',
                    'Applications of Integration (10-15%)'
                ],
                examFormat: {
                    multipleChoice: '45 questions, 105 minutes, 50% of score',
                    freeResponse: '6 questions, 90 minutes, 50% of score',
                    calculatorPolicy: 'Calculator allowed on some sections'
                },
                commonMistakes: [
                    'Forgetting to use the chain rule in derivatives',
                    'Mixing up integration techniques',
                    'Not checking if functions are continuous at critical points',
                    'Forgetting +C in indefinite integrals',
                    'Misreading word problems and setting up incorrect equations'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Sarah M.',
                    score: 5,
                    tip: 'I made flashcards for all derivative and integral rules. Reviewing them for 10 minutes each morning helped me memorize the formulas quickly.',
                    stars: 127,
                    difficulty: 'beginner',
                    topic: 'memorization'
                },
                {
                    id: 2,
                    author: 'Alex K.',
                    score: 5,
                    tip: 'For related rates problems, always draw a diagram first! It helps visualize what\'s happening and makes setting up equations much easier.',
                    stars: 89,
                    difficulty: 'intermediate',
                    topic: 'problem-solving'
                },
                {
                    id: 3,
                    author: 'Maria L.',
                    score: 4,
                    tip: 'Practice FRQs without a calculator first, then with one. This helped me understand the concepts better and not rely too heavily on technology.',
                    stars: 156,
                    difficulty: 'advanced',
                    topic: 'exam-prep'
                },
                {
                    id: 4,
                    author: 'David R.',
                    score: 5,
                    tip: 'Khan Academy\'s AP Calculus course is amazing for extra practice. I did one lesson every day after school.',
                    stars: 203,
                    difficulty: 'beginner',
                    topic: 'resources'
                }
            ],

            studyGuides: {
                'limits-continuity': {
                    title: 'Limits and Continuity',
                    topics: [
                        'Definition of limits',
                        'One-sided limits',
                        'Limits at infinity',
                        'Continuity and discontinuities',
                        'Intermediate Value Theorem'
                    ],
                    keyFormulas: [
                        'lim(x→a) [f(x) + g(x)] = lim(x→a) f(x) + lim(x→a) g(x)',
                        'lim(x→a) [f(x) × g(x)] = lim(x→a) f(x) × lim(x→a) g(x)',
                        'lim(x→∞) (1 + 1/x)^x = e'
                    ],
                    studyChecklist: [
                        'Understand the formal definition of a limit',
                        'Practice evaluating limits algebraically',
                        'Identify types of discontinuities',
                        'Apply the Squeeze Theorem',
                        'Work with piecewise functions'
                    ]
                },
                'derivatives': {
                    title: 'Derivatives and Applications',
                    topics: [
                        'Definition of derivative',
                        'Power rule, product rule, quotient rule',
                        'Chain rule',
                        'Implicit differentiation',
                        'Related rates',
                        'Optimization problems'
                    ],
                    keyFormulas: [
                        'd/dx [x^n] = nx^(n-1)',
                        'd/dx [f(x)g(x)] = f\'(x)g(x) + f(x)g\'(x)',
                        'd/dx [f(g(x))] = f\'(g(x)) × g\'(x)'
                    ],
                    studyChecklist: [
                        'Master all differentiation rules',
                        'Practice implicit differentiation problems',
                        'Solve related rates word problems',
                        'Find critical points and classify them',
                        'Apply derivatives to optimization'
                    ]
                },
                'integrals': {
                    title: 'Integration and Applications',
                    topics: [
                        'Antiderivatives',
                        'Definite integrals',
                        'Fundamental Theorem of Calculus',
                        'Integration by substitution',
                        'Area between curves',
                        'Volume of solids of revolution'
                    ],
                    keyFormulas: [
                        '∫ x^n dx = x^(n+1)/(n+1) + C',
                        '∫[a to b] f(x) dx = F(b) - F(a)',
                        'Average value = (1/(b-a)) ∫[a to b] f(x) dx'
                    ],
                    studyChecklist: [
                        'Understand the connection between derivatives and integrals',
                        'Practice u-substitution technique',
                        'Calculate areas and volumes using integrals',
                        'Apply the Mean Value Theorem for integrals',
                        'Solve differential equations'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Limits and Continuity Practice',
                    difficulty: 'Easy',
                    timeLimit: 30,
                    questions: [
                        {
                            id: 1,
                            question: 'Find lim(x→2) (x² - 4)/(x - 2)',
                            options: ['0', '2', '4', 'undefined'],
                            correct: 2,
                            explanation: 'Factor the numerator: (x² - 4) = (x + 2)(x - 2). Cancel (x - 2) terms. lim(x→2) (x + 2) = 4'
                        },
                        {
                            id: 2,
                            question: 'At which point is f(x) = (x² - 1)/(x - 1) discontinuous?',
                            options: ['x = -1', 'x = 0', 'x = 1', 'continuous everywhere'],
                            correct: 2,
                            explanation: 'The function has a removable discontinuity at x = 1 where the denominator equals zero.'
                        }
                    ]
                },
                {
                    id: 2,
                    title: 'Derivatives Practice',
                    difficulty: 'Medium',
                    timeLimit: 45,
                    questions: [
                        {
                            id: 1,
                            question: 'Find d/dx [x³ sin(x)]',
                            options: ['3x² sin(x)', '3x² sin(x) + x³ cos(x)', 'x³ cos(x)', '3x² cos(x)'],
                            correct: 1,
                            explanation: 'Use the product rule: d/dx [f(x)g(x)] = f\'(x)g(x) + f(x)g\'(x)'
                        }
                    ]
                },
                {
                    id: 3,
                    title: 'Full Practice Exam',
                    difficulty: 'Hard',
                    timeLimit: 195,
                    questions: [] // Would contain full exam questions
                }
            ]
        },

        'ap-calculus-bc': {
            id: 'ap-calculus-bc',
            name: 'AP Calculus BC',
            category: 'math-cs',
            difficulty: 'Very Hard',
            examDate: 'May 2024',
            description: 'Advanced college-level calculus course covering all AB topics plus series, parametric equations, polar coordinates, and advanced integration techniques.',
            
            generalTips: {
                studyStrategies: [
                    'Master all Calculus AB concepts first - BC builds on them',
                    'Focus heavily on series convergence tests',
                    'Practice parametric and polar problems extensively',
                    'Understand Taylor and Maclaurin series conceptually',
                    'Work with advanced integration techniques daily'
                ],
                timeManagement: [
                    'Start studying 4-5 months before the exam',
                    'Spend extra time on BC-specific topics (series, parametric, polar)',
                    'Review AB concepts weekly while learning BC material',
                    'Take full practice exams bi-weekly'
                ],
                keyFocusAreas: [
                    'All AP Calculus AB topics (60% of exam)',
                    'Series (17-18% of exam)',
                    'Parametric, Polar, and Vector Functions (11-12% of exam)',
                    'Advanced Integration Techniques (6-9% of exam)'
                ],
                examFormat: {
                    multipleChoice: '45 questions, 105 minutes, 50% of score',
                    freeResponse: '6 questions, 90 minutes, 50% of score',
                    calculatorPolicy: 'Calculator allowed on some sections'
                },
                commonMistakes: [
                    'Confusing convergence tests for series',
                    'Making errors in parametric differentiation',
                    'Forgetting to convert between polar and rectangular coordinates',
                    'Misapplying integration by parts',
                    'Not checking radius of convergence for power series'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Jennifer W.',
                    score: 5,
                    tip: 'Make a flowchart for series convergence tests. It saved me so much time on the exam when deciding which test to use!',
                    stars: 178,
                    difficulty: 'intermediate',
                    topic: 'series'
                },
                {
                    id: 2,
                    author: 'Michael C.',
                    score: 5,
                    tip: 'For parametric equations, always remember that dy/dx = (dy/dt)/(dx/dt). Practice this formula until it\'s automatic.',
                    stars: 134,
                    difficulty: 'intermediate',
                    topic: 'parametric'
                }
            ],

            studyGuides: {
                'series': {
                    title: 'Infinite Series',
                    topics: [
                        'Sequences and series',
                        'Convergence tests',
                        'Power series',
                        'Taylor and Maclaurin series',
                        'Radius and interval of convergence'
                    ],
                    keyFormulas: [
                        'Geometric series: Σ ar^n = a/(1-r) for |r| < 1',
                        'Taylor series: f(x) = Σ f^(n)(a)(x-a)^n/n!',
                        'Ratio test: lim |a_(n+1)/a_n| < 1 → convergent'
                    ],
                    studyChecklist: [
                        'Master all convergence tests',
                        'Find Taylor series for common functions',
                        'Determine radius of convergence',
                        'Apply series to solve differential equations',
                        'Use series for approximations'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Series Convergence Practice',
                    difficulty: 'Hard',
                    timeLimit: 40,
                    questions: [
                        {
                            id: 1,
                            question: 'Determine if Σ(n=1 to ∞) 1/n² converges or diverges',
                            options: ['Converges', 'Diverges', 'Cannot be determined', 'Conditionally converges'],
                            correct: 0,
                            explanation: 'This is a p-series with p = 2 > 1, so it converges.'
                        }
                    ]
                }
            ]
        },

        'ap-chemistry': {
            id: 'ap-chemistry',
            name: 'AP Chemistry',
            category: 'sciences',
            difficulty: 'Very Hard',
            examDate: 'May 2024',
            description: 'College-level chemistry course covering atomic structure, bonding, thermodynamics, kinetics, equilibrium, and more.',
            
            generalTips: {
                studyStrategies: [
                    'Understand concepts before memorizing formulas',
                    'Practice dimensional analysis extensively',
                    'Master the periodic table trends',
                    'Connect macroscopic observations to molecular behavior',
                    'Work through laboratory scenarios regularly'
                ],
                timeManagement: [
                    'Start reviewing 3-4 months before the exam',
                    'Practice FRQs weekly - they\'re 50% of your score',
                    'Review one unit thoroughly each week',
                    'Take timed practice tests monthly'
                ],
                keyFocusAreas: [
                    'Atomic Structure and Properties (7-9%)',
                    'Molecular and Ionic Compound Structure and Properties (7-9%)',
                    'Intermolecular Forces and Properties (18-22%)',
                    'Chemical Reactions (7-9%)',
                    'Kinetics (7-9%)',
                    'Thermodynamics (7-9%)',
                    'Equilibrium (7-9%)',
                    'Acids and Bases (11-15%)',
                    'Applications of Thermodynamics (7-9%)'
                ],
                examFormat: {
                    multipleChoice: '60 questions, 90 minutes, 50% of score',
                    freeResponse: '7 questions, 105 minutes, 50% of score',
                    calculatorPolicy: 'Calculator allowed on entire exam'
                },
                commonMistakes: [
                    'Not balancing chemical equations properly',
                    'Confusing molarity and molality',
                    'Forgetting to consider significant figures',
                    'Misunderstanding Le Chatelier\'s principle',
                    'Not showing work clearly on FRQs'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Emma T.',
                    score: 5,
                    tip: 'I created a formula sheet with all the equations and their units. Reviewing it daily helped me remember when to use each formula.',
                    stars: 145,
                    difficulty: 'beginner',
                    topic: 'formulas'
                },
                {
                    id: 2,
                    author: 'Ryan P.',
                    score: 4,
                    tip: 'For equilibrium problems, always set up an ICE table (Initial, Change, Equilibrium). It makes solving so much easier!',
                    stars: 167,
                    difficulty: 'intermediate',
                    topic: 'equilibrium'
                }
            ],

            studyGuides: {
                'atomic-structure': {
                    title: 'Atomic Structure and Properties',
                    topics: [
                        'Electron configuration',
                        'Periodic trends',
                        'Photoelectron spectroscopy',
                        'Atomic radius and ionization energy'
                    ],
                    keyFormulas: [
                        'E = hf (energy of photon)',
                        'c = λf (speed of light)',
                        'E = -13.6 eV/n² (hydrogen energy levels)'
                    ],
                    studyChecklist: [
                        'Write electron configurations for all elements',
                        'Predict periodic trends',
                        'Interpret PES spectra',
                        'Understand quantum numbers'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Atomic Structure Quiz',
                    difficulty: 'Medium',
                    timeLimit: 25,
                    questions: [
                        {
                            id: 1,
                            question: 'Which element has the electron configuration [Ne] 3s² 3p⁴?',
                            options: ['Oxygen', 'Sulfur', 'Silicon', 'Chlorine'],
                            correct: 1,
                            explanation: 'Count the electrons: 2 + 8 + 2 + 4 = 16 electrons, which corresponds to sulfur.'
                        }
                    ]
                }
            ]
        },

        'ap-biology': {
            id: 'ap-biology',
            name: 'AP Biology',
            category: 'sciences',
            difficulty: 'Hard',
            examDate: 'May 2024',
            description: 'College-level biology course covering evolution, cellular processes, genetics, and ecology.',
            
            generalTips: {
                studyStrategies: [
                    'Focus on understanding processes, not just memorizing facts',
                    'Practice drawing and labeling diagrams',
                    'Connect concepts across different units',
                    'Use active recall and spaced repetition',
                    'Analyze data and graphs regularly'
                ],
                timeManagement: [
                    'Review consistently throughout the year',
                    'Spend extra time on evolution - it connects everything',
                    'Practice FRQs weekly starting in January',
                    'Create concept maps for each unit'
                ],
                keyFocusAreas: [
                    'Evolution (20-25%)',
                    'Cellular Processes: Energy and Communication (12-16%)',
                    'Genetics and Information Transfer (12-16%)',
                    'Interactions (12-16%)'
                ],
                examFormat: {
                    multipleChoice: '60 questions, 90 minutes, 50% of score',
                    freeResponse: '6 questions, 90 minutes, 50% of score',
                    calculatorPolicy: 'Calculator allowed on entire exam'
                },
                commonMistakes: [
                    'Not reading questions carefully',
                    'Forgetting to explain the "why" behind processes',
                    'Mixing up mitosis and meiosis details',
                    'Not using proper scientific terminology',
                    'Rushing through data analysis questions'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Sophia L.',
                    score: 5,
                    tip: 'I made flashcards for every process diagram (photosynthesis, cellular respiration, etc.). Drawing them from memory really helped!',
                    stars: 189,
                    difficulty: 'intermediate',
                    topic: 'processes'
                }
            ],

            studyGuides: {
                'evolution': {
                    title: 'Evolution',
                    topics: [
                        'Natural selection',
                        'Hardy-Weinberg equilibrium',
                        'Speciation',
                        'Phylogenetics',
                        'Evidence for evolution'
                    ],
                    keyFormulas: [
                        'p² + 2pq + q² = 1 (Hardy-Weinberg)',
                        'p + q = 1 (allele frequencies)'
                    ],
                    studyChecklist: [
                        'Understand mechanisms of evolution',
                        'Calculate allele frequencies',
                        'Interpret phylogenetic trees',
                        'Analyze evidence for evolution'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Evolution Practice',
                    difficulty: 'Medium',
                    timeLimit: 30,
                    questions: [
                        {
                            id: 1,
                            question: 'In a population where 16% show a recessive trait, what is the frequency of the recessive allele?',
                            options: ['0.16', '0.4', '0.6', '0.84'],
                            correct: 1,
                            explanation: 'If 16% show recessive trait, then q² = 0.16, so q = 0.4'
                        }
                    ]
                }
            ]
        },

        'ap-physics-1': {
            id: 'ap-physics-1',
            name: 'AP Physics 1',
            category: 'sciences',
            difficulty: 'Hard',
            examDate: 'May 2024',
            description: 'Algebra-based physics course covering mechanics, waves, and basic circuits.',
            
            generalTips: {
                studyStrategies: [
                    'Master free body diagrams - they\'re essential',
                    'Practice problem-solving systematically',
                    'Understand concepts before plugging into formulas',
                    'Work with units and dimensional analysis',
                    'Connect mathematical relationships to physical meaning'
                ],
                timeManagement: [
                    'Practice problems daily',
                    'Focus on conceptual understanding',
                    'Work through lab scenarios',
                    'Take practice exams regularly'
                ],
                keyFocusAreas: [
                    'Kinematics (12-18%)',
                    'Dynamics (16-20%)',
                    'Circular Motion and Gravitation (6-14%)',
                    'Energy (16-24%)',
                    'Momentum (12-18%)',
                    'Simple Harmonic Motion (6-14%)',
                    'Torque and Rotational Motion (12-18%)',
                    'Electric Charge and Electric Force (6-14%)',
                    'DC Circuits (6-14%)',
                    'Mechanical Waves and Sound (12-16%)'
                ],
                examFormat: {
                    multipleChoice: '50 questions, 90 minutes, 50% of score',
                    freeResponse: '5 questions, 90 minutes, 50% of score',
                    calculatorPolicy: 'Calculator allowed on entire exam'
                },
                commonMistakes: [
                    'Not drawing free body diagrams',
                    'Confusing velocity and acceleration',
                    'Forgetting to consider direction in vector problems',
                    'Misapplying conservation laws',
                    'Not showing work clearly on FRQs'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Jake M.',
                    score: 5,
                    tip: 'Always start physics problems by drawing a diagram and listing known/unknown variables. It saves so much time!',
                    stars: 156,
                    difficulty: 'beginner',
                    topic: 'problem-solving'
                }
            ],

            studyGuides: {
                'kinematics': {
                    title: 'Kinematics',
                    topics: [
                        'Position, velocity, acceleration',
                        'Motion graphs',
                        'Kinematic equations',
                        'Projectile motion',
                        'Relative motion'
                    ],
                    keyFormulas: [
                        'v = v₀ + at',
                        'x = x₀ + v₀t + ½at²',
                        'v² = v₀² + 2a(x - x₀)'
                    ],
                    studyChecklist: [
                        'Interpret motion graphs',
                        'Solve 1D and 2D motion problems',
                        'Understand projectile motion',
                        'Apply kinematic equations correctly'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Kinematics Practice',
                    difficulty: 'Medium',
                    timeLimit: 35,
                    questions: [
                        {
                            id: 1,
                            question: 'A ball is thrown upward with initial velocity 20 m/s. How high does it go? (g = 10 m/s²)',
                            options: ['10 m', '20 m', '30 m', '40 m'],
                            correct: 1,
                            explanation: 'At maximum height, v = 0. Using v² = v₀² + 2gh: 0 = 400 - 20h, so h = 20 m'
                        }
                    ]
                }
            ]
        },

        'ap-us-history': {
            id: 'ap-us-history',
            name: 'AP US History',
            category: 'social-studies',
            difficulty: 'Hard',
            examDate: 'May 2024',
            description: 'College-level US history course covering from pre-Columbian times to the present.',
            
            generalTips: {
                studyStrategies: [
                    'Focus on themes and patterns, not just memorizing dates',
                    'Practice document analysis regularly',
                    'Connect events across different time periods',
                    'Understand cause and effect relationships',
                    'Practice writing thesis statements and essays'
                ],
                timeManagement: [
                    'Review one time period thoroughly each week',
                    'Practice DBQ and LEQ essays weekly',
                    'Create timelines for major themes',
                    'Take practice exams monthly'
                ],
                keyFocusAreas: [
                    'Period 1: 1491-1607 (4-6%)',
                    'Period 2: 1607-1754 (6-8%)',
                    'Period 3: 1754-1800 (10-17%)',
                    'Period 4: 1800-1848 (10-17%)',
                    'Period 5: 1844-1877 (10-17%)',
                    'Period 6: 1865-1898 (10-17%)',
                    'Period 7: 1890-1945 (10-17%)',
                    'Period 8: 1945-1980 (10-17%)',
                    'Period 9: 1980-Present (4-6%)'
                ],
                examFormat: {
                    multipleChoice: '55 questions, 95 minutes, 40% of score',
                    shortAnswer: '3 questions, 40 minutes, 20% of score',
                    dbq: '1 question, 60 minutes, 25% of score',
                    leq: '1 question, 40 minutes, 15% of score'
                },
                commonMistakes: [
                    'Not analyzing documents thoroughly in DBQ',
                    'Writing narratives instead of arguments',
                    'Not using specific historical evidence',
                    'Forgetting to address all parts of the prompt',
                    'Poor time management on essays'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Madison K.',
                    score: 5,
                    tip: 'I created a timeline for each major theme (democracy, identity, etc.) spanning all time periods. It helped me see connections!',
                    stars: 167,
                    difficulty: 'intermediate',
                    topic: 'themes'
                }
            ],

            studyGuides: {
                'colonial-period': {
                    title: 'Colonial America (1607-1754)',
                    topics: [
                        'Early settlements',
                        'Colonial society and economy',
                        'Religious movements',
                        'Interactions with Native Americans',
                        'Development of slavery'
                    ],
                    keyEvents: [
                        '1607 - Jamestown founded',
                        '1620 - Plymouth Colony',
                        '1692 - Salem Witch Trials',
                        '1739-1740 - Great Awakening'
                    ],
                    studyChecklist: [
                        'Compare different colonial regions',
                        'Understand economic systems',
                        'Analyze colonial-Native American relations',
                        'Trace development of slavery'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Colonial Period Quiz',
                    difficulty: 'Medium',
                    timeLimit: 20,
                    questions: [
                        {
                            id: 1,
                            question: 'Which colony was founded as a refuge for Catholics?',
                            options: ['Virginia', 'Maryland', 'Pennsylvania', 'Georgia'],
                            correct: 1,
                            explanation: 'Maryland was founded by Lord Baltimore as a haven for English Catholics.'
                        }
                    ]
                }
            ]
        },

        'ap-world-history': {
            id: 'ap-world-history',
            name: 'AP World History: Modern',
            category: 'social-studies',
            difficulty: 'Hard',
            examDate: 'May 2024',
            description: 'College-level world history course covering global developments from 1200 CE to present.',
            
            generalTips: {
                studyStrategies: [
                    'Think globally - compare developments across regions',
                    'Focus on interactions and exchanges between societies',
                    'Understand continuities and changes over time',
                    'Practice analyzing primary sources',
                    'Master the art of comparison essays'
                ],
                timeManagement: [
                    'Study one unit per week thoroughly',
                    'Practice writing essays weekly',
                    'Create comparative charts for different regions',
                    'Review previous units monthly'
                ],
                keyFocusAreas: [
                    'Unit 1: The Global Tapestry (8-10%)',
                    'Unit 2: Networks of Exchange (8-10%)',
                    'Unit 3: Land-Based Empires (12-15%)',
                    'Unit 4: Transoceanic Interconnections (12-15%)',
                    'Unit 5: Revolutions (12-15%)',
                    'Unit 6: Consequences of Industrialization (12-15%)',
                    'Unit 7: Global Conflict (8-10%)',
                    'Unit 8: Cold War and Decolonization (8-10%)',
                    'Unit 9: Globalization (8-10%)'
                ],
                examFormat: {
                    multipleChoice: '55 questions, 95 minutes, 40% of score',
                    shortAnswer: '3 questions, 40 minutes, 20% of score',
                    dbq: '1 question, 60 minutes, 25% of score',
                    leq: '1 question, 40 minutes, 15% of score'
                },
                commonMistakes: [
                    'Being too Eurocentric in analysis',
                    'Not making global connections',
                    'Focusing on events rather than processes',
                    'Not using comparative analysis',
                    'Weak thesis statements in essays'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Aisha P.',
                    score: 5,
                    tip: 'I made comparison charts for each unit showing what was happening in different regions at the same time. Super helpful for essays!',
                    stars: 143,
                    difficulty: 'intermediate',
                    topic: 'comparison'
                }
            ],

            studyGuides: {
                'networks-exchange': {
                    title: 'Networks of Exchange (1200-1450)',
                    topics: [
                        'Silk Roads',
                        'Indian Ocean trade',
                        'Trans-Saharan trade',
                        'Mongol Empire',
                        'Cultural and technological transfers'
                    ],
                    keyEvents: [
                        '1206 - Mongol Empire begins',
                        '1271-1295 - Marco Polo travels',
                        '1347-1351 - Black Death spreads'
                    ],
                    studyChecklist: [
                        'Compare different trade networks',
                        'Understand impact of Mongol Empire',
                        'Analyze cultural exchanges',
                        'Trace spread of technologies and diseases'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Trade Networks Quiz',
                    difficulty: 'Medium',
                    timeLimit: 25,
                    questions: [
                        {
                            id: 1,
                            question: 'Which trade network was most important for connecting Europe and Asia in the medieval period?',
                            options: ['Trans-Saharan', 'Indian Ocean', 'Silk Roads', 'Atlantic'],
                            correct: 2,
                            explanation: 'The Silk Roads were the primary overland trade routes connecting Europe and Asia.'
                        }
                    ]
                }
            ]
        },

        'ap-english-language': {
            id: 'ap-english-language',
            name: 'AP English Language and Composition',
            category: 'english',
            difficulty: 'Hard',
            examDate: 'May 2024',
            description: 'College-level course focusing on rhetorical analysis, argument, and synthesis writing.',
            
            generalTips: {
                studyStrategies: [
                    'Read diverse, complex texts regularly',
                    'Practice identifying rhetorical strategies',
                    'Develop strong thesis statements',
                    'Master the art of close reading',
                    'Write timed essays weekly'
                ],
                timeManagement: [
                    'Read for 30 minutes daily',
                    'Practice one essay type per week',
                    'Analyze rhetorical strategies in everything you read',
                    'Take timed practice exams monthly'
                ],
                keyFocusAreas: [
                    'Rhetorical Analysis',
                    'Argument Writing',
                    'Synthesis Writing',
                    'Close Reading',
                    'Evidence and Commentary'
                ],
                examFormat: {
                    multipleChoice: '45 questions, 60 minutes, 45% of score',
                    freeResponse: '3 essays, 135 minutes, 55% of score'
                },
                commonMistakes: [
                    'Summarizing instead of analyzing',
                    'Weak thesis statements',
                    'Not using specific textual evidence',
                    'Poor time management on essays',
                    'Not addressing the prompt fully'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Grace H.',
                    score: 5,
                    tip: 'I practiced identifying rhetorical strategies in newspaper editorials every day. It really improved my analysis skills!',
                    stars: 134,
                    difficulty: 'intermediate',
                    topic: 'rhetorical-analysis'
                }
            ],

            studyGuides: {
                'rhetorical-analysis': {
                    title: 'Rhetorical Analysis',
                    topics: [
                        'Rhetorical triangle (ethos, pathos, logos)',
                        'Rhetorical strategies and devices',
                        'Tone and diction analysis',
                        'Structure and organization',
                        'Purpose and audience'
                    ],
                    keyStrategies: [
                        'Metaphor and simile',
                        'Repetition and parallelism',
                        'Juxtaposition and contrast',
                        'Allusion and imagery',
                        'Syntax and sentence structure'
                    ],
                    studyChecklist: [
                        'Identify rhetorical strategies in texts',
                        'Analyze how strategies achieve purpose',
                        'Write clear thesis statements',
                        'Use specific textual evidence',
                        'Connect strategies to overall argument'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Rhetorical Analysis Practice',
                    difficulty: 'Hard',
                    timeLimit: 40,
                    questions: [
                        {
                            id: 1,
                            question: 'In the passage, the author primarily uses which rhetorical strategy?',
                            options: ['Logical reasoning', 'Emotional appeal', 'Personal anecdote', 'Statistical evidence'],
                            correct: 1,
                            explanation: 'The author uses vivid imagery and emotional language to appeal to readers\' feelings.'
                        }
                    ]
                }
            ]
        },

        'ap-english-literature': {
            id: 'ap-english-literature',
            name: 'AP English Literature and Composition',
            category: 'english',
            difficulty: 'Hard',
            examDate: 'May 2024',
            description: 'College-level course focusing on literary analysis, interpretation, and critical writing.',
            
            generalTips: {
                studyStrategies: [
                    'Read literature from different time periods and cultures',
                    'Practice close reading and annotation',
                    'Analyze literary devices and their effects',
                    'Develop sophisticated thesis statements',
                    'Write analytical essays regularly'
                ],
                timeManagement: [
                    'Read assigned texts thoroughly',
                    'Practice poetry analysis daily',
                    'Write practice essays weekly',
                    'Review literary terms regularly'
                ],
                keyFocusAreas: [
                    'Poetry Analysis',
                    'Prose Analysis',
                    'Literary Argument',
                    'Character Development',
                    'Theme and Meaning'
                ],
                examFormat: {
                    multipleChoice: '55 questions, 60 minutes, 45% of score',
                    freeResponse: '3 essays, 120 minutes, 55% of score'
                },
                commonMistakes: [
                    'Plot summary instead of analysis',
                    'Ignoring literary devices',
                    'Weak textual evidence',
                    'Not connecting analysis to larger meaning',
                    'Poor time management on essays'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Oliver S.',
                    score: 5,
                    tip: 'I kept a literary devices journal where I wrote down examples from everything I read. It helped me recognize patterns!',
                    stars: 156,
                    difficulty: 'intermediate',
                    topic: 'literary-devices'
                }
            ],

            studyGuides: {
                'poetry-analysis': {
                    title: 'Poetry Analysis',
                    topics: [
                        'Poetic devices and techniques',
                        'Form and structure',
                        'Tone and mood',
                        'Theme and meaning',
                        'Historical and cultural context'
                    ],
                    keyDevices: [
                        'Metaphor and simile',
                        'Imagery and symbolism',
                        'Alliteration and assonance',
                        'Meter and rhythm',
                        'Rhyme scheme and structure'
                    ],
                    studyChecklist: [
                        'Identify poetic devices',
                        'Analyze form and structure',
                        'Interpret meaning and theme',
                        'Consider historical context',
                        'Write clear analytical thesis'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Poetry Analysis Practice',
                    difficulty: 'Hard',
                    timeLimit: 40,
                    questions: [
                        {
                            id: 1,
                            question: 'The poet\'s use of enjambment in lines 3-4 primarily serves to:',
                            options: ['Create suspense', 'Emphasize the break', 'Mirror the content', 'Establish rhythm'],
                            correct: 2,
                            explanation: 'The enjambment mirrors the flowing content described in the poem.'
                        }
                    ]
                }
            ]
        },

        'ap-computer-science-a': {
            id: 'ap-computer-science-a',
            name: 'AP Computer Science A',
            category: 'math-cs',
            difficulty: 'Hard',
            examDate: 'May 2024',
            description: 'College-level computer science course focusing on Java programming and object-oriented design.',
            
            generalTips: {
                studyStrategies: [
                    'Practice coding daily - consistency is key',
                    'Master object-oriented programming concepts',
                    'Understand algorithms and data structures',
                    'Debug code systematically',
                    'Practice tracing through code by hand'
                ],
                timeManagement: [
                    'Code for at least 1 hour daily',
                    'Practice FRQs weekly',
                    'Review one major topic per week',
                    'Take practice exams monthly'
                ],
                keyFocusAreas: [
                    'Primitive Types (2.5-5%)',
                    'Using Objects (5-7.5%)',
                    'Boolean Expressions and if Statements (15-17.5%)',
                    'Iteration (17.5-22.5%)',
                    'Writing Classes (5-7.5%)',
                    'Array (10-15%)',
                    'ArrayList (2.5-7.5%)',
                    '2D Array (7.5-10%)',
                    'Inheritance (5-10%)',
                    'Recursion (5-7.5%)'
                ],
                examFormat: {
                    multipleChoice: '40 questions, 90 minutes, 50% of score',
                    freeResponse: '4 questions, 90 minutes, 50% of score'
                },
                commonMistakes: [
                    'Off-by-one errors in loops',
                    'Null pointer exceptions',
                    'Confusing = and == operators',
                    'Not handling edge cases',
                    'Poor variable naming'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Kevin L.',
                    score: 5,
                    tip: 'I practiced tracing through code on paper every day. It really helped me understand what the code was doing step by step!',
                    stars: 178,
                    difficulty: 'intermediate',
                    topic: 'debugging'
                }
            ],

            studyGuides: {
                'object-oriented': {
                    title: 'Object-Oriented Programming',
                    topics: [
                        'Classes and objects',
                        'Constructors and methods',
                        'Instance variables',
                        'Encapsulation',
                        'Inheritance and polymorphism'
                    ],
                    keyConceptsCode: [
                        'public class Student { private String name; }',
                        'public Student(String n) { name = n; }',
                        'public void setName(String n) { name = n; }'
                    ],
                    studyChecklist: [
                        'Write classes with proper encapsulation',
                        'Understand inheritance relationships',
                        'Use constructors correctly',
                        'Implement methods properly',
                        'Apply polymorphism concepts'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Java Basics Quiz',
                    difficulty: 'Medium',
                    timeLimit: 30,
                    questions: [
                        {
                            id: 1,
                            question: 'What will be printed by: System.out.println(5 / 2);',
                            options: ['2.5', '2', '3', 'Error'],
                            correct: 1,
                            explanation: 'Integer division in Java truncates the decimal part, so 5/2 = 2.'
                        }
                    ]
                }
            ]
        },

        'ap-psychology': {
            id: 'ap-psychology',
            name: 'AP Psychology',
            category: 'social-studies',
            difficulty: 'Medium',
            examDate: 'May 2024',
            description: 'College-level psychology course covering biological bases of behavior, sensation, learning, and more.',
            
            generalTips: {
                studyStrategies: [
                    'Connect psychological concepts to real-life examples',
                    'Master key terminology and definitions',
                    'Understand research methods and statistics',
                    'Practice applying concepts to scenarios',
                    'Create concept maps for each unit'
                ],
                timeManagement: [
                    'Review vocabulary daily',
                    'Practice FRQs weekly',
                    'Connect concepts across units',
                    'Take practice tests regularly'
                ],
                keyFocusAreas: [
                    'Biological Bases of Behavior (8-10%)',
                    'Sensation and Perception (6-8%)',
                    'Learning (7-9%)',
                    'Cognitive Psychology (13-17%)',
                    'Developmental Psychology (7-9%)',
                    'Personality (7-9%)',
                    'Abnormal Behavior (7-9%)',
                    'Treatment of Abnormal Behavior (5-7%)',
                    'Social Psychology (8-10%)'
                ],
                examFormat: {
                    multipleChoice: '100 questions, 70 minutes, 66.7% of score',
                    freeResponse: '2 questions, 50 minutes, 33.3% of score'
                },
                commonMistakes: [
                    'Confusing similar psychological terms',
                    'Not using specific examples in FRQs',
                    'Mixing up different theories',
                    'Not reading questions carefully',
                    'Weak application of concepts'
                ]
            },

            communityTips: [
                {
                    id: 1,
                    author: 'Taylor R.',
                    score: 5,
                    tip: 'I made flashcards for every psychologist and their main contributions. Knowing who did what really helped on the exam!',
                    stars: 167,
                    difficulty: 'beginner',
                    topic: 'psychologists'
                }
            ],

            studyGuides: {
                'biological-bases': {
                    title: 'Biological Bases of Behavior',
                    topics: [
                        'Nervous system structure',
                        'Neuron structure and function',
                        'Brain anatomy and function',
                        'Endocrine system',
                        'Genetics and behavior'
                    ],
                    keyTerms: [
                        'Neuron: basic unit of nervous system',
                        'Synapse: gap between neurons',
                        'Neurotransmitter: chemical messenger'
                    ],
                    studyChecklist: [
                        'Identify parts of a neuron',
                        'Understand brain regions and functions',
                        'Know major neurotransmitters',
                        'Understand nervous system divisions',
                        'Connect biology to behavior'
                    ]
                }
            },

            practiceTests: [
                {
                    id: 1,
                    title: 'Biological Bases Quiz',
                    difficulty: 'Medium',
                    timeLimit: 20,
                    questions: [
                        {
                            id: 1,
                            question: 'Which neurotransmitter is associated with mood regulation?',
                            options: ['Dopamine', 'Serotonin', 'Acetylcholine', 'GABA'],
                            correct: 1,
                            explanation: 'Serotonin is primarily associated with mood regulation and is often targeted in antidepressant medications.'
                        }
                    ]
                }
            ]
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = APClassesData;
}