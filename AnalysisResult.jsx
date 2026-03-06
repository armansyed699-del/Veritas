import React from "react";
import { motion } from "framer-motion";
import { Heart, MessageSquareWarning, AlertTriangle, Timer, Swords, Lightbulb } from "lucide-react";
import ScoreGauge from "./ScoreGauge";
import AxisBar from "./AxisBar";
import FlaggedPhrase from "./FlaggedPhrase";

export default function AnalysisResult({ analysis }) {
  if (!analysis) return null;

  const axes = [
    { label: "Emotional Manipulation", score: analysis.emotional_manipulation || 0, icon: Heart, delay: 0.2 },
    { label: "Loaded Language", score: analysis.loaded_language || 0, icon: MessageSquareWarning, delay: 0.35 },
    { label: "Fear Triggers", score: analysis.fear_triggers || 0, icon: AlertTriangle, delay: 0.5 },
    { label: "False Urgency", score: analysis.false_urgency || 0, icon: Timer, delay: 0.65 },
    { label: "Polarization Framing", score: analysis.polarization || 0, icon: Swords, delay: 0.8 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Score + Axes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gauge */}
        <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-xl">
          <ScoreGauge score={analysis.overall_score || 0} size={220} />
        </div>

        {/* Axis breakdown */}
        <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-xl space-y-5">
          <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold mb-4">
            Manipulation Axes
          </h3>
          {axes.map((axis) => (
            <AxisBar key={axis.label} {...axis} />
          ))}
        </div>
      </div>

      {/* Summary */}
      {analysis.summary && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-xl"
        >
          <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold mb-3">
            Analysis Summary
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">{analysis.summary}</p>
        </motion.div>
      )}

      {/* Recommendation */}
      {analysis.recommendation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10 backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold mb-2">
                Reader Recommendation
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">{analysis.recommendation}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Flagged Phrases */}
      {analysis.flagged_phrases?.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">
            Flagged Phrases ({analysis.flagged_phrases.length})
          </h3>
          <div className="space-y-3">
            {analysis.flagged_phrases.map((fp, i) => (
              <FlaggedPhrase key={i} index={i} {...fp} />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}