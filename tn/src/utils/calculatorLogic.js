export const calculateCutoff = (board, stream, marks) => {
  if (!marks) return null;

  try {
    switch (stream) {
      case 'Engineering': {
        // TNEA Engineering Cutoff: Maths + Physics/2 + Chemistry/2 (applies to TN State Board & CBSE)
        const m = parseFloat(marks.maths) || 0;
        const p = parseFloat(marks.physics) || 0;
        const c = parseFloat(marks.chemistry) || 0;
        const cutoff = (m + p / 2 + c / 2).toFixed(2);
        
        let message = 'Average';
        if (cutoff >= 190) message = 'Excellent chance for Top Colleges';
        else if (cutoff >= 160) message = 'Good chance for Mid-tier Colleges';
        
        return { score: cutoff, total: 200, message, label: 'TNEA Cutoff' };
      }

      case 'Medical': {
        // NEET (Both Boards)
        const neetScore = parseFloat(marks.neet) || 0;
        let message = '';
        if (neetScore > 600) message = 'Top colleges possible';
        else if (neetScore >= 400) message = 'Moderate chance';
        else message = 'Low chance';
        
        return { score: neetScore, total: 720, message, label: 'NEET Score' };
      }

      case 'Nursing': {
        const b = parseFloat(marks.biology) || 0;
        const p = parseFloat(marks.physics) || 0;
        const c = parseFloat(marks.chemistry) || 0;
        const percentage = (((b + p + c) / 300) * 100).toFixed(2);
        let message = percentage >= 70 ? 'Good chances for B.Sc Nursing' : 'Average chances';
        return { score: percentage, total: 100, message, label: 'Percentage' };
      }

      case 'Arts & Science': {
        const total = parseFloat(marks.totalMarks) || 1;
        const obtained = parseFloat(marks.obtainedMarks) || 0;
        let percentage = ((obtained / total) * 100).toFixed(2);
        if (percentage > 100) percentage = 100;
        return { score: percentage, total: 100, message: 'General Admission Metric', label: 'Percentage' };
      }

      case 'Commerce': {
        const acc = parseFloat(marks.accountancy) || 0;
        const eco = parseFloat(marks.economics) || 0;
        const bus = parseFloat(marks.business) || 0;
        const percentage = (((acc + eco + bus) / 300) * 100).toFixed(2);
        return { score: percentage, total: 100, message: 'Based on core commerce subjects', label: 'Average / Percentage' };
      }

      default:
        return null;
    }
  } catch (error) {
    return null;
  }
};
