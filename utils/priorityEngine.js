export function calculatePriority(candidate) {
  const {
    assignmentScore = 0,
    videoScore = 0,
    atsScore = 0,
    githubScore = 0,
    communicationScore = 0,
  } = candidate;

  // 1. Compute a weighted Priority Score
  const priorityScore = 
    (assignmentScore * 0.30) +
    (videoScore * 0.25) +
    (atsScore * 0.20) +
    (githubScore * 0.15) +
    (communicationScore * 0.10);

  // 2. Map to a priority band
  let priorityLevel = '';
  let priorityLabel = '';

  if (priorityScore >= 85) {
    priorityLevel = 'P0';
    priorityLabel = 'Interview Immediately';
  } else if (priorityScore >= 65) {
    priorityLevel = 'P1';
    priorityLabel = 'Strong Shortlist';
  } else if (priorityScore >= 45) {
    priorityLevel = 'P2';
    priorityLabel = 'Review Later';
  } else {
    priorityLevel = 'P3';
    priorityLabel = 'Reject';
  }

  // 3. Return the priority metadata
  return { 
    priorityScore: Number(priorityScore.toFixed(2)), 
    priorityLevel, 
    priorityLabel 
  };
}
