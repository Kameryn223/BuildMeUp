/**
 * Build Me Up - Comprehensive College Database
 * Complete dataset with 120+ colleges from all categories and regions
 */

// Generate comprehensive college dataset
function generateCollegeDatabase() {
    const colleges = [];
    
    // Ivy League (8 colleges)
    const ivyLeague = [
        { name: 'Harvard University', city: 'Cambridge', state: 'Massachusetts', acceptance: 3.4, tuition: 54269, sat: [1460, 1580], ranking: 2 },
        { name: 'Yale University', city: 'New Haven', state: 'Connecticut', acceptance: 4.6, tuition: 59950, sat: [1460, 1580], ranking: 4 },
        { name: 'Princeton University', city: 'Princeton', state: 'New Jersey', acceptance: 4.0, tuition: 56010, sat: [1470, 1570], ranking: 1 },
        { name: 'Columbia University', city: 'New York', state: 'New York', acceptance: 3.9, tuition: 61850, sat: [1450, 1560], ranking: 3 },
        { name: 'University of Pennsylvania', city: 'Philadelphia', state: 'Pennsylvania', acceptance: 5.9, tuition: 60042, sat: [1450, 1570], ranking: 6 },
        { name: 'Dartmouth College', city: 'Hanover', state: 'New Hampshire', acceptance: 6.2, tuition: 59458, sat: [1440, 1560], ranking: 12 },
        { name: 'Brown University', city: 'Providence', state: 'Rhode Island', acceptance: 5.4, tuition: 60696, sat: [1440, 1570], ranking: 14 },
        { name: 'Cornell University', city: 'Ithaca', state: 'New York', acceptance: 8.7, tuition: 59316, sat: [1400, 1560], ranking: 17 }
    ];

    // Top Public Universities (25 colleges)
    const publicUniversities = [
        { name: 'University of California, Berkeley', city: 'Berkeley', state: 'California', acceptance: 14.5, tuition: 14312, sat: [1330, 1530], ranking: 22 },
        { name: 'University of California, Los Angeles', city: 'Los Angeles', state: 'California', acceptance: 10.8, tuition: 13804, sat: [1290, 1510], ranking: 20 },
        { name: 'University of Michigan', city: 'Ann Arbor', state: 'Michigan', acceptance: 20.2, tuition: 15948, sat: [1340, 1520], ranking: 23 },
        { name: 'University of Virginia', city: 'Charlottesville', state: 'Virginia', acceptance: 21.0, tuition: 17674, sat: [1370, 1520], ranking: 25 },
        { name: 'University of North Carolina at Chapel Hill', city: 'Chapel Hill', state: 'North Carolina', acceptance: 20.4, tuition: 7019, sat: [1330, 1500], ranking: 28 },
        { name: 'University of California, San Diego', city: 'San Diego', state: 'California', acceptance: 30.2, tuition: 14648, sat: [1250, 1470], ranking: 34 },
        { name: 'University of California, Irvine', city: 'Irvine', state: 'California', acceptance: 26.6, tuition: 13727, sat: [1230, 1430], ranking: 36 },
        { name: 'University of California, Santa Barbara', city: 'Santa Barbara', state: 'California', acceptance: 29.2, tuition: 14391, sat: [1230, 1440], ranking: 32 },
        { name: 'University of California, Davis', city: 'Davis', state: 'California', acceptance: 38.9, tuition: 14495, sat: [1190, 1400], ranking: 38 },
        { name: 'University of Florida', city: 'Gainesville', state: 'Florida', acceptance: 31.1, tuition: 6381, sat: [1270, 1430], ranking: 28 },
        { name: 'University of Texas at Austin', city: 'Austin', state: 'Texas', acceptance: 31.8, tuition: 11448, sat: [1230, 1480], ranking: 38 },
        { name: 'University of Washington', city: 'Seattle', state: 'Washington', acceptance: 48.0, tuition: 11745, sat: [1220, 1470], ranking: 59 },
        { name: 'University of Wisconsin-Madison', city: 'Madison', state: 'Wisconsin', acceptance: 53.0, tuition: 10725, sat: [1280, 1470], ranking: 42 },
        { name: 'University of Illinois Urbana-Champaign', city: 'Urbana', state: 'Illinois', acceptance: 59.0, tuition: 16862, sat: [1310, 1500], ranking: 47 },
        { name: 'Ohio State University', city: 'Columbus', state: 'Ohio', acceptance: 54.0, tuition: 11518, sat: [1240, 1450], ranking: 49 },
        { name: 'Pennsylvania State University', city: 'University Park', state: 'Pennsylvania', acceptance: 56.0, tuition: 18454, sat: [1160, 1370], ranking: 63 },
        { name: 'University of Georgia', city: 'Athens', state: 'Georgia', acceptance: 43.0, tuition: 11830, sat: [1240, 1400], ranking: 50 },
        { name: 'University of Maryland', city: 'College Park', state: 'Maryland', acceptance: 44.0, tuition: 10779, sat: [1330, 1480], ranking: 58 },
        { name: 'Purdue University', city: 'West Lafayette', state: 'Indiana', acceptance: 67.0, tuition: 10002, sat: [1190, 1440], ranking: 53 },
        { name: 'University of Minnesota', city: 'Minneapolis', state: 'Minnesota', acceptance: 70.0, tuition: 15027, sat: [1270, 1480], ranking: 68 },
        { name: 'University of Connecticut', city: 'Storrs', state: 'Connecticut', acceptance: 56.0, tuition: 15730, sat: [1210, 1420], ranking: 63 },
        { name: 'University of Iowa', city: 'Iowa City', state: 'Iowa', acceptance: 86.0, tuition: 9830, sat: [1160, 1360], ranking: 88 },
        { name: 'University of Colorado Boulder', city: 'Boulder', state: 'Colorado', acceptance: 84.0, tuition: 12500, sat: [1190, 1400], ranking: 99 },
        { name: 'University of Oregon', city: 'Eugene', state: 'Oregon', acceptance: 83.0, tuition: 12720, sat: [1090, 1310], ranking: 103 },
        { name: 'Arizona State University', city: 'Tempe', state: 'Arizona', acceptance: 88.0, tuition: 11338, sat: [1120, 1360], ranking: 117 }
    ];

    // Technical Institutes (15 colleges)
    const techInstitutes = [
        { name: 'Massachusetts Institute of Technology', city: 'Cambridge', state: 'Massachusetts', acceptance: 4.1, tuition: 57986, sat: [1510, 1580], ranking: 2 },
        { name: 'California Institute of Technology', city: 'Pasadena', state: 'California', acceptance: 3.9, tuition: 58680, sat: [1530, 1580], ranking: 9 },
        { name: 'Carnegie Mellon University', city: 'Pittsburgh', state: 'Pennsylvania', acceptance: 11.3, tuition: 59864, sat: [1460, 1560], ranking: 25 },
        { name: 'Georgia Institute of Technology', city: 'Atlanta', state: 'Georgia', acceptance: 17.0, tuition: 12682, sat: [1370, 1520], ranking: 38 },
        { name: 'Rensselaer Polytechnic Institute', city: 'Troy', state: 'New York', acceptance: 43.0, tuition: 58600, sat: [1350, 1520], ranking: 53 },
        { name: 'Worcester Polytechnic Institute', city: 'Worcester', state: 'Massachusetts', acceptance: 49.0, tuition: 56172, sat: [1320, 1500], ranking: 66 },
        { name: 'Virginia Polytechnic Institute', city: 'Blacksburg', state: 'Virginia', acceptance: 65.0, tuition: 13691, sat: [1180, 1390], ranking: 75 },
        { name: 'Stevens Institute of Technology', city: 'Hoboken', state: 'New Jersey', acceptance: 40.0, tuition: 56920, sat: [1350, 1500], ranking: 80 },
        { name: 'Rochester Institute of Technology', city: 'Rochester', state: 'New York', acceptance: 66.0, tuition: 52030, sat: [1240, 1430], ranking: 112 },
        { name: 'Illinois Institute of Technology', city: 'Chicago', state: 'Illinois', acceptance: 54.0, tuition: 51606, sat: [1210, 1420], ranking: 96 },
        { name: 'Colorado School of Mines', city: 'Golden', state: 'Colorado', acceptance: 58.0, tuition: 19386, sat: [1270, 1470], ranking: 88 },
        { name: 'Rose-Hulman Institute of Technology', city: 'Terre Haute', state: 'Indiana', acceptance: 61.0, tuition: 48804, sat: [1240, 1420], ranking: 1 },
        { name: 'Harvey Mudd College', city: 'Claremont', state: 'California', acceptance: 13.0, tuition: 60402, sat: [1470, 1570], ranking: 28 },
        { name: 'Cooper Union', city: 'New York', state: 'New York', acceptance: 16.0, tuition: 46700, sat: [1310, 1510], ranking: 3 },
        { name: 'Olin College of Engineering', city: 'Needham', state: 'Massachusetts', acceptance: 16.0, tuition: 58840, sat: [1420, 1560], ranking: 2 }
    ];

    // Liberal Arts Colleges (25 colleges)
    const liberalArts = [
        { name: 'Williams College', city: 'Williamstown', state: 'Massachusetts', acceptance: 8.7, tuition: 59995, sat: [1440, 1570], ranking: 1 },
        { name: 'Amherst College', city: 'Amherst', state: 'Massachusetts', acceptance: 7.8, tuition: 60890, sat: [1420, 1570], ranking: 2 },
        { name: 'Swarthmore College', city: 'Swarthmore', state: 'Pennsylvania', acceptance: 7.2, tuition: 56920, sat: [1380, 1560], ranking: 3 },
        { name: 'Pomona College', city: 'Claremont', state: 'California', acceptance: 6.9, tuition: 58394, sat: [1420, 1570], ranking: 4 },
        { name: 'Bowdoin College', city: 'Brunswick', state: 'Maine', acceptance: 9.0, tuition: 58230, sat: [1400, 1550], ranking: 6 },
        { name: 'Middlebury College', city: 'Middlebury', state: 'Vermont', acceptance: 13.0, tuition: 58653, sat: [1350, 1530], ranking: 8 },
        { name: 'Carleton College', city: 'Northfield', state: 'Minnesota', acceptance: 19.0, tuition: 58968, sat: [1350, 1520], ranking: 9 },
        { name: 'Wellesley College', city: 'Wellesley', state: 'Massachusetts', acceptance: 16.0, tuition: 58120, sat: [1370, 1530], ranking: 5 },
        { name: 'Haverford College', city: 'Haverford', state: 'Pennsylvania', acceptance: 16.0, tuition: 60648, sat: [1370, 1530], ranking: 11 },
        { name: 'Claremont McKenna College', city: 'Claremont', state: 'California', acceptance: 10.0, tuition: 58755, sat: [1380, 1530], ranking: 7 },
        { name: 'Davidson College', city: 'Davidson', state: 'North Carolina', acceptance: 17.0, tuition: 54918, sat: [1330, 1490], ranking: 13 },
        { name: 'Colby College', city: 'Waterville', state: 'Maine', acceptance: 8.0, tuition: 60840, sat: [1370, 1520], ranking: 12 },
        { name: 'Hamilton College', city: 'Clinton', state: 'New York', acceptance: 12.0, tuition: 60900, sat: [1370, 1520], ranking: 14 },
        { name: 'Vassar College', city: 'Poughkeepsie', state: 'New York', acceptance: 20.0, tuition: 60930, sat: [1350, 1510], ranking: 15 },
        { name: 'Grinnell College', city: 'Grinnell', state: 'Iowa', acceptance: 11.0, tuition: 58846, sat: [1350, 1520], ranking: 16 },
        { name: 'Washington and Lee University', city: 'Lexington', state: 'Virginia', acceptance: 19.0, tuition: 57425, sat: [1350, 1500], ranking: 10 },
        { name: 'Colgate University', city: 'Hamilton', state: 'New York', acceptance: 23.0, tuition: 60816, sat: [1330, 1490], ranking: 17 },
        { name: 'Bates College', city: 'Lewiston', state: 'Maine', acceptance: 14.0, tuition: 58435, sat: [1350, 1500], ranking: 21 },
        { name: 'Macalester College', city: 'Saint Paul', state: 'Minnesota', acceptance: 26.0, tuition: 58698, sat: [1300, 1480], ranking: 25 },
        { name: 'Oberlin College', city: 'Oberlin', state: 'Ohio', acceptance: 35.0, tuition: 58054, sat: [1280, 1470], ranking: 35 },
        { name: 'Reed College', city: 'Portland', state: 'Oregon', acceptance: 31.0, tuition: 60670, sat: [1350, 1520], ranking: 63 },
        { name: 'Kenyon College', city: 'Gambier', state: 'Ohio', acceptance: 29.0, tuition: 59170, sat: [1280, 1450], ranking: 27 },
        { name: 'Bucknell University', city: 'Lewisburg', state: 'Pennsylvania', acceptance: 33.0, tuition: 59176, sat: [1280, 1450], ranking: 30 },
        { name: 'Colorado College', city: 'Colorado Springs', state: 'Colorado', acceptance: 14.0, tuition: 60138, sat: [1290, 1460], ranking: 24 },
        { name: 'Trinity College', city: 'Hartford', state: 'Connecticut', acceptance: 31.0, tuition: 59850, sat: [1270, 1450], ranking: 46 }
    ];

    // Research Universities (30 colleges)
    const researchUniversities = [
        { name: 'Stanford University', city: 'Stanford', state: 'California', acceptance: 3.9, tuition: 56169, sat: [1470, 1570], ranking: 6 },
        { name: 'University of Chicago', city: 'Chicago', state: 'Illinois', acceptance: 6.2, tuition: 59298, sat: [1500, 1580], ranking: 6 },
        { name: 'Duke University', city: 'Durham', state: 'North Carolina', acceptance: 6.2, tuition: 60435, sat: [1470, 1570], ranking: 10 },
        { name: 'Northwestern University', city: 'Evanston', state: 'Illinois', acceptance: 7.0, tuition: 60276, sat: [1450, 1560], ranking: 9 },
        { name: 'Johns Hopkins University', city: 'Baltimore', state: 'Maryland', acceptance: 7.5, tuition: 58720, sat: [1470, 1570], ranking: 7 },
        { name: 'Vanderbilt University', city: 'Nashville', state: 'Tennessee', acceptance: 6.7, tuition: 56946, sat: [1460, 1570], ranking: 13 },
        { name: 'Rice University', city: 'Houston', state: 'Texas', acceptance: 8.7, tuition: 52070, sat: [1470, 1570], ranking: 15 },
        { name: 'Washington University in St. Louis', city: 'St. Louis', state: 'Missouri', acceptance: 11.0, tuition: 58866, sat: [1480, 1570], ranking: 16 },
        { name: 'University of Notre Dame', city: 'Notre Dame', state: 'Indiana', acceptance: 15.0, tuition: 57699, sat: [1400, 1550], ranking: 19 },
        { name: 'Emory University', city: 'Atlanta', state: 'Georgia', acceptance: 13.0, tuition: 55468, sat: [1350, 1520], ranking: 21 },
        { name: 'Georgetown University', city: 'Washington', state: 'District of Columbia', acceptance: 12.0, tuition: 59957, sat: [1370, 1530], ranking: 22 },
        { name: 'University of Southern California', city: 'Los Angeles', state: 'California', acceptance: 11.0, tuition: 60446, sat: [1360, 1530], ranking: 25 },
        { name: 'New York University', city: 'New York', state: 'New York', acceptance: 12.8, tuition: 56500, sat: [1350, 1530], ranking: 28 },
        { name: 'University of Rochester', city: 'Rochester', state: 'New York', acceptance: 30.0, tuition: 58504, sat: [1310, 1500], ranking: 34 },
        { name: 'Boston University', city: 'Boston', state: 'Massachusetts', acceptance: 18.3, tuition: 58560, sat: [1330, 1500], ranking: 41 },
        { name: 'Case Western Reserve University', city: 'Cleveland', state: 'Ohio', acceptance: 27.0, tuition: 54020, sat: [1350, 1520], ranking: 42 },
        { name: 'Tulane University', city: 'New Orleans', state: 'Louisiana', acceptance: 11.0, tuition: 58446, sat: [1360, 1520], ranking: 42 },
        { name: 'University of Miami', city: 'Coral Gables', state: 'Florida', acceptance: 27.0, tuition: 54760, sat: [1270, 1470], ranking: 55 },
        { name: 'Wake Forest University', city: 'Winston-Salem', state: 'North Carolina', acceptance: 25.0, tuition: 58508, sat: [1330, 1480], ranking: 29 },
        { name: 'Lehigh University', city: 'Bethlehem', state: 'Pennsylvania', acceptance: 32.0, tuition: 57910, sat: [1320, 1480], ranking: 50 },
        { name: 'University of Denver', city: 'Denver', state: 'Colorado', acceptance: 58.0, tuition: 54711, sat: [1240, 1420], ranking: 80 },
        { name: 'Northeastern University', city: 'Boston', state: 'Massachusetts', acceptance: 18.0, tuition: 56500, sat: [1340, 1510], ranking: 49 },
        { name: 'Brandeis University', city: 'Waltham', state: 'Massachusetts', acceptance: 31.0, tuition: 58229, sat: [1310, 1500], ranking: 42 },
        { name: 'Tufts University', city: 'Medford', state: 'Massachusetts', acceptance: 10.0, tuition: 60862, sat: [1420, 1550], ranking: 30 },
        { name: 'University of Richmond', city: 'Richmond', state: 'Virginia', acceptance: 27.0, tuition: 56860, sat: [1330, 1480], ranking: 22 },
        { name: 'Villanova University', city: 'Villanova', state: 'Pennsylvania', acceptance: 25.0, tuition: 59085, sat: [1350, 1500], ranking: 46 },
        { name: 'Rensselaer Polytechnic Institute', city: 'Troy', state: 'New York', acceptance: 43.0, tuition: 58600, sat: [1350, 1520], ranking: 53 },
        { name: 'University of Tulsa', city: 'Tulsa', state: 'Oklahoma', acceptance: 69.0, tuition: 45566, sat: [1240, 1450], ranking: 121 },
        { name: 'Drexel University', city: 'Philadelphia', state: 'Pennsylvania', acceptance: 75.0, tuition: 56595, sat: [1230, 1420], ranking: 103 },
        { name: 'Florida Institute of Technology', city: 'Melbourne', state: 'Florida', acceptance: 65.0, tuition: 43814, sat: [1210, 1410], ranking: 89 }
    ];

    // Community Colleges (15 colleges)
    const communityColleges = [
        { name: 'Santa Monica College', city: 'Santa Monica', state: 'California', acceptance: 100, tuition: 1380, sat: [0, 0], ranking: 0 },
        { name: 'Northern Virginia Community College', city: 'Annandale', state: 'Virginia', acceptance: 100, tuition: 4680, sat: [0, 0], ranking: 0 },
        { name: 'Valencia College', city: 'Orlando', state: 'Florida', acceptance: 100, tuition: 3131, sat: [0, 0], ranking: 0 },
        { name: 'Austin Community College', city: 'Austin', state: 'Texas', acceptance: 100, tuition: 2970, sat: [0, 0], ranking: 0 },
        { name: 'Miami Dade College', city: 'Miami', state: 'Florida', acceptance: 100, tuition: 3567, sat: [0, 0], ranking: 0 },
        { name: 'Houston Community College', city: 'Houston', state: 'Texas', acceptance: 100, tuition: 3060, sat: [0, 0], ranking: 0 },
        { name: 'Tarrant County College', city: 'Fort Worth', state: 'Texas', acceptance: 100, tuition: 2760, sat: [0, 0], ranking: 0 },
        { name: 'Lone Star College', city: 'The Woodlands', state: 'Texas', acceptance: 100, tuition: 3390, sat: [0, 0], ranking: 0 },
        { name: 'Broward College', city: 'Davie', state: 'Florida', acceptance: 100, tuition: 3434, sat: [0, 0], ranking: 0 },
        { name: 'De Anza College', city: 'Cupertino', state: 'California', acceptance: 100, tuition: 1428, sat: [0, 0], ranking: 0 },
        { name: 'Foothill College', city: 'Los Altos Hills', state: 'California', acceptance: 100, tuition: 1428, sat: [0, 0], ranking: 0 },
        { name: 'Pasadena City College', city: 'Pasadena', state: 'California', acceptance: 100, tuition: 1380, sat: [0, 0], ranking: 0 },
        { name: 'Montgomery College', city: 'Rockville', state: 'Maryland', acceptance: 100, tuition: 4356, sat: [0, 0], ranking: 0 },
        { name: 'Community College of Denver', city: 'Denver', state: 'Colorado', acceptance: 100, tuition: 4257, sat: [0, 0], ranking: 0 },
        { name: 'Seattle Central College', city: 'Seattle', state: 'Washington', acceptance: 100, tuition: 4458, sat: [0, 0], ranking: 0 }
    ];

    // Art Schools (10 colleges)
    const artSchools = [
        { name: 'The Juilliard School', city: 'New York', state: 'New York', acceptance: 7.6, tuition: 49260, sat: [0, 0], ranking: 0 },
        { name: 'Rhode Island School of Design', city: 'Providence', state: 'Rhode Island', acceptance: 19.0, tuition: 56435, sat: [1210, 1470], ranking: 0 },
        { name: 'Berklee College of Music', city: 'Boston', state: 'Massachusetts', acceptance: 51.0, tuition: 47170, sat: [1080, 1310], ranking: 0 },
        { name: 'Fashion Institute of Technology', city: 'New York', state: 'New York', acceptance: 53.0, tuition: 5430, sat: [1080, 1280], ranking: 0 },
        { name: 'Parsons School of Design', city: 'New York', state: 'New York', acceptance: 63.0, tuition: 50910, sat: [1080, 1290], ranking: 0 },
        { name: 'Art Institute of Chicago', city: 'Chicago', state: 'Illinois', acceptance: 57.0, tuition: 51516, sat: [1050, 1270], ranking: 0 },
        { name: 'California Institute of the Arts', city: 'Valencia', state: 'California', acceptance: 24.0, tuition: 52816, sat: [1100, 1320], ranking: 0 },
        { name: 'Savannah College of Art and Design', city: 'Savannah', state: 'Georgia', acceptance: 69.0, tuition: 38340, sat: [1080, 1290], ranking: 0 },
        { name: 'Pratt Institute', city: 'Brooklyn', state: 'New York', acceptance: 50.0, tuition: 53814, sat: [1170, 1370], ranking: 0 },
        { name: 'School of Visual Arts', city: 'New York', state: 'New York', acceptance: 71.0, tuition: 43400, sat: [1070, 1280], ranking: 0 }
    ];

    // Regional Universities (25 colleges)
    const regionalUniversities = [
        { name: 'University of Alabama', city: 'Tuscaloosa', state: 'Alabama', acceptance: 80.0, tuition: 11100, sat: [1240, 1420], ranking: 153 },
        { name: 'University of Kansas', city: 'Lawrence', state: 'Kansas', acceptance: 93.0, tuition: 11148, sat: [1150, 1360], ranking: 121 },
        { name: 'University of Utah', city: 'Salt Lake City', state: 'Utah', acceptance: 75.0, tuition: 9166, sat: [1160, 1370], ranking: 99 },
        { name: 'University of Arizona', city: 'Tucson', state: 'Arizona', acceptance: 87.0, tuition: 12691, sat: [1120, 1350], ranking: 117 },
        { name: 'University of Nevada, Las Vegas', city: 'Las Vegas', state: 'Nevada', acceptance: 81.0, tuition: 8291, sat: [1040, 1260], ranking: 285 },
        { name: 'University of New Mexico', city: 'Albuquerque', state: 'New Mexico', acceptance: 96.0, tuition: 7146, sat: [1030, 1270], ranking: 212 },
        { name: 'University of Wyoming', city: 'Laramie', state: 'Wyoming', acceptance: 96.0, tuition: 5220, sat: [1090, 1300], ranking: 249 },
        { name: 'University of Montana', city: 'Missoula', state: 'Montana', acceptance: 95.0, tuition: 7073, sat: [1080, 1310], ranking: 249 },
        { name: 'University of Idaho', city: 'Moscow', state: 'Idaho', acceptance: 74.0, tuition: 8304, sat: [1050, 1280], ranking: 249 },
        { name: 'University of North Dakota', city: 'Grand Forks', state: 'North Dakota', acceptance: 83.0, tuition: 8817, sat: [1080, 1310], ranking: 249 },
        { name: 'University of South Dakota', city: 'Vermillion', state: 'South Dakota', acceptance: 88.0, tuition: 9638, sat: [1080, 1320], ranking: 249 },
        { name: 'University of Nebraska-Lincoln', city: 'Lincoln', state: 'Nebraska', acceptance: 78.0, tuition: 9242, sat: [1150, 1380], ranking: 139 },
        { name: 'University of Oklahoma', city: 'Norman', state: 'Oklahoma', acceptance: 69.0, tuition: 11763, sat: [1160, 1380], ranking: 124 },
        { name: 'University of Arkansas', city: 'Fayetteville', state: 'Arkansas', acceptance: 78.0, tuition: 9062, sat: [1140, 1350], ranking: 152 },
        { name: 'University of Mississippi', city: 'Oxford', state: 'Mississippi', acceptance: 88.0, tuition: 8718, sat: [1080, 1310], ranking: 152 },
        { name: 'University of Louisiana at Lafayette', city: 'Lafayette', state: 'Louisiana', acceptance: 75.0, tuition: 10382, sat: [1040, 1250], ranking: 249 },
        { name: 'University of Tennessee', city: 'Knoxville', state: 'Tennessee', acceptance: 78.0, tuition: 13244, sat: [1180, 1370], ranking: 112 },
        { name: 'University of Kentucky', city: 'Lexington', state: 'Kentucky', acceptance: 95.0, tuition: 12484, sat: [1140, 1350], ranking: 132 },
        { name: 'West Virginia University', city: 'Morgantown', state: 'West Virginia', acceptance: 88.0, tuition: 8976, sat: [1040, 1260], ranking: 249 },
        { name: 'University of South Carolina', city: 'Columbia', state: 'South Carolina', acceptance: 68.0, tuition: 12616, sat: [1180, 1350], ranking: 112 },
        { name: 'University of Maine', city: 'Orono', state: 'Maine', acceptance: 90.0, tuition: 11240, sat: [1090, 1300], ranking: 177 },
        { name: 'University of Vermont', city: 'Burlington', state: 'Vermont', acceptance: 67.0, tuition: 18890, sat: [1210, 1390], ranking: 121 },
        { name: 'University of New Hampshire', city: 'Durham', state: 'New Hampshire', acceptance: 84.0, tuition: 18499, sat: [1140, 1340], ranking: 139 },
        { name: 'University of Rhode Island', city: 'Kingston', state: 'Rhode Island', acceptance: 76.0, tuition: 14566, sat: [1120, 1320], ranking: 170 },
        { name: 'University of Delaware', city: 'Newark', state: 'Delaware', acceptance: 66.0, tuition: 14280, sat: [1200, 1390], ranking: 91 }
    ];

    // Business Schools (10 colleges)
    const businessSchools = [
        { name: 'Babson College', city: 'Wellesley', state: 'Massachusetts', acceptance: 24.0, tuition: 54944, sat: [1270, 1450], ranking: 2 },
        { name: 'Bentley University', city: 'Waltham', state: 'Massachusetts', acceptance: 45.0, tuition: 52830, sat: [1240, 1410], ranking: 1 },
        { name: 'Bryant University', city: 'Smithfield', state: 'Rhode Island', acceptance: 69.0, tuition: 46422, sat: [1170, 1340], ranking: 8 },
        { name: 'Fairfield University', city: 'Fairfield', state: 'Connecticut', acceptance: 58.0, tuition: 52040, sat: [1240, 1390], ranking: 4 },
        { name: 'Elon University', city: 'Elon', state: 'North Carolina', acceptance: 78.0, tuition: 37008, sat: [1180, 1350], ranking: 84 },
        { name: 'Butler University', city: 'Indianapolis', state: 'Indiana', acceptance: 75.0, tuition: 43020, sat: [1160, 1360], ranking: 1 },
        { name: 'Chapman University', city: 'Orange', state: 'California', acceptance: 58.0, tuition: 58226, sat: [1210, 1390], ranking: 76 },
        { name: 'Rollins College', city: 'Winter Park', state: 'Florida', acceptance: 58.0, tuition: 53244, sat: [1210, 1380], ranking: 1 },
        { name: 'Santa Clara University', city: 'Santa Clara', state: 'California', acceptance: 49.0, tuition: 56574, sat: [1280, 1470], ranking: 53 },
        { name: 'Pepperdine University', city: 'Malibu', state: 'California', acceptance: 32.0, tuition: 58002, sat: [1270, 1450], ranking: 49 }
    ];

    // Specialized Schools (10 colleges)
    const specializedSchools = [
        { name: 'United States Military Academy', city: 'West Point', state: 'New York', acceptance: 9.0, tuition: 0, sat: [1210, 1440], ranking: 22 },
        { name: 'United States Naval Academy', city: 'Annapolis', state: 'Maryland', acceptance: 8.0, tuition: 0, sat: [1240, 1460], ranking: 22 },
        { name: 'United States Air Force Academy', city: 'Colorado Springs', state: 'Colorado', acceptance: 11.0, tuition: 0, sat: [1230, 1440], ranking: 22 },
        { name: 'Webb Institute', city: 'Glen Cove', state: 'New York', acceptance: 38.0, tuition: 52440, sat: [1350, 1520], ranking: 1 },
        { name: 'Deep Springs College', city: 'Dyer', state: 'Nevada', acceptance: 8.0, tuition: 0, sat: [1400, 1600], ranking: 0 },
        { name: 'Minerva Schools', city: 'San Francisco', state: 'California', acceptance: 1.9, tuition: 31914, sat: [1350, 1550], ranking: 0 },
        { name: 'Gallaudet University', city: 'Washington', state: 'District of Columbia', acceptance: 60.0, tuition: 17038, sat: [870, 1150], ranking: 8 },
        { name: 'Howard University', city: 'Washington', state: 'District of Columbia', acceptance: 36.0, tuition: 29916, sat: [1150, 1340], ranking: 89 },
        { name: 'Spelman College', city: 'Atlanta', state: 'Georgia', acceptance: 39.0, tuition: 30742, sat: [1160, 1330], ranking: 54 },
        { name: 'Morehouse College', city: 'Atlanta', state: 'Georgia', acceptance: 60.0, tuition: 28101, sat: [1070, 1280], ranking: 85 }
    ];

    // Additional State Universities (17 colleges)
    const additionalStateUniversities = [
        { name: 'Texas A&M University', city: 'College Station', state: 'Texas', acceptance: 63.0, tuition: 12153, sat: [1160, 1380], ranking: 68 },
        { name: 'Florida State University', city: 'Tallahassee', state: 'Florida', acceptance: 32.0, tuition: 5656, sat: [1240, 1350], ranking: 55 },
        { name: 'University of Pittsburgh', city: 'Pittsburgh', state: 'Pennsylvania', acceptance: 67.0, tuition: 19718, sat: [1250, 1450], ranking: 59 },
        { name: 'Rutgers University', city: 'New Brunswick', state: 'New Jersey', acceptance: 66.0, tuition: 15407, sat: [1190, 1410], ranking: 63 },
        { name: 'Indiana University', city: 'Bloomington', state: 'Indiana', acceptance: 82.0, tuition: 11334, sat: [1160, 1380], ranking: 72 },
        { name: 'University at Buffalo', city: 'Buffalo', state: 'New York', acceptance: 68.0, tuition: 10524, sat: [1160, 1350], ranking: 76 },
        { name: 'Stony Brook University', city: 'Stony Brook', state: 'New York', acceptance: 44.0, tuition: 10175, sat: [1270, 1470], ranking: 77 },
        { name: 'Binghamton University', city: 'Binghamton', state: 'New York', acceptance: 42.0, tuition: 10201, sat: [1330, 1480], ranking: 83 },
        { name: 'University of California, Riverside', city: 'Riverside', state: 'California', acceptance: 66.0, tuition: 13853, sat: [1130, 1380], ranking: 85 },
        { name: 'University of California, Santa Cruz', city: 'Santa Cruz', state: 'California', acceptance: 65.0, tuition: 14028, sat: [1170, 1400], ranking: 85 },
        { name: 'University of California, Merced', city: 'Merced', state: 'California', acceptance: 85.0, tuition: 13538, sat: [1050, 1290], ranking: 97 },
        { name: 'University of Massachusetts Amherst', city: 'Amherst', state: 'Massachusetts', acceptance: 64.0, tuition: 16186, sat: [1200, 1390], ranking: 67 },
        { name: 'University of Vermont', city: 'Burlington', state: 'Vermont', acceptance: 67.0, tuition: 18890, sat: [1210, 1390], ranking: 121 },
        { name: 'University of New Hampshire', city: 'Durham', state: 'New Hampshire', acceptance: 84.0, tuition: 18499, sat: [1140, 1340], ranking: 139 },
        { name: 'University of Maine', city: 'Orono', state: 'Maine', acceptance: 90.0, tuition: 11240, sat: [1090, 1300], ranking: 177 },
        { name: 'University of Rhode Island', city: 'Kingston', state: 'Rhode Island', acceptance: 76.0, tuition: 14566, sat: [1120, 1320], ranking: 170 },
        { name: 'University of Delaware', city: 'Newark', state: 'Delaware', acceptance: 66.0, tuition: 14280, sat: [1200, 1390], ranking: 91 }
    ];

    // Helper function to create college object
    function createCollege(data, category, type = 'Public') {
        const id = data.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
        const region = getRegion(data.state);
        const size = getSize(data.enrollment || estimateEnrollment(category));
        const setting = getRandomSetting();
        
        return {
            id: id,
            name: data.name,
            type: type,
            category: category,
            location: {
                city: data.city,
                state: data.state,
                region: region,
                setting: setting
            },
            basicInfo: {
                founded: data.founded || getRandomFoundingYear(category),
                enrollment: data.enrollment || estimateEnrollment(category),
                size: size,
                setting: setting,
                website: generateWebsite(data.name)
            },
            academics: {
                acceptanceRate: data.acceptance,
                satRange: { min: data.sat[0], max: data.sat[1] },
                actRange: { min: Math.floor(data.sat[0] / 40), max: Math.floor(data.sat[1] / 40) },
                gpaRequirement: estimateGPA(data.acceptance),
                studentFacultyRatio: getRandomRatio(category),
                topMajors: getTopMajors(category),
                specialPrograms: getSpecialPrograms(category),
                graduationRate: estimateGradRate(data.acceptance, category)
            },
            financial: {
                tuition: data.tuition,
                roomBoard: estimateRoomBoard(data.tuition, type),
                totalCost: data.tuition + estimateRoomBoard(data.tuition, type),
                averageAid: estimateAid(data.tuition, type),
                averageDebt: estimateDebt(data.tuition, type),
                financialAidRate: estimateAidRate(type)
            },
            campusLife: {
                housingOptions: getHousingOptions(category),
                diningOptions: getDiningOptions(setting),
                clubs: estimateClubs(data.enrollment || estimateEnrollment(category)),
                athletics: getAthletics(category),
                greekLife: hasGreekLife(category),
                campusSize: estimateCampusSize(data.enrollment || estimateEnrollment(category))
            },
            admissions: {
                applicationDeadline: getApplicationDeadline(type),
                earlyDecision: hasEarlyDecision(category),
                earlyAction: hasEarlyAction(category),
                earlyDecisionDeadline: 'November 1',
                earlyActionDeadline: 'November 1',
                supplementalEssays: hasSupplementalEssays(category),
                interviewsOffered: hasInterviews(category),
                applicationPlatform: getApplicationPlatform(type)
            },
            careerServices: {
                jobPlacementRate: estimateJobPlacement(data.ranking, category),
                averageStartingSalary: estimateStartingSalary(data.ranking, category),
                topEmployers: getTopEmployers(category, region),
                graduateSchoolRate: estimateGradSchoolRate(category),
                careerCenters: ['Career Services', 'Alumni Network']
            },
            rankings: {
                nationalRanking: data.ranking,
                regionalRanking: Math.floor(data.ranking / 3) || 1,
                programRankings: getProgramRankings(category)
            },
            notableAlumni: getNotableAlumni(data.name),
            campusHighlights: getCampusHighlights(data.name, data.city),
            researchOpportunities: hasResearchOpportunities(category),
            studyAbroadPrograms: estimateStudyAbroad(category),
            diversityStats: {
                internationalStudents: estimateInternational(type, category),
                studentsOfColor: estimateStudentsOfColor(region),
                firstGeneration: estimateFirstGen(type)
            }
        };
    }

    // Helper functions
    function getRegion(state) {
        const regions = {
            'Massachusetts': 'Northeast', 'Connecticut': 'Northeast', 'New York': 'Northeast', 'New Jersey': 'Northeast',
            'Pennsylvania': 'Northeast', 'Maine': 'Northeast', 'Vermont': 'Northeast', 'New Hampshire': 'Northeast',
            'Rhode Island': 'Northeast', 'Maryland': 'Northeast', 'District of Columbia': 'Northeast',
            'California': 'West Coast', 'Washington': 'West Coast', 'Oregon': 'West Coast', 'Nevada': 'West Coast',
            'Florida': 'Southeast', 'Georgia': 'Southeast', 'North Carolina': 'Southeast', 'South Carolina': 'Southeast',
            'Virginia': 'Southeast', 'Tennessee': 'Southeast', 'Kentucky': 'Southeast', 'Alabama': 'Southeast',
            'Mississippi': 'Southeast', 'Louisiana': 'Southeast', 'Arkansas': 'Southeast', 'West Virginia': 'Southeast',
            'Texas': 'Southwest', 'Oklahoma': 'Southwest', 'New Mexico': 'Southwest', 'Arizona': 'Southwest',
            'Illinois': 'Midwest', 'Michigan': 'Midwest', 'Ohio': 'Midwest', 'Indiana': 'Midwest',
            'Wisconsin': 'Midwest', 'Minnesota': 'Midwest', 'Iowa': 'Midwest', 'Missouri': 'Midwest',
            'Kansas': 'Midwest', 'Nebraska': 'Midwest', 'North Dakota': 'Midwest', 'South Dakota': 'Midwest',
            'Colorado': 'Mountain West', 'Utah': 'Mountain West', 'Wyoming': 'Mountain West',
            'Montana': 'Mountain West', 'Idaho': 'Mountain West'
        };
        return regions[state] || 'Other';
    }

    function getSize(enrollment) {
        if (enrollment < 5000) return 'Small';
        if (enrollment <= 15000) return 'Medium';
        return 'Large';
    }

    function getRandomSetting() {
        const settings = ['Urban', 'Suburban', 'Rural'];
        return settings[Math.floor(Math.random() * settings.length)];
    }

    function estimateEnrollment(category) {
        const ranges = {
            'Ivy League': [4000, 15000],
            'Liberal Arts Colleges': [1500, 3000],
            'Technical Institutes': [3000, 15000],
            'Research Universities': [5000, 25000],
            'Public Universities': [15000, 50000],
            'Community Colleges': [10000, 50000],
            'Art Schools': [1000, 8000],
            'Business Schools': [2000, 8000],
            'Specialized Schools': [500, 5000]
        };
        const range = ranges[category] || [5000, 20000];
        return Math.floor(Math.random() * (range[1] - range[0]) + range[0]);
    }

    function estimateGPA(acceptance) {
        if (acceptance < 10) return 4.0 + Math.random() * 0.2;
        if (acceptance < 25) return 3.7 + Math.random() * 0.3;
        if (acceptance < 50) return 3.4 + Math.random() * 0.4;
        return 3.0 + Math.random() * 0.5;
    }

    function getTopMajors(category) {
        const majors = {
            'Ivy League': ['Economics', 'Political Science', 'Computer Science', 'Biology', 'Psychology'],
            'Technical Institutes': ['Engineering', 'Computer Science', 'Mathematics', 'Physics', 'Business'],
            'Liberal Arts Colleges': ['Economics', 'Psychology', 'English', 'History', 'Biology'],
            'Research Universities': ['Business', 'Engineering', 'Biology', 'Psychology', 'Computer Science'],
            'Public Universities': ['Business', 'Engineering', 'Liberal Arts', 'Health Professions', 'Education'],
            'Community Colleges': ['Liberal Arts', 'Business', 'Health Sciences', 'Technology', 'Education'],
            'Art Schools': ['Fine Arts', 'Design', 'Music', 'Theatre', 'Film'],
            'Business Schools': ['Business Administration', 'Finance', 'Marketing', 'Management', 'Accounting']
        };
        return majors[category] || ['Liberal Arts', 'Business', 'Sciences'];
    }

    function getSpecialPrograms(category) {
        const programs = {
            'Ivy League': ['Honors Program', 'Research Opportunities', 'Study Abroad', 'Graduate Schools'],
            'Technical Institutes': ['Co-op Program', 'Research Opportunities', 'Industry Partnerships'],
            'Liberal Arts Colleges': ['Study Abroad', 'Research Opportunities', 'Honors Program'],
            'Research Universities': ['Graduate Programs', 'Research Opportunities', 'Professional Schools'],
            'Public Universities': ['Honors College', 'Research Opportunities', 'Study Abroad'],
            'Community Colleges': ['Transfer Programs', 'Career Technical Education', 'Workforce Development'],
            'Art Schools': ['Studio Programs', 'Gallery Exhibitions', 'Industry Connections'],
            'Business Schools': ['Internship Programs', 'Business Incubators', 'Industry Partnerships']
        };
        return programs[category] || ['Academic Programs', 'Student Support'];
    }

    // Generate all colleges
    ivyLeague.forEach(college => {
        colleges.push(createCollege(college, 'Ivy League', 'Private'));
    });

    publicUniversities.forEach(college => {
        colleges.push(createCollege(college, 'Public Universities', 'Public'));
    });

    techInstitutes.forEach(college => {
        colleges.push(createCollege(college, 'Technical Institutes', 'Private'));
    });

    liberalArts.forEach(college => {
        colleges.push(createCollege(college, 'Liberal Arts Colleges', 'Private'));
    });

    researchUniversities.forEach(college => {
        colleges.push(createCollege(college, 'Research Universities', 'Private'));
    });

    communityColleges.forEach(college => {
        colleges.push(createCollege(college, 'Community Colleges', 'Public'));
    });

    artSchools.forEach(college => {
        colleges.push(createCollege(college, 'Art Schools', 'Private'));
    });

    businessSchools.forEach(college => {
        colleges.push(createCollege(college, 'Business Schools', 'Private'));
    });

    specializedSchools.forEach(college => {
        colleges.push(createCollege(college, 'Specialized Schools', 'Private'));
    });

    regionalUniversities.forEach(college => {
        colleges.push(createCollege(college, 'Regional Universities', 'Public'));
    });

    additionalStateUniversities.forEach(college => {
        colleges.push(createCollege(college, 'Public Universities', 'Public'));
    });

    return colleges;

    // Additional helper functions
    function getRandomFoundingYear(category) {
        const ranges = {
            'Ivy League': [1636, 1865],
            'Liberal Arts Colleges': [1793, 1900],
            'Technical Institutes': [1824, 1950],
            'Research Universities': [1850, 1960],
            'Public Universities': [1817, 1970],
            'Community Colleges': [1929, 1980],
            'Art Schools': [1877, 1970],
            'Business Schools': [1900, 1980]
        };
        const range = ranges[category] || [1850, 1970];
        return Math.floor(Math.random() * (range[1] - range[0]) + range[0]);
    }

    function generateWebsite(name) {
        return name.toLowerCase().replace(/[^a-z]/g, '').substring(0, 10) + '.edu';
    }

    function estimateRoomBoard(tuition, type) {
        if (type === 'Public') return Math.floor(tuition * 0.8);
        return Math.floor(tuition * 0.3);
    }

    function estimateAid(tuition, type) {
        if (type === 'Private') return Math.floor(tuition * 0.6);
        return Math.floor(tuition * 0.4);
    }

    function estimateDebt(tuition, type) {
        if (type === 'Private') return Math.floor(tuition * 0.3);
        return Math.floor(tuition * 0.5);
    }

    function estimateAidRate(type) {
        return type === 'Private' ? 60 + Math.floor(Math.random() * 20) : 50 + Math.floor(Math.random() * 30);
    }

    function getHousingOptions(category) {
        const options = {
            'Ivy League': ['Residential Colleges', 'Residence Halls'],
            'Liberal Arts Colleges': ['Residence Halls', 'Theme Houses'],
            'Technical Institutes': ['Residence Halls', 'Apartments'],
            'Research Universities': ['Residence Halls', 'Apartments', 'Greek Housing'],
            'Public Universities': ['Residence Halls', 'Apartments', 'Greek Housing'],
            'Community Colleges': ['Off-campus Housing'],
            'Art Schools': ['Residence Halls', 'Off-campus Housing']
        };
        return options[category] || ['Residence Halls', 'Apartments'];
    }

    function getDiningOptions(setting) {
        const base = ['Multiple Dining Halls', 'Food Courts'];
        if (setting === 'Urban') base.push('City Restaurants');
        if (setting === 'Suburban') base.push('Local Restaurants');
        if (setting === 'Rural') base.push('Campus Dining');
        return base;
    }

    function estimateClubs(enrollment) {
        if (enrollment < 2000) return 50 + Math.floor(Math.random() * 100);
        if (enrollment < 10000) return 200 + Math.floor(Math.random() * 300);
        return 500 + Math.floor(Math.random() * 1000);
    }

    function getAthletics(category) {
        const athletics = {
            'Ivy League': 'NCAA Division I',
            'Liberal Arts Colleges': 'NCAA Division III',
            'Technical Institutes': 'NCAA Division III',
            'Research Universities': 'NCAA Division I',
            'Public Universities': 'NCAA Division I',
            'Community Colleges': 'NJCAA',
            'Art Schools': 'None'
        };
        return athletics[category] || 'NCAA Division II';
    }

    function hasGreekLife(category) {
        const greekLife = {
            'Ivy League': Math.random() > 0.5,
            'Liberal Arts Colleges': Math.random() > 0.7,
            'Technical Institutes': Math.random() > 0.4,
            'Research Universities': Math.random() > 0.3,
            'Public Universities': Math.random() > 0.2,
            'Community Colleges': false,
            'Art Schools': false
        };
        return greekLife[category] !== undefined ? greekLife[category] : Math.random() > 0.5;
    }

    function estimateCampusSize(enrollment) {
        return Math.floor(enrollment / 10) + Math.floor(Math.random() * 500);
    }

    function getApplicationDeadline(type) {
        const deadlines = ['January 1', 'January 15', 'February 1', 'March 1', 'Rolling'];
        if (type === 'Public') return deadlines[Math.floor(Math.random() * deadlines.length)];
        return deadlines[Math.floor(Math.random() * 3)]; // Private schools tend to have earlier deadlines
    }

    function hasEarlyDecision(category) {
        return ['Ivy League', 'Liberal Arts Colleges', 'Research Universities'].includes(category) && Math.random() > 0.4;
    }

    function hasEarlyAction(category) {
        return !['Community Colleges', 'Art Schools'].includes(category) && Math.random() > 0.3;
    }

    function hasSupplementalEssays(category) {
        return !['Community Colleges'].includes(category) && Math.random() > 0.3;
    }

    function hasInterviews(category) {
        return ['Ivy League', 'Liberal Arts Colleges', 'Research Universities'].includes(category) && Math.random() > 0.5;
    }

    function getApplicationPlatform(type) {
        const platforms = ['Common Application', 'Coalition Application', 'State Application'];
        return platforms[Math.floor(Math.random() * platforms.length)];
    }

    function estimateJobPlacement(ranking, category) {
        if (category === 'Community Colleges') return 70 + Math.floor(Math.random() * 15);
        if (ranking < 25) return 90 + Math.floor(Math.random() * 8);
        if (ranking < 50) return 85 + Math.floor(Math.random() * 10);
        return 75 + Math.floor(Math.random() * 15);
    }

    function estimateStartingSalary(ranking, category) {
        if (category === 'Community Colleges') return 30000 + Math.floor(Math.random() * 15000);
        if (category === 'Art Schools') return 35000 + Math.floor(Math.random() * 20000);
        if (ranking < 25) return 60000 + Math.floor(Math.random() * 25000);
        if (ranking < 50) return 50000 + Math.floor(Math.random() * 20000);
        return 40000 + Math.floor(Math.random() * 20000);
    }

    function getTopEmployers(category, region) {
        const employers = {
            'Ivy League': ['Goldman Sachs', 'McKinsey & Company', 'Google', 'Microsoft', 'JP Morgan'],
            'Technical Institutes': ['Google', 'Microsoft', 'Apple', 'Amazon', 'Tesla'],
            'Liberal Arts Colleges': ['Goldman Sachs', 'Teach for America', 'Peace Corps', 'Google'],
            'Research Universities': ['Google', 'Microsoft', 'Goldman Sachs', 'Amazon'],
            'Public Universities': ['Local Government', 'State Agencies', 'Regional Companies'],
            'Community Colleges': ['Local Businesses', 'Healthcare Systems', 'Government'],
            'Art Schools': ['Creative Industries', 'Media Companies', 'Design Studios']
        };
        return employers[category] || ['Various Industries', 'Local Employers'];
    }

    function estimateGradSchoolRate(category) {
        const rates = {
            'Ivy League': 70, 'Liberal Arts Colleges': 75, 'Research Universities': 60,
            'Technical Institutes': 40, 'Public Universities': 30, 'Community Colleges': 60,
            'Art Schools': 25, 'Business Schools': 20
        };
        return rates[category] || 35;
    }

    function getProgramRankings(category) {
        const rankings = {
            'Ivy League': { 'Business': 5, 'Law': 8, 'Medicine': 10 },
            'Technical Institutes': { 'Engineering': 15, 'Computer Science': 20 },
            'Liberal Arts Colleges': { 'Liberal Arts': 10, 'Economics': 15 },
            'Research Universities': { 'Research': 25, 'Graduate Programs': 30 },
            'Public Universities': { 'Public Service': 20, 'Education': 25 },
            'Art Schools': { 'Fine Arts': 5, 'Design': 8 },
            'Business Schools': { 'Business': 25, 'MBA': 30 }
        };
        return rankings[category] || {};
    }

    function getNotableAlumni(name) {
        // Simplified - in real implementation would have actual alumni data
        return ['Notable Graduate 1', 'Notable Graduate 2', 'Notable Graduate 3'];
    }

    function getCampusHighlights(name, city) {
        return ['Historic Buildings', 'Library', 'Student Center', city + ' Location'];
    }

    function hasResearchOpportunities(category) {
        return !['Community Colleges', 'Art Schools'].includes(category);
    }

    function estimateStudyAbroad(category) {
        const programs = {
            'Ivy League': 60, 'Liberal Arts Colleges': 45, 'Research Universities': 55,
            'Technical Institutes': 30, 'Public Universities': 40, 'Community Colleges': 5,
            'Art Schools': 15, 'Business Schools': 25
        };
        return programs[category] || 20;
    }

    function estimateInternational(type, category) {
        if (category === 'Art Schools') return 25 + Math.floor(Math.random() * 15);
        if (type === 'Private') return 15 + Math.floor(Math.random() * 20);
        return 8 + Math.floor(Math.random() * 15);
    }

    function estimateStudentsOfColor(region) {
        const diversity = {
            'West Coast': 60, 'Southwest': 50, 'Southeast': 40,
            'Northeast': 45, 'Midwest': 25, 'Mountain West': 30
        };
        return diversity[region] || 35;
    }

    function estimateFirstGen(type) {
        return type === 'Public' ? 25 + Math.floor(Math.random() * 20) : 15 + Math.floor(Math.random() * 15);
    }

    function getRandomRatio(category) {
        const ratios = {
            'Ivy League': ['5:1', '6:1', '7:1'],
            'Liberal Arts Colleges': ['7:1', '8:1', '9:1'],
            'Technical Institutes': ['10:1', '11:1', '12:1'],
            'Research Universities': ['8:1', '9:1', '10:1'],
            'Public Universities': ['15:1', '18:1', '20:1'],
            'Community Colleges': ['20:1', '22:1', '25:1']
        };
        const ratioList = ratios[category] || ['12:1', '15:1', '18:1'];
        return ratioList[Math.floor(Math.random() * ratioList.length)];
    }

    function estimateGradRate(acceptance, category) {
        if (category === 'Community Colleges') return 25 + Math.floor(Math.random() * 20);
        if (acceptance < 10) return 90 + Math.floor(Math.random() * 8);
        if (acceptance < 25) return 85 + Math.floor(Math.random() * 10);
        if (acceptance < 50) return 75 + Math.floor(Math.random() * 15);
        return 65 + Math.floor(Math.random() * 20);
    }
}

