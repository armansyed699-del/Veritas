import React from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Clock, ArrowRight } from "lucide-react";

const getScoreColor = (score) => {
  if (score <= 25) return "text-green-400 bg-green-500/10";
  if (score <= 50) return "text-yellow-400 bg-yellow-500/10";
  if (score <= 75) return "text-orange-400 bg-orange-500/10";
  return "text-red-400 bg-red-500/10";
};

const getScoreLabel = (score) => {
  if (score <= 25) return "Clean";
  if (score <= 50) return "Mild";
  if (score <= 75) return "Suspicious";
  return "Manipulative";
};

export default function HistoryCard({ analysis, onClick, index }) {
  const scoreStyle = getScoreColor(analysis.overall_score || 0);
  const truncated = (analysis.original_text || "").slice(0, 120);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className="group p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04] cursor-pointer transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-300 leading-relaxed line-clamp-2">
            {truncated}{truncated.length < (analysis.original_text || "").length ? "..." : ""}
          </p>
          <div className="flex items-center gap-3 mt-3">
            <Badge variant="outline" className="text-[10px] uppercase tracking-wider border-white/10 text-gray-500">
              {analysis.source_type?.replace(/_/g, " ") || "text"}
            </Badge>
            <span className="text-[10px] text-gray-600 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {analysis.created_date ? format(new Date(analysis.created_date), "MMM d, h:mm a") : "—"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className={`px-3 py-1.5 rounded-lg ${scoreStyle} text-center`}>
            <div className="text-lg font-bold tabular-nums">{analysis.overall_score}</div>
            <div className="text-[9px] uppercase tracking-wider opacity-70">{getScoreLabel(analysis.overall_score)}</div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </motion.div>
  );
}