import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScanSearch, Loader2 } from "lucide-react";

export default function TextInput({ onAnalyze, isLoading, prefillText, prefillSource }) {
  const [text, setText] = useState("");
  const [sourceType, setSourceType] = useState("article");

  useEffect(() => {
    if (prefillText) setText(prefillText);
    if (prefillSource) setSourceType(prefillSource);
  }, [prefillText, prefillSource]);

  const handleSubmit = () => {
    if (!text.trim() || isLoading) return;
    onAnalyze(text.trim(), sourceType);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="relative">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste any article, tweet, headline, or social media post here..."
          className="min-h-[180px] bg-white/[0.03] border-white/[0.08] text-gray-100 placeholder:text-gray-600 text-sm leading-relaxed resize-none rounded-2xl p-5 focus:border-blue-500/30 focus:ring-blue-500/10 transition-all"
        />
        {text.length > 0 && (
          <span className="absolute bottom-3 right-3 text-[10px] text-gray-600 tabular-nums">
            {text.length} chars
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <Select value={sourceType} onValueChange={setSourceType}>
          <SelectTrigger className="w-full sm:w-44 bg-white/[0.03] border-white/[0.08] text-gray-300 rounded-xl h-11">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-[#14141f] border-white/10">
            <SelectItem value="article">📰 Article</SelectItem>
            <SelectItem value="tweet">🐦 Tweet</SelectItem>
            <SelectItem value="social_media">📱 Social Media</SelectItem>
            <SelectItem value="headline">📢 Headline</SelectItem>
            <SelectItem value="other">📝 Other</SelectItem>
          </SelectContent>
        </Select>

        <Button
          onClick={handleSubmit}
          disabled={!text.trim() || isLoading}
          className="flex-1 sm:flex-none h-11 rounded-xl font-semibold px-6 transition-all duration-300 disabled:opacity-30
            bg-gradient-to-r from-blue-600 to-blue-500
            hover:from-blue-500 hover:to-blue-400
            shadow-[0_0_20px_rgba(59,130,246,0.25)] hover:shadow-[0_0_30px_rgba(59,130,246,0.45)]
            border border-blue-400/20 hover:scale-[1.02] active:scale-100"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Scanning...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <ScanSearch className="w-4 h-4" />
              Analyze Text
            </span>
          )}
        </Button>
      </div>

      <p className="text-[11px] text-gray-600 text-center">
        Press ⌘+Enter to analyze · AI-powered cognitive bias detection
      </p>
    </motion.div>
  );
}