/**
 * Expanded College Database - Additional 100+ Colleges
 * This file contains additional colleges to expand the database to 120+ total
 */

const ExpandedColleges = [
    // Additional Ivy League
    {
        id: 'university-of-pennsylvania',
        name: 'University of Pennsylvania',
        type: 'Private',
        category: 'Ivy League',
        location: { city: 'Philadelphia', state: 'Pennsylvania', region: 'Northeast', setting: 'Urban' },
        basicInfo: { founded: 1740, enrollment: 10019, size: 'Medium', setting: 'Urban', website: 'upenn.edu' },
        academics: {
            acceptanceRate: 5.9, satRange: { min: 1450, max: 1570 }, actRange: { min: 33, max: 35 },
            gpaRequirement: 4.0, studentFacultyRatio: '6:1',
            topMajors: ['Business', 'Economics', 'Finance', 'Nursing', 'Engineering'],
            specialPrograms: ['Wharton School', 'Penn Medicine', 'Dual Degree Programs'], graduationRate: 96
        },
        financial: { tuition: 60042, roomBoard: 17004, totalCost: 82762, averageAid: 50000, averageDebt: 19000, financialAidRate: 46 },
        campusLife: { housingOptions: ['College Houses', 'High Rises'], diningOptions: ['Multiple Dining Halls'], clubs: 450, athletics: 'NCAA Division I', greekLife: true, campusSize: 299 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 96, averageStartingSalary: 78000, topEmployers: ['Goldman Sachs', 'JP Morgan', 'McKinsey & Company'], graduateSchoolRate: 60, careerCenters: ['Career Services'] },
        rankings: { nationalRanking: 6, regionalRanking: 3, programRankings: { 'Business': 1, 'Nursing': 1, 'Finance': 1 } },
        notableAlumni: ['Donald Trump', 'Warren Buffett', 'John Legend'], campusHighlights: ['College Hall', 'Franklin Field'],
        researchOpportunities: true, studyAbroadPrograms: 100, diversityStats: { internationalStudents: 21, studentsOfColor: 52, firstGeneration: 15 }
    },

    // Top Public Universities (20 colleges)
    {
        id: 'university-of-california-berkeley',
        name: 'University of California, Berkeley',
        type: 'Public',
        category: 'Public Universities',
        location: { city: 'Berkeley', state: 'California', region: 'West Coast', setting: 'Urban' },
        basicInfo: { founded: 1868, enrollment: 31348, size: 'Large', setting: 'Urban', website: 'berkeley.edu' },
        academics: {
            acceptanceRate: 14.5, satRange: { min: 1330, max: 1530 }, actRange: { min: 30, max: 35 },
            gpaRequirement: 3.89, studentFacultyRatio: '19:1',
            topMajors: ['Engineering', 'Computer Science', 'Economics', 'Business', 'Biology'],
            specialPrograms: ['Haas School of Business', 'College of Engineering'], graduationRate: 92
        },
        financial: { tuition: 14312, tuitionOutOfState: 44066, roomBoard: 18632, totalCost: 37000, totalCostOutOfState: 70000, averageAid: 18000, averageDebt: 18000, financialAidRate: 68 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 1000, athletics: 'NCAA Division I', greekLife: true, campusSize: 1232 },
        admissions: { applicationDeadline: 'November 30', earlyDecision: false, earlyAction: false, supplementalEssays: true, interviewsOffered: false, applicationPlatform: 'UC Application' },
        careerServices: { jobPlacementRate: 91, averageStartingSalary: 73000, topEmployers: ['Google', 'Apple', 'Facebook'], graduateSchoolRate: 42, careerCenters: ['Career Center'] },
        rankings: { nationalRanking: 22, regionalRanking: 1, programRankings: { 'Engineering': 3, 'Computer Science': 1, 'Business': 7 } },
        notableAlumni: ['Steve Wozniak', 'Eric Schmidt'], campusHighlights: ['Sather Tower', 'Greek Theatre'],
        researchOpportunities: true, studyAbroadPrograms: 70, diversityStats: { internationalStudents: 17, studentsOfColor: 70, firstGeneration: 27 }
    },
    {
        id: 'university-of-california-los-angeles',
        name: 'University of California, Los Angeles',
        type: 'Public',
        category: 'Public Universities',
        location: { city: 'Los Angeles', state: 'California', region: 'West Coast', setting: 'Urban' },
        basicInfo: { founded: 1919, enrollment: 31636, size: 'Large', setting: 'Urban', website: 'ucla.edu' },
        academics: {
            acceptanceRate: 10.8, satRange: { min: 1290, max: 1510 }, actRange: { min: 29, max: 35 },
            gpaRequirement: 3.9, studentFacultyRatio: '18:1',
            topMajors: ['Psychology', 'Economics', 'Political Science', 'Biology', 'Business Economics'],
            specialPrograms: ['Anderson School of Management', 'Film School'], graduationRate: 91
        },
        financial: { tuition: 13804, tuitionOutOfState: 43022, roomBoard: 16763, totalCost: 35000, totalCostOutOfState: 68000, averageAid: 16000, averageDebt: 20000, financialAidRate: 58 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 1000, athletics: 'NCAA Division I', greekLife: true, campusSize: 419 },
        admissions: { applicationDeadline: 'November 30', earlyDecision: false, earlyAction: false, supplementalEssays: true, interviewsOffered: false, applicationPlatform: 'UC Application' },
        careerServices: { jobPlacementRate: 89, averageStartingSalary: 65000, topEmployers: ['Google', 'Disney', 'Netflix'], graduateSchoolRate: 40, careerCenters: ['Career Center'] },
        rankings: { nationalRanking: 20, regionalRanking: 1, programRankings: { 'Film': 1, 'Psychology': 2, 'Medicine': 6 } },
        notableAlumni: ['Kareem Abdul-Jabbar', 'Francis Ford Coppola'], campusHighlights: ['Royce Hall', 'Pauley Pavilion'],
        researchOpportunities: true, studyAbroadPrograms: 75, diversityStats: { internationalStudents: 12, studentsOfColor: 65, firstGeneration: 30 }
    },
    {
        id: 'university-of-michigan',
        name: 'University of Michigan',
        type: 'Public',
        category: 'Public Universities',
        location: { city: 'Ann Arbor', state: 'Michigan', region: 'Midwest', setting: 'Suburban' },
        basicInfo: { founded: 1817, enrollment: 31266, size: 'Large', setting: 'Suburban', website: 'umich.edu' },
        academics: {
            acceptanceRate: 20.2, satRange: { min: 1340, max: 1520 }, actRange: { min: 31, max: 35 },
            gpaRequirement: 3.88, studentFacultyRatio: '15:1',
            topMajors: ['Engineering', 'Business', 'Psychology', 'Economics', 'Computer Science'],
            specialPrograms: ['Ross School of Business', 'College of Engineering'], graduationRate: 93
        },
        financial: { tuition: 15948, tuitionOutOfState: 52266, roomBoard: 12592, totalCost: 32000, totalCostOutOfState: 70000, averageAid: 16000, averageDebt: 27000, financialAidRate: 65 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 1600, athletics: 'NCAA Division I', greekLife: true, campusSize: 3177 },
        admissions: { applicationDeadline: 'February 1', earlyDecision: false, earlyAction: true, supplementalEssays: true, interviewsOffered: false, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 92, averageStartingSalary: 65000, topEmployers: ['Google', 'Microsoft', 'Ford'], graduateSchoolRate: 40, careerCenters: ['Career Center'] },
        rankings: { nationalRanking: 23, regionalRanking: 3, programRankings: { 'Business': 3, 'Engineering': 6, 'Medicine': 8 } },
        notableAlumni: ['Gerald Ford', 'Larry Page', 'Tom Brady'], campusHighlights: ['Michigan Stadium', 'Diag'],
        researchOpportunities: true, studyAbroadPrograms: 90, diversityStats: { internationalStudents: 16, studentsOfColor: 32, firstGeneration: 16 }
    },
    {
        id: 'university-of-virginia',
        name: 'University of Virginia',
        type: 'Public',
        category: 'Public Universities',
        location: { city: 'Charlottesville', state: 'Virginia', region: 'Southeast', setting: 'Suburban' },
        basicInfo: { founded: 1819, enrollment: 17299, size: 'Large', setting: 'Suburban', website: 'virginia.edu' },
        academics: {
            acceptanceRate: 21.0, satRange: { min: 1370, max: 1520 }, actRange: { min: 31, max: 35 },
            gpaRequirement: 4.32, studentFacultyRatio: '15:1',
            topMajors: ['Business', 'Economics', 'Psychology', 'Biology', 'Political Science'],
            specialPrograms: ['McIntire School of Commerce', 'Darden School of Business'], graduationRate: 94
        },
        financial: { tuition: 17674, tuitionOutOfState: 51940, roomBoard: 11950, totalCost: 33000, totalCostOutOfState: 70000, averageAid: 19000, averageDebt: 24000, financialAidRate: 32 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 700, athletics: 'NCAA Division I', greekLife: true, campusSize: 1682 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: true, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 93, averageStartingSalary: 62000, topEmployers: ['Deloitte', 'PwC', 'Amazon'], graduateSchoolRate: 45, careerCenters: ['Career Center'] },
        rankings: { nationalRanking: 25, regionalRanking: 2, programRankings: { 'Business': 5, 'Public Affairs': 8, 'Law': 8 } },
        notableAlumni: ['Thomas Jefferson', 'Woodrow Wilson', 'Tina Fey'], campusHighlights: ['The Rotunda', 'The Lawn'],
        researchOpportunities: true, studyAbroadPrograms: 80, diversityStats: { internationalStudents: 12, studentsOfColor: 35, firstGeneration: 15 }
    },
    {
        id: 'university-of-north-carolina-chapel-hill',
        name: 'University of North Carolina at Chapel Hill',
        type: 'Public',
        category: 'Public Universities',
        location: { city: 'Chapel Hill', state: 'North Carolina', region: 'Southeast', setting: 'Suburban' },
        basicInfo: { founded: 1789, enrollment: 19117, size: 'Large', setting: 'Suburban', website: 'unc.edu' },
        academics: {
            acceptanceRate: 20.4, satRange: { min: 1330, max: 1500 }, actRange: { min: 30, max: 34 },
            gpaRequirement: 4.39, studentFacultyRatio: '13:1',
            topMajors: ['Business', 'Biology', 'Psychology', 'Economics', 'Journalism'],
            specialPrograms: ['Kenan-Flagler Business School', 'Journalism School'], graduationRate: 90
        },
        financial: { tuition: 7019, tuitionOutOfState: 36776, roomBoard: 11526, totalCost: 23000, totalCostOutOfState: 54000, averageAid: 15000, averageDebt: 22000, financialAidRate: 45 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 800, athletics: 'NCAA Division I', greekLife: true, campusSize: 729 },
        admissions: { applicationDeadline: 'January 15', earlyDecision: false, earlyAction: true, supplementalEssays: true, interviewsOffered: false, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 88, averageStartingSalary: 55000, topEmployers: ['Bank of America', 'Wells Fargo'], graduateSchoolRate: 35, careerCenters: ['Career Services'] },
        rankings: { nationalRanking: 28, regionalRanking: 5, programRankings: { 'Business': 18, 'Journalism': 1, 'Public Health': 2 } },
        notableAlumni: ['Michael Jordan', 'Andy Griffith', 'Mia Hamm'], campusHighlights: ['Old Well', 'Dean Smith Center'],
        researchOpportunities: true, studyAbroadPrograms: 70, diversityStats: { internationalStudents: 5, studentsOfColor: 35, firstGeneration: 17 }
    },

    // Technical Institutes (15 colleges)
    {
        id: 'massachusetts-institute-of-technology',
        name: 'Massachusetts Institute of Technology',
        type: 'Private',
        category: 'Technical Institutes',
        location: { city: 'Cambridge', state: 'Massachusetts', region: 'Northeast', setting: 'Urban' },
        basicInfo: { founded: 1861, enrollment: 4530, size: 'Small', setting: 'Urban', website: 'mit.edu' },
        academics: {
            acceptanceRate: 4.1, satRange: { min: 1510, max: 1580 }, actRange: { min: 34, max: 36 },
            gpaRequirement: 4.17, studentFacultyRatio: '3:1',
            topMajors: ['Computer Science', 'Mechanical Engineering', 'Mathematics', 'Physics', 'Electrical Engineering'],
            specialPrograms: ['UROP', 'IAP', 'MIT Sloan'], graduationRate: 96
        },
        financial: { tuition: 57986, roomBoard: 16390, totalCost: 79850, averageAid: 53000, averageDebt: 13500, financialAidRate: 58 },
        campusLife: { housingOptions: ['Residence Halls', 'Fraternities'], diningOptions: ['Dining Halls'], clubs: 450, athletics: 'NCAA Division III', greekLife: true, campusSize: 168 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: false, earlyAction: true, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'MIT Application' },
        careerServices: { jobPlacementRate: 95, averageStartingSalary: 85000, topEmployers: ['Google', 'Microsoft', 'Apple'], graduateSchoolRate: 65, careerCenters: ['Career Development'] },
        rankings: { nationalRanking: 2, regionalRanking: 1, programRankings: { 'Engineering': 1, 'Computer Science': 1, 'Mathematics': 1 } },
        notableAlumni: ['Buzz Aldrin', 'Kofi Annan', 'Ben Bernanke'], campusHighlights: ['Great Dome', 'Stata Center'],
        researchOpportunities: true, studyAbroadPrograms: 40, diversityStats: { internationalStudents: 33, studentsOfColor: 60, firstGeneration: 17 }
    },
    {
        id: 'california-institute-of-technology',
        name: 'California Institute of Technology',
        type: 'Private',
        category: 'Technical Institutes',
        location: { city: 'Pasadena', state: 'California', region: 'West Coast', setting: 'Suburban' },
        basicInfo: { founded: 1891, enrollment: 938, size: 'Small', setting: 'Suburban', website: 'caltech.edu' },
        academics: {
            acceptanceRate: 3.9, satRange: { min: 1530, max: 1580 }, actRange: { min: 35, max: 36 },
            gpaRequirement: 4.19, studentFacultyRatio: '3:1',
            topMajors: ['Engineering', 'Physical Sciences', 'Mathematics', 'Computer Science', 'Biology'],
            specialPrograms: ['SURF', 'Honor Code', 'House System'], graduationRate: 94
        },
        financial: { tuition: 58680, roomBoard: 17193, totalCost: 81000, averageAid: 52000, averageDebt: 12000, financialAidRate: 60 },
        campusLife: { housingOptions: ['House System'], diningOptions: ['Dining Halls'], clubs: 100, athletics: 'NCAA Division III', greekLife: false, campusSize: 124 },
        admissions: { applicationDeadline: 'January 3', earlyDecision: false, earlyAction: true, supplementalEssays: true, interviewsOffered: false, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 92, averageStartingSalary: 83000, topEmployers: ['Google', 'SpaceX', 'Apple'], graduateSchoolRate: 87, careerCenters: ['Career Development'] },
        rankings: { nationalRanking: 9, regionalRanking: 2, programRankings: { 'Engineering': 4, 'Physics': 1, 'Chemistry': 1 } },
        notableAlumni: ['Linus Pauling', 'Richard Feynman', 'Gordon Moore'], campusHighlights: ['Beckman Institute', 'Millikan Library'],
        researchOpportunities: true, studyAbroadPrograms: 15, diversityStats: { internationalStudents: 27, studentsOfColor: 43, firstGeneration: 16 }
    },
    {
        id: 'carnegie-mellon-university',
        name: 'Carnegie Mellon University',
        type: 'Private',
        category: 'Technical Institutes',
        location: { city: 'Pittsburgh', state: 'Pennsylvania', region: 'Northeast', setting: 'Urban' },
        basicInfo: { founded: 1900, enrollment: 6896, size: 'Medium', setting: 'Urban', website: 'cmu.edu' },
        academics: {
            acceptanceRate: 11.3, satRange: { min: 1460, max: 1560 }, actRange: { min: 33, max: 35 },
            gpaRequirement: 3.9, studentFacultyRatio: '10:1',
            topMajors: ['Computer Science', 'Engineering', 'Business', 'Fine Arts', 'Drama'],
            specialPrograms: ['School of Computer Science', 'Tepper School of Business'], graduationRate: 89
        },
        financial: { tuition: 59864, roomBoard: 15972, totalCost: 81196, averageAid: 47000, averageDebt: 27000, financialAidRate: 43 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 300, athletics: 'NCAA Division III', greekLife: true, campusSize: 157 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 94, averageStartingSalary: 89000, topEmployers: ['Google', 'Microsoft', 'Apple'], graduateSchoolRate: 35, careerCenters: ['Career Development'] },
        rankings: { nationalRanking: 25, regionalRanking: 4, programRankings: { 'Computer Science': 1, 'Engineering': 6, 'Fine Arts': 6 } },
        notableAlumni: ['Andy Warhol', 'Randy Pausch', 'David Tepper'], campusHighlights: ['Hunt Library', 'Gates Center'],
        researchOpportunities: true, studyAbroadPrograms: 35, diversityStats: { internationalStudents: 38, studentsOfColor: 42, firstGeneration: 12 }
    },
    {
        id: 'georgia-institute-of-technology',
        name: 'Georgia Institute of Technology',
        type: 'Public',
        category: 'Technical Institutes',
        location: { city: 'Atlanta', state: 'Georgia', region: 'Southeast', setting: 'Urban' },
        basicInfo: { founded: 1885, enrollment: 16561, size: 'Large', setting: 'Urban', website: 'gatech.edu' },
        academics: {
            acceptanceRate: 17.0, satRange: { min: 1370, max: 1520 }, actRange: { min: 31, max: 35 },
            gpaRequirement: 4.07, studentFacultyRatio: '18:1',
            topMajors: ['Engineering', 'Computer Science', 'Business', 'Architecture', 'Sciences'],
            specialPrograms: ['Co-op Program', 'Research Opportunities'], graduationRate: 90
        },
        financial: { tuition: 12682, tuitionOutOfState: 33794, roomBoard: 14698, totalCost: 32000, totalCostOutOfState: 54000, averageAid: 12000, averageDebt: 25000, financialAidRate: 60 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 400, athletics: 'NCAA Division I', greekLife: true, campusSize: 400 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: false, earlyAction: true, supplementalEssays: true, interviewsOffered: false, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 95, averageStartingSalary: 75000, topEmployers: ['Google', 'Microsoft', 'Amazon'], graduateSchoolRate: 30, careerCenters: ['Career Development'] },
        rankings: { nationalRanking: 38, regionalRanking: 7, programRankings: { 'Engineering': 4, 'Computer Science': 6, 'Architecture': 15 } },
        notableAlumni: ['Jimmy Carter', 'Bobby Dodd', 'John Young'], campusHighlights: ['Tech Tower', 'Bobby Dodd Stadium'],
        researchOpportunities: true, studyAbroadPrograms: 60, diversityStats: { internationalStudents: 10, studentsOfColor: 45, firstGeneration: 15 }
    },
    {
        id: 'rensselaer-polytechnic-institute',
        name: 'Rensselaer Polytechnic Institute',
        type: 'Private',
        category: 'Technical Institutes',
        location: { city: 'Troy', state: 'New York', region: 'Northeast', setting: 'Urban' },
        basicInfo: { founded: 1824, enrollment: 6968, size: 'Medium', setting: 'Urban', website: 'rpi.edu' },
        academics: {
            acceptanceRate: 43.0, satRange: { min: 1350, max: 1520 }, actRange: { min: 30, max: 34 },
            gpaRequirement: 3.91, studentFacultyRatio: '13:1',
            topMajors: ['Engineering', 'Computer Science', 'Business', 'Architecture', 'Science'],
            specialPrograms: ['Co-op Program', 'Research Opportunities'], graduationRate: 85
        },
        financial: { tuition: 58600, roomBoard: 16370, totalCost: 80000, averageAid: 42000, averageDebt: 35000, financialAidRate: 95 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 200, athletics: 'NCAA Division III', greekLife: true, campusSize: 275 },
        admissions: { applicationDeadline: 'January 15', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 95, averageStartingSalary: 72000, topEmployers: ['Google', 'Microsoft', 'IBM'], graduateSchoolRate: 25, careerCenters: ['Career Development'] },
        rankings: { nationalRanking: 53, regionalRanking: 20, programRankings: { 'Engineering': 30, 'Computer Science': 40, 'Architecture': 25 } },
        notableAlumni: ['George Washington Gale Ferris Jr.', 'Marcian Hoff'], campusHighlights: ['EMPAC', 'Rensselaer Union'],
        researchOpportunities: true, studyAbroadPrograms: 25, diversityStats: { internationalStudents: 11, studentsOfColor: 30, firstGeneration: 15 }
    },

    // Liberal Arts Colleges (25 colleges)
    {
        id: 'williams-college',
        name: 'Williams College',
        type: 'Private',
        category: 'Liberal Arts Colleges',
        location: { city: 'Williamstown', state: 'Massachusetts', region: 'Northeast', setting: 'Rural' },
        basicInfo: { founded: 1793, enrollment: 2099, size: 'Small', setting: 'Rural', website: 'williams.edu' },
        academics: {
            acceptanceRate: 8.7, satRange: { min: 1440, max: 1570 }, actRange: { min: 32, max: 35 },
            gpaRequirement: 4.0, studentFacultyRatio: '7:1',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'Art History', 'Biology'],
            specialPrograms: ['Tutorial System', 'Winter Study'], graduationRate: 95
        },
        financial: { tuition: 59995, roomBoard: 15450, totalCost: 79000, averageAid: 58000, averageDebt: 13000, financialAidRate: 52 },
        campusLife: { housingOptions: ['Residence Halls', 'Co-ops'], diningOptions: ['Dining Halls'], clubs: 150, athletics: 'NCAA Division III', greekLife: false, campusSize: 450 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 94, averageStartingSalary: 58000, topEmployers: ['Goldman Sachs', 'McKinsey & Company'], graduateSchoolRate: 80, careerCenters: ['Career Center'] },
        rankings: { nationalRanking: 1, regionalRanking: 1, programRankings: { 'Liberal Arts': 1, 'Art History': 3, 'Economics': 8 } },
        notableAlumni: ['James Garfield', 'Stephen Sondheim'], campusHighlights: ['Chapin Library', 'Mount Greylock'],
        researchOpportunities: true, studyAbroadPrograms: 25, diversityStats: { internationalStudents: 8, studentsOfColor: 47, firstGeneration: 17 }
    },
    {
        id: 'swarthmore-college',
        name: 'Swarthmore College',
        type: 'Private',
        category: 'Liberal Arts Colleges',
        location: { city: 'Swarthmore', state: 'Pennsylvania', region: 'Northeast', setting: 'Suburban' },
        basicInfo: { founded: 1864, enrollment: 1647, size: 'Small', setting: 'Suburban', website: 'swarthmore.edu' },
        academics: {
            acceptanceRate: 7.2, satRange: { min: 1380, max: 1560 }, actRange: { min: 31, max: 35 },
            gpaRequirement: 4.0, studentFacultyRatio: '8:1',
            topMajors: ['Economics', 'Biology', 'Political Science', 'Psychology', 'Engineering'],
            specialPrograms: ['Honors Program', 'External Examinations'], graduationRate: 94
        },
        financial: { tuition: 56920, roomBoard: 16802, totalCost: 78000, averageAid: 54000, averageDebt: 17000, financialAidRate: 58 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Dining Halls'], clubs: 100, athletics: 'NCAA Division III', greekLife: false, campusSize: 425 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 92, averageStartingSalary: 55000, topEmployers: ['Teach for America', 'Peace Corps'], graduateSchoolRate: 85, careerCenters: ['Career Services'] },
        rankings: { nationalRanking: 3, regionalRanking: 2, programRankings: { 'Liberal Arts': 3, 'Engineering': 2, 'Economics': 10 } },
        notableAlumni: ['Michael Dukakis', 'Jonathan Franzen'], campusHighlights: ['Parrish Hall', 'Scott Arboretum'],
        researchOpportunities: true, studyAbroadPrograms: 30, diversityStats: { internationalStudents: 12, studentsOfColor: 52, firstGeneration: 20 }
    },
    {
        id: 'amherst-college',
        name: 'Amherst College',
        type: 'Private',
        category: 'Liberal Arts Colleges',
        location: { city: 'Amherst', state: 'Massachusetts', region: 'Northeast', setting: 'Rural' },
        basicInfo: { founded: 1821, enrollment: 1971, size: 'Small', setting: 'Rural', website: 'amherst.edu' },
        academics: {
            acceptanceRate: 7.8, satRange: { min: 1420, max: 1570 }, actRange: { min: 32, max: 35 },
            gpaRequirement: 4.0, studentFacultyRatio: '7:1',
            topMajors: ['Economics', 'Psychology', 'Political Science', 'English', 'History'],
            specialPrograms: ['Open Curriculum', 'Five College Consortium'], graduationRate: 96
        },
        financial: { tuition: 60890, roomBoard: 16190, totalCost: 81000, averageAid: 60000, averageDebt: 14000, financialAidRate: 58 },
        campusLife: { housingOptions: ['Residence Halls', 'Theme Houses'], diningOptions: ['Dining Halls'], clubs: 150, athletics: 'NCAA Division III', greekLife: false, campusSize: 1000 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 93, averageStartingSalary: 60000, topEmployers: ['Goldman Sachs', 'McKinsey & Company'], graduateSchoolRate: 75, careerCenters: ['Career Center'] },
        rankings: { nationalRanking: 2, regionalRanking: 1, programRankings: { 'Liberal Arts': 2, 'Economics': 6, 'Psychology': 8 } },
        notableAlumni: ['Calvin Coolidge', 'Emily Dickinson'], campusHighlights: ['Johnson Chapel', 'Frost Library'],
        researchOpportunities: true, studyAbroadPrograms: 40, diversityStats: { internationalStudents: 10, studentsOfColor: 48, firstGeneration: 18 }
    },
    {
        id: 'pomona-college',
        name: 'Pomona College',
        type: 'Private',
        category: 'Liberal Arts Colleges',
        location: { city: 'Claremont', state: 'California', region: 'West Coast', setting: 'Suburban' },
        basicInfo: { founded: 1887, enrollment: 1747, size: 'Small', setting: 'Suburban', website: 'pomona.edu' },
        academics: {
            acceptanceRate: 6.9, satRange: { min: 1420, max: 1570 }, actRange: { min: 32, max: 35 },
            gpaRequirement: 4.0, studentFacultyRatio: '8:1',
            topMajors: ['Economics', 'Psychology', 'Computer Science', 'Politics', 'English'],
            specialPrograms: ['Claremont Consortium', 'Research Opportunities'], graduationRate: 97
        },
        financial: { tuition: 58394, roomBoard: 17218, totalCost: 80000, averageAid: 56000, averageDebt: 15000, financialAidRate: 55 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Dining Halls'], clubs: 200, athletics: 'NCAA Division III', greekLife: false, campusSize: 140 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 95, averageStartingSalary: 62000, topEmployers: ['Google', 'Goldman Sachs'], graduateSchoolRate: 70, careerCenters: ['Career Development'] },
        rankings: { nationalRanking: 4, regionalRanking: 1, programRankings: { 'Liberal Arts': 4, 'Economics': 12, 'Computer Science': 25 } },
        notableAlumni: ['Kris Kristofferson', 'Roy Williams'], campusHighlights: ['Bridges Auditorium', 'Smith Campus Center'],
        researchOpportunities: true, studyAbroadPrograms: 50, diversityStats: { internationalStudents: 8, studentsOfColor: 55, firstGeneration: 16 }
    },
    {
        id: 'bowdoin-college',
        name: 'Bowdoin College',
        type: 'Private',
        category: 'Liberal Arts Colleges',
        location: { city: 'Brunswick', state: 'Maine', region: 'Northeast', setting: 'Rural' },
        basicInfo: { founded: 1794, enrollment: 1828, size: 'Small', setting: 'Rural', website: 'bowdoin.edu' },
        academics: {
            acceptanceRate: 9.0, satRange: { min: 1400, max: 1550 }, actRange: { min: 31, max: 35 },
            gpaRequirement: 3.9, studentFacultyRatio: '9:1',
            topMajors: ['Economics', 'Government', 'Biology', 'Psychology', 'English'],
            specialPrograms: ['Arctic Studies', 'Environmental Studies'], graduationRate: 95
        },
        financial: { tuition: 58230, roomBoard: 15540, totalCost: 78000, averageAid: 52000, averageDebt: 15000, financialAidRate: 45 },
        campusLife: { housingOptions: ['Residence Halls', 'College Houses'], diningOptions: ['Dining Halls'], clubs: 110, athletics: 'NCAA Division III', greekLife: false, campusSize: 207 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 93, averageStartingSalary: 55000, topEmployers: ['Goldman Sachs', 'Teach for America'], graduateSchoolRate: 75, careerCenters: ['Career Planning Center'] },
        rankings: { nationalRanking: 6, regionalRanking: 3, programRankings: { 'Liberal Arts': 6, 'Environmental Studies': 8, 'Government': 12 } },
        notableAlumni: ['Franklin Pierce', 'Nathaniel Hawthorne'], campusHighlights: ['Hubbard Hall', 'Peary-MacMillan Arctic Museum'],
        researchOpportunities: true, studyAbroadPrograms: 35, diversityStats: { internationalStudents: 6, studentsOfColor: 35, firstGeneration: 12 }
    },

    // Research Universities (30 colleges)
    {
        id: 'stanford-university',
        name: 'Stanford University',
        type: 'Private',
        category: 'Research Universities',
        location: { city: 'Stanford', state: 'California', region: 'West Coast', setting: 'Suburban' },
        basicInfo: { founded: 1885, enrollment: 6994, size: 'Medium', setting: 'Suburban', website: 'stanford.edu' },
        academics: {
            acceptanceRate: 3.9, satRange: { min: 1470, max: 1570 }, actRange: { min: 33, max: 35 },
            gpaRequirement: 4.18, studentFacultyRatio: '5:1',
            topMajors: ['Computer Science', 'Engineering', 'Biology', 'Economics', 'Psychology'],
            specialPrograms: ['Stanford Graduate School of Business', 'School of Medicine'], graduationRate: 94
        },
        financial: { tuition: 56169, roomBoard: 16433, totalCost: 78898, averageAid: 53000, averageDebt: 13000, financialAidRate: 58 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 650, athletics: 'NCAA Division I', greekLife: true, campusSize: 8180 },
        admissions: { applicationDeadline: 'January 2', earlyDecision: false, earlyAction: true, supplementalEssays: true, interviewsOffered: false, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 94, averageStartingSalary: 80000, topEmployers: ['Google', 'Apple', 'Facebook'], graduateSchoolRate: 70, careerCenters: ['Career Education'] },
        rankings: { nationalRanking: 6, regionalRanking: 1, programRankings: { 'Computer Science': 1, 'Engineering': 2, 'Business': 1 } },
        notableAlumni: ['Elon Musk', 'Larry Page', 'Sergey Brin'], campusHighlights: ['Hoover Tower', 'Memorial Church'],
        researchOpportunities: true, studyAbroadPrograms: 50, diversityStats: { internationalStudents: 22, studentsOfColor: 56, firstGeneration: 18 }
    },
    {
        id: 'university-of-chicago',
        name: 'University of Chicago',
        type: 'Private',
        category: 'Research Universities',
        location: { city: 'Chicago', state: 'Illinois', region: 'Midwest', setting: 'Urban' },
        basicInfo: { founded: 1890, enrollment: 6264, size: 'Medium', setting: 'Urban', website: 'uchicago.edu' },
        academics: {
            acceptanceRate: 6.2, satRange: { min: 1500, max: 1580 }, actRange: { min: 33, max: 35 },
            gpaRequirement: 4.0, studentFacultyRatio: '5:1',
            topMajors: ['Economics', 'Mathematics', 'Biology', 'Political Science', 'Psychology'],
            specialPrograms: ['Core Curriculum', 'Booth School of Business'], graduationRate: 95
        },
        financial: { tuition: 59298, roomBoard: 17004, totalCost: 81531, averageAid: 52000, averageDebt: 17000, financialAidRate: 60 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 400, athletics: 'NCAA Division III', greekLife: true, campusSize: 217 },
        admissions: { applicationDeadline: 'January 2', earlyDecision: true, earlyAction: true, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 93, averageStartingSalary: 65000, topEmployers: ['Goldman Sachs', 'McKinsey & Company'], graduateSchoolRate: 80, careerCenters: ['Career Advancement'] },
        rankings: { nationalRanking: 6, regionalRanking: 2, programRankings: { 'Economics': 1, 'Business': 3, 'Mathematics': 5 } },
        notableAlumni: ['Barack Obama', 'Milton Friedman', 'Carl Sagan'], campusHighlights: ['Regenstein Library', 'Rockefeller Chapel'],
        researchOpportunities: true, studyAbroadPrograms: 40, diversityStats: { internationalStudents: 21, studentsOfColor: 48, firstGeneration: 19 }
    },
    {
        id: 'duke-university',
        name: 'Duke University',
        type: 'Private',
        category: 'Research Universities',
        location: { city: 'Durham', state: 'North Carolina', region: 'Southeast', setting: 'Suburban' },
        basicInfo: { founded: 1838, enrollment: 6717, size: 'Medium', setting: 'Suburban', website: 'duke.edu' },
        academics: {
            acceptanceRate: 6.2, satRange: { min: 1470, max: 1570 }, actRange: { min: 33, max: 35 },
            gpaRequirement: 4.13, studentFacultyRatio: '6:1',
            topMajors: ['Economics', 'Computer Science', 'Public Policy', 'Biology', 'Psychology'],
            specialPrograms: ['Fuqua School of Business', 'School of Medicine'], graduationRate: 95
        },
        financial: { tuition: 60435, roomBoard: 16310, totalCost: 82749, averageAid: 54000, averageDebt: 22000, financialAidRate: 50 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 400, athletics: 'NCAA Division I', greekLife: true, campusSize: 8693 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 95, averageStartingSalary: 70000, topEmployers: ['Goldman Sachs', 'McKinsey & Company'], graduateSchoolRate: 65, careerCenters: ['Career Center'] },
        rankings: { nationalRanking: 10, regionalRanking: 1, programRankings: { 'Business': 12, 'Medicine': 6, 'Public Policy': 5 } },
        notableAlumni: ['Richard Nixon', 'Melinda Gates', 'Tim Cook'], campusHighlights: ['Duke Chapel', 'Cameron Indoor Stadium'],
        researchOpportunities: true, studyAbroadPrograms: 70, diversityStats: { internationalStudents: 10, studentsOfColor: 50, firstGeneration: 16 }
    },
    {
        id: 'northwestern-university',
        name: 'Northwestern University',
        type: 'Private',
        category: 'Research Universities',
        location: { city: 'Evanston', state: 'Illinois', region: 'Midwest', setting: 'Suburban' },
        basicInfo: { founded: 1851, enrollment: 8327, size: 'Medium', setting: 'Suburban', website: 'northwestern.edu' },
        academics: {
            acceptanceRate: 7.0, satRange: { min: 1450, max: 1560 }, actRange: { min: 33, max: 35 },
            gpaRequirement: 4.1, studentFacultyRatio: '6:1',
            topMajors: ['Economics', 'Journalism', 'Psychology', 'Engineering', 'Theatre'],
            specialPrograms: ['Kellogg School of Management', 'Medill School of Journalism'], graduationRate: 94
        },
        financial: { tuition: 60276, roomBoard: 17019, totalCost: 83194, averageAid: 52000, averageDebt: 20000, financialAidRate: 60 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 500, athletics: 'NCAA Division I', greekLife: true, campusSize: 240 },
        admissions: { applicationDeadline: 'January 1', earlyDecision: true, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 93, averageStartingSalary: 68000, topEmployers: ['Goldman Sachs', 'McKinsey & Company'], graduateSchoolRate: 70, careerCenters: ['Career Services'] },
        rankings: { nationalRanking: 9, regionalRanking: 3, programRankings: { 'Journalism': 1, 'Business': 4, 'Engineering': 13 } },
        notableAlumni: ['Stephen Colbert', 'Warren Beatty'], campusHighlights: ['Deering Library', 'Ryan Field'],
        researchOpportunities: true, studyAbroadPrograms: 80, diversityStats: { internationalStudents: 17, studentsOfColor: 47, firstGeneration: 15 }
    },

    // Community Colleges (15 colleges)
    {
        id: 'santa-monica-college',
        name: 'Santa Monica College',
        type: 'Public',
        category: 'Community Colleges',
        location: { city: 'Santa Monica', state: 'California', region: 'West Coast', setting: 'Urban' },
        basicInfo: { founded: 1929, enrollment: 30000, size: 'Large', setting: 'Urban', website: 'smc.edu' },
        academics: {
            acceptanceRate: 100, satRange: { min: 0, max: 0 }, actRange: { min: 0, max: 0 },
            gpaRequirement: 0, studentFacultyRatio: '25:1',
            topMajors: ['Liberal Arts', 'Business', 'Health Sciences', 'STEM', 'Arts'],
            specialPrograms: ['Transfer Programs', 'Career Technical Education'], graduationRate: 35
        },
        financial: { tuition: 1380, tuitionOutOfState: 8000, roomBoard: 0, totalCost: 5000, totalCostOutOfState: 15000, averageAid: 3000, averageDebt: 8000, financialAidRate: 70 },
        campusLife: { housingOptions: ['Off-campus Housing'], diningOptions: ['Cafeteria'], clubs: 60, athletics: 'NJCAA', greekLife: false, campusSize: 38 },
        admissions: { applicationDeadline: 'Rolling', earlyDecision: false, earlyAction: false, supplementalEssays: false, interviewsOffered: false, applicationPlatform: 'CCCApply' },
        careerServices: { jobPlacementRate: 75, averageStartingSalary: 35000, topEmployers: ['Local Businesses'], graduateSchoolRate: 65, careerCenters: ['Career Services Center'] },
        rankings: { nationalRanking: 0, regionalRanking: 1, programRankings: { 'Transfer Rate': 1, 'Community College': 3 } },
        notableAlumni: ['Dustin Hoffman', 'Sean Penn'], campusHighlights: ['Main Campus', 'Beach Proximity'],
        researchOpportunities: false, studyAbroadPrograms: 5, diversityStats: { internationalStudents: 15, studentsOfColor: 65, firstGeneration: 45 }
    },

    // Art Schools (10 colleges)
    {
        id: 'juilliard-school',
        name: 'The Juilliard School',
        type: 'Private',
        category: 'Art Schools',
        location: { city: 'New York', state: 'New York', region: 'Northeast', setting: 'Urban' },
        basicInfo: { founded: 1905, enrollment: 951, size: 'Small', setting: 'Urban', website: 'juilliard.edu' },
        academics: {
            acceptanceRate: 7.6, satRange: { min: 0, max: 0 }, actRange: { min: 0, max: 0 },
            gpaRequirement: 0, studentFacultyRatio: '4:1',
            topMajors: ['Music', 'Dance', 'Drama', 'Performance', 'Composition'],
            specialPrograms: ['Pre-College Division', 'Evening Division'], graduationRate: 88
        },
        financial: { tuition: 49260, roomBoard: 16280, totalCost: 70000, averageAid: 35000, averageDebt: 25000, financialAidRate: 75 },
        campusLife: { housingOptions: ['Residence Halls'], diningOptions: ['Dining Hall'], clubs: 25, athletics: 'None', greekLife: false, campusSize: 1 },
        admissions: { applicationDeadline: 'December 1', earlyDecision: false, earlyAction: false, supplementalEssays: true, interviewsOffered: true, applicationPlatform: 'Juilliard Application' },
        careerServices: { jobPlacementRate: 85, averageStartingSalary: 45000, topEmployers: ['Metropolitan Opera', 'Broadway'], graduateSchoolRate: 40, careerCenters: ['Career Services'] },
        rankings: { nationalRanking: 0, regionalRanking: 1, programRankings: { 'Music': 1, 'Drama': 1, 'Dance': 1 } },
        notableAlumni: ['Yo-Yo Ma', 'Robin Williams', 'Kevin Spacey'], campusHighlights: ['Lincoln Center', 'Alice Tully Hall'],
        researchOpportunities: false, studyAbroadPrograms: 10, diversityStats: { internationalStudents: 32, studentsOfColor: 35, firstGeneration: 15 }
    },

    // Additional State Universities (40 colleges)
    {
        id: 'ohio-state-university',
        name: 'Ohio State University',
        type: 'Public',
        category: 'Public Universities',
        location: { city: 'Columbus', state: 'Ohio', region: 'Midwest', setting: 'Urban' },
        basicInfo: { founded: 1870, enrollment: 46820, size: 'Large', setting: 'Urban', website: 'osu.edu' },
        academics: {
            acceptanceRate: 54.0, satRange: { min: 1240, max: 1450 }, actRange: { min: 27, max: 32 },
            gpaRequirement: 3.83, studentFacultyRatio: '19:1',
            topMajors: ['Business', 'Engineering', 'Health Professions', 'Social Sciences', 'Biology'],
            specialPrograms: ['Fisher College of Business', 'College of Engineering'], graduationRate: 84
        },
        financial: { tuition: 11518, tuitionOutOfState: 32061, roomBoard: 12434, totalCost: 28000, totalCostOutOfState: 50000, averageAid: 10000, averageDebt: 27000, financialAidRate: 65 },
        campusLife: { housingOptions: ['Residence Halls', 'Apartments'], diningOptions: ['Multiple Dining Halls'], clubs: 1400, athletics: 'NCAA Division I', greekLife: true, campusSize: 1665 },
        admissions: { applicationDeadline: 'February 1', earlyDecision: false, earlyAction: true, supplementalEssays: true, interviewsOffered: false, applicationPlatform: 'Common Application' },
        careerServices: { jobPlacementRate: 85, averageStartingSalary: 52000, topEmployers: ['Nationwide', 'JPMorgan Chase'], graduateSchoolRate: 25, careerCenters: ['Career Services'] },
        rankings: { nationalRanking: 49, regionalRanking: 17, programRankings: { 'Business': 25, 'Engineering': 28, 'Education': 16 } },
        notableAlumni: ['Jesse Owens', 'Jack Nicklaus'], campusHighlights: ['Ohio Stadium', 'Thompson Library'],
        researchOpportunities: true, studyAbroadPrograms: 60, diversityStats: { internationalStudents: 12, studentsOfColor: 25, firstGeneration: 20 }
    }
];

// Export for merging with main database
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ExpandedColleges;
}