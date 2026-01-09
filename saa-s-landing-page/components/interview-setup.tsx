"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, Lock, ChevronRight, ArrowRight, Lightbulb, Target, AlertTriangle } from "lucide-react"

interface InterviewSetupProps {
  onStart: (config: any) => void
}

const currentRoles = [
  "Software Engineer",
  "Data Scientist",
  "CS Student",
  "Data Analyst",
  "DevOps Engineer",
  "QA Engineer",
  "Technical PM",
  "Other Tech Role",
]

const targetRoleCategories = {
  "Product Management": ["Product Manager", "Associate PM (APM)", "Product Analyst", "Strategy & Ops"],
  Consulting: ["Management Consultant", "Business Analyst", "Strategy Consultant", "Tech Consultant"],
}

const companies = {
  "Product Management": ["Google", "Meta", "Amazon", "Microsoft", "Apple", "Stripe"],
  Consulting: ["McKinsey", "BCG", "Bain", "Deloitte", "Accenture", "EY-Parthenon"],
}

const interviewTypes = ["Product Sense", "Case Interview", "Behavioral", "Estimation"]

const difficulties = ["Entry", "Mid-Level", "Senior"]
const lengths = [
  { label: "Quick (3 questions)", value: 3 },
  { label: "Standard (5 questions)", value: 5 },
  { label: "Full (8 questions)", value: 8 },
]

const skillMappings: Record<string, Record<string, { transferable: string[]; toLearn: string[] }>> = {
  "Software Engineer": {
    "Product Manager": {
      transferable: ["Technical depth", "System design thinking", "Data analysis", "Agile methodology"],
      toLearn: ["User research", "Go-to-market strategy", "Stakeholder management", "Roadmap prioritization"],
    },
    "Management Consultant": {
      transferable: ["Problem decomposition", "Analytical thinking", "Technical expertise", "Project delivery"],
      toLearn: ["Business frameworks", "Client communication", "Slide storytelling", "Case math"],
    },
  },
  "Data Scientist": {
    "Product Manager": {
      transferable: ["Data-driven decision making", "A/B testing", "SQL & analytics", "Hypothesis testing"],
      toLearn: ["Product strategy", "User empathy", "Cross-functional leadership", "Feature prioritization"],
    },
    "Management Consultant": {
      transferable: ["Quantitative analysis", "Statistical modeling", "Insight generation", "Data storytelling"],
      toLearn: ["MECE frameworks", "Consulting toolkit", "Executive presence", "Recommendation synthesis"],
    },
  },
  "CS Student": {
    "Product Manager": {
      transferable: ["Technical understanding", "Logical thinking", "Project experience", "Curiosity"],
      toLearn: ["Industry knowledge", "Product intuition", "Business metrics", "Communication skills"],
    },
    "Management Consultant": {
      transferable: ["Problem solving", "Analytical skills", "Quick learning", "Team projects"],
      toLearn: ["Business fundamentals", "Case frameworks", "Professional communication", "Industry expertise"],
    },
  },
}

const roleExpectations: Record<string, { skills: string[]; behaviors: string[]; mistakes: string[] }> = {
  "Product Manager": {
    skills: ["Product sense", "Data analysis", "Technical communication", "User empathy"],
    behaviors: ["Structured thinking", "Customer obsession", "Bias for action", "Collaborative leadership"],
    mistakes: ["Jumping to solutions", "Ignoring constraints", "Weak prioritization", "No metrics focus"],
  },
  "Associate PM (APM)": {
    skills: ["Analytical ability", "Communication", "Technical aptitude", "Curiosity"],
    behaviors: ["Fast learning", "Ownership mentality", "Cross-functional collaboration", "User focus"],
    mistakes: ["Over-engineering answers", "Not asking clarifying questions", "Ignoring business impact"],
  },
  "Management Consultant": {
    skills: ["Structured problem solving", "Quantitative analysis", "Communication", "Business acumen"],
    behaviors: ["Hypothesis-driven", "MECE thinking", "Executive presence", "Adaptability"],
    mistakes: ["Boiling the ocean", "Weak math", "No clear recommendation", "Poor structure"],
  },
  "Business Analyst": {
    skills: ["Data analysis", "Problem structuring", "Presentation", "Excel/modeling"],
    behaviors: ["Detail orientation", "Initiative", "Team collaboration", "Client focus"],
    mistakes: ["Missing the big picture", "Weak synthesis", "Poor time management"],
  },
}

