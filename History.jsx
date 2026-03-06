import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { History as HistoryIcon, ArrowLeft, Trash2, ScanSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import HistoryCard from "@/components/history/HistoryCard";
import AnalysisResult from "@/components/analyzer/AnalysisResult";

export default function History() {
  const [selected, setSelected] = useState(null);

  const { data: analyses, isLoading } = useQuery({
    queryKey: ["analyses"],
    queryFn: () => base44.entities.Analysis.list("-created_date", 50),
    initialData: [],
  });

  const handleDelete = async (id) => {
    await base44.entities.Analysis.delete(id);
    setSelected(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HistoryIcon className="w-5 h-5 text-gray-500" />
              <h1 className="text-2xl font-bold tracking-tight">Analysis History</h1>
            </div>
            <p className="text-sm text-gray-500">
              {analyses.length} analysis{analyses.length !== 1 ? "es" : ""} saved
            </p>
          </div>
          <Link to={createPageUrl("Analyze")}>
            <Button className="rounded-xl bg-blue-600 hover:bg-blue-500 text-white h-10 px-5 text-sm">
              <ScanSearch className="w-4 h-4 mr-2" />
              New Analysis
            </Button>
          </Link>
        </motion.div>

        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="flex items-center justify-between mb-6">
                <Button
                  onClick={() => setSelected(null)}
                  variant="ghost"
                  className="text-gray-400 hover:text-white h-9 px-3 -ml-3"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to list
                </Button>
                <Button
                  onClick={() => handleDelete(selected.id)}
                  variant="ghost"
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-9 px-3"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>

              {/* Original text */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] mb-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-600 font-semibold mb-3">Original Text</p>
                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {selected.original_text}
                </p>
              </div>

              <AnalysisResult analysis={selected} />
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {isLoading ? (
                Array(3).fill(0).map((_, i) => (
                  <div key={i} className="h-24 rounded-2xl bg-white/[0.02] border border-white/[0.06] animate-pulse" />
                ))
              ) : analyses.length === 0 ? (
                <div className="text-center py-20">
                  <ScanSearch className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                  <p className="text-gray-500 text-sm">No analyses yet</p>
                  <Link to={createPageUrl("Analyze")}>
                    <Button className="mt-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white">
                      Analyze your first text
                    </Button>
                  </Link>
                </div>
              ) : (
                analyses.map((a, i) => (
                  <HistoryCard
                    key={a.id}
                    analysis={a}
                    index={i}
                    onClick={() => setSelected(a)}
                  />
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}