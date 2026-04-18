export const getCourseRecommendations = (stream, score, total) => {
  const percentage = (score / total) * 100;
  
  switch (stream) {
    case 'Engineering':
      if (score >= 193) {
        return [
          { name: 'Computer Science (CSE) - Top Tier', match: 'High' },
          { name: 'AI & Data Science (AI & DS) - Top Tier', match: 'High' },
          { name: 'Information Technology (IT) - Top Tier', match: 'High' },
          { name: 'Cyber Security - Top Tier', match: 'High' },
          { name: 'Computer Science & Business System (CSBS)', match: 'High' }
        ];
      } else if (score >= 180) {
        return [
          { name: 'AI & Machine Learning (AI & ML) - Top Tier', match: 'High' },
          { name: 'CSE / IT - Mid-Tier Colleges', match: 'High' },
          { name: 'Electronics & Comm (ECE) - Top Tier', match: 'High' },
          { name: 'Mechanical / EEE - Top Tier', match: 'Medium' },
          { name: 'Biotechnology / Chemical - Top Tier', match: 'Medium' }
        ];
      } else if (score >= 160) {
        return [
          { name: 'Computer Science (CSE) - Average Colleges', match: 'High' },
          { name: 'Information Technology (IT) - Average Colleges', match: 'High' },
          { name: 'Electronics & Comm (ECE) - Mid-Tier', match: 'High' },
          { name: 'Mechanical / EEE - Mid-Tier', match: 'Medium' },
          { name: 'AI & DS - Average Colleges', match: 'Medium' }
        ];
      } else if (score >= 140) {
        return [
          { name: 'Mechanical Engineering - Average Colleges', match: 'High' },
          { name: 'Electrical & Electronics (EEE)', match: 'High' },
          { name: 'Civil Engineering - Mid-Tier', match: 'Medium' },
          { name: 'Agricultural Engineering', match: 'High' },
          { name: 'Textile / Fashion Technology', match: 'Medium' }
        ];
      } else {
        return [
          { name: 'Civil / Automobile Engineering', match: 'High' },
          { name: 'Petroleum / Pharmaceutical Tech', match: 'High' },
          { name: 'Ceramic / Apparel Technology', match: 'Medium' },
          { name: 'Production Engineering', match: 'Medium' }
        ];
      }

    case 'Medical':
      if (score >= 600) {
        return [
          { name: 'MBBS (Top Govt/Private)', match: 'High' },
          { name: 'BDS (Dental)', match: 'High' }
        ];
      } else if (score >= 400) {
        return [
          { name: 'BDS (Dental)', match: 'High' },
          { name: 'BSMS (Siddha)', match: 'High' },
          { name: 'BAMS (Ayurveda)', match: 'Medium' },
          { name: 'BHMS (Homeopathy)', match: 'Medium' }
        ];
      } else {
        return [
          { name: 'Allied Health Sciences (B.Sc)', match: 'High' },
          { name: 'B.Pharm / D.Pharm', match: 'High' },
          { name: 'Management Quota Options', match: 'Medium' }
        ];
      }

    case 'Nursing':
      if (percentage >= 85) {
        return [
          { name: 'B.Sc Nursing (Top Govt Colleges)', match: 'High' },
          { name: 'B.Sc Nursing (Top Private)', match: 'High' }
        ];
      } else if (percentage >= 65) {
        return [
          { name: 'B.Sc Nursing (Private Affiliated)', match: 'High' },
          { name: 'Post Basic B.Sc Nursing', match: 'Medium' }
        ];
      } else {
        return [
          { name: 'GNM (General Nursing)', match: 'High' },
          { name: 'ANM (Auxiliary Nursing)', match: 'High' }
        ];
      }

    case 'Arts & Science':
      if (percentage >= 85) {
        return [
          { name: 'B.Com (General) / A&F', match: 'High' },
          { name: 'B.Sc Computer Science', match: 'High' },
          { name: 'B.Sc Visual Communication', match: 'Medium' }
        ];
      } else if (percentage >= 70) {
        return [
          { name: 'BBA / BCA', match: 'High' },
          { name: 'B.Sc (Physics/Chemistry/Maths)', match: 'High' },
          { name: 'B.Com (Corporate Secretaryship)', match: 'Medium' }
        ];
      } else {
        return [
          { name: 'B.A. English / History', match: 'High' },
          { name: 'B.A. Economics', match: 'High' },
          { name: 'B.Sc (Botany/Zoology)', match: 'Medium' }
        ];
      }

    case 'Commerce':
      if (percentage >= 85) {
        return [
          { name: 'B.Com (Honours)', match: 'High' },
          { name: 'Chartered Accountancy (CA) path', match: 'High' },
          { name: 'B.Com (Accounting & Finance)', match: 'Medium' }
        ];
      } else if (percentage >= 70) {
        return [
          { name: 'B.Com (General)', match: 'High' },
          { name: 'Business Administration (BBA)', match: 'High' },
          { name: 'B.Com (Bank Management)', match: 'Medium' }
        ];
      } else {
        return [
          { name: 'B.Com (Corporate Secretaryship)', match: 'High' },
          { name: 'BA Economics', match: 'Medium' }
        ];
      }
  }
  return [];
};

