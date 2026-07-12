'use client';

import { motion } from 'framer-motion';

const PRIORITY_STYLES = {
  P0: { text: '#166534', border: '#22c55e', dot: '#16a34a', fallbackLabel: 'Interview Immediately' },
  P1: { text: '#854d0e', border: '#eab308', dot: '#ca8a04', fallbackLabel: 'Strong Shortlist' },
  P2: { text: '#9a3412', border: '#f97316', dot: '#ea580c', fallbackLabel: 'Review Later' },
  P3: { text: '#991b1b', border: '#ef4444', dot: '#dc2626', fallbackLabel: 'Reject' },
};

export default function PriorityBadge({ level, label }) {
  const style = PRIORITY_STYLES[level] || {
    bg: '#f3f4f6', text: '#1f2937', dot: '#4b5563', fallbackLabel: 'Unknown'
  };

  const displayLabel = label || style.fallbackLabel;

  return (
    <motion.div
      layout
      animate={{
        backgroundColor: style.bg,
        color: style.text,
      }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="inline-flex items-center gap-2 px-2.5 py-1 text-xs rounded font-semibold shadow-md shrink-0"
    >
      <motion.div
        animate={{ backgroundColor: style.dot }}
        transition={{ duration: 0.4 }}
        className="w-2 h-2 rounded-full shadow-sm"
      />
      <span>{level} - {displayLabel}</span>
    </motion.div>
  );
}
