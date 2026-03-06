import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion, AnimatePresence } from "framer-motion";
import TextInput from "@/components/analyzer/TextInput";
import AnalysisResult from "@/components/analyzer/AnalysisResult";
import ExamplePicker from "@/components/analyzer/ExamplePicker";
import HowItWorks from "@/components/analyzer/HowItWorks";
import ScorePreview from "@/components/analyzer/ScorePreview";
import { Shield, RotateCcw, Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Analyze() {
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [prefill, setPrefill] = useState({ text: "", source: "article" });

  const handleAnalyze = async (text, sourceType) => {
    setIsLoading(true);
    setAnalysis(null);

    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `You are an expert cognitive bias and media manipulation analyst. Analyze the following ${sourceType} text for psychological manipulation techniques.

TEXT TO ANALYZE:
"""
${text}
"""

Score each dimension from 0 to 100, where 0 = no manipulation detected, 100 = extreme manipulation.

Dimensions to score:
1. Emotional Manipulation - Appeals to emotion over logic, guilt-tripping, sympathy exploitation
2. Loaded Language - Biased, charged words designed to influence opinion without evidence
3. Fear Triggers - Fearmongering, catastrophizing, threat amplification
4. False Urgency - Artificial time pressure, "act now", manufactured crises
5. Polarization Framing - Us vs them, false dichotomies, demonizing opposing views

For overall_score, calculate a weighted average considering severity.

Identify specific phrases that are manipulative. For each, categorize as: emotional_manipulation, loaded_language, fear_trigger, false_urgency, or polarization.

Be precise. If the text is neutral/factual, scores should be low. Only flag genuine manipulation.`,
      response_json_schema: {
        type: "object",
        properties: {
          overall_score: { type: "number" },
          emotional_manipulation: { type: "number" },
          loaded_language: { type: "number" },
          fear_triggers: { type: "number" },
          false_urgency: { type: "number" },
          polarization: { type: "number" },
          flagged_phrases: {
            type: "array",
            items: {
              type: "object",
              properties: {
                phrase: { type: "string" },
                category: { type: "string" },
                explanation: { type: "string" }
              }
            }
          },
          summary: { type: "string" },
          recommendation: { type: "string" }
        }
      }
    });

    const analysisData = {
      original_text: text,
      source_type: sourceType,
      overall_score: result.overall_score,
      emotional_manipulation: result.emotional_manipulation,
      loaded_language: result.loaded_language,
      fear_triggers: result.fear_triggers,
      false_urgency: result.false_urgency,
      polarization: result.polarization,
      flagged_phrases: result.flagged_phrases || [],
      summary: result.summary,
      recommendation: result.recommendation
    };

    await base44.entities.Analysis.create(analysisData);
    setAnalysis(analysisData);
    setIsLoading(false);
  };

  const handleExample = (text, sourceType) => {
    setPrefill({ text, source: sourceType });
  };

  const handleReset = () => {
    setAnalysis(null);
    setPrefill({ text: "", source: "article" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-20">

        {/* Engine badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end mb-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07]">
            <Microscope className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-[0.18em]">
              AI Cognitive Bias Engine v1.0
            </span>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
              TruthLens Analyzer
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Detect Manipulation
          </h1>
          <p className="mt-4 text-gray-400 max-w-lg mx-auto text-sm leading-relaxed">
            We analyze <span className="text-white font-medium">psychological persuasion patterns</span> — not just facts.
            Paste any text and reveal the invisible architecture of manipulation built into it.
          </p>
        </motion.div>

        {/* Input or Results */}
        <AnimatePresence mode="wait">
          {!analysis && !isLoading ? (
            <motion.div key="input" exit={{ opacity: 0, y: -20 }} className="space-y-6">
              <TextInput
                onAnalyze={handleAnalyze}
                isLoading={isLoading}
                prefillText={prefill.text}
                prefillSource={prefill.source}
              />
              <ExamplePicker onSelect={handleExample} />
              <ScorePreview />
              <HowItWorks />
            </motion.div>
          ) : isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 gap-6"
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-2 border-blue-500/10 border-t-blue-500 animate-spin" />
                <div className="w-24 h-24 rounded-full border-2 border-red-500/10 border-b-red-500/50 animate-spin absolute inset-0" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
                <Shield className="w-8 h-8 text-blue-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-semibold text-gray-200">Scanning for manipulation patterns...</p>
                <p className="text-xs text-gray-600">Analyzing emotional triggers, loaded language & cognitive bias axes</p>
              </div>
              {/* Scanning steps */}
              <div className="flex flex-col items-center gap-2 mt-2">
                {["Detecting emotional triggers", "Mapping bias patterns", "Scoring manipulation axes"].map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0.4] }}
                    transition={{ delay: i * 0.6, duration: 1.2, repeat: Infinity, repeatDelay: 1.2 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-[11px] text-gray-600">{step}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex justify-end mb-6">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="rounded-xl border-white/10 text-gray-400 hover:text-white hover:border-white/20 bg-transparent h-9 text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5 mr-2" />
                  Analyze New Text
                </Button>
              </div>
              <AnalysisResult analysis={analysis} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}