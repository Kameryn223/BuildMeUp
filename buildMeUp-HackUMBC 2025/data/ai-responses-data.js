/**
 * Build Me Up - AI Assistant Data
 * Enhanced educational AI responses, templates, and content for the AI assistant
 * Features: Advanced response generation, image prompts, research capabilities
 */

const AIResponsesData = {
    // Enhanced educational response templates organized by subject with contextual understanding
    educationalResponses: {
        mathematics: {
            algebra: [
                {
                    question: "How do I solve quadratic equations?",
                    response: "There are several methods to solve quadratic equations:\n\n1. **Factoring**: If ax² + bx + c = 0 can be factored as (px + q)(rx + s) = 0\n2. **Quadratic Formula**: x = (-b ± √(b² - 4ac)) / 2a\n3. **Completing the Square**: Rewrite in the form (x + h)² = k\n\nLet me help you practice with a specific example!",
                    tags: ["algebra", "equations", "quadratic"],
                    difficulty: "intermediate"
                },
                {
                    question: "What are linear functions?",
                    response: "Linear functions are mathematical relationships where the rate of change is constant. They have the form f(x) = mx + b, where:\n\n• **m** is the slope (rate of change)\n• **b** is the y-intercept (where the line crosses the y-axis)\n\nKey characteristics:\n- Graph is a straight line\n- Constant rate of change\n- Domain and range are all real numbers (unless restricted)\n\nWould you like me to generate some practice problems?",
                    tags: ["algebra", "functions", "linear"],
                    difficulty: "beginner"
                }
            ],
            calculus: [
                {
                    question: "What is a derivative?",
                    response: "A derivative measures the **rate of change** of a function at any given point. Think of it as the slope of the tangent line to a curve.\n\n**Key concepts:**\n• Instantaneous rate of change\n• Slope of tangent line\n• Limit of difference quotients\n\n**Common notation:**\n- f'(x) or df/dx\n- d/dx[f(x)]\n\n**Real-world applications:**\n- Velocity (derivative of position)\n- Acceleration (derivative of velocity)\n- Marginal cost in economics\n\nWant me to show you some derivative rules?",
                    tags: ["calculus", "derivatives", "rates"],
                    difficulty: "advanced"
                }
            ]
        },
        science: {
            biology: [
                {
                    question: "How does photosynthesis work?",
                    response: "Photosynthesis is the process plants use to convert light energy into chemical energy (glucose). It occurs in two main stages:\n\n**Light Reactions (Thylakoids):**\n• Chlorophyll absorbs light energy\n• Water molecules split (H₂O → 2H⁺ + ½O₂ + 2e⁻)\n• ATP and NADPH are produced\n\n**Calvin Cycle (Stroma):**\n• CO₂ is fixed into organic molecules\n• ATP and NADPH provide energy\n• Glucose is synthesized\n\n**Overall equation:** 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\n\nThis process is crucial for life on Earth as it produces oxygen and food!",
                    tags: ["biology", "photosynthesis", "plants"],
                    difficulty: "intermediate"
                }
            ],
            chemistry: [
                {
                    question: "What are chemical bonds?",
                    response: "Chemical bonds are forces that hold atoms together in compounds. There are three main types:\n\n**1. Ionic Bonds**\n• Transfer of electrons between atoms\n• Form between metals and nonmetals\n• Create charged ions (cations and anions)\n• Example: NaCl (sodium chloride)\n\n**2. Covalent Bonds**\n• Sharing of electrons between atoms\n• Form between nonmetals\n• Can be single, double, or triple bonds\n• Example: H₂O (water)\n\n**3. Metallic Bonds**\n• Sea of delocalized electrons\n• Form between metal atoms\n• Allow for conductivity and malleability\n\nUnderstanding bonds helps predict molecular properties!",
                    tags: ["chemistry", "bonds", "molecules"],
                    difficulty: "intermediate"
                }
            ],
            physics: [
                {
                    question: "What is Newton's First Law?",
                    response: "Newton's First Law of Motion, also called the **Law of Inertia**, states:\n\n*\"An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by an unbalanced force.\"*\n\n**Key Points:**\n• Inertia is the tendency to resist changes in motion\n• Objects naturally maintain their state of motion\n• Forces are needed to change motion\n• Mass determines how much inertia an object has\n\n**Examples:**\n- A book on a table stays put until you push it\n- A hockey puck slides across ice at constant speed (ignoring friction)\n- You lurch forward when a car brakes suddenly\n\nThis law explains why seatbelts are important!",
                    tags: ["physics", "newton", "motion", "inertia"],
                    difficulty: "beginner"
                }
            ]
        },
        english: {
            writing: [
                {
                    question: "How do I write a strong thesis statement?",
                    response: "A strong thesis statement is the backbone of your essay. Here's how to craft one:\n\n**Essential Elements:**\n• **Specific**: Avoid vague generalizations\n• **Arguable**: Present a claim that can be debated\n• **Clear**: Use precise language\n• **Focused**: Address one main idea\n\n**Structure Formula:**\n[Topic] + [Your Position] + [Supporting Reasons]\n\n**Example:**\n❌ Weak: \"Social media is bad for teenagers.\"\n✅ Strong: \"Excessive social media use among teenagers leads to decreased academic performance, increased anxiety, and reduced face-to-face social skills.\"\n\n**Tips:**\n- Place it at the end of your introduction\n- Make it 1-2 sentences long\n- Ensure your entire essay supports it\n\nWant me to help you develop a thesis for your specific topic?",
                    tags: ["writing", "thesis", "essays"],
                    difficulty: "intermediate"
                }
            ],
            literature: [
                {
                    question: "What are literary devices?",
                    response: "Literary devices are techniques authors use to create meaning, enhance writing, and engage readers. Here are key categories:\n\n**Figurative Language:**\n• **Metaphor**: Direct comparison (\"Life is a journey\")\n• **Simile**: Comparison using 'like' or 'as' (\"Brave as a lion\")\n• **Personification**: Giving human qualities to non-human things\n\n**Sound Devices:**\n• **Alliteration**: Repeated initial consonant sounds\n• **Onomatopoeia**: Words that imitate sounds (\"buzz,\" \"crash\")\n• **Rhyme**: Matching sounds at word endings\n\n**Structural Devices:**\n• **Foreshadowing**: Hints about future events\n• **Irony**: Contrast between expectation and reality\n• **Symbolism**: Objects representing deeper meanings\n\nThese devices make writing more vivid and meaningful!",
                    tags: ["literature", "devices", "analysis"],
                    difficulty: "intermediate"
                }
            ]
        },
        history: [
            {
                question: "What caused World War I?",
                response: "World War I resulted from a complex web of factors that created a 'powder keg' in Europe:\n\n**Long-term Causes:**\n• **Imperialism**: Competition for colonies and resources\n• **Nationalism**: Ethnic groups seeking independence\n• **Alliance System**: Entangling military agreements\n• **Militarism**: Arms race and military buildup\n\n**Immediate Trigger:**\n• Assassination of Archduke Franz Ferdinand (June 28, 1914)\n• Austria-Hungary declared war on Serbia\n• Alliance system activated, spreading the conflict\n\n**Key Alliances:**\n- **Triple Alliance**: Germany, Austria-Hungary, Italy\n- **Triple Entente**: France, Russia, Britain\n\n**Timeline:**\nJuly 1914: July Crisis and declarations of war\nAugust 1914: Germany invades Belgium, Britain enters war\n\nThis 'Great War' reshaped the modern world!",
                tags: ["history", "wwi", "causes"],
                difficulty: "intermediate"
            }
        ]
    },

    // Advanced topic categorization for better contextual understanding
    topicCategories: {
        mathematics: {
            keywords: ['math', 'algebra', 'calculus', 'geometry', 'trigonometry', 'statistics', 'equation', 'solve', 'derivative', 'integral', 'function', 'graph', 'formula'],
            subcategories: {
                algebra: ['quadratic', 'linear', 'polynomial', 'factoring', 'solving', 'variables'],
                calculus: ['derivative', 'integral', 'limit', 'chain rule', 'optimization'],
                geometry: ['triangle', 'circle', 'polygon', 'area', 'volume', 'theorem'],
                statistics: ['mean', 'median', 'standard deviation', 'probability', 'distribution']
            }
        },
        science: {
            keywords: ['science', 'biology', 'chemistry', 'physics', 'experiment', 'theory', 'hypothesis'],
            subcategories: {
                biology: ['cell', 'dna', 'evolution', 'photosynthesis', 'genetics', 'ecosystem'],
                chemistry: ['atom', 'molecule', 'reaction', 'bond', 'element', 'compound'],
                physics: ['force', 'energy', 'motion', 'wave', 'electricity', 'magnetism']
            }
        },
        english: {
            keywords: ['english', 'writing', 'essay', 'literature', 'grammar', 'reading', 'analysis'],
            subcategories: {
                writing: ['thesis', 'paragraph', 'structure', 'argument', 'citation'],
                literature: ['theme', 'character', 'plot', 'symbolism', 'metaphor', 'analysis']
            }
        },
        history: {
            keywords: ['history', 'war', 'revolution', 'civilization', 'culture', 'timeline', 'event'],
            subcategories: {
                ancient: ['rome', 'greece', 'egypt', 'mesopotamia'],
                modern: ['world war', 'cold war', 'industrial revolution']
            }
        },
        college: {
            keywords: ['college', 'university', 'application', 'admission', 'scholarship', 'major', 'career'],
            subcategories: {
                applications: ['essay', 'recommendation', 'transcript', 'deadline'],
                financial: ['scholarship', 'grant', 'loan', 'fafsa', 'aid']
            }
        }
    },

    // Study tips and strategies
    studyStrategies: [
        {
            category: "Time Management",
            tip: "Use the Pomodoro Technique: Study for 25 minutes, then take a 5-minute break. After 4 cycles, take a longer 15-30 minute break.",
            benefits: ["Maintains focus", "Prevents burnout", "Improves retention"]
        },
        {
            category: "Active Learning",
            tip: "Don't just re-read notes. Try the Feynman Technique: Explain concepts in simple terms as if teaching someone else.",
            benefits: ["Identifies knowledge gaps", "Improves understanding", "Enhances memory"]
        },
        {
            category: "Memory Techniques",
            tip: "Create mnemonics and acronyms for lists. For example, 'ROY G. BIV' for rainbow colors or 'Please Excuse My Dear Aunt Sally' for order of operations.",
            benefits: ["Easier recall", "Organized information", "Long-term retention"]
        },
        {
            category: "Note-Taking",
            tip: "Use the Cornell Note-Taking System: Divide your page into notes, cues, and summary sections for better organization.",
            benefits: ["Better organization", "Active review", "Improved comprehension"]
        }
    ],

    // Career guidance responses
    careerGuidance: [
        {
            field: "STEM",
            advice: "STEM careers offer excellent growth opportunities. Focus on developing both technical skills and soft skills like communication and teamwork. Consider internships and research opportunities to gain hands-on experience.",
            skills: ["Problem-solving", "Analytical thinking", "Technical proficiency", "Continuous learning"]
        },
        {
            field: "Liberal Arts",
            advice: "Liberal arts majors develop critical thinking, communication, and analytical skills valued across industries. Consider double majoring or minoring in a complementary field to expand career options.",
            skills: ["Critical thinking", "Communication", "Research", "Cultural awareness"]
        },
        {
            field: "Business",
            advice: "Business careers require understanding of markets, finance, and management. Develop leadership skills through extracurriculars and seek internships in your area of interest.",
            skills: ["Leadership", "Strategic thinking", "Financial literacy", "Networking"]
        }
    ],

    // Quick action responses
    quickActions: [
        {
            action: "Study Plan",
            description: "Create a personalized study schedule",
            prompt: "I'll help you create a study plan! What subjects are you studying and how much time do you have available each day?"
        },
        {
            action: "Essay Help",
            description: "Get assistance with essay structure and writing",
            prompt: "I can help you with your essay! What's your topic and what type of essay are you writing (argumentative, narrative, analytical, etc.)?"
        },
        {
            action: "Math Problem",
            description: "Solve step-by-step math problems",
            prompt: "I'm ready to help with math! What type of problem are you working on? Please share the specific question."
        },
        {
            action: "Test Prep",
            description: "Prepare for upcoming exams",
            prompt: "Let's prepare for your test! What subject is the exam on and what topics will be covered?"
        },
        {
            action: "College Advice",
            description: "Get guidance on college applications and choices",
            prompt: "I can help with college planning! Are you looking for advice on applications, choosing schools, or something else?"
        },
        {
            action: "Career Exploration",
            description: "Explore career paths and requirements",
            prompt: "Let's explore career options! What fields or industries interest you, or would you like to discover new possibilities?"
        }
    ],

    // Enhanced image generation prompts for educational content with detailed specifications
    imagePrompts: {
        science: {
            biology: [
                {
                    prompt: "Detailed diagram of photosynthesis process in plant cells",
                    description: "Shows light reactions, Calvin cycle, chloroplasts, and chemical equations",
                    style: "scientific diagram",
                    complexity: "intermediate"
                },
                {
                    prompt: "Human anatomy diagram showing major organ systems",
                    description: "Comprehensive body systems overview with labels and functions",
                    style: "medical illustration",
                    complexity: "advanced"
                },
                {
                    prompt: "Cell structure diagram with organelles labeled",
                    description: "Plant and animal cell comparison with detailed organelle functions",
                    style: "educational diagram",
                    complexity: "beginner"
                }
            ],
            chemistry: [
                {
                    prompt: "Chemical bonding illustration showing ionic and covalent bonds",
                    description: "Electron transfer and sharing mechanisms with examples",
                    style: "molecular diagram",
                    complexity: "intermediate"
                },
                {
                    prompt: "Periodic table with element properties visualization",
                    description: "Interactive periodic table showing trends and properties",
                    style: "infographic",
                    complexity: "advanced"
                }
            ],
            physics: [
                {
                    prompt: "Physics diagram explaining Newton's laws of motion",
                    description: "Visual examples of each law with real-world applications",
                    style: "physics diagram",
                    complexity: "intermediate"
                },
                {
                    prompt: "Wave properties and electromagnetic spectrum diagram",
                    description: "Frequency, wavelength, and energy relationships",
                    style: "scientific illustration",
                    complexity: "advanced"
                }
            ]
        },
        mathematics: {
            algebra: [
                {
                    prompt: "Step-by-step quadratic equation solution visualization",
                    description: "Multiple solution methods with graphical representation",
                    style: "mathematical diagram",
                    complexity: "intermediate"
                },
                {
                    prompt: "Linear function graph with slope and intercept analysis",
                    description: "Interactive graph showing function properties",
                    style: "coordinate plane",
                    complexity: "beginner"
                }
            ],
            calculus: [
                {
                    prompt: "Calculus derivative visualization with tangent lines",
                    description: "Function curves with tangent lines showing instantaneous rates",
                    style: "mathematical graph",
                    complexity: "advanced"
                },
                {
                    prompt: "Integration area under curve visualization",
                    description: "Riemann sums and definite integral concepts",
                    style: "calculus diagram",
                    complexity: "advanced"
                }
            ],
            geometry: [
                {
                    prompt: "Geometric shapes and their properties visualization",
                    description: "2D and 3D shapes with formulas and measurements",
                    style: "geometric diagram",
                    complexity: "beginner"
                }
            ],
            statistics: [
                {
                    prompt: "Normal distribution curve with standard deviations",
                    description: "Bell curve showing probability distributions and z-scores",
                    style: "statistical chart",
                    complexity: "intermediate"
                }
            ]
        },
        history: [
            {
                prompt: "Timeline of major historical events with context",
                description: "Interactive timeline showing cause and effect relationships",
                style: "historical infographic",
                complexity: "intermediate"
            },
            {
                prompt: "World map showing ancient civilizations and trade routes",
                description: "Geographic visualization of historical civilizations",
                style: "historical map",
                complexity: "advanced"
            },
            {
                prompt: "Infographic about causes and effects of World War I",
                description: "Visual breakdown of complex historical factors",
                style: "educational infographic",
                complexity: "intermediate"
            }
        ],
        english: [
            {
                prompt: "Essay structure diagram with introduction, body, and conclusion",
                description: "Visual guide to essay organization and flow",
                style: "educational diagram",
                complexity: "beginner"
            },
            {
                prompt: "Literary devices visualization with examples",
                description: "Comprehensive guide to metaphors, similes, and other devices",
                style: "literary infographic",
                complexity: "intermediate"
            }
        ],
        study: [
            {
                prompt: "Colorful study schedule template with time blocks",
                description: "Customizable weekly planner for effective time management",
                style: "planner template",
                complexity: "beginner"
            },
            {
                prompt: "Mind map for organizing essay ideas and research",
                description: "Visual brainstorming tool for academic writing",
                style: "mind map",
                complexity: "beginner"
            },
            {
                prompt: "Note-taking methods comparison chart",
                description: "Cornell, outline, and mapping methods compared",
                style: "comparison chart",
                complexity: "intermediate"
            }
        ]
    },

    // Enhanced research topics and comprehensive data sources
    researchTopics: {
        scholarships: [
            {
                name: "National Merit Scholarship",
                amount: "$2,500 - Full Tuition",
                deadline: "October 15",
                requirements: "PSAT/NMSQT scores, academic excellence",
                link: "https://www.nationalmerit.org",
                category: "Academic Merit",
                eligibility: "High school students with exceptional PSAT scores"
            },
            {
                name: "Gates Scholarship",
                amount: "Full Cost of Attendance",
                deadline: "September 15",
                requirements: "Pell Grant eligible, minority students, leadership",
                link: "https://www.thegatesscholarship.org",
                category: "Need-Based",
                eligibility: "High-achieving, low-income minority students"
            },
            {
                name: "Coca-Cola Scholars Program",
                amount: "$20,000",
                deadline: "October 31",
                requirements: "Leadership, academic achievement, community service",
                link: "https://www.coca-colascholarsfoundation.org",
                category: "Leadership",
                eligibility: "High school seniors with strong leadership record"
            }
        ],
        colleges: [
            {
                name: "Massachusetts Institute of Technology",
                location: "Cambridge, MA",
                acceptance_rate: "7%",
                avg_sat: "1520-1580",
                tuition: "$53,790",
                strengths: ["Engineering", "Computer Science", "Physics"],
                type: "Private Research University",
                notable_programs: ["Artificial Intelligence", "Robotics", "Aerospace Engineering"]
            },
            {
                name: "Stanford University",
                location: "Stanford, CA",
                acceptance_rate: "4%",
                avg_sat: "1470-1570",
                tuition: "$56,169",
                strengths: ["Computer Science", "Business", "Engineering"],
                type: "Private Research University",
                notable_programs: ["Entrepreneurship", "Machine Learning", "Bioengineering"]
            },
            {
                name: "University of California, Berkeley",
                location: "Berkeley, CA",
                acceptance_rate: "17%",
                avg_sat: "1330-1530",
                tuition: "$14,226 (in-state), $44,008 (out-of-state)",
                strengths: ["Engineering", "Business", "Public Policy"],
                type: "Public Research University",
                notable_programs: ["Data Science", "Environmental Science", "Economics"]
            }
        ],
        careers: [
            {
                title: "Software Engineer",
                median_salary: "$107,510",
                growth_rate: "22%",
                education: "Bachelor's degree in Computer Science or related field",
                skills: ["Programming", "Problem-solving", "Teamwork"],
                job_outlook: "Much faster than average",
                work_environment: "Office, remote work options common"
            },
            {
                title: "Registered Nurse",
                median_salary: "$75,330",
                growth_rate: "7%",
                education: "Associate or Bachelor's degree in Nursing",
                skills: ["Patient care", "Communication", "Critical thinking"],
                job_outlook: "Faster than average",
                work_environment: "Hospitals, clinics, home healthcare"
            },
            {
                title: "Data Scientist",
                median_salary: "$126,830",
                growth_rate: "35%",
                education: "Bachelor's degree in Statistics, Mathematics, or Computer Science",
                skills: ["Statistical analysis", "Programming", "Machine learning"],
                job_outlook: "Much faster than average",
                work_environment: "Office, tech companies, consulting firms"
            }
        ],
        academic_resources: {
            study_techniques: [
                {
                    name: "Spaced Repetition",
                    description: "Review material at increasing intervals to improve long-term retention",
                    effectiveness: "High",
                    best_for: ["Memorization", "Language learning", "Vocabulary"]
                },
                {
                    name: "Active Recall",
                    description: "Test yourself on material without looking at notes",
                    effectiveness: "Very High",
                    best_for: ["Concept understanding", "Exam preparation"]
                },
                {
                    name: "Pomodoro Technique",
                    description: "25-minute focused study sessions with 5-minute breaks",
                    effectiveness: "High",
                    best_for: ["Time management", "Maintaining focus"]
                }
            ],
            test_prep: [
                {
                    test: "SAT",
                    sections: ["Reading", "Writing and Language", "Math"],
                    prep_time: "3-6 months",
                    key_strategies: ["Practice tests", "Khan Academy", "Vocabulary building"]
                },
                {
                    test: "ACT",
                    sections: ["English", "Math", "Reading", "Science"],
                    prep_time: "3-6 months",
                    key_strategies: ["Time management", "Science reasoning", "Math formulas"]
                }
            ]
        }
    },

    // Motivational and encouraging responses
    motivationalResponses: [
        "Remember, every expert was once a beginner. You're making progress with every question you ask!",
        "Learning is a journey, not a destination. Each challenge you overcome makes you stronger!",
        "Your curiosity and dedication to learning will take you far. Keep asking great questions!",
        "Mistakes are proof that you're trying. Every error is a step closer to understanding!",
        "You have the power to achieve your educational goals. I'm here to support you every step of the way!",
        "Success in education comes from consistency, not perfection. Keep moving forward!",
        "Your future self will thank you for the hard work you're putting in today!",
        "Learning never stops, and neither should your curiosity. You're on the right path!"
    ],

    // Conversation starters by topic
    conversationStarters: {
        "Math Help": [
            "I'm struggling with algebra problems",
            "Can you explain calculus derivatives?",
            "Help me with geometry proofs",
            "I need statistics help"
        ],
        "Science": [
            "Explain photosynthesis to me",
            "How do chemical reactions work?",
            "What are Newton's laws?",
            "Help me understand genetics"
        ],
        "Writing": [
            "How do I write a thesis statement?",
            "Help me structure my essay",
            "I need grammar help",
            "How do I cite sources?"
        ],
        "Test Prep": [
            "SAT math strategies",
            "AP exam preparation tips",
            "Study schedule for finals",
            "Memory techniques for tests"
        ],
        "College": [
            "How do I choose a major?",
            "College application essay help",
            "Financial aid guidance",
            "Career exploration"
        ]
    },

    // Advanced response generation templates for more sophisticated AI behavior
    responseTemplates: {
        greeting: [
            "Hello! I'm your AI study assistant. How can I help you excel in your studies today?",
            "Hi there! Ready to tackle some learning challenges together?",
            "Welcome! I'm here to support your educational journey. What would you like to explore?"
        ],
        clarification: [
            "Could you provide more details about {topic}? This will help me give you a more targeted response.",
            "I'd like to better understand your question about {topic}. What specific aspect are you focusing on?",
            "To give you the most helpful answer about {topic}, could you tell me your current level or what you're struggling with?"
        ],
        encouragement: [
            "You're asking great questions about {topic}! This shows you're really thinking critically.",
            "I can see you're working hard on {topic}. Let's break this down step by step.",
            "Learning {topic} can be challenging, but you're on the right track. Let me help you understand this better."
        ],
        follow_up: [
            "Would you like me to explain any part of {topic} in more detail?",
            "Do you have any specific questions about {topic} that I can help clarify?",
            "Would it be helpful if I generated a visual diagram or study guide for {topic}?"
        ]
    },

    // Context-aware response modifiers
    responseModifiers: {
        difficulty_levels: {
            beginner: {
                language: "simple and clear",
                examples: "basic, everyday examples",
                depth: "fundamental concepts only"
            },
            intermediate: {
                language: "moderate complexity",
                examples: "practical applications",
                depth: "detailed explanations with connections"
            },
            advanced: {
                language: "technical terminology",
                examples: "complex, real-world scenarios",
                depth: "comprehensive analysis and implications"
            }
        },
        learning_styles: {
            visual: "Include suggestions for diagrams, charts, and visual aids",
            auditory: "Recommend discussion, verbal repetition, and audio resources",
            kinesthetic: "Suggest hands-on activities and practical applications",
            reading: "Provide detailed written explanations and reading materials"
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIResponsesData;
}