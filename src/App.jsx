"use client"

import { useState, useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import confetti from "canvas-confetti"
import IntroStage from "./components/IntroStage"
import QuizStage from "./components/QuizStage"
import CountdownStage from "./components/CountdownStage"
import ClueReveal from "./components/ClueReveal"
import StarField from "./components/StarField"
import RegistrationStage from "./components/RegistrationStage"
import Loading from "./components/Loading"
import { trackPageView, trackUserProgress } from "./utils/analytics"

const stages = {
  REGISTRATION: "registration",
  INTRO: "intro",
  QUIZ: "quiz", 
  COUNTDOWN: "countdown",
  CLUE: "clue",
}

function App() {
  const [currentStage, setCurrentStage] = useState(stages.REGISTRATION)
  const [gameData, setGameData] = useState({
    quizComplete: false,
    countdownComplete: false,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [missionStartTime] = useState(Date.now())

  // Initialize app and track page view
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Simulate initialization time for better UX
        await new Promise(resolve => setTimeout(resolve, 2000))
        trackPageView('/')
        setIsLoading(false)
      } catch (error) {
        console.error('Failed to initialize app:', error)
        setIsLoading(false)
      }
    }
    
    initializeApp()
  }, [])

  // Track stage changes
  useEffect(() => {
    if (!isLoading) {
      trackUserProgress(currentStage, null, Date.now() - missionStartTime)
    }
  }, [currentStage, isLoading, missionStartTime])

  const nextStage = () => {
    switch (currentStage) {
      case stages.REGISTRATION:
        setCurrentStage(stages.INTRO)
        break
      case stages.INTRO:
        setCurrentStage(stages.QUIZ)
        break
      case stages.QUIZ:
        setGameData((prev) => ({ ...prev, quizComplete: true }))
        setCurrentStage(stages.COUNTDOWN)
        break
      case stages.COUNTDOWN:
        setGameData((prev) => ({ ...prev, countdownComplete: true }))
        setCurrentStage(stages.CLUE)
        break
      default:
        break
    }
  }

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#0dcaf0', '#198754', '#ffc107', '#dc3545', '#6f42c1']
    })
  }

  // Show loading screen during initialization
  if (isLoading) {
    return <Loading message="Preparing Mission KS..." />
  }

  return (
    <div className="App bg-dark min-vh-100">
      <StarField />
      <AnimatePresence mode="wait">
        {currentStage === stages.REGISTRATION && <RegistrationStage key="registration" onComplete={nextStage} />}
        {currentStage === stages.INTRO && <IntroStage key="intro" onComplete={nextStage} />}
        {currentStage === stages.QUIZ && (
          <QuizStage key="quiz" onComplete={nextStage} triggerConfetti={triggerConfetti} />
        )}
        {currentStage === stages.COUNTDOWN && (
          <CountdownStage key="countdown" onComplete={nextStage} triggerConfetti={triggerConfetti} />
        )}
        {currentStage === stages.CLUE && <ClueReveal key="clue" gameData={gameData} />}
      </AnimatePresence>
    </div>
  )
}

export default App