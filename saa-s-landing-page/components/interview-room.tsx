"use client"

import { useState, useEffect, useRef } from "react"
import { VideoOff, Loader2 } from "lucide-react"
import AvatarDisplay from "./avatar-display"
import TranscriptBubble from "./transcript-bubble"
import ControlBar from "./control-bar"

interface InterviewRoomProps {
  config: any
  onComplete: (feedback: any) => void
}

const interviewQuestions = {
  "Product Sense": {
    Entry: [
      "How would you improve Instagram for creators?",
      "Design a product for helping college students find study groups.",
      "What metrics would you use to measure success of YouTube Shorts?",
    ],
    "Mid-Level": [
      "How would you improve Instagram for creators?",
      "Design a feature to increase engagement on LinkedIn.",
      "A PM comes to you saying DAUs dropped 10%. How do you investigate?",
      "How would you prioritize between these three features for Spotify?",
      "What's your framework for deciding whether to build vs buy?",
    ],
    Senior: [
      "How would you improve Instagram for creators?",
      "Design a strategy for Google to compete with TikTok.",
      "You're the PM for Gmail. Revenue is flat. What do you do?",
      "How would you build a 3-year product roadmap for Uber Eats?",
      "Walk me through how you'd launch a new product in an emerging market.",
      "How do you balance technical debt with new feature development?",
      "Describe how you'd handle a situation where engineering and design disagree.",
      "What's your approach to building products in highly regulated industries?",
    ],
  },
  "Case Interview": {
    Entry: [
      "Estimate the market size for electric scooters in San Francisco.",
      "A coffee shop chain is seeing declining profits. What would you investigate?",
      "Should a tech company enter the healthcare market?",
    ],
    "Mid-Level": [
      "Estimate the market size for electric scooters in San Francisco.",
      "A retail client's profits dropped 20%. Walk me through your approach.",
      "Should a private equity firm acquire this SaaS company?",
      "How would you help a bank reduce customer churn?",
      "A manufacturing client wants to expand to Asia. What's your recommendation?",
    ],
    Senior: [
      "Estimate the market size for electric scooters in San Francisco.",
      "A Fortune 500 client is considering a major digital transformation. Structure your approach.",
      "Private equity firm is evaluating a $2B acquisition. Walk me through due diligence.",
      "How would you help a traditional automaker transition to EVs?",
      "A healthcare client wants to reduce costs by 30%. What's your strategy?",
      "Structure a market entry strategy for a fintech entering Southeast Asia.",
      "A client's M&A integration is failing. How would you turn it around?",
      "How would you advise a media company on their streaming strategy?",
    ],
  },
  Behavioral: {
    Entry: [
      "Tell me about yourself and why you're interested in product management.",
      "Describe a time you worked on a team project. What was your role?",
      "Why are you transitioning from engineering to PM/consulting?",
    ],
    "Mid-Level": [
      "Tell me about yourself and your journey into product/consulting.",
      "Describe a time you had to influence without authority.",
      "Tell me about a product you shipped and what you learned.",
      "How do you handle disagreements with stakeholders?",
      "Describe a time you had to make a decision with incomplete data.",
    ],
    Senior: [
      "Walk me through your career and key transitions.",
      "Tell me about the most impactful product you've built.",
      "Describe a time you had to pivot a product strategy.",
      "How do you build and develop high-performing teams?",
      "Tell me about a time you failed and what you learned.",
      "How do you balance short-term wins with long-term vision?",
      "Describe a difficult stakeholder situation and how you resolved it.",
      "What's your philosophy on product leadership?",
    ],
  },
  Estimation: {
    Entry: [
      "How many golf balls fit in a school bus?",
      "Estimate the number of Uber rides in NYC per day.",
      "How much revenue does Starbucks make in Manhattan annually?",
    ],
    "Mid-Level": [
      "How many golf balls fit in a school bus?",
      "Estimate the market size for food delivery in the US.",
      "How many iPhone chargers are sold globally each year?",
      "What's the TAM for a B2B SaaS tool for restaurants?",
      "Estimate Google's cloud revenue.",
    ],
    Senior: [
      "How many golf balls fit in a school bus?",
      "Estimate the economic impact of remote work on commercial real estate.",
      "What's the market opportunity for autonomous delivery robots?",
      "Size the market for enterprise AI tools.",
      "Estimate the revenue potential of a new fintech product in Brazil.",
      "How would you size the opportunity for a healthcare AI startup?",
      "Estimate the cost savings of migrating a Fortune 500 to the cloud.",
      "What's the TAM for sustainable packaging in e-commerce?",
    ],
  },
}

