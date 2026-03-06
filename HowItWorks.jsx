import React from "react";
import { motion } from "framer-motion";
import { Brain, GitBranch, BarChart3 } from "lucide-react";

const STEPS = [
  {
    icon: Brain,
    number: "01",
    title: "Detect Emotional Triggers",
    desc: "Scans for language engineered to provoke fear, anger, or false urgency before logic can engage.",
    color: "text-rose-400",
    glow: "rgba(244,63,94,0.15)",
    border: "border-rose-500/10",
  },
  {
    icon: GitBranch,
    number: "02",
    title: "Identify Cognitive Bias Patterns",
    desc: "Maps 5 distinct manipulation axes including polarization, loaded language, and false framing.",
    color: "text-amber-400",
    glow: "rgba(251,191,36,0.15)",
    border: "border-amber-500/10",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Generate Manipulation Score",
    desc: "Outputs a 0–100 score with phrase-level evidence so you see exactly what's being exploited.",
    color: "text-blue-400",
    glow: "rgba(59,130,246,0.15)",
    border: "border-blue-500/10",
  },
];

export default function HowItWorks() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mt-14"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-gray-600 font-semibold text-center mb-6">
        How It Works
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className={`relative p-5 rounded-2xl bg-white/[0.02] border ${step.border} backdrop-blur-sm overflow-hidden`}
            style={{ boxShadow: `inset 0 1px 0 rgba(255,255,255,0.04)` }}
          >
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-40 pointer-events-none"
              style={{ background: step.glow, transform: "translate(30%, -30%)" }}
            />
            <div className="flex items-start gap-3">
              <div className="shrink-0">
                <step.icon className={`w-5 h-5 ${step.color}`} />
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-1.5">
                  <span className="text-[10px] font-bold tabular-nums text-gray-700">{step.number}</span>
                  <span className="text-sm font-semibold text-gray-200">{step.title}</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}