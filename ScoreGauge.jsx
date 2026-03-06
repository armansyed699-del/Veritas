import React from "react";
import { motion } from "framer-motion";

const getScoreColor = (score) => {
  if (score <= 25) return { color: "#22c55e", label: "Clean", bg: "rgba(34,197,94,0.1)" };
  if (score <= 50) return { color: "#eab308", label: "Mild", bg: "rgba(234,179,8,0.1)" };
  if (score <= 75) return { color: "#f97316", label: "Suspicious", bg: "rgba(249,115,22,0.1)" };
  return { color: "#ef4444", label: "Manipulative", bg: "rgba(239,68,68,0.1)" };
};

export default function ScoreGauge({ score, size = 200, label = "Manipulation Score" }) {
  const { color, label: scoreLabel, bg } = getScoreColor(score);
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * 0.75;
  const dashOffset = circumference * (1 - progress);
  const startAngle = 135;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-[90deg]">
          {/* Background arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="8"
            strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
            strokeDashoffset={0}
            strokeLinecap="round"
            transform={`rotate(${startAngle}, ${size / 2}, ${size / 2})`}
          />
          {/* Progress arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
            strokeLinecap="round"
            transform={`rotate(${startAngle}, ${size / 2}, ${size / 2})`}
            initial={{ strokeDashoffset: circumference * 0.75 }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-5xl font-bold tracking-tight"
            style={{ color }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            {score}
          </motion.span>
          <motion.span
            className="text-xs font-semibold uppercase tracking-widest mt-1 px-3 py-1 rounded-full"
            style={{ color, backgroundColor: bg }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {scoreLabel}
          </motion.span>
        </div>
      </div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 font-medium">{label}</p>
    </div>
  );
}