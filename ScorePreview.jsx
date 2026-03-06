import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Users, Clock, ShieldAlert } from "lucide-react";

const MOCK_FLAGS = [
  { icon: AlertTriangle, label: "Fear Trigger Detected", color: "text-red-400", bg: "bg-red-500/8", border: "border-red-500/15" },
  { icon: Users, label: "Us vs Them Framing", color: "text-orange-400", bg: "bg-orange-500/8", border: "border-orange-500/15" },
  { icon: Clock, label: "Urgency Language", color: "text-amber-400", bg: "bg-amber-500/8", border: "border-amber-500/15" },
];

export default function ScorePreview() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-10 p-6 rounded-2xl bg-white/[0.015] border border-white/[0.06] backdrop-blur-sm relative overflow-hidden"
    >
      {/* "Example output" label */}
      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06]">
        <span className="text-[9px] uppercase tracking-[0.2em] text-gray-600 font-semibold">Example Output</span>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        {/* Score circle preview */}
        <div className="shrink-0 flex flex-col items-center">
          <div className="relative w-20 h-20">
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="6" />
              <motion.circle
                cx="40" cy="40" r="32"
                fill="none"
                stroke="#ef4444"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="201"
                initial={{ strokeDashoffset: 201 }}
                animate={{ strokeDashoffset: 201 * 0.18 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.8 }}
                transform="rotate(-90 40 40)"
                style={{ filter: "drop-shadow(0 0 6px #ef4444)" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-red-400 leading-none">82</span>
              <span className="text-[8px] text-red-400/60 uppercase tracking-wide">score</span>
            </div>
          </div>
          <span className="text-[10px] text-gray-600 mt-2 uppercase tracking-wider">Manipulation Score</span>
        </div>

        {/* Flags */}
        <div className="flex-1 space-y-2 w-full">
          <p className="text-[10px] uppercase tracking-[0.18em] text-gray-600 font-semibold mb-3">Detected Patterns</p>
          {MOCK_FLAGS.map((flag, i) => (
            <motion.div
              key={flag.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.15 }}
              className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl ${flag.bg} border ${flag.border}`}
            >
              <flag.icon className={`w-3.5 h-3.5 ${flag.color} shrink-0`} />
              <span className={`text-xs font-medium ${flag.color}`}>{flag.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle shimmer overlay */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.01) 0%, transparent 60%)" }} />
    </motion.div>
  );
}