// J-B02 Grade Calculator: grade + status from numeric score
function getGrade(score) {
  if (typeof score !== 'number' || Number.isNaN(score) || score < 0 || score > 100) {
    return { grade: null, status: 'Invalid score' };
  }
  let grade;
  if (score >= 90) grade = 'A';
  else if (score >= 80) grade = 'B';
  else if (score >= 70) grade = 'C';
  else if (score >= 60) grade = 'D';
  else grade = 'F';
  return { grade, status: score >= 60 ? 'Pass' : 'Fail' };
}

// --- checks (boundaries!) ---
[100, 90, 89.99, 80, 70, 60, 59, 0, -1, 101, NaN, '85'].forEach(s =>
  console.log(s, '->', getGrade(s)));
