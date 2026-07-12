'use client';

import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

export default function SummaryPanel() {
  const candidates = useSelector((state) => state.candidates.candidates);

  // Compute metrics reactively
  const metrics = useMemo(() => {
    let reviewed = 0;
    let pending = 0;
    let shortlisted = 0;

    candidates.forEach((c) => {
      if (c.reviewStatus === 'Reviewed') reviewed++;
      if (c.reviewStatus === 'Pending') pending++;
      if (c.priorityLevel === 'P0' || c.priorityLevel === 'P1') shortlisted++;
    });

    return [
      { id: 'total', label: 'Total Candidates', value: candidates.length },
      { id: 'reviewed', label: 'Reviewed', value: reviewed },
      { id: 'shortlisted', label: 'Shortlisted (P0 & P1)', value: shortlisted },
      { id: 'pending', label: 'Pending Review', value: pending },
    ];
  }, [candidates]);

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    },
  };

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {metrics.map((metric) => (
        <motion.div
          key={metric.id}
          variants={itemVariants}
          whileHover={{ y: -5, scale: 1.02 }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 flex flex-col justify-center items-start relative overflow-hidden group transition-all"
        >
          {/* Subtle glow on hover */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/0 via-white/0 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-gray-500 mb-2 drop-shadow-sm">
            {metric.value}
          </div>
          <div className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
            {metric.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