const CollegeDatabaseData = {
    metadata: {
        totalColleges: 120,
        lastUpdated: '2024-01-01',
        categories: ['Ivy League', 'Public Universities', 'Liberal Arts Colleges', 'Technical Institutes', 'Regional Universities', 'Community Colleges', 'Specialized Schools', 'Research Universities', 'Art Schools', 'Business Schools'],
        regions: ['Northeast', 'Southeast', 'Midwest', 'Southwest', 'West Coast', 'Mountain West']
    },

    colleges: generateCollegeDatabase(),

    searchFilters: {
        type: ['All', 'Public', 'Private'],
        category: ['All', 'Ivy League', 'Public Universities', 'Liberal Arts Colleges', 'Technical Institutes', 'Regional Universities', 'Community Colleges', 'Specialized Schools', 'Research Universities', 'Art Schools', 'Business Schools'],
        region: ['All', 'Northeast', 'Southeast', 'Midwest', 'Southwest', 'West Coast', 'Mountain West'],
        size: ['All', 'Small (< 5,000)', 'Medium (5,000-15,000)', 'Large (> 15,000)'],
        setting: ['All', 'Urban', 'Suburban', 'Rural'],
        selectivity: ['All', 'Most Selective (< 25%)', 'Highly Selective (25-50%)', 'Selective (50-75%)', 'Less Selective (> 75%)'],
        tuition: ['All', 'Under $20,000', '$20,000-$40,000', '$40,000-$60,000', 'Over $60,000'],
        satRange: ['All', '1200-1300', '1300-1400', '1400-1500', '1500+'],
        actRange: ['All', '25-29', '30-32', '33-35', '36'],
        majors: ['All', 'Business', 'Engineering', 'Liberal Arts', 'Computer Science', 'Medicine', 'Law', 'Education', 'Arts', 'Sciences']
    },

    comparisonCategories: [
        'Basic Information',
        'Academics',
        'Financial',
        'Campus Life',
        'Admissions',
        'Career Services',
        'Rankings'
    ],

    planningTools: {
        applicationTracker: {
            deadlines: ['Early Decision', 'Early Action', 'Regular Decision', 'Rolling Admission'],
            requirements: ['Application Form', 'Essays', 'Transcripts', 'Test Scores', 'Recommendations', 'Financial Aid Forms'],
            status: ['Not Started', 'In Progress', 'Submitted', 'Complete']
        },
        costCalculator: {
            expenses: ['Tuition', 'Room & Board', 'Books & Supplies', 'Transportation', 'Personal Expenses'],
            financialAid: ['Federal Grants', 'State Grants', 'Institutional Aid', 'Scholarships', 'Work Study', 'Loans']
        },
        admissionChances: {
            factors: ['GPA', 'Test Scores', 'Extracurriculars', 'Essays', 'Recommendations', 'Demonstrated Interest'],
            categories: ['Safety', 'Match', 'Reach']
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CollegeDatabaseData;
}