export default function InterviewRoom({ config, onComplete }: InterviewRoomProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [questions, setQuestions] = useState<string[]>([])
  const [responses, setResponses] = useState<string[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [isMicOn, setIsMicOn] = useState(true)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [transcript, setTranscript] = useState("")
  const [aiSpeaking, setAiSpeaking] = useState(false)
  const [userSpeaking, setUserSpeaking] = useState(false)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [responseTime, setResponseTime] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const recognitionRef = useRef<any>(null)
  const recognitionRunningRef = useRef(false)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    const typeQuestions = interviewQuestions[config.interviewType as keyof typeof interviewQuestions]
    if (typeQuestions) {
      const qs = typeQuestions[config.difficulty as keyof typeof typeQuestions] || []
      setQuestions(qs.slice(0, config.length))
    }
  }, [config])

  useEffect(() => {
    const setupCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          streamRef.current = stream
        }
      } catch (err) {
        console.error("Camera error:", err)
      }
    }

    if (isVideoOn) setupCamera()

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [isVideoOn])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) return

    recognitionRef.current = new SpeechRecognition()
    recognitionRef.current.continuous = true
    recognitionRef.current.interimResults = true
    recognitionRef.current.lang = "en-US"

    recognitionRef.current.onstart = () => {
      recognitionRunningRef.current = true
      setUserSpeaking(true)
      setTranscript("")
    }

    recognitionRef.current.onresult = (event: any) => {
      let interim = ""
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          setTranscript(transcript)
        } else {
          interim += transcript
        }
      }
    }

    recognitionRef.current.onend = () => {
      recognitionRunningRef.current = false
      setUserSpeaking(false)
    }

    recognitionRef.current.onerror = () => {
      recognitionRunningRef.current = false
      setUserSpeaking(false)
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch (e) {}
      }
      recognitionRunningRef.current = false
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeElapsed((t) => t + 1)
      if (isRecording) {
        setResponseTime((t) => t + 1)
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [isRecording])

  const safeStartRecognition = () => {
    if (recognitionRef.current && !recognitionRunningRef.current) {
      try {
        recognitionRef.current.start()
      } catch (e) {
        // Ignore if already started
      }
    }
  }

  useEffect(() => {
    if (questions.length === 0 || aiSpeaking) return

    const speakQuestion = () => {
      const synth = window.speechSynthesis
      utteranceRef.current = new SpeechSynthesisUtterance(questions[currentQuestion])
      utteranceRef.current.rate = 0.9
      utteranceRef.current.pitch = 1
      utteranceRef.current.volume = 1

      setAiSpeaking(true)
      synth.speak(utteranceRef.current)

      utteranceRef.current.onend = () => {
        setAiSpeaking(false)
        setIsRecording(true)
        setResponseTime(0)
        setTimeout(safeStartRecognition, 100)
      }
    }

    if (currentQuestion === 0) {
      speakQuestion()
    }
  }, [currentQuestion, questions, aiSpeaking])

  const handleNextQuestion = () => {
    if (isRecording && recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (e) {}
      setIsRecording(false)
    }

    const newResponses = [...responses, transcript]
    setResponses(newResponses)
    setTranscript("")

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setTimeout(() => {
        const synth = window.speechSynthesis
        utteranceRef.current = new SpeechSynthesisUtterance(questions[currentQuestion + 1])
        setAiSpeaking(true)
        synth.speak(utteranceRef.current)

        utteranceRef.current.onend = () => {
          setAiSpeaking(false)
          setIsRecording(true)
          setResponseTime(0)
          setTimeout(safeStartRecognition, 100)
        }
      }, 1000)
    } else {
      calculateFeedback(newResponses)
    }
  }

  const calculateFeedback = (allResponses: string[]) => {
    const feedback = {
      overallScore: Math.floor(Math.random() * 40 + 60),
      structure: Math.floor(Math.random() * 30 + 70),
      communication: Math.floor(Math.random() * 30 + 65),
      insights: Math.floor(Math.random() * 30 + 60),
      responseTime: Math.floor(Math.random() * 30 + 75),
      responses: allResponses,
      questions: questions,
      interviewType: config.interviewType,
    }
    onComplete(feedback)
  }

  const handleEndInterview = () => {
    if (isRecording && recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (e) {}
    }
    calculateFeedback(responses)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress Bar */}
      <div className="bg-card border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              {config.interviewType} • Question {currentQuestion + 1} of {questions.length}
            </p>
            <div className="w-64 h-2 bg-muted rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="text-xl font-mono font-semibold text-foreground">{formatTime(timeElapsed)}</div>
        </div>
      </div>

      {/* Main Interview Area */}
      <div className="flex-1 flex items-center justify-center p-4 grid-background">
        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8">
          {/* AI Avatar */}
          <div className="flex flex-col items-center">
            <div className="mb-4 text-sm text-muted-foreground">
              {aiSpeaking ? "Interviewer Speaking..." : "Listening..."}
            </div>
            <AvatarDisplay speaking={aiSpeaking} />
          </div>

          {/* User Video */}
          <div className="flex flex-col items-center">
            <div className="mb-4 text-sm text-muted-foreground">{userSpeaking ? "You are Speaking..." : "Ready"}</div>
            {isVideoOn && (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full aspect-video bg-card rounded-2xl border border-border object-cover shadow-lg"
              />
            )}
            {!isVideoOn && (
              <div className="w-full aspect-video bg-card rounded-2xl border border-border flex items-center justify-center shadow-lg">
                <VideoOff className="w-12 h-12 text-muted-foreground" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Transcript */}
      <div className="bg-card border-t border-border p-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground mb-2">Current Question</p>
          <TranscriptBubble speaker="ai" text={questions[currentQuestion]} />
          {transcript && (
            <>
              <p className="text-xs text-muted-foreground mt-4 mb-2">Your Response</p>
              <TranscriptBubble speaker="user" text={transcript} />
            </>
          )}
        </div>
      </div>

      {/* Control Bar */}
      <ControlBar
        isMicOn={isMicOn}
        isVideoOn={isVideoOn}
        onToggleMic={() => setIsMicOn(!isMicOn)}
        onToggleVideo={() => setIsVideoOn(!isVideoOn)}
        onNext={handleNextQuestion}
        onEnd={handleEndInterview}
        isRecording={isRecording}
        disabled={aiSpeaking}
      />
    </div>
  )
}
