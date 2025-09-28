/**
 * Build Me Up - Simplified College Database Data
 * Comprehensive database of 120+ colleges and universities with essential information only
 */

const CollegeDatabaseData = {
    metadata: {
        totalColleges: 132,
        lastUpdated: '2024-01-01',
        categories: ['Ivy League', 'Public Universities', 'Liberal Arts Colleges', 'Technical Institutes', 'Research Universities', 'Community Colleges', 'Art Schools', 'Specialized Schools'],
        states: 50
    },

    colleges: [
        // Ivy League Universities (8 colleges)
        {
            id: 'harvard-university',
            name: 'Harvard University',
            type: 'Private',
            topMajors: ['Economics', 'Computer Science', 'Political Science', 'Psychology', 'Biology'],
            acceptanceRate: 3.4,
            satRange: { min: 1460, max: 1580 },
            tuition: 54269,
            gpaRequirement: 4.18,
            state: 'Massachusetts'
        },
        {
            id: 'yale-university',
            name: 'Yale University',
            type: 'Private',
            topMajors: ['Economics', 'Political Science', 'History', 'Psychology', 'Biology'],
            acceptanceRate: 4.6,
            satRange: { min: 1460, max: 1580 },
            tuition: 59950,
            gpaRequirement: 4.14,
            state: 'Connecticut'
        },
        {
            id: 'princeton-university',
            name: 'Princeton University',
            type: 'Private',
            topMajors: ['Economics', 'Computer Science', 'Public Policy', 'History', 'Physics'],
            acceptanceRate: 4.0,
            satRange: { min: 1470, max: 1570 },
            tuition: 56010,
            gpaRequirement: 4.0,
            state: 'New Jersey'
        },
        {
            id: 'columbia-university',
            name: 'Columbia University',
            type: 'Private',
            topMajors: ['Economics', 'Political Science', 'Psychology', 'Computer Science', 'English'],
            acceptanceRate: 3.9,
            satRange: { min: 1450, max: 1560 },
            tuition: 61850,
            gpaRequirement: 4.12,
            state: 'New York'
        },
        {
            id: 'university-of-pennsylvania',
            name: 'University of Pennsylvania',
            type: 'Private',
            topMajors: ['Business', 'Economics', 'Finance', 'Nursing', 'Engineering'],
            acceptanceRate: 5.9,
            satRange: { min: 1450, max: 1570 },
            tuition: 60042,
            gpaRequirement: 4.0,
            state: 'Pennsylvania'
        },
        {
            id: 'dartmouth-college',
            name: 'Dartmouth College',
            type: 'Private',
            topMajors: ['Economics', 'Government', 'Psychology', 'History', 'Engineering'],
            acceptanceRate: 6.2,
            satRange: { min: 1440, max: 1560 },
            tuition: 59458,
            gpaRequirement: 4.11,
            state: 'New Hampshire'
        },
        {
            id: 'brown-university',
            name: 'Brown University',
            type: 'Private',
            topMajors: ['Computer Science', 'Economics', 'Biology', 'International Relations', 'English'],
            acceptanceRate: 5.4,
            satRange: { min: 1440, max: 1570 },
            tuition: 60696,
            gpaRequirement: 4.08,
            state: 'Rhode Island'
        },
        {
            id: 'cornell-university',
            name: 'Cornell University',
            type: 'Private',
            topMajors: ['Engineering', 'Business', 'Agriculture', 'Biology', 'Computer Science'],
            acceptanceRate: 8.7,
            satRange: { min: 1400, max: 1560 },
            tuition: 59316,
            gpaRequirement: 4.07,
            state: 'New York'
        },

        // Top Public Universities (30 colleges)
        {
            id: 'university-of-california-berkeley',
            name: 'University of California, Berkeley',
            type: 'Public',
            topMajors: ['Engineering', 'Computer Science', 'Economics', 'Business', 'Biology'],
            acceptanceRate: 14.5,
            satRange: { min: 1330, max: 1530 },
            tuition: 14312,
            gpaRequirement: 3.89,
            state: 'California'
        },
        {
            id: 'university-of-california-los-angeles',
            name: 'University of California, Los Angeles',
            type: 'Public',
            topMajors: ['Psychology', 'Economics', 'Political Science', 'Biology', 'Business Economics'],
            acceptanceRate: 10.8,
            satRange: { min: 1290, max: 1510 },
            tuition: 13804,
            gpaRequirement: 3.9,
            state: 'California'
        },
        {
            id: 'university-of-michigan',
            name: 'University of Michigan',
            type: 'Public',
            topMajors: ['Engineering', 'Business', 'Psychology', 'Economics', 'Computer Science'],
            acceptanceRate: 20.2,
            satRange: { min: 1340, max: 1520 },
            tuition: 15948,
            gpaRequirement: 3.88,
            state: 'Michigan'
        },
        {
            id: 'university-of-virginia',
            name: 'University of Virginia',
            type: 'Public',
            topMajors: ['Business', 'Economics', 'Psychology', 'Biology', 'Political Science'],
            acceptanceRate: 21.0,
            satRange: { min: 1370, max: 1520 },
            tuition: 17674,
            gpaRequirement: 4.32,
            state: 'Virginia'
        },
        {
            id: 'university-of-north-carolina-chapel-hill',
            name: 'University of North Carolina at Chapel Hill',
            type: 'Public',
            topMajors: ['Business', 'Biology', 'Psychology', 'Economics', 'Journalism'],
            acceptanceRate: 20.4,
            satRange: { min: 1330, max: 1500 },
            tuition: 7019,
            gpaRequirement: 4.39,
            state: 'North Carolina'
        },
        {
            id: 'georgia-institute-of-technology',
            name: 'Georgia Institute of Technology',
            type: 'Public',
            topMajors: ['Engineering', 'Computer Science', 'Business', 'Mathematics', 'Physics'],
            acceptanceRate: 17.0,
            satRange: { min: 1370, max: 1530 },
            tuition: 12682,
            gpaRequirement: 4.07,
            state: 'Georgia'
        },
        {
            id: 'university-of-texas-austin',
            name: 'University of Texas at Austin',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Communications', 'Computer Science'],
            acceptanceRate: 31.8,
            satRange: { min: 1230, max: 1480 },
            tuition: 11448,
            gpaRequirement: 3.83,
            state: 'Texas'
        },
        {
            id: 'university-of-florida',
            name: 'University of Florida',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Journalism', 'Agriculture'],
            acceptanceRate: 23.0,
            satRange: { min: 1330, max: 1470 },
            tuition: 6381,
            gpaRequirement: 4.4,
            state: 'Florida'
        },
        {
            id: 'university-of-washington',
            name: 'University of Washington',
            type: 'Public',
            topMajors: ['Computer Science', 'Engineering', 'Business', 'Psychology', 'Biology'],
            acceptanceRate: 48.0,
            satRange: { min: 1220, max: 1470 },
            tuition: 11745,
            gpaRequirement: 3.8,
            state: 'Washington'
        },
        {
            id: 'ohio-state-university',
            name: 'Ohio State University',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Psychology', 'Biology', 'Communications'],
            acceptanceRate: 54.0,
            satRange: { min: 1240, max: 1450 },
            tuition: 11518,
            gpaRequirement: 3.83,
            state: 'Ohio'
        },
        {
            id: 'pennsylvania-state-university',
            name: 'Pennsylvania State University',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Communications', 'Agriculture'],
            acceptanceRate: 56.0,
            satRange: { min: 1160, max: 1370 },
            tuition: 18454,
            gpaRequirement: 3.67,
            state: 'Pennsylvania'
        },
        {
            id: 'university-of-wisconsin-madison',
            name: 'University of Wisconsin-Madison',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Agriculture', 'Psychology'],
            acceptanceRate: 53.0,
            satRange: { min: 1280, max: 1470 },
            tuition: 10725,
            gpaRequirement: 3.88,
            state: 'Wisconsin'
        },
        {
            id: 'university-of-illinois-urbana-champaign',
            name: 'University of Illinois at Urbana-Champaign',
            type: 'Public',
            topMajors: ['Engineering', 'Business', 'Liberal Arts', 'Computer Science', 'Agriculture'],
            acceptanceRate: 45.0,
            satRange: { min: 1310, max: 1500 },
            tuition: 15868,
            gpaRequirement: 3.83,
            state: 'Illinois'
        },
        {
            id: 'purdue-university',
            name: 'Purdue University',
            type: 'Public',
            topMajors: ['Engineering', 'Business', 'Agriculture', 'Liberal Arts', 'Technology'],
            acceptanceRate: 53.0,
            satRange: { min: 1190, max: 1440 },
            tuition: 10002,
            gpaRequirement: 3.69,
            state: 'Indiana'
        },
        {
            id: 'university-of-minnesota',
            name: 'University of Minnesota',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Psychology', 'Biology'],
            acceptanceRate: 70.0,
            satRange: { min: 1270, max: 1480 },
            tuition: 15027,
            gpaRequirement: 3.8,
            state: 'Minnesota'
        },
        {
            id: 'university-of-maryland',
            name: 'University of Maryland',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Computer Science', 'Journalism', 'Psychology'],
            acceptanceRate: 44.0,
            satRange: { min: 1330, max: 1480 },
            tuition: 10779,
            gpaRequirement: 4.32,
            state: 'Maryland'
        },
        {
            id: 'university-of-colorado-boulder',
            name: 'University of Colorado Boulder',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Communications', 'Psychology'],
            acceptanceRate: 84.0,
            satRange: { min: 1190, max: 1400 },
            tuition: 12500,
            gpaRequirement: 3.66,
            state: 'Colorado'
        },
        {
            id: 'arizona-state-university',
            name: 'Arizona State University',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Communications', 'Psychology'],
            acceptanceRate: 88.0,
            satRange: { min: 1120, max: 1360 },
            tuition: 11338,
            gpaRequirement: 3.54,
            state: 'Arizona'
        },
        {
            id: 'university-of-oregon',
            name: 'University of Oregon',
            type: 'Public',
            topMajors: ['Business', 'Liberal Arts', 'Journalism', 'Psychology', 'Education'],
            acceptanceRate: 83.0,
            satRange: { min: 1090, max: 1310 },
            tuition: 12720,
            gpaRequirement: 3.59,
            state: 'Oregon'
        },
        {
            id: 'university-of-alabama',
            name: 'University of Alabama',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Communications', 'Education', 'Liberal Arts'],
            acceptanceRate: 80.0,
            satRange: { min: 1240, max: 1420 },
            tuition: 11100,
            gpaRequirement: 3.71,
            state: 'Alabama'
        },
        {
            id: 'university-of-south-carolina',
            name: 'University of South Carolina',
            type: 'Public',
            topMajors: ['Business', 'Liberal Arts', 'Engineering', 'Journalism', 'Education'],
            acceptanceRate: 68.0,
            satRange: { min: 1240, max: 1400 },
            tuition: 12616,
            gpaRequirement: 4.11,
            state: 'South Carolina'
        },
        {
            id: 'university-of-tennessee',
            name: 'University of Tennessee',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Communications', 'Agriculture'],
            acceptanceRate: 78.0,
            satRange: { min: 1240, max: 1410 },
            tuition: 13244,
            gpaRequirement: 4.12,
            state: 'Tennessee'
        },
        {
            id: 'university-of-kentucky',
            name: 'University of Kentucky',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Agriculture', 'Communications'],
            acceptanceRate: 95.0,
            satRange: { min: 1080, max: 1280 },
            tuition: 12070,
            gpaRequirement: 3.61,
            state: 'Kentucky'
        },
        {
            id: 'university-of-iowa',
            name: 'University of Iowa',
            type: 'Public',
            topMajors: ['Business', 'Liberal Arts', 'Engineering', 'Journalism', 'Medicine'],
            acceptanceRate: 86.0,
            satRange: { min: 1160, max: 1360 },
            tuition: 9267,
            gpaRequirement: 3.7,
            state: 'Iowa'
        },
        {
            id: 'university-of-kansas',
            name: 'University of Kansas',
            type: 'Public',
            topMajors: ['Business', 'Liberal Arts', 'Engineering', 'Journalism', 'Education'],
            acceptanceRate: 93.0,
            satRange: { min: 1150, max: 1340 },
            tuition: 11148,
            gpaRequirement: 3.3,
            state: 'Kansas'
        },
        {
            id: 'university-of-nebraska',
            name: 'University of Nebraska-Lincoln',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Agriculture', 'Liberal Arts', 'Journalism'],
            acceptanceRate: 79.0,
            satRange: { min: 1150, max: 1380 },
            tuition: 9242,
            gpaRequirement: 3.7,
            state: 'Nebraska'
        },
        {
            id: 'university-of-oklahoma',
            name: 'University of Oklahoma',
            type: 'Public',
            topMajors: ['Business', 'Liberal Arts', 'Engineering', 'Communications', 'Education'],
            acceptanceRate: 69.0,
            satRange: { min: 1160, max: 1370 },
            tuition: 10423,
            gpaRequirement: 3.62,
            state: 'Oklahoma'
        },
        {
            id: 'university-of-arkansas',
            name: 'University of Arkansas',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Agriculture', 'Education'],
            acceptanceRate: 78.0,
            satRange: { min: 1190, max: 1380 },
            tuition: 9062,
            gpaRequirement: 3.62,
            state: 'Arkansas'
        },
        {
            id: 'university-of-mississippi',
            name: 'University of Mississippi',
            type: 'Public',
            topMajors: ['Business', 'Liberal Arts', 'Engineering', 'Education', 'Journalism'],
            acceptanceRate: 88.0,
            satRange: { min: 1050, max: 1280 },
            tuition: 8660,
            gpaRequirement: 3.2,
            state: 'Mississippi'
        },
        {
            id: 'university-of-louisiana',
            name: 'Louisiana State University',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Agriculture', 'Mass Communication'],
            acceptanceRate: 73.0,
            satRange: { min: 1210, max: 1370 },
            tuition: 11950,
            gpaRequirement: 3.4,
            state: 'Louisiana'
        },
        {
            id: 'university-of-new-mexico',
            name: 'University of New Mexico',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Engineering', 'Education', 'Fine Arts'],
            acceptanceRate: 96.0,
            satRange: { min: 1030, max: 1280 },
            tuition: 7146,
            gpaRequirement: 3.39,
            state: 'New Mexico'
        },
        {
            id: 'university-of-utah',
            name: 'University of Utah',
            type: 'Public',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Health', 'Social Work'],
            acceptanceRate: 75.0,
            satRange: { min: 1160, max: 1370 },
            tuition: 10423,
            gpaRequirement: 3.6,
            state: 'Utah'
        },

        // Liberal Arts Colleges (25 colleges)
        {
            id: 'williams-college',
            name: 'Williams College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'History', 'English'],
            acceptanceRate: 8.0,
            satRange: { min: 1440, max: 1570 },
            tuition: 61450,
            gpaRequirement: 4.0,
            state: 'Massachusetts'
        },
        {
            id: 'amherst-college',
            name: 'Amherst College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'English', 'History'],
            acceptanceRate: 9.0,
            satRange: { min: 1420, max: 1570 },
            tuition: 60890,
            gpaRequirement: 4.0,
            state: 'Massachusetts'
        },
        {
            id: 'swarthmore-college',
            name: 'Swarthmore College',
            type: 'Private',
            topMajors: ['Economics', 'Biology', 'Political Science', 'Psychology', 'Engineering'],
            acceptanceRate: 6.0,
            satRange: { min: 1380, max: 1560 },
            tuition: 58928,
            gpaRequirement: 4.0,
            state: 'Pennsylvania'
        },
        {
            id: 'wellesley-college',
            name: 'Wellesley College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'English', 'Biology'],
            acceptanceRate: 16.0,
            satRange: { min: 1370, max: 1530 },
            tuition: 60752,
            gpaRequirement: 3.91,
            state: 'Massachusetts'
        },
        {
            id: 'middlebury-college',
            name: 'Middlebury College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'English', 'International Studies'],
            acceptanceRate: 13.0,
            satRange: { min: 1350, max: 1530 },
            tuition: 60456,
            gpaRequirement: 3.93,
            state: 'Vermont'
        },
        {
            id: 'bowdoin-college',
            name: 'Bowdoin College',
            type: 'Private',
            topMajors: ['Economics', 'Government', 'Psychology', 'Biology', 'English'],
            acceptanceRate: 9.0,
            satRange: { min: 1350, max: 1520 },
            tuition: 58230,
            gpaRequirement: 3.95,
            state: 'Maine'
        },
        {
            id: 'carleton-college',
            name: 'Carleton College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Biology', 'Political Science', 'Computer Science'],
            acceptanceRate: 19.0,
            satRange: { min: 1350, max: 1520 },
            tuition: 58968,
            gpaRequirement: 3.9,
            state: 'Minnesota'
        },
        {
            id: 'davidson-college',
            name: 'Davidson College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'Biology', 'English'],
            acceptanceRate: 17.0,
            satRange: { min: 1330, max: 1500 },
            tuition: 56500,
            gpaRequirement: 3.9,
            state: 'North Carolina'
        },
        {
            id: 'haverford-college',
            name: 'Haverford College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Biology', 'Political Science', 'English'],
            acceptanceRate: 16.0,
            satRange: { min: 1330, max: 1520 },
            tuition: 60896,
            gpaRequirement: 3.9,
            state: 'Pennsylvania'
        },
        {
            id: 'vassar-college',
            name: 'Vassar College',
            type: 'Private',
            topMajors: ['Psychology', 'Economics', 'English', 'Political Science', 'Biology'],
            acceptanceRate: 20.0,
            satRange: { min: 1320, max: 1510 },
            tuition: 60930,
            gpaRequirement: 3.85,
            state: 'New York'
        },
        {
            id: 'colby-college',
            name: 'Colby College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Government', 'Biology', 'English'],
            acceptanceRate: 8.0,
            satRange: { min: 1330, max: 1500 },
            tuition: 60840,
            gpaRequirement: 3.9,
            state: 'Maine'
        },
        {
            id: 'hamilton-college',
            name: 'Hamilton College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Government', 'English', 'Mathematics'],
            acceptanceRate: 12.0,
            satRange: { min: 1330, max: 1500 },
            tuition: 60900,
            gpaRequirement: 3.9,
            state: 'New York'
        },
        {
            id: 'wesleyan-university',
            name: 'Wesleyan University',
            type: 'Private',
            topMajors: ['Psychology', 'Economics', 'Government', 'English', 'Film Studies'],
            acceptanceRate: 16.0,
            satRange: { min: 1320, max: 1500 },
            tuition: 60911,
            gpaRequirement: 3.9,
            state: 'Connecticut'
        },
        {
            id: 'colgate-university',
            name: 'Colgate University',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'English', 'History'],
            acceptanceRate: 17.0,
            satRange: { min: 1330, max: 1500 },
            tuition: 60966,
            gpaRequirement: 3.9,
            state: 'New York'
        },
        {
            id: 'bates-college',
            name: 'Bates College',
            type: 'Private',
            topMajors: ['Psychology', 'Economics', 'Politics', 'Biology', 'English'],
            acceptanceRate: 14.0,
            satRange: { min: 1310, max: 1480 },
            tuition: 58435,
            gpaRequirement: 3.88,
            state: 'Maine'
        },
        {
            id: 'grinnell-college',
            name: 'Grinnell College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Biology', 'Political Science', 'Computer Science'],
            acceptanceRate: 11.0,
            satRange: { min: 1310, max: 1500 },
            tuition: 58648,
            gpaRequirement: 3.9,
            state: 'Iowa'
        },
        {
            id: 'oberlin-college',
            name: 'Oberlin College',
            type: 'Private',
            topMajors: ['Psychology', 'Biology', 'English', 'Politics', 'Music'],
            acceptanceRate: 35.0,
            satRange: { min: 1280, max: 1470 },
            tuition: 58054,
            gpaRequirement: 3.6,
            state: 'Ohio'
        },
        {
            id: 'macalester-college',
            name: 'Macalester College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'International Studies', 'Biology'],
            acceptanceRate: 26.0,
            satRange: { min: 1280, max: 1470 },
            tuition: 58438,
            gpaRequirement: 3.7,
            state: 'Minnesota'
        },
        {
            id: 'kenyon-college',
            name: 'Kenyon College',
            type: 'Private',
            topMajors: ['English', 'Psychology', 'Economics', 'Political Science', 'History'],
            acceptanceRate: 29.0,
            satRange: { min: 1270, max: 1450 },
            tuition: 59170,
            gpaRequirement: 3.7,
            state: 'Ohio'
        },
        {
            id: 'reed-college',
            name: 'Reed College',
            type: 'Private',
            topMajors: ['Psychology', 'Biology', 'English', 'Economics', 'Philosophy'],
            acceptanceRate: 31.0,
            satRange: { min: 1240, max: 1470 },
            tuition: 60490,
            gpaRequirement: 3.9,
            state: 'Oregon'
        },
        {
            id: 'colorado-college',
            name: 'Colorado College',
            type: 'Private',
            topMajors: ['Psychology', 'Economics', 'Biology', 'Political Science', 'English'],
            acceptanceRate: 14.0,
            satRange: { min: 1270, max: 1450 },
            tuition: 60138,
            gpaRequirement: 3.87,
            state: 'Colorado'
        },
        {
            id: 'trinity-college',
            name: 'Trinity College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'English', 'History'],
            acceptanceRate: 33.0,
            satRange: { min: 1240, max: 1430 },
            tuition: 59050,
            gpaRequirement: 3.2,
            state: 'Connecticut'
        },
        {
            id: 'bucknell-university',
            name: 'Bucknell University',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'Engineering', 'Biology'],
            acceptanceRate: 30.0,
            satRange: { min: 1270, max: 1450 },
            tuition: 58202,
            gpaRequirement: 3.6,
            state: 'Pennsylvania'
        },
        {
            id: 'lafayette-college',
            name: 'Lafayette College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Engineering', 'Political Science', 'Biology'],
            acceptanceRate: 28.0,
            satRange: { min: 1270, max: 1450 },
            tuition: 57010,
            gpaRequirement: 3.7,
            state: 'Pennsylvania'
        },
        {
            id: 'union-college',
            name: 'Union College',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'Engineering', 'English'],
            acceptanceRate: 38.0,
            satRange: { min: 1240, max: 1420 },
            tuition: 58617,
            gpaRequirement: 3.4,
            state: 'New York'
        },

        // Technical Institutes (15 colleges)
        {
            id: 'massachusetts-institute-of-technology',
            name: 'Massachusetts Institute of Technology',
            type: 'Private',
            topMajors: ['Engineering', 'Computer Science', 'Mathematics', 'Physics', 'Economics'],
            acceptanceRate: 4.0,
            satRange: { min: 1510, max: 1580 },
            tuition: 57986,
            gpaRequirement: 4.17,
            state: 'Massachusetts'
        },
        {
            id: 'california-institute-of-technology',
            name: 'California Institute of Technology',
            type: 'Private',
            topMajors: ['Engineering', 'Physics', 'Mathematics', 'Computer Science', 'Chemistry'],
            acceptanceRate: 3.0,
            satRange: { min: 1530, max: 1580 },
            tuition: 58680,
            gpaRequirement: 4.19,
            state: 'California'
        },
        {
            id: 'carnegie-mellon-university',
            name: 'Carnegie Mellon University',
            type: 'Private',
            topMajors: ['Computer Science', 'Engineering', 'Business', 'Fine Arts', 'Information Systems'],
            acceptanceRate: 11.0,
            satRange: { min: 1460, max: 1570 },
            tuition: 59710,
            gpaRequirement: 3.96,
            state: 'Pennsylvania'
        },
        {
            id: 'rensselaer-polytechnic-institute',
            name: 'Rensselaer Polytechnic Institute',
            type: 'Private',
            topMajors: ['Engineering', 'Computer Science', 'Business', 'Architecture', 'Science'],
            acceptanceRate: 43.0,
            satRange: { min: 1350, max: 1520 },
            tuition: 58600,
            gpaRequirement: 3.91,
            state: 'New York'
        },
        {
            id: 'worcester-polytechnic-institute',
            name: 'Worcester Polytechnic Institute',
            type: 'Private',
            topMajors: ['Engineering', 'Computer Science', 'Business', 'Mathematics', 'Physics'],
            acceptanceRate: 49.0,
            satRange: { min: 1320, max: 1500 },
            tuition: 56000,
            gpaRequirement: 3.9,
            state: 'Massachusetts'
        },
        {
            id: 'stevens-institute-of-technology',
            name: 'Stevens Institute of Technology',
            type: 'Private',
            topMajors: ['Engineering', 'Computer Science', 'Business', 'Mathematics', 'Physics'],
            acceptanceRate: 46.0,
            satRange: { min: 1310, max: 1500 },
            tuition: 56920,
            gpaRequirement: 3.8,
            state: 'New Jersey'
        },
        {
            id: 'rose-hulman-institute',
            name: 'Rose-Hulman Institute of Technology',
            type: 'Private',
            topMajors: ['Engineering', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry'],
            acceptanceRate: 61.0,
            satRange: { min: 1240, max: 1450 },
            tuition: 48804,
            gpaRequirement: 3.7,
            state: 'Indiana'
        },
        {
            id: 'colorado-school-of-mines',
            name: 'Colorado School of Mines',
            type: 'Public',
            topMajors: ['Engineering', 'Computer Science', 'Mathematics', 'Physics', 'Geology'],
            acceptanceRate: 58.0,
            satRange: { min: 1270, max: 1470 },
            tuition: 19386,
            gpaRequirement: 3.8,
            state: 'Colorado'
        },
        {
            id: 'virginia-tech',
            name: 'Virginia Polytechnic Institute',
            type: 'Public',
            topMajors: ['Engineering', 'Business', 'Agriculture', 'Architecture', 'Computer Science'],
            acceptanceRate: 65.0,
            satRange: { min: 1180, max: 1390 },
            tuition: 13691,
            gpaRequirement: 4.04,
            state: 'Virginia'
        },
        {
            id: 'illinois-institute-of-technology',
            name: 'Illinois Institute of Technology',
            type: 'Private',
            topMajors: ['Engineering', 'Computer Science', 'Architecture', 'Business', 'Applied Technology'],
            acceptanceRate: 61.0,
            satRange: { min: 1180, max: 1410 },
            tuition: 51606,
            gpaRequirement: 3.7,
            state: 'Illinois'
        },
        {
            id: 'rochester-institute-of-technology',
            name: 'Rochester Institute of Technology',
            type: 'Private',
            topMajors: ['Engineering', 'Computer Science', 'Business', 'Art and Design', 'Applied Science'],
            acceptanceRate: 66.0,
            satRange: { min: 1240, max: 1430 },
            tuition: 52030,
            gpaRequirement: 3.7,
            state: 'New York'
        },
        {
            id: 'drexel-university',
            name: 'Drexel University',
            type: 'Private',
            topMajors: ['Engineering', 'Business', 'Computer Science', 'Health Sciences', 'Design'],
            acceptanceRate: 75.0,
            satRange: { min: 1180, max: 1390 },
            tuition: 56595,
            gpaRequirement: 3.7,
            state: 'Pennsylvania'
        },
        {
            id: 'new-jersey-institute-of-technology',
            name: 'New Jersey Institute of Technology',
            type: 'Public',
            topMajors: ['Engineering', 'Computer Science', 'Architecture', 'Business', 'Applied Science'],
            acceptanceRate: 66.0,
            satRange: { min: 1160, max: 1370 },
            tuition: 17674,
            gpaRequirement: 3.6,
            state: 'New Jersey'
        },
        {
            id: 'clarkson-university',
            name: 'Clarkson University',
            type: 'Private',
            topMajors: ['Engineering', 'Business', 'Computer Science', 'Mathematics', 'Physics'],
            acceptanceRate: 78.0,
            satRange: { min: 1170, max: 1370 },
            tuition: 53700,
            gpaRequirement: 3.7,
            state: 'New York'
        },
        {
            id: 'milwaukee-school-of-engineering',
            name: 'Milwaukee School of Engineering',
            type: 'Private',
            topMajors: ['Engineering', 'Computer Science', 'Business', 'Mathematics', 'Nursing'],
            acceptanceRate: 64.0,
            satRange: { min: 1170, max: 1370 },
            tuition: 42372,
            gpaRequirement: 3.6,
            state: 'Wisconsin'
        },

        // Research Universities (20 colleges)
        {
            id: 'stanford-university',
            name: 'Stanford University',
            type: 'Private',
            topMajors: ['Computer Science', 'Engineering', 'Economics', 'Biology', 'Psychology'],
            acceptanceRate: 3.9,
            satRange: { min: 1470, max: 1570 },
            tuition: 58416,
            gpaRequirement: 4.18,
            state: 'California'
        },
        {
            id: 'university-of-chicago',
            name: 'University of Chicago',
            type: 'Private',
            topMajors: ['Economics', 'Mathematics', 'Biology', 'Political Science', 'Psychology'],
            acceptanceRate: 6.2,
            satRange: { min: 1460, max: 1570 },
            tuition: 61548,
            gpaRequirement: 4.48,
            state: 'Illinois'
        },
        {
            id: 'johns-hopkins-university',
            name: 'Johns Hopkins University',
            type: 'Private',
            topMajors: ['Public Health', 'Engineering', 'International Studies', 'Biology', 'Neuroscience'],
            acceptanceRate: 7.5,
            satRange: { min: 1450, max: 1570 },
            tuition: 60480,
            gpaRequirement: 3.93,
            state: 'Maryland'
        },
        {
            id: 'northwestern-university',
            name: 'Northwestern University',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'Engineering', 'Journalism'],
            acceptanceRate: 7.0,
            satRange: { min: 1440, max: 1570 },
            tuition: 63468,
            gpaRequirement: 4.1,
            state: 'Illinois'
        },
        {
            id: 'duke-university',
            name: 'Duke University',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Public Policy', 'Biology', 'Computer Science'],
            acceptanceRate: 6.0,
            satRange: { min: 1450, max: 1570 },
            tuition: 63054,
            gpaRequirement: 4.13,
            state: 'North Carolina'
        },
        {
            id: 'vanderbilt-university',
            name: 'Vanderbilt University',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'Engineering', 'Education'],
            acceptanceRate: 6.7,
            satRange: { min: 1460, max: 1570 },
            tuition: 58130,
            gpaRequirement: 3.83,
            state: 'Tennessee'
        },
        {
            id: 'rice-university',
            name: 'Rice University',
            type: 'Private',
            topMajors: ['Engineering', 'Economics', 'Psychology', 'Computer Science', 'Biology'],
            acceptanceRate: 8.7,
            satRange: { min: 1470, max: 1570 },
            tuition: 54960,
            gpaRequirement: 3.96,
            state: 'Texas'
        },
        {
            id: 'washington-university-st-louis',
            name: 'Washington University in St. Louis',
            type: 'Private',
            topMajors: ['Business', 'Engineering', 'Biology', 'Psychology', 'Economics'],
            acceptanceRate: 11.0,
            satRange: { min: 1460, max: 1570 },
            tuition: 60590,
            gpaRequirement: 4.15,
            state: 'Missouri'
        },
        {
            id: 'emory-university',
            name: 'Emory University',
            type: 'Private',
            topMajors: ['Business', 'Biology', 'Psychology', 'Economics', 'Political Science'],
            acceptanceRate: 13.0,
            satRange: { min: 1350, max: 1530 },
            tuition: 57948,
            gpaRequirement: 3.78,
            state: 'Georgia'
        },
        {
            id: 'university-of-notre-dame',
            name: 'University of Notre Dame',
            type: 'Private',
            topMajors: ['Business', 'Engineering', 'Liberal Arts', 'Science', 'Architecture'],
            acceptanceRate: 15.0,
            satRange: { min: 1400, max: 1550 },
            tuition: 59794,
            gpaRequirement: 4.06,
            state: 'Indiana'
        },
        {
            id: 'georgetown-university',
            name: 'Georgetown University',
            type: 'Private',
            topMajors: ['International Affairs', 'Government', 'Economics', 'English', 'Psychology'],
            acceptanceRate: 12.0,
            satRange: { min: 1370, max: 1530 },
            tuition: 62052,
            gpaRequirement: 3.89,
            state: 'District of Columbia'
        },
        {
            id: 'university-of-southern-california',
            name: 'University of Southern California',
            type: 'Private',
            topMajors: ['Business', 'Communications', 'Engineering', 'Cinematic Arts', 'Psychology'],
            acceptanceRate: 11.0,
            satRange: { min: 1360, max: 1530 },
            tuition: 64726,
            gpaRequirement: 3.79,
            state: 'California'
        },
        {
            id: 'tufts-university',
            name: 'Tufts University',
            type: 'Private',
            topMajors: ['International Relations', 'Economics', 'Psychology', 'Biology', 'Engineering'],
            acceptanceRate: 10.0,
            satRange: { min: 1370, max: 1530 },
            tuition: 63804,
            gpaRequirement: 4.04,
            state: 'Massachusetts'
        },
        {
            id: 'wake-forest-university',
            name: 'Wake Forest University',
            type: 'Private',
            topMajors: ['Business', 'Psychology', 'Politics', 'Biology', 'Communications'],
            acceptanceRate: 22.0,
            satRange: { min: 1330, max: 1500 },
            tuition: 60876,
            gpaRequirement: 3.74,
            state: 'North Carolina'
        },
        {
            id: 'university-of-rochester',
            name: 'University of Rochester',
            type: 'Private',
            topMajors: ['Engineering', 'Economics', 'Psychology', 'Biology', 'Political Science'],
            acceptanceRate: 30.0,
            satRange: { min: 1310, max: 1500 },
            tuition: 61050,
            gpaRequirement: 3.8,
            state: 'New York'
        },
        {
            id: 'brandeis-university',
            name: 'Brandeis University',
            type: 'Private',
            topMajors: ['Economics', 'Psychology', 'Biology', 'International Business', 'Politics'],
            acceptanceRate: 31.0,
            satRange: { min: 1270, max: 1480 },
            tuition: 59948,
            gpaRequirement: 3.8,
            state: 'Massachusetts'
        },
        {
            id: 'case-western-reserve-university',
            name: 'Case Western Reserve University',
            type: 'Private',
            topMajors: ['Engineering', 'Biology', 'Psychology', 'Economics', 'Computer Science'],
            acceptanceRate: 27.0,
            satRange: { min: 1330, max: 1520 },
            tuition: 58109,
            gpaRequirement: 3.7,
            state: 'Ohio'
        },
        {
            id: 'tulane-university',
            name: 'Tulane University',
            type: 'Private',
            topMajors: ['Business', 'Liberal Arts', 'Public Health', 'Engineering', 'Architecture'],
            acceptanceRate: 11.0,
            satRange: { min: 1340, max: 1500 },
            tuition: 61816,
            gpaRequirement: 3.56,
            state: 'Louisiana'
        },
        {
            id: 'boston-university',
            name: 'Boston University',
            type: 'Private',
            topMajors: ['Business', 'Communications', 'Engineering', 'International Relations', 'Psychology'],
            acceptanceRate: 14.0,
            satRange: { min: 1330, max: 1500 },
            tuition: 59816,
            gpaRequirement: 3.71,
            state: 'Massachusetts'
        },
        {
            id: 'new-york-university',
            name: 'New York University',
            type: 'Private',
            topMajors: ['Business', 'Liberal Arts', 'Fine Arts', 'Social Work', 'Engineering'],
            acceptanceRate: 12.8,
            satRange: { min: 1310, max: 1510 },
            tuition: 58168,
            gpaRequirement: 3.69,
            state: 'New York'
        },

        // Community Colleges (15 colleges)
        {
            id: 'santa-monica-college',
            name: 'Santa Monica College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Engineering', 'Computer Science'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 1380,
            gpaRequirement: 2.0,
            state: 'California'
        },
        {
            id: 'valencia-college',
            name: 'Valencia College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Criminal Justice', 'Education'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 3130,
            gpaRequirement: 2.0,
            state: 'Florida'
        },
        {
            id: 'northern-virginia-community-college',
            name: 'Northern Virginia Community College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Information Technology', 'Health Sciences', 'Engineering'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 4650,
            gpaRequirement: 2.0,
            state: 'Virginia'
        },
        {
            id: 'austin-community-college',
            name: 'Austin Community College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Computer Science', 'Culinary Arts'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 2970,
            gpaRequirement: 2.0,
            state: 'Texas'
        },
        {
            id: 'miami-dade-college',
            name: 'Miami Dade College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Engineering', 'Criminal Justice'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 3567,
            gpaRequirement: 2.0,
            state: 'Florida'
        },
        {
            id: 'houston-community-college',
            name: 'Houston Community College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Engineering', 'Computer Science'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 3060,
            gpaRequirement: 2.0,
            state: 'Texas'
        },
        {
            id: 'tarrant-county-college',
            name: 'Tarrant County College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Criminal Justice', 'Education'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 2970,
            gpaRequirement: 2.0,
            state: 'Texas'
        },
        {
            id: 'phoenix-college',
            name: 'Phoenix College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Computer Science', 'Criminal Justice'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 2580,
            gpaRequirement: 2.0,
            state: 'Arizona'
        },
        {
            id: 'community-college-of-denver',
            name: 'Community College of Denver',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Computer Science', 'Engineering'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 4257,
            gpaRequirement: 2.0,
            state: 'Colorado'
        },
        {
            id: 'seattle-central-college',
            name: 'Seattle Central College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Culinary Arts', 'Computer Science'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 4026,
            gpaRequirement: 2.0,
            state: 'Washington'
        },
        {
            id: 'portland-community-college',
            name: 'Portland Community College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Computer Science', 'Engineering'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 4590,
            gpaRequirement: 2.0,
            state: 'Oregon'
        },
        {
            id: 'montgomery-college',
            name: 'Montgomery College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Computer Science', 'Engineering'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 4356,
            gpaRequirement: 2.0,
            state: 'Maryland'
        },
        {
            id: 'brookdale-community-college',
            name: 'Brookdale Community College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Criminal Justice', 'Computer Science'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 4200,
            gpaRequirement: 2.0,
            state: 'New Jersey'
        },
        {
            id: 'lone-star-college',
            name: 'Lone Star College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Engineering', 'Computer Science'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 3390,
            gpaRequirement: 2.0,
            state: 'Texas'
        },
        {
            id: 'hillsborough-community-college',
            name: 'Hillsborough Community College',
            type: 'Public',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'Criminal Justice', 'Education'],
            acceptanceRate: 100.0,
            satRange: { min: 800, max: 1200 },
            tuition: 3131,
            gpaRequirement: 2.0,
            state: 'Florida'
        },

        // Art Schools (10 colleges)
        {
            id: 'rhode-island-school-of-design',
            name: 'Rhode Island School of Design',
            type: 'Private',
            topMajors: ['Fine Arts', 'Graphic Design', 'Industrial Design', 'Architecture', 'Illustration'],
            acceptanceRate: 19.0,
            satRange: { min: 1210, max: 1470 },
            tuition: 56435,
            gpaRequirement: 3.5,
            state: 'Rhode Island'
        },
        {
            id: 'parsons-school-of-design',
            name: 'Parsons School of Design',
            type: 'Private',
            topMajors: ['Fashion Design', 'Graphic Design', 'Fine Arts', 'Interior Design', 'Photography'],
            acceptanceRate: 35.0,
            satRange: { min: 1080, max: 1310 },
            tuition: 50910,
            gpaRequirement: 3.2,
            state: 'New York'
        },
        {
            id: 'art-institute-of-chicago',
            name: 'School of the Art Institute of Chicago',
            type: 'Private',
            topMajors: ['Fine Arts', 'Film', 'Fashion Design', 'Architecture', 'Art History'],
            acceptanceRate: 57.0,
            satRange: { min: 1050, max: 1280 },
            tuition: 51960,
            gpaRequirement: 3.0,
            state: 'Illinois'
        },
        {
            id: 'california-institute-of-the-arts',
            name: 'California Institute of the Arts',
            type: 'Private',
            topMajors: ['Fine Arts', 'Film', 'Music', 'Theater', 'Dance'],
            acceptanceRate: 24.0,
            satRange: { min: 1050, max: 1280 },
            tuition: 54146,
            gpaRequirement: 3.2,
            state: 'California'
        },
        {
            id: 'pratt-institute',
            name: 'Pratt Institute',
            type: 'Private',
            topMajors: ['Architecture', 'Fine Arts', 'Design', 'Fashion', 'Interior Design'],
            acceptanceRate: 50.0,
            satRange: { min: 1090, max: 1310 },
            tuition: 53814,
            gpaRequirement: 3.4,
            state: 'New York'
        },
        {
            id: 'savannah-college-of-art-and-design',
            name: 'Savannah College of Art and Design',
            type: 'Private',
            topMajors: ['Graphic Design', 'Fashion Design', 'Interior Design', 'Film', 'Fine Arts'],
            acceptanceRate: 69.0,
            satRange: { min: 1050, max: 1280 },
            tuition: 38340,
            gpaRequirement: 3.2,
            state: 'Georgia'
        },
        {
            id: 'otis-college-of-art-and-design',
            name: 'Otis College of Art and Design',
            type: 'Private',
            topMajors: ['Graphic Design', 'Fashion Design', 'Fine Arts', 'Digital Media', 'Toy Design'],
            acceptanceRate: 80.0,
            satRange: { min: 1000, max: 1240 },
            tuition: 47340,
            gpaRequirement: 3.0,
            state: 'California'
        },
        {
            id: 'maryland-institute-college-of-art',
            name: 'Maryland Institute College of Art',
            type: 'Private',
            topMajors: ['Fine Arts', 'Graphic Design', 'Illustration', 'Photography', 'Sculpture'],
            acceptanceRate: 56.0,
            satRange: { min: 1080, max: 1310 },
            tuition: 50306,
            gpaRequirement: 3.3,
            state: 'Maryland'
        },
        {
            id: 'art-center-college-of-design',
            name: 'Art Center College of Design',
            type: 'Private',
            topMajors: ['Transportation Design', 'Graphic Design', 'Product Design', 'Fine Arts', 'Film'],
            acceptanceRate: 80.0,
            satRange: { min: 1000, max: 1240 },
            tuition: 45930,
            gpaRequirement: 3.0,
            state: 'California'
        },
        {
            id: 'cooper-union',
            name: 'Cooper Union',
            type: 'Private',
            topMajors: ['Architecture', 'Fine Arts', 'Engineering', 'Graphic Design', 'Sculpture'],
            acceptanceRate: 13.0,
            satRange: { min: 1310, max: 1500 },
            tuition: 46700,
            gpaRequirement: 3.6,
            state: 'New York'
        },

        // Specialized Schools (7 colleges)
        {
            id: 'juilliard-school',
            name: 'The Juilliard School',
            type: 'Private',
            topMajors: ['Music', 'Dance', 'Drama', 'Performance', 'Composition'],
            acceptanceRate: 6.0,
            satRange: { min: 1100, max: 1350 },
            tuition: 51230,
            gpaRequirement: 3.0,
            state: 'New York'
        },
        {
            id: 'curtis-institute-of-music',
            name: 'Curtis Institute of Music',
            type: 'Private',
            topMajors: ['Music Performance', 'Composition', 'Conducting', 'Opera', 'Chamber Music'],
            acceptanceRate: 3.0,
            satRange: { min: 1000, max: 1300 },
            tuition: 0,
            gpaRequirement: 3.0,
            state: 'Pennsylvania'
        },
        {
            id: 'berklee-college-of-music',
            name: 'Berklee College of Music',
            type: 'Private',
            topMajors: ['Music Performance', 'Music Production', 'Songwriting', 'Music Business', 'Film Scoring'],
            acceptanceRate: 51.0,
            satRange: { min: 1080, max: 1310 },
            tuition: 47340,
            gpaRequirement: 3.0,
            state: 'Massachusetts'
        },
        {
            id: 'fashion-institute-of-technology',
            name: 'Fashion Institute of Technology',
            type: 'Public',
            topMajors: ['Fashion Design', 'Fashion Business Management', 'Advertising', 'Interior Design', 'Textile Development'],
            acceptanceRate: 53.0,
            satRange: { min: 1000, max: 1240 },
            tuition: 5090,
            gpaRequirement: 3.0,
            state: 'New York'
        },
        {
            id: 'culinary-institute-of-america',
            name: 'Culinary Institute of America',
            type: 'Private',
            topMajors: ['Culinary Arts', 'Baking and Pastry', 'Culinary Science', 'Business Management', 'Wine Studies'],
            acceptanceRate: 97.0,
            satRange: { min: 900, max: 1150 },
            tuition: 33390,
            gpaRequirement: 2.5,
            state: 'New York'
        },
        {
            id: 'naval-academy',
            name: 'United States Naval Academy',
            type: 'Public',
            topMajors: ['Engineering', 'Mathematics', 'Political Science', 'Economics', 'History'],
            acceptanceRate: 8.0,
            satRange: { min: 1240, max: 1460 },
            tuition: 0,
            gpaRequirement: 3.86,
            state: 'Maryland'
        },
        {
            id: 'air-force-academy',
            name: 'United States Air Force Academy',
            type: 'Public',
            topMajors: ['Engineering', 'Management', 'Political Science', 'Economics', 'Computer Science'],
            acceptanceRate: 11.0,
            satRange: { min: 1230, max: 1440 },
            tuition: 0,
            gpaRequirement: 3.87,
            state: 'Colorado'
        }
    ],

    searchFilters: {
        type: ['All', 'Public', 'Private'],
        acceptanceRate: ['All', 'Most Selective (< 10%)', 'Highly Selective (10-25%)', 'Selective (25-50%)', 'Moderately Selective (50-75%)', 'Less Selective (> 75%)'],
        tuition: ['All', 'Under $10,000', '$10,000-$30,000', '$30,000-$50,000', 'Over $50,000'],
        satRange: ['All', '800-1000', '1000-1200', '1200-1400', '1400-1600'],
        gpaRequirement: ['All', '2.0-2.5', '2.5-3.0', '3.0-3.5', '3.5-4.0', '4.0+'],
        majors: ['All', 'Business', 'Engineering', 'Liberal Arts', 'Computer Science', 'Psychology', 'Biology', 'Economics', 'Fine Arts', 'Health Sciences', 'Education'],
        state: ['All', 'Alabama', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'District of Columbia', 'Florida', 'Georgia', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Nebraska', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'Wisconsin']
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CollegeDatabaseData;
}