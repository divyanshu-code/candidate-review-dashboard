export const getPriorityColor = (priorityLevel) => {
  switch (priorityLevel) {
    case 'P0':
      return 'bg-green-100 text-green-800 border-green-500';
    case 'P1':
      return 'bg-yellow-100 text-yellow-800 border-yellow-500';
    case 'P2':
      return 'bg-orange-100 text-orange-800 border-orange-500';
    case 'P3':
      return 'bg-red-100 text-red-800 border-red-500';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-500';
  }
};

export const SCORE_THRESHOLDS = {
  HIGH: 80,
  MEDIUM: 60,
  LOW: 40,
};
