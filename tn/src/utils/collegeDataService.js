import { parseDistrict } from './districtParser';

/**
 * Service to provide detailed information about colleges including:
 * - Specific Departments/Courses
 * - Previous year mock cutoffs based on tier
 * - Official Website URL
 */

const TOP_TIER_WEBSITES = {
  '0001': 'https://ceg.annauniv.edu/',
  '0002': 'https://act.annauniv.edu/',
  '0003': 'https://sap.annauniv.edu/',
  '0004': 'https://www.mitindia.edu/',
  '2006': 'https://www.psgtech.edu/',
  '5008': 'https://www.tce.edu/',
  '1315': 'https://www.ssn.edu.in/',
  '2005': 'https://gct.ac.in/',
  'CHE001': 'https://www.presidencycollegechennai.ac.in/',
  'CHE002': 'https://www.loyolacollege.edu/',
  'CHE003': 'https://mcc.edu.in/',
  'GOVN01': 'https://www.mmc.ac.in/',
  'PRIN01': 'https://www.cmcvellore.ac.in/'
};

const ENGINEERING_DEPARTMENTS = [
  { name: 'Computer Science and Engineering', code: 'CSE' },
  { name: 'Information Technology', code: 'IT' },
  { name: 'Electronics and Communication Engineering', code: 'ECE' },
  { name: 'Artificial Intelligence and Data Science', code: 'AI&DS' },
  { name: 'Electrical and Electronics Engineering', code: 'EEE' },
  { name: 'Mechanical Engineering', code: 'MECH' },
  { name: 'Civil Engineering', code: 'CIVIL' }
];

const ARTS_DEPARTMENTS = [
  { name: 'B.Com (General)', code: 'BCOM' },
  { name: 'B.Sc Computer Science', code: 'BSC_CS' },
  { name: 'Bachelor of Computer Applications', code: 'BCA' },
  { name: 'BBA (Business Administration)', code: 'BBA' },
  { name: 'B.A. English literature', code: 'BA_ENG' }
];

const NURSING_DEPARTMENTS = [
  { name: 'B.Sc. Nursing', code: 'BSC_N' },
  { name: 'Post Basic B.Sc. Nursing', code: 'PB_BSC_N' }
];

export const getCollegeTier = (code) => {
  const topTierCodes = ['0001', '0002', '0004', '2006', '1315', '5008', '2007', '2005', '5012', '1317', 'CHE001', 'CHE002', 'CHE003', 'COI001', 'TRY001', 'GOVN01', 'GOVN02', 'PRIN01', 'PRIN03'];
  const midTierCodes = ['1211', '1304', '1419', '1210', '1399', '1309', '1113', '1112', '1422', '1120', 'CHE007', 'CHE009', 'CHE010', 'COI003', 'MDU001', 'MDU003', 'CHN001', 'CHN005', 'CES001', 'MTS001', 'PRIN04'];
  
  if (topTierCodes.includes(code)) return 'Top Tier';
  if (midTierCodes.includes(code)) return 'High Chance/Mid';
  return 'Base Tier';
};

export const getCollegeDetails = (collegeCode, stream = 'Engineering') => {
  let depts = ENGINEERING_DEPARTMENTS;
  if (stream === 'Arts & Science' || stream === 'Commerce' || stream === 'arts') depts = ARTS_DEPARTMENTS;
  if (stream === 'Nursing' || stream === 'nursing') depts = NURSING_DEPARTMENTS;

  return depts.map((dept) => ({
    ...dept
  }));
};

export const getCollegeWebsite = (collegeName, collegeCode) => {
  if (TOP_TIER_WEBSITES[collegeCode]) {
    return TOP_TIER_WEBSITES[collegeCode];
  }
  
  // Clean name for better search results
  const cleanName = collegeName.split(',')[0].replace(/\(Autonomous\)/g, '').trim();
  const query = encodeURIComponent(`${cleanName} official website`);
  return `https://www.google.com/search?q=${query}`;
};
