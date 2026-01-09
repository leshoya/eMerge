"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BarChart3, TrendingUp, Clock, MessageSquare, ArrowLeft, RotateCcw, Check } from "lucide-react"

interface FeedbackDashboardProps {
  data: any
  onNewInterview: () => void
  onBackHome: () => void
}

export default function FeedbackDashboard({ data, onNewInterview, onBackHome }: FeedbackDashboardProps) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    setAnimated(true)
  }, [])

  const scores = [
    { label: "Structure & Framework", value: data.structure, color: "#22C55E" },
    { label: "Communication", value: data.communication, color: "#3b82f6" },
    { label: "Insights & Creativity", value: data.insights, color: "#8b5cf6" },
    { label: "Response Time", value: data.responseTime, color: "#f59e0b" },
  ]

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-primary"
    if (score >= 60) return "text-amber-500"
    return "text-destructive"
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-green-50 border-green-200"
    if (score >= 60) return "bg-amber-50 border-amber-200"
    return "bg-red-50 border-red-200"
  }

  const getRecommendations = () => {
    const base = [
      "Structure your answers using frameworks like MECE, 2x2 matrices, or issue trees.",
      "Start with a clear hypothesis and validate it throughout your answer.",
      "Quantify your impact - use numbers and metrics wherever possible.",
      "Practice synthesizing your answer into a clear 'so what' at the end.",
    ]

    if (data.interviewType === "Product Sense") {
      return [
        ...base,
        "Always start by clarifying the user segment and their pain points.",
        "Use the CIRCLES framework: Comprehend, Identify, Report, Cut, List, Evaluate, Summarize.",
      ]
    } else if (data.interviewType === "Case Interview") {
      return [
        ...base,
        "Break down the problem into 3-4 buckets before diving deep.",
        "Always tie your recommendation back to the client's objective.",
      ]
    }
    return base
  }

  return (
    <div className="min-h-screen bg-background grid-background">
      {/* Header - Updated brand */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
              <rect x="4" y="4" width="24" height="24" rx="4" stroke="#1a1a1a" strokeWidth="2" />
              <path d="M10 16h12M16 10v12" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <h1 className="text-2xl font-bold text-foreground">Interview Feedback</h1>
          </div>
          <Button
            variant="outline"
            onClick={onBackHome}
            className="flex items-center gap-2 rounded-full bg-transparent"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overall Score */}
        <div className="mb-12 flex flex-col md:flex-row gap-8 items-center">
          <div
            className={`flex-1 ${getScoreBgColor(data.overallScore)} rounded-3xl border p-12 text-center transition-all duration-1000 ${animated ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
          >
            <p className="text-muted-foreground mb-4">Overall Performance Score</p>
            <div className={`text-7xl font-bold mb-4 ${getScoreColor(data.overallScore)}`}>
              {animated ? data.overallScore : 0}%
            </div>
            <p className="text-muted-foreground">
              {data.overallScore >= 80
                ? "Excellent! You're well-prepared for PM & consulting interviews."
                : data.overallScore >= 60
                  ? "Good progress! Focus on the areas below to reach interview-ready status."
                  : "Keep practicing! Review frameworks and try structuring your answers more clearly."}
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4 flex-1">
            <Card className="p-6 bg-card border-border">
              <div className="flex items-center gap-3 mb-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Questions</span>
              </div>
              <p className="text-3xl font-bold text-foreground">{data.responses.length}</p>
            </Card>
            <Card className="p-6 bg-card border-border">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Avg Response</span>
              </div>
              <p className="text-3xl font-bold text-foreground">2:15</p>
            </Card>
            <Card className="p-6 bg-card border-border">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Strongest</span>
              </div>
              <p className="text-3xl font-bold text-foreground">{Math.max(...scores.map((s) => s.value))}%</p>
            </Card>
            <Card className="p-6 bg-card border-border">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-5 h-5 text-amber-500" />
                <span className="text-sm text-muted-foreground">Focus Area</span>
              </div>
              <p className="text-3xl font-bold text-foreground">{Math.min(...scores.map((s) => s.value))}%</p>
            </Card>
          </div>
        </div>

        {/* Category Scores */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Performance by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scores.map((score) => (
              <Card key={score.label} className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">{score.label}</h3>
                  <span className={`text-2xl font-bold ${getScoreColor(score.value)}`}>{score.value}%</span>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-1000 rounded-full"
                    style={{
                      width: animated ? `${score.value}%` : "0%",
                      backgroundColor: score.color,
                    }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  {score.value >= 80
                    ? "Excellent - consultant/PM ready"
                    : score.value >= 60
                      ? "Good foundation - keep practicing"
                      : "Needs work - focus on frameworks"}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Question-by-Question Analysis</h2>
          <div className="space-y-4">
            {data.questions.map((question: string, idx: number) => (
              <Card key={idx} className="p-6 bg-card border-border hover:border-primary/50 transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Question {idx + 1}</p>
                    <p className="font-semibold text-foreground">{question}</p>
                  </div>
                  <span className="text-sm font-mono text-muted-foreground">2:15</span>
                </div>
                <div className="bg-muted border border-border rounded-lg p-4">
                  <p className="text-sm text-foreground">{data.responses[idx] || "No response recorded"}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Recommendations - Updated for PM/Consulting */}
        <div className="mb-12 bg-primary/5 rounded-2xl border border-primary/20 p-8">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Recommendations for Improvement</h2>
          <ul className="space-y-3">
            {getRecommendations().map((tip, idx) => (
              <li key={idx} className="flex gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onNewInterview}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2 rounded-full px-8"
          >
            <RotateCcw className="w-5 h-5" />
            Practice Another Interview
          </Button>
          <Button
            onClick={onBackHome}
            variant="outline"
            size="lg"
            className="flex items-center gap-2 rounded-full px-8 bg-transparent"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  )
}