export const getCollegeRecommendations = (stream, score, colleges, total = 200) => {
  if (!colleges || colleges.length === 0) return [];

  const percentage = total > 0 ? (score / total) * 100 : 0;

  if (stream === 'Engineering') {
    // Top Tier Codes (based on historical high cutoffs)
    const topTierCodes = ['0001', '0002', '0004', '2006', '1315', '5008', '2007', '2005', '5012', '1317'];
    // Mid Tier Codes
    const midTierCodes = ['1211', '1304', '1419', '1210', '1399', '1309', '1113', '1112', '1422', '1120'];
    const averageReliableCodes = ['1101', '1106', '1202', '1504', '2611', '2711', '3806', '4960', '5901'];
    const foundationalCodes = ['1438', '1431', '1420', '1518', '1519', '2345', '2606', '1402', '1407']; 

    if (score >= 193) {
      return colleges.filter(c => topTierCodes.includes(c.code)).map(c => ({ ...c, tier: 'Top Tier' }));
    } else if (score >= 175) {
      return colleges.filter(c => midTierCodes.includes(c.code)).map(c => ({ ...c, tier: 'High Chance' }));
    } else if (score >= 150) {
      return colleges.filter(c => averageReliableCodes.includes(c.code)).map(c => ({ ...c, tier: 'Average/Mid' }));
    } else {
      return colleges.filter(c => foundationalCodes.includes(c.code)).map(c => ({ ...c, tier: 'Possible Match' }));
    }
  }

  if (stream === 'Arts & Science' || stream === 'Commerce') {
    const topTierCodes = ['CHE001', 'CHE002', 'CHE003', 'COI001', 'TRY001'];
    const midTierCodes = ['CHE007', 'CHE009', 'CHE010', 'COI003', 'MDU001', 'MDU003'];
    const averageCodes = ['CHE011', 'SAL001', 'ERD001', 'TIR001', 'THU001', 'KNY001'];
    const basicCodes = ['KPM007', 'TVM001', 'TVM002', 'GOV003', 'GOV005'];

    if (percentage >= 90) {
      return colleges.filter(c => topTierCodes.includes(c.code)).map(c => ({ ...c, tier: 'Top Tier' }));
    } else if (percentage >= 75) {
      return colleges.filter(c => midTierCodes.includes(c.code)).map(c => ({ ...c, tier: 'High Chance' }));
    } else if (percentage >= 55) {
      return colleges.filter(c => averageCodes.includes(c.code)).map(c => ({ ...c, tier: 'Average/Mid' }));
    } else {
      return colleges.filter(c => basicCodes.includes(c.code)).map(c => ({ ...c, tier: 'Possible Match' }));
    }
  }

  if (stream === 'Nursing') {
    const topTierCodes = ['GOVN01', 'GOVN02', 'PRIN01', 'PRIN03'];
    const midTierCodes = ['CHN001', 'CHN005', 'CES001', 'MTS001', 'PRIN04'];
    const averageCodes = ['CHN002', 'CES002', 'MTS002', 'CES005', 'OTH001'];
    const basicCodes = ['OTH005', 'OTH006', 'TKK002', 'CES006'];
    
    if (percentage >= 85) {
      return colleges.filter(c => topTierCodes.includes(c.code)).map(c => ({ ...c, tier: 'Top Tier' }));
    } else if (percentage >= 70) {
      return colleges.filter(c => midTierCodes.includes(c.code)).map(c => ({ ...c, tier: 'High Chance' }));
    } else if (percentage >= 55) {
      return colleges.filter(c => averageCodes.includes(c.code)).map(c => ({ ...c, tier: 'Average/Mid' }));
    } else {
       return colleges.filter(c => basicCodes.includes(c.code)).map(c => ({ ...c, tier: 'Possible Match' }));
    }
  }

  return [];
};