export default function InterviewSetup({ onStart }: InterviewSetupProps) {
  const [currentRole, setCurrentRole] = useState("")
  const [targetCategory, setTargetCategory] = useState<"Product Management" | "Consulting" | "">("")
  const [targetRole, setTargetRole] = useState("")
  const [company, setCompany] = useState("")
  const [interviewType, setInterviewType] = useState("")
  const [difficulty, setDifficulty] = useState("")
  const [length, setLength] = useState(5)
  const [loading, setLoading] = useState(false)
  const [showExpectations, setShowExpectations] = useState(false)

  const getSkillMapping = () => {
    const currentMapping = skillMappings[currentRole]
    if (!currentMapping) return skillMappings["CS Student"]["Product Manager"]

    if (targetCategory === "Product Management") {
      return currentMapping["Product Manager"] || skillMappings["CS Student"]["Product Manager"]
    } else {
      return currentMapping["Management Consultant"] || skillMappings["CS Student"]["Management Consultant"]
    }
  }

  const getExpectations = () => {
    return roleExpectations[targetRole] || roleExpectations["Product Manager"]
  }

  const handleStart = async () => {
    if (!currentRole || !targetRole || !company || !difficulty || !interviewType) {
      alert("Please fill in all fields")
      return
    }

    setLoading(true)
    setTimeout(() => {
      onStart({
        currentRole,
        targetRole,
        company,
        interviewType,
        difficulty,
        length,
      })
    }, 1000)
  }

  const skillMapping = getSkillMapping()
  const expectations = getExpectations()

  return (
    <div className="min-h-screen bg-background grid-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
              <rect x="4" y="4" width="24" height="24" rx="4" stroke="#1a1a1a" strokeWidth="2" />
              <path d="M10 16h12M16 10v12" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="text-xl font-bold">
              Case<span className="text-primary">Crack</span>
            </span>
          </div>
        </div>
      </div>

      {/* Setup Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2 text-foreground">Configure Your Interview</h1>
          <p className="text-muted-foreground">
            Tell us about your background and target role to personalize your practice
          </p>
        </div>

        <div className="space-y-8">
          <div>
            <label className="block text-sm font-semibold mb-1 text-foreground">Your Current Role</label>
            <p className="text-sm text-muted-foreground mb-3">Select your current position or background</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {currentRoles.map((role) => (
                <button
                  key={role}
                  onClick={() => setCurrentRole(role)}
                  className={`p-3 rounded-lg border-2 transition font-medium text-sm ${
                    currentRole === role
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-foreground">Target Path</label>
            <p className="text-sm text-muted-foreground mb-3">Choose your career direction</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => {
                  setTargetCategory("Product Management")
                  setTargetRole("")
                  setCompany("")
                }}
                className={`p-6 rounded-xl border-2 transition text-left ${
                  targetCategory === "Product Management"
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                <div className="text-2xl mb-2">🚀</div>
                <div className="font-semibold text-foreground">Product Management</div>
                <div className="text-sm text-muted-foreground">FAANG, startups, tech companies</div>
              </button>
              <button
                onClick={() => {
                  setTargetCategory("Consulting")
                  setTargetRole("")
                  setCompany("")
                }}
                className={`p-6 rounded-xl border-2 transition text-left ${
                  targetCategory === "Consulting"
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                <div className="text-2xl mb-2">📊</div>
                <div className="font-semibold text-foreground">Consulting</div>
                <div className="text-sm text-muted-foreground">MBB, Big 4, strategy firms</div>
              </button>
            </div>
          </div>

          {targetCategory && (
            <div>
              <label className="block text-sm font-semibold mb-1 text-foreground">Target Role</label>
              <p className="text-sm text-muted-foreground mb-3">Select the specific role you are targeting</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {targetRoleCategories[targetCategory].map((role) => (
                  <button
                    key={role}
                    onClick={() => setTargetRole(role)}
                    className={`p-3 rounded-lg border-2 transition font-medium text-sm ${
                      targetRole === role
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentRole && targetCategory && (
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 p-6">
              <div className="flex items-center gap-2 mb-4">
                <ArrowRight className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">
                  Your Transition: {currentRole} → {targetCategory}
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium text-foreground">Transferable Skills</span>
                  </div>
                  <ul className="space-y-1">
                    {skillMapping.transferable.map((skill, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="text-primary">✓</span> {skill}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span className="text-sm font-medium text-foreground">Skills to Develop</span>
                  </div>
                  <ul className="space-y-1">
                    {skillMapping.toLearn.map((skill, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="text-orange-500">→</span> {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          )}

          {/* Target Company */}
          {targetCategory && (
            <div>
              <label className="block text-sm font-semibold mb-3 text-foreground">Target Company</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {companies[targetCategory].map((comp) => (
                  <button
                    key={comp}
                    onClick={() => setCompany(comp)}
                    className={`p-3 rounded-lg border-2 transition font-medium text-sm ${
                      company === comp
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {comp}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Interview Type */}
          <div>
            <label className="block text-sm font-semibold mb-3 text-foreground">Interview Type</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {interviewTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setInterviewType(type)}
                  className={`p-3 rounded-lg border-2 transition font-medium text-sm ${
                    interviewType === type
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-sm font-semibold mb-3 text-foreground">Experience Level</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficulty(diff)}
                  className={`p-3 rounded-lg border-2 transition font-medium text-sm ${
                    difficulty === diff
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Interview Length */}
          <div>
            <label className="block text-sm font-semibold mb-3 text-foreground">Interview Length</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {lengths.map((len) => (
                <button
                  key={len.value}
                  onClick={() => setLength(len.value)}
                  className={`p-4 rounded-lg border-2 transition font-medium text-sm ${
                    length === len.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground hover:border-primary/50"
                  }`}
                >
                  {len.label}
                </button>
              ))}
            </div>
          </div>

          {targetRole && (
            <Card className="bg-card border-border p-6">
              <button
                onClick={() => setShowExpectations(!showExpectations)}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-foreground">What Interviewers Look For: {targetRole}</h3>
                    <p className="text-sm text-muted-foreground">Key skills, behaviors, and common pitfalls</p>
                  </div>
                </div>
                <ChevronRight
                  className={`w-5 h-5 text-muted-foreground transition-transform ${showExpectations ? "rotate-90" : ""}`}
                />
              </button>

              {showExpectations && (
                <div className="mt-6 pt-6 border-t border-border grid md:grid-cols-3 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Lightbulb className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">Key Skills</span>
                    </div>
                    <ul className="space-y-2">
                      {expectations.skills.map((skill, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-md">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">Expected Behaviors</span>
                    </div>
                    <ul className="space-y-2">
                      {expectations.behaviors.map((behavior, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-md">
                          {behavior}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-semibold text-foreground">Common Mistakes</span>
                    </div>
                    <ul className="space-y-2">
                      {expectations.mistakes.map((mistake, idx) => (
                        <li key={idx} className="text-sm text-orange-700 bg-orange-50 px-3 py-1.5 rounded-md">
                          {mistake}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </Card>
          )}

          {/* Permissions Notice */}
          <Card className="bg-blue-50 border-blue-200 p-4">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm mb-1 text-blue-900">Camera & Microphone Access</p>
                <p className="text-sm text-blue-700">
                  CaseCrack requires access to your camera and microphone to simulate a real interview experience.
                </p>
              </div>
            </div>
          </Card>

          {/* Security Notice */}
          <Card className="bg-green-50 border-green-200 p-4">
            <div className="flex gap-3">
              <Lock className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm mb-1 text-green-900">Your Privacy Matters</p>
                <p className="text-sm text-green-700">
                  All your interview data stays on your device. We never record or store your camera feed.
                </p>
              </div>
            </div>
          </Card>

          {/* Start Button */}
          <div className="flex gap-4">
            <Button
              onClick={handleStart}
              disabled={!currentRole || !targetRole || !company || !difficulty || !interviewType || loading}
              size="lg"
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full disabled:opacity-50"
            >
              {loading ? "Initializing..." : "Start Interview"}
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
