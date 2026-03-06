import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const categoryStyles = {
  "emotional_manipulation": { bg: "bg-rose-500/10", text: "text-rose-400", border: "border-rose-500/20" },
  "loaded_language": { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" },
  "fear_trigger": { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
  "false_urgency": { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/20" },
  "polarization": { bg: "bg-sky-500/10", text: "text-sky-400", border: "border-sky-500/20" },
};

export default function FlaggedPhrase({ phrase, category, explanation, index }) {
  const [expanded, setExpanded] = useState(false);
  const style = categoryStyles[category] || categoryStyles["emotional_manipulation"];
  const displayCategory = category?.replace(/_/g, " ") || "manipulation";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`rounded-xl border ${style.border} ${style.bg} backdrop-blur-sm overflow-hidden cursor-pointer`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-4 flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-white font-medium text-sm leading-relaxed">
            "{phrase}"
          </p>
          <Badge className={`mt-2 ${style.bg} ${style.text} border-0 text-[10px] uppercase tracking-wider`}>
            {displayCategory}
          </Badge>
        </div>
        <button className="text-gray-500 hover:text-gray-300 transition-colors mt-1 shrink-0">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/5"
          >
            <p className="p-4 text-sm text-gray-400 leading-relaxed">
              {explanation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}