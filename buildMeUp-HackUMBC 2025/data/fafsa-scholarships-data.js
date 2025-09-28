/**
 * Build Me Up - FAFSA Help and Scholarship Database
 * Comprehensive data for FAFSA guidance and scholarship opportunities
 */

const FAFSAScholarshipsData = {
    fafsaHelp: {
        title: 'FAFSA Help & Financial Aid Guidance',
        description: 'Complete guide to understanding and completing the Free Application for Federal Student Aid (FAFSA)',
        
        whatIsFAFSA: {
            title: 'What is FAFSA?',
            overview: {
                fullName: 'Free Application for Federal Student Aid',
                purpose: 'The FAFSA is the official form used to apply for federal financial aid for college or career school',
                importance: 'Required for all federal financial aid including grants, loans, and work-study programs',
                cost: 'Completely free to complete - never pay to fill out the FAFSA'
            },
            
            typesOfAid: [
                {
                    type: 'Federal Pell Grants',
                    description: 'Need-based grants that don\'t need to be repaid',
                    maxAmount: '$7,395 per year (2024-25)',
                    eligibility: 'Based on Expected Family Contribution (EFC) and enrollment status',
                    renewable: 'Yes, for up to 12 semesters'
                },
                {
                    type: 'Federal Supplemental Educational Opportunity Grants (FSEOG)',
                    description: 'Additional need-based grants for students with exceptional financial need',
                    maxAmount: '$100 - $4,000 per year',
                    eligibility: 'Priority given to Pell Grant recipients',
                    renewable: 'Yes, subject to continued eligibility and school funding'
                },
                {
                    type: 'Federal Work-Study',
                    description: 'Part-time employment program for students with financial need',
                    earnings: 'At least federal minimum wage',
                    eligibility: 'Based on financial need and school participation',
                    benefits: 'Flexible schedules, often on-campus jobs'
                },
                {
                    type: 'Federal Direct Subsidized Loans',
                    description: 'Low-interest loans where government pays interest while in school',
                    interestRate: '5.50% for undergraduates (2024-25)',
                    eligibility: 'Based on financial need',
                    repayment: 'Begins 6 months after graduation or dropping below half-time'
                },
                {
                    type: 'Federal Direct Unsubsidized Loans',
                    description: 'Low-interest loans available regardless of financial need',
                    interestRate: '5.50% for undergraduates, 7.05% for graduates (2024-25)',
                    eligibility: 'All students regardless of financial need',
                    repayment: 'Interest accrues while in school'
                },
                {
                    type: 'Federal Direct PLUS Loans',
                    description: 'Loans for parents of dependent students or graduate students',
                    interestRate: '8.05% (2024-25)',
                    eligibility: 'Credit check required, can cover full cost of attendance',
                    repayment: 'Begins immediately or can be deferred'
                }
            ],
            
            fafsaVsCSSProfile: {
                title: 'FAFSA vs. CSS Profile',
                fafsa: {
                    purpose: 'Federal and state financial aid',
                    cost: 'Free',
                    schools: 'All colleges and universities',
                    information: 'Basic financial information',
                    deadline: 'October 1 - June 30',
                    renewal: 'Required annually'
                },
                cssProfile: {
                    purpose: 'Institutional financial aid at private colleges',
                    cost: '$25 application fee + $16 per school',
                    schools: 'About 400 colleges and scholarship programs',
                    information: 'Detailed financial information including assets',
                    deadline: 'Varies by school (often November 1 or February 1)',
                    renewal: 'Required annually at participating schools'
                }
            },
            
            expectedFamilyContribution: {
                title: 'Expected Family Contribution (EFC) and Student Aid Index (SAI)',
                overview: 'Starting with the 2024-25 FAFSA, the EFC has been replaced by the Student Aid Index (SAI)',
                
                saiCalculation: {
                    factors: [
                        'Parent income and assets (if dependent student)',
                        'Student income and assets',
                        'Family size and number in college',
                        'Age of older parent',
                        'State of residence'
                    ],
                    formula: 'Federal methodology considers income, assets, taxes paid, and family circumstances',
                    range: 'Can be negative (as low as -$1,500) to no upper limit',
                    impact: 'Lower SAI = more financial aid eligibility'
                },
                
                financialNeed: {
                    calculation: 'Cost of Attendance - Student Aid Index = Financial Need',
                    example: 'If college costs $30,000 and SAI is $5,000, financial need is $25,000',
                    aidAwarded: 'Schools try to meet financial need through grants, loans, and work-study'
                }
            },
            
            federalVsStateVsInstitutional: {
                title: 'Types of Financial Aid',
                
                federalAid: {
                    source: 'U.S. Department of Education',
                    application: 'FAFSA required',
                    types: ['Pell Grants', 'Direct Loans', 'Work-Study', 'TEACH Grants'],
                    characteristics: 'Standardized eligibility, available at all schools'
                },
                
                stateAid: {
                    source: 'State governments',
                    application: 'FAFSA required, some states have additional forms',
                    types: ['State grants', 'Merit scholarships', 'Need-based aid'],
                    characteristics: 'Varies by state, often requires state residency'
                },
                
                institutionalAid: {
                    source: 'Individual colleges and universities',
                    application: 'FAFSA and sometimes CSS Profile or school forms',
                    types: ['Merit scholarships', 'Need-based grants', 'Athletic scholarships'],
                    characteristics: 'Varies significantly by school'
                }
            }
        },
        
        howToFillOut: {
            title: 'How to Fill Out the FAFSA',
            
            beforeYouStart: {
                title: 'Before You Start',
                fsaId: {
                    what: 'Federal Student Aid ID - your username and password for federal student aid websites',
                    who: 'Student and one parent (if dependent) need separate FSA IDs',
                    create: 'Create at studentaid.gov at least 3 days before filing FAFSA',
                    requirements: 'Social Security number, email address, phone number'
                },
                
                requiredDocuments: [
                    {
                        document: 'Social Security Card',
                        purpose: 'Verify Social Security number',
                        whoNeeds: 'Student and parents (if dependent)'
                    },
                    {
                        document: 'Driver\'s License or State ID',
                        purpose: 'Identity verification',
                        whoNeeds: 'Student'
                    },
                    {
                        document: 'Tax Returns (IRS Form 1040)',
                        purpose: 'Income verification',
                        whoNeeds: 'Student and parents (if dependent)',
                        year: 'Prior-prior year (2022 taxes for 2024-25 FAFSA)'
                    },
                    {
                        document: 'W-2 Forms and Other Tax Records',
                        purpose: 'Verify wages and income',
                        whoNeeds: 'Student and parents (if dependent)'
                    },
                    {
                        document: 'Bank Statements',
                        purpose: 'Report cash, savings, and checking account balances',
                        whoNeeds: 'Student and parents (if dependent)',
                        asOf: 'Date FAFSA is filed'
                    },
                    {
                        document: 'Investment Records',
                        purpose: 'Report investment account values',
                        whoNeeds: 'Student and parents (if dependent)',
                        includes: 'Stocks, bonds, mutual funds, CDs'
                    },
                    {
                        document: 'Untaxed Income Records',
                        purpose: 'Report untaxed income',
                        examples: 'Social Security benefits, child support, veterans benefits'
                    }
                ]
            },
            
            stepByStepGuide: [
                {
                    step: 1,
                    title: 'Start Your FAFSA',
                    description: 'Go to studentaid.gov and click "Complete FAFSA"',
                    tips: [
                        'Use the official government website only',
                        'Never pay to complete the FAFSA',
                        'Save your progress frequently',
                        'Complete in one sitting if possible'
                    ]
                },
                {
                    step: 2,
                    title: 'Student Demographics',
                    description: 'Provide basic student information',
                    includes: [
                        'Name (exactly as on Social Security card)',
                        'Social Security number',
                        'Date of birth',
                        'Address and contact information',
                        'Citizenship status',
                        'State of legal residence'
                    ]
                },
                {
                    step: 3,
                    title: 'School Selection',
                    description: 'List schools that should receive your FAFSA information',
                    tips: [
                        'Can list up to 10 schools initially',
                        'List schools in order of preference',
                        'Can add more schools later',
                        'Include school codes (found on school websites)'
                    ]
                },
                {
                    step: 4,
                    title: 'Dependency Status',
                    description: 'Determine if you\'re dependent or independent',
                    dependentIf: [
                        'Under age 24',
                        'Not married',
                        'Not a graduate student',
                        'No children or dependents',
                        'Not a veteran or active military',
                        'Not an orphan or ward of the court',
                        'Not homeless or at risk of homelessness'
                    ]
                },
                {
                    step: 5,
                    title: 'Student Financial Information',
                    description: 'Report student income and assets',
                    includes: [
                        'Income from tax returns',
                        'Untaxed income',
                        'Cash, savings, and checking accounts',
                        'Investment accounts',
                        'Business and farm assets (if applicable)'
                    ]
                },
                {
                    step: 6,
                    title: 'Parent Information (if dependent)',
                    description: 'Provide parent demographics and financial information',
                    includes: [
                        'Parent names and Social Security numbers',
                        'Parent marital status',
                        'Parent income and tax information',
                        'Parent assets and investments',
                        'Household size and number in college'
                    ]
                },
                {
                    step: 7,
                    title: 'Sign and Submit',
                    description: 'Review, sign with FSA ID, and submit',
                    finalSteps: [
                        'Review all information for accuracy',
                        'Student signs with FSA ID',
                        'Parent signs with FSA ID (if dependent)',
                        'Submit and save confirmation page',
                        'Check email for Student Aid Report (SAR)'
                    ]
                }
            ],
            
            commonMistakes: [
                {
                    mistake: 'Using Wrong Tax Year',
                    description: 'Using current year taxes instead of prior-prior year',
                    solution: 'Use 2022 tax information for 2024-25 FAFSA'
                },
                {
                    mistake: 'Incorrect Social Security Numbers',
                    description: 'Typos in SSN can delay processing',
                    solution: 'Double-check all Social Security numbers against cards'
                },
                {
                    mistake: 'Wrong Parent Information',
                    description: 'Including wrong parent for divorced/separated families',
                    solution: 'Use custodial parent (who you lived with most in past 12 months)'
                },
                {
                    mistake: 'Forgetting to Sign',
                    description: 'FAFSA not processed without proper signatures',
                    solution: 'Both student and parent (if dependent) must sign with FSA ID'
                },
                {
                    mistake: 'Leaving Fields Blank',
                    description: 'Blank fields can delay processing',
                    solution: 'Enter "0" if amount is zero, don\'t leave blank'
                },
                {
                    mistake: 'Not Listing Schools in Preference Order',
                    description: 'Some state aid awarded based on school order',
                    solution: 'List your top choice school first'
                },
                {
                    mistake: 'Missing State Deadlines',
                    description: 'Each state has different FAFSA deadlines',
                    solution: 'Check state-specific deadlines and file early'
                }
            ],
            
            verificationProcess: {
                title: 'FAFSA Verification',
                overview: 'About 1 in 3 FAFSAs are selected for verification',
                
                whatIsVerification: 'Process where schools confirm the accuracy of FAFSA information',
                
                documentsRequested: [
                    'Tax transcripts from IRS',
                    'W-2 forms',
                    'Bank statements',
                    'Verification worksheets',
                    'Identity verification documents'
                ],
                
                process: [
                    'School notifies you if selected for verification',
                    'Submit requested documents to financial aid office',
                    'School reviews documents and may make corrections',
                    'Receive updated Student Aid Report if changes made',
                    'Financial aid package finalized after verification complete'
                ],
                
                tips: [
                    'Respond quickly to verification requests',
                    'Keep copies of all documents submitted',
                    'Contact financial aid office with questions',
                    'Don\'t wait - verification can delay aid disbursement'
                ]
            }
        },
        
        timelineAndDeadlines: {
            title: 'FAFSA Timeline and Deadlines',
            
            fafsaCycle: {
                title: 'Annual FAFSA Cycle',
                
                keyDates: [
                    {
                        date: 'October 1',
                        event: 'FAFSA opens for upcoming academic year',
                        description: 'Earliest date you can submit FAFSA',
                        action: 'File as soon as possible for best aid opportunities'
                    },
                    {
                        date: 'December 1 - March 1',
                        event: 'State Priority Deadlines',
                        description: 'Many states have early deadlines for state aid',
                        action: 'Check your state\'s specific deadline'
                    },
                    {
                        date: 'February 1 - March 1',
                        event: 'College Priority Deadlines',
                        description: 'Many colleges have priority deadlines for institutional aid',
                        action: 'Check each college\'s financial aid deadline'
                    },
                    {
                        date: 'June 30',
                        event: 'Federal FAFSA Deadline',
                        description: 'Last day to submit FAFSA for federal aid',
                        action: 'Don\'t wait this long - file much earlier'
                    }
                ]
            },
            
            stateDeadlines: [
                {
                    state: 'California',
                    deadline: 'March 2',
                    notes: 'For Cal Grant consideration'
                },
                {
                    state: 'Illinois',
                    deadline: 'As soon as possible after October 1',
                    notes: 'MAP Grant funds limited, awarded first-come, first-served'
                },
                {
                    state: 'Indiana',
                    deadline: 'April 15',
                    notes: 'For state financial aid programs'
                },
                {
                    state: 'Kentucky',
                    deadline: 'March 15',
                    notes: 'For state grant programs'
                },
                {
                    state: 'Maine',
                    deadline: 'May 1',
                    notes: 'For state grant consideration'
                },
                {
                    state: 'Maryland',
                    deadline: 'March 1',
                    notes: 'For state financial aid programs'
                },
                {
                    state: 'Massachusetts',
                    deadline: 'May 1',
                    notes: 'For state financial aid'
                },
                {
                    state: 'Michigan',
                    deadline: 'March 1',
                    notes: 'For state aid programs'
                },
                {
                    state: 'New York',
                    deadline: 'June 30',
                    notes: 'For TAP and other state programs'
                },
                {
                    state: 'North Carolina',
                    deadline: 'March 15',
                    notes: 'For state grant programs'
                },
                {
                    state: 'Ohio',
                    deadline: 'October 1',
                    notes: 'For Ohio College Opportunity Grant'
                },
                {
                    state: 'Pennsylvania',
                    deadline: 'May 1 (high school seniors), August 1 (continuing students)',
                    notes: 'For state grant programs'
                },
                {
                    state: 'South Carolina',
                    deadline: 'June 30',
                    notes: 'For state financial aid'
                },
                {
                    state: 'Tennessee',
                    deadline: 'February 1',
                    notes: 'For Tennessee Student Assistance Award'
                },
                {
                    state: 'Texas',
                    deadline: 'January 15',
                    notes: 'For TEXAS Grant and other state aid'
                },
                {
                    state: 'Vermont',
                    deadline: 'March 1',
                    notes: 'For Vermont Student Assistance Corporation grants'
                },
                {
                    state: 'Washington',
                    deadline: 'January 31',
                    notes: 'For Washington State Need Grant'
                }
            ],
            
            renewalFAFSA: {
                title: 'FAFSA Renewal Process',
                overview: 'Must complete FAFSA every year you want financial aid',
                
                renewalSteps: [
                    'Log in to studentaid.gov with FSA ID',
                    'Select "Complete Renewal FAFSA"',
                    'Review and update information from previous year',
                    'Update income and asset information',
                    'Add or remove schools as needed',
                    'Sign and submit'
                ],
                
                advantages: [
                    'Pre-filled with previous year\'s information',
                    'Faster completion process',
                    'Automatic reminders via email',
                    'Same FSA ID can be used'
                ],
                
                importantNotes: [
                    'Family financial situation may have changed',
                    'Update school list if transferring or applying elsewhere',
                    'Still need to meet all deadlines',
                    'Verification may still be required'
                ]
            }
        }
    },
    
    scholarshipDatabase: {
        title: 'Comprehensive Scholarship Database',
        description: 'Extensive database of real scholarship opportunities for high school and college students',
        
        nationalScholarships: [
            {
                name: 'Coca-Cola Scholars Program',
                sponsor: 'The Coca-Cola Foundation',
                amount: '$20,000',
                numberOfAwards: '150 annually',
                eligibility: [
                    'High school seniors',
                    'U.S. citizens or permanent residents',
                    'Minimum 3.0 GPA',
                    'Demonstrated leadership and service'
                ],
                deadline: 'October 31',
                applicationRequirements: [
                    'Online application',
                    'Academic transcripts',
                    'Leadership and service activities',
                    'Essays'
                ],
                website: 'coca-colascholarsfoundation.org',
                renewable: 'No',
                tips: [
                    'Emphasize leadership and community service',
                    'Show impact of your activities',
                    'Apply early - very competitive'
                ]
            },
            {
                name: 'Gates Scholarship',
                sponsor: 'Gates Foundation',
                amount: 'Full cost of attendance',
                numberOfAwards: '300 annually',
                eligibility: [
                    'High school seniors',
                    'Pell Grant eligible',
                    'Minority students (African American, American Indian/Alaska Native, Asian Pacific Islander American, Hispanic American)',
                    'Minimum 3.3 GPA'
                ],
                deadline: 'September 15',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Letters of recommendation',
                    'Financial information',
                    'Academic transcripts'
                ],
                website: 'thegatesscholarship.org',
                renewable: 'Yes, through undergraduate degree',
                tips: [
                    'Demonstrate financial need clearly',
                    'Show academic excellence and leadership potential',
                    'Complete application well before deadline'
                ]
            },
            {
                name: 'National Merit Scholarship',
                sponsor: 'National Merit Scholarship Corporation',
                amount: '$2,500 - Full tuition',
                numberOfAwards: '7,500+ annually',
                eligibility: [
                    'High PSAT/NMSQT scores',
                    'U.S. citizens or permanent residents',
                    'High school students'
                ],
                deadline: 'Based on PSAT scores and application deadlines',
                applicationRequirements: [
                    'High PSAT/NMSQT scores',
                    'SAT scores confirming PSAT performance',
                    'Academic record',
                    'School endorsement',
                    'Essay'
                ],
                website: 'nationalmerit.org',
                renewable: 'Varies by sponsor',
                tips: [
                    'Take PSAT seriously in junior year',
                    'Maintain high grades throughout high school',
                    'Research college-sponsored National Merit awards'
                ]
            },
            {
                name: 'Jack Kent Cooke Foundation College Scholarship',
                sponsor: 'Jack Kent Cooke Foundation',
                amount: 'Up to $55,000 per year',
                numberOfAwards: '40 annually',
                eligibility: [
                    'High school seniors',
                    'High academic achievement',
                    'Financial need',
                    'Leadership and service'
                ],
                deadline: 'November 18',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Letters of recommendation',
                    'Financial information',
                    'Academic transcripts'
                ],
                website: 'jkcf.org',
                renewable: 'Yes, through undergraduate degree',
                tips: [
                    'Demonstrate both academic excellence and financial need',
                    'Show leadership potential and community involvement',
                    'Apply to multiple Jack Kent Cooke programs'
                ]
            },
            {
                name: 'QuestBridge National College Match',
                sponsor: 'QuestBridge',
                amount: 'Full four-year scholarships',
                numberOfAwards: '1,000+ annually',
                eligibility: [
                    'High school seniors',
                    'Low-income backgrounds',
                    'High academic achievement',
                    'Strong leadership and character'
                ],
                deadline: 'September 26 (National College Match)',
                applicationRequirements: [
                    'QuestBridge Application',
                    'Essays',
                    'Letters of recommendation',
                    'Financial information',
                    'Academic transcripts'
                ],
                website: 'questbridge.org',
                renewable: 'Yes, four years',
                tips: [
                    'Apply even if not selected for College Match',
                    'Research partner colleges thoroughly',
                    'Demonstrate resilience and determination'
                ]
            }
        ],
        
        stemScholarships: [
            {
                name: 'Society of Women Engineers Scholarship',
                sponsor: 'Society of Women Engineers',
                amount: '$1,000 - $15,000',
                numberOfAwards: '200+ annually',
                eligibility: [
                    'Women pursuing engineering degrees',
                    'Various GPA requirements by scholarship',
                    'U.S. citizens or permanent residents'
                ],
                deadline: 'February 15 - May 1 (varies by scholarship)',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Letters of recommendation',
                    'Academic transcripts'
                ],
                website: 'swe.org/scholarships',
                renewable: 'Some scholarships renewable',
                tips: [
                    'Join SWE for additional opportunities',
                    'Apply to multiple SWE scholarships',
                    'Highlight engineering passion and goals'
                ]
            },
            {
                name: 'National Science Foundation Graduate Research Fellowship',
                sponsor: 'National Science Foundation',
                amount: '$37,000 annual stipend + $12,000 cost of education allowance',
                numberOfAwards: '2,000 annually',
                eligibility: [
                    'Graduate students in STEM fields',
                    'U.S. citizens or permanent residents',
                    'Early in graduate career'
                ],
                deadline: 'October (varies by field)',
                applicationRequirements: [
                    'Research proposal',
                    'Personal statement',
                    'Letters of recommendation',
                    'Academic transcripts'
                ],
                website: 'nsfgrfp.org',
                renewable: 'Yes, up to 3 years',
                tips: [
                    'Start preparing application early',
                    'Get feedback on research proposal',
                    'Demonstrate broader impacts of research'
                ]
            },
            {
                name: 'Microsoft Scholarship Program',
                sponsor: 'Microsoft',
                amount: '$5,000',
                numberOfAwards: 'Multiple annually',
                eligibility: [
                    'Students pursuing computer science, computer engineering, or related STEM field',
                    'Demonstrated passion for technology',
                    'Various demographic requirements for different scholarships'
                ],
                deadline: 'January 31',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Academic transcripts',
                    'Resume'
                ],
                website: 'microsoft.com/university/scholarships',
                renewable: 'No',
                tips: [
                    'Highlight technical projects and achievements',
                    'Show passion for technology and innovation',
                    'Apply to multiple Microsoft scholarship programs'
                ]
            },
            {
                name: 'Google Lime Scholarship',
                sponsor: 'Google and Lime Connect',
                amount: '$10,000',
                numberOfAwards: 'Multiple annually',
                eligibility: [
                    'Students with disabilities',
                    'Pursuing computer science or related field',
                    'Demonstrated leadership and academic excellence'
                ],
                deadline: 'December 1',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Letters of recommendation',
                    'Academic transcripts',
                    'Resume'
                ],
                website: 'limeconnect.com/opportunities/page/google-lime-scholarship',
                renewable: 'No',
                tips: [
                    'Highlight how disability has shaped your perspective',
                    'Show technical skills and leadership',
                    'Connect with Lime Connect community'
                ]
            }
        ],
        
        minorityScholarships: [
            {
                name: 'United Negro College Fund Scholarships',
                sponsor: 'United Negro College Fund',
                amount: 'Varies ($500 - $10,000+)',
                numberOfAwards: '10,000+ annually',
                eligibility: [
                    'African American students',
                    'Various GPA requirements',
                    'Financial need (for most scholarships)'
                ],
                deadline: 'Varies by scholarship',
                applicationRequirements: [
                    'UNCF General Application',
                    'Essays',
                    'Letters of recommendation',
                    'Academic transcripts',
                    'FAFSA'
                ],
                website: 'uncf.org/scholarships',
                renewable: 'Many are renewable',
                tips: [
                    'Complete UNCF General Application to access multiple scholarships',
                    'Apply early and to multiple scholarships',
                    'Maintain good academic standing for renewals'
                ]
            },
            {
                name: 'Hispanic Scholarship Fund',
                sponsor: 'Hispanic Scholarship Fund',
                amount: '$500 - $5,000',
                numberOfAwards: '10,000+ annually',
                eligibility: [
                    'Hispanic heritage',
                    'Minimum 3.0 GPA',
                    'Enrolled in accredited institution',
                    'U.S. citizens or permanent residents'
                ],
                deadline: 'March 30',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Letters of recommendation',
                    'Academic transcripts',
                    'FAFSA'
                ],
                website: 'hsf.net',
                renewable: 'Yes, with continued eligibility',
                tips: [
                    'Join HSF Scholar Community for additional resources',
                    'Maintain 3.0 GPA for renewal',
                    'Participate in HSF programs and events'
                ]
            },
            {
                name: 'American Indian College Fund Scholarships',
                sponsor: 'American Indian College Fund',
                amount: 'Varies ($200 - $5,000)',
                numberOfAwards: '6,000+ annually',
                eligibility: [
                    'American Indian or Alaska Native heritage',
                    'Enrolled member of federally recognized tribe',
                    'Various GPA requirements'
                ],
                deadline: 'May 31',
                applicationRequirements: [
                    'Online application',
                    'Tribal enrollment verification',
                    'Essays',
                    'Letters of recommendation',
                    'Academic transcripts'
                ],
                website: 'collegefund.org',
                renewable: 'Many are renewable',
                tips: [
                    'Verify tribal enrollment early',
                    'Apply to multiple AICF scholarships',
                    'Connect with tribal education departments'
                ]
            }
        ],
        
        stateScholarships: [
            {
                state: 'California',
                scholarships: [
                    {
                        name: 'Cal Grant A',
                        amount: 'Up to $12,570 (private schools), $5,742 (public schools)',
                        eligibility: 'California residents, financial need, GPA requirements',
                        deadline: 'March 2',
                        renewable: 'Yes, up to 4 years'
                    },
                    {
                        name: 'Cal Grant B',
                        amount: 'Up to $1,648 + tuition coverage',
                        eligibility: 'California residents, very low income, GPA requirements',
                        deadline: 'March 2',
                        renewable: 'Yes, up to 4 years'
                    }
                ]
            },
            {
                state: 'Florida',
                scholarships: [
                    {
                        name: 'Florida Bright Futures Scholarship',
                        amount: '75% or 100% of tuition and fees',
                        eligibility: 'Florida residents, high school GPA and test score requirements',
                        deadline: 'August 31 after graduation',
                        renewable: 'Yes, with GPA maintenance'
                    },
                    {
                        name: 'Florida Student Assistance Grant',
                        amount: 'Up to $2,610',
                        eligibility: 'Florida residents, financial need, degree-seeking',
                        deadline: 'FAFSA deadline',
                        renewable: 'Yes, annually'
                    }
                ]
            },
            {
                state: 'Georgia',
                scholarships: [
                    {
                        name: 'HOPE Scholarship',
                        amount: 'Tuition coverage at public schools, up to $4,000 at private schools',
                        eligibility: 'Georgia residents, 3.0 high school GPA',
                        deadline: 'Last day of classes',
                        renewable: 'Yes, with 3.0 college GPA'
                    },
                    {
                        name: 'Zell Miller Scholarship',
                        amount: 'Full tuition at public schools, up to $4,000 at private schools',
                        eligibility: 'Georgia residents, 3.7 high school GPA, high SAT/ACT scores',
                        deadline: 'Last day of classes',
                        renewable: 'Yes, with 3.3 college GPA'
                    }
                ]
            },
            {
                state: 'New York',
                scholarships: [
                    {
                        name: 'Excelsior Scholarship',
                        amount: 'Full tuition at SUNY and CUNY schools',
                        eligibility: 'New York residents, family income under $125,000',
                        deadline: 'July 31',
                        renewable: 'Yes, with requirements'
                    },
                    {
                        name: 'Tuition Assistance Program (TAP)',
                        amount: 'Up to $5,665',
                        eligibility: 'New York residents, financial need',
                        deadline: 'June 30',
                        renewable: 'Yes, annually'
                    }
                ]
            },
            {
                state: 'Texas',
                scholarships: [
                    {
                        name: 'TEXAS Grant',
                        amount: 'Up to full tuition',
                        eligibility: 'Texas residents, financial need, completed recommended high school curriculum',
                        deadline: 'January 15',
                        renewable: 'Yes, up to 150 credit hours'
                    },
                    {
                        name: 'Top 10% Scholarship',
                        amount: '$1,000',
                        eligibility: 'Texas residents, top 10% of high school class, attend Texas public university',
                        deadline: 'Varies by institution',
                        renewable: 'No'
                    }
                ]
            }
        ],
        
        corporateScholarships: [
            {
                name: 'Walmart Foundation Scholarships',
                sponsor: 'Walmart Foundation',
                amount: '$1,000 - $5,000',
                numberOfAwards: '1,500+ annually',
                eligibility: [
                    'High school seniors',
                    'Family income under $60,000',
                    'Demonstrated financial need'
                ],
                deadline: 'January 31',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Financial information',
                    'Academic transcripts'
                ],
                website: 'walmart.org/scholarships',
                renewable: 'No',
                tips: [
                    'Emphasize community involvement',
                    'Show how scholarship will impact your education',
                    'Apply early - very popular program'
                ]
            },
            {
                name: 'McDonald\'s HACER National Scholarship',
                sponsor: 'McDonald\'s USA',
                amount: '$5,000 - $100,000',
                numberOfAwards: '30 annually',
                eligibility: [
                    'Hispanic students',
                    'High school seniors',
                    'Minimum 2.8 GPA',
                    'Community involvement'
                ],
                deadline: 'February 2',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Letters of recommendation',
                    'Academic transcripts'
                ],
                website: 'mcdonalds.com/hacer',
                renewable: 'No',
                tips: [
                    'Highlight Hispanic heritage and community impact',
                    'Show leadership and academic improvement',
                    'Connect with local McDonald\'s for support'
                ]
            },
            {
                name: 'Burger King Scholars Program',
                sponsor: 'Burger King Foundation',
                amount: '$1,000 - $50,000',
                numberOfAwards: '3,500+ annually',
                eligibility: [
                    'High school seniors',
                    'Minimum 2.5 GPA',
                    'Work experience (preferred)',
                    'Community service'
                ],
                deadline: 'December 15',
                applicationRequirements: [
                    'Online application',
                    'Essays',
                    'Academic transcripts',
                    'Work history'
                ],
                website: 'bkmclamorefoundation.org',
                renewable: 'No',
                tips: [
                    'Emphasize work experience and responsibility',
                    'Show how you\'ve overcome challenges',
                    'Highlight community service activities'
                ]
            },
            {
                name: 'Taco Bell Live Más Scholarship',
                sponsor: 'Taco Bell Foundation',
                amount: '$5,000 - $25,000',
                numberOfAwards: '100+ annually',
                eligibility: [
                    'Ages 16-26',
                    'Pursuing post-secondary education',
                    'Passion and drive (no GPA requirement)'
                ],
                deadline: 'January 19',
                applicationRequirements: [
                    '2-minute video application',
                    'Creative expression of passion',
                    'No essays or transcripts required'
                ],
                website: 'tacobellfoundation.org',
                renewable: 'No',
                tips: [
                    'Be creative and authentic in video',
                    'Show genuine passion for your goals',
                    'Don\'t worry about perfect grades - focus on drive'
                ]
            }
        ],
        
        collegeSpecificScholarships: [
            {
                college: 'Harvard University',
                scholarships: [
                    {
                        name: 'Harvard Financial Aid Initiative',
                        amount: 'Full tuition (families earning under $85,000)',
                        eligibility: 'Admitted students, family income requirements',
                        application: 'CSS Profile and FAFSA',
                        renewable: 'Yes, annually'
                    }
                ]
            },
            {
                college: 'Stanford University',
                scholarships: [
                    {
                        name: 'Stanford Financial Aid',
                        amount: 'Full tuition (families earning under $150,000)',
                        eligibility: 'Admitted students, family income requirements',
                        application: 'CSS Profile and FAFSA',
                        renewable: 'Yes, annually'
                    }
                ]
            },
            {
                college: 'University of Alabama',
                scholarships: [
                    {
                        name: 'Presidential Scholarship',
                        amount: 'Full tuition + $2,500 annually',
                        eligibility: '32+ ACT or 1420+ SAT, 3.5+ GPA',
                        application: 'Automatic with admission application',
                        renewable: 'Yes, with 3.3 GPA'
                    }
                ]
            },
            {
                college: 'Arizona State University',
                scholarships: [
                    {
                        name: 'New American University Scholarship',
                        amount: '$3,000 - $13,000 annually',
                        eligibility: 'Various GPA and test score requirements',
                        application: 'Automatic with admission application',
                        renewable: 'Yes, with GPA maintenance'
                    }
                ]
            }
        ]
    },
    
    scholarshipSearch: {
        title: 'Scholarship Search and Application Guide',
        
        searchStrategies: [
            {
                strategy: 'Start Early and Search Regularly',
                description: 'Begin scholarship search in junior year of high school',
                tips: [
                    'Set aside time weekly for scholarship searches',
                    'Create a scholarship calendar with deadlines',
                    'Apply to scholarships throughout high school and college',
                    'Don\'t wait until senior year to start'
                ]
            },
            {
                strategy: 'Cast a Wide Net',
                description: 'Apply to many scholarships to increase chances',
                tips: [
                    'Apply to both large national and small local scholarships',
                    'Don\'t ignore smaller amounts - they add up',
                    'Look for scholarships specific to your background, interests, and goals',
                    'Apply to scholarships with various eligibility requirements'
                ]
            },
            {
                strategy: 'Use Multiple Search Engines',
                description: 'Different platforms have different scholarship databases',
                resources: [
                    'Fastweb.com',
                    'Scholarships.com',
                    'College Board Scholarship Search',
                    'Cappex.com',
                    'Unigo.com',
                    'ScholarshipOwl.com'
                ]
            },
            {
                strategy: 'Check Local Opportunities',
                description: 'Local scholarships often have less competition',
                sources: [
                    'High school guidance office',
                    'Local businesses and organizations',
                    'Community foundations',
                    'Religious organizations',
                    'Parent\'s employers',
                    'Local clubs and associations'
                ]
            }
        ],
        
        applicationTips: [
            {
                tip: 'Read Requirements Carefully',
                description: 'Ensure you meet all eligibility requirements before applying',
                details: [
                    'Check GPA requirements',
                    'Verify citizenship/residency requirements',
                    'Confirm field of study requirements',
                    'Note any demographic requirements',
                    'Check deadline and submission requirements'
                ]
            },
            {
                tip: 'Tailor Each Application',
                description: 'Customize essays and responses for each scholarship',
                details: [
                    'Research the sponsoring organization',
                    'Align your responses with their values and mission',
                    'Use specific examples relevant to the scholarship',
                    'Address the prompt directly and completely',
                    'Show genuine interest in the opportunity'
                ]
            },
            {
                tip: 'Start with Strong Essays',
                description: 'Essays are often the most important part of applications',
                essayTips: [
                    'Start with a compelling hook',
                    'Tell a specific story with concrete details',
                    'Show, don\'t tell your qualities',
                    'Connect your experiences to future goals',
                    'Proofread multiple times for errors',
                    'Get feedback from teachers or counselors'
                ]
            },
            {
                tip: 'Secure Strong Recommendations',
                description: 'Choose recommenders who know you well',
                recommendationTips: [
                    'Ask teachers who know your work and character',
                    'Give recommenders plenty of advance notice',
                    'Provide them with your resume and scholarship information',
                    'Follow up politely about deadlines',
                    'Send thank you notes after submission'
                ]
            },
            {
                tip: 'Stay Organized',
                description: 'Track applications, deadlines, and requirements',
                organizationTools: [
                    'Create a spreadsheet with all scholarship information',
                    'Set calendar reminders for deadlines',
                    'Keep copies of all application materials',
                    'Track application status and follow up as needed',
                    'Maintain a master resume and essay bank'
                ]
            }
        ],
        
        avoidScams: [
            {
                redFlag: 'Application Fees',
                description: 'Legitimate scholarships never charge application fees',
                warning: 'If they ask for money upfront, it\'s likely a scam'
            },
            {
                redFlag: 'Guaranteed Awards',
                description: 'No scholarship can guarantee you\'ll win',
                warning: 'Be suspicious of "guaranteed" scholarships or "you\'ve already won" messages'
            },
            {
                redFlag: 'Unsolicited Offers',
                description: 'Be cautious of scholarships that contact you first',
                warning: 'Verify legitimacy before providing personal information'
            },
            {
                redFlag: 'Requests for Personal Information',
                description: 'Legitimate scholarships don\'t ask for bank account or credit card information',
                warning: 'Never provide financial account information in scholarship applications'
            },
            {
                redFlag: 'High-Pressure Tactics',
                description: 'Scammers often create false urgency',
                warning: 'Take time to research any scholarship opportunity thoroughly'
            }
        ]
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FAFSAScholarshipsData;
}