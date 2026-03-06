import React from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const EXAMPLES = [
  {
    label: "Manipulative Headline",
    emoji: "🔥",
    sourceType: "headline",
    text: `THEY ARE DESTROYING YOUR FUTURE! The radical elites are FLOODING our borders, COLLAPSING our economy, and ERASING your children's opportunities — and the mainstream media is SILENT about it. This is your LAST CHANCE to stand up before it's too late. Share this NOW before they delete it.`,
  },
  {
    label: "Neutral News Example",
    emoji: "📰",
    sourceType: "article",
    text: `The Federal Reserve raised interest rates by 0.25 percentage points on Wednesday, bringing the benchmark rate to a range of 5.25% to 5.5%. Fed Chair Jerome Powell stated that the committee will continue to assess incoming data to determine the appropriate policy path. Economists noted the decision was widely expected by markets.`,
  },
  {
    label: "Political Speech",
    emoji: "🎙️",
    sourceType: "other",
    text: `My fellow citizens, our great nation is under attack — not from outside, but from within. The other side hates everything we stand for. They want to take away your guns, your faith, your freedom. They are not just wrong — they are dangerous. Only WE can stop them. Every day we wait is a day they win. Join us NOW and fight back before America is gone forever.`,
  },
];

export default function ExamplePicker({ onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="space-y-3"
    >
      <div className="flex items-center gap-2">
        <Zap className="w-3.5 h-3.5 text-yellow-400" />
        <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500 font-semibold">
          Try an Example
        </span>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex.label}
            onClick={() => onSelect(ex.text, ex.sourceType)}
            className="group flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.07] hover:border-white/[0.14] text-left transition-all duration-200"
          >
            <span className="text-base leading-none">{ex.emoji}</span>
            <span className="text-xs font-medium text-gray-400 group-hover:text-gray-200 transition-colors whitespace-nowrap">
              {ex.label}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}