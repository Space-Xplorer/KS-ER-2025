"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

const CountdownStage = ({ onComplete, triggerConfetti }) => {
  const [timeLeft, setTimeLeft] = useState(120)
  const [currentPuzzle, setCurrentPuzzle] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [showResult, setShowResult] = useState(false)
  const [puzzleSolved, setPuzzleSolved] = useState(false)

  const puzzles = [
    {
      scrambled: "OADNHCYARNA",
      answer: "CHANDRAYAAN",
      hint: "India's lunar mission",
    },
    {
      scrambled: "SAMTLOSIE",
      answer: "SATELLITE",
      hint: "Orbiting space object",
    },
  ]

  useEffect(() => {
    if (timeLeft > 0 && !puzzleSolved) {
      const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !puzzleSolved) {
      setShowResult(true)
    }
  }, [timeLeft, puzzleSolved])

  const handleSubmit = (e) => {
    e.preventDefault()
    const isCorrect = userAnswer.toUpperCase() === puzzles[currentPuzzle].answer

    if (isCorrect) {
      setPuzzleSolved(true)
      setShowResult(true)
      triggerConfetti()

      const isLast = currentPuzzle >= puzzles.length - 1
      if (isLast) {
        setTimeout(onComplete, 2000)
      } else {
        // Move to next puzzle after a short celebration
        setTimeout(() => {
          setCurrentPuzzle((p) => p + 1)
          setUserAnswer("")
          setPuzzleSolved(false)
          setShowResult(false)
        }, 1500)
      }
    } else {
      setShowResult(true)
      setTimeout(() => {
        setShowResult(false)
        setUserAnswer("")
      }, 2000)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center bg-gray-900 text-white"
      style={{ background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)" }}
    >
      <div className="console w-full max-w-3xl mx-auto text-center p-8">
        <h2 className="text-3xl font-bold glow mb-6 text-white">Stage 2: Final Mission Puzzle</h2>

        <div className="flex flex-col items-center mb-8">
          <div className={`countdown text-5xl sm:text-6xl font-bold ${timeLeft <= 10 ? "text-red-400" : "text-yellow-400"}`}>
            {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:{String(timeLeft % 60).padStart(2, "0")}
          </div>
          <p className="text-base sm:text-lg mt-4 text-white">Solve all puzzles before time runs out!</p>
          <p className="text-sm text-cyan-300 mt-2">Puzzle {currentPuzzle + 1} of {puzzles.length}</p>
        </div>

        <div className="mb-8">
          <div className="text-2xl mb-4 font-mono tracking-widest text-cyan-300">{puzzles[currentPuzzle].scrambled}</div>
          <p className="text-lg text-blue-400 mb-6">Hint: {puzzles[currentPuzzle].hint}</p>

          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="w-full max-w-md bg-gray-800 text-white border-2 border-green-400 rounded px-4 py-3 text-lg sm:text-xl text-center font-mono tracking-widest focus:outline-none focus:border-green-300"
              placeholder="Enter your answer"
              disabled={puzzleSolved || timeLeft === 0}
              maxLength={puzzles[currentPuzzle].answer.length}
              autoFocus
            />
            <button
              type="submit"
              className="button text-lg sm:text-xl px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors"
              disabled={puzzleSolved || timeLeft === 0 || !userAnswer.trim()}
            >
              SUBMIT
            </button>
          </form>
        </div>

        {showResult && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-6">
            {puzzleSolved ? (
              <div className="text-xl sm:text-2xl success text-green-400">✅ Correct! {currentPuzzle >= puzzles.length - 1 ? "Final clue unlocking..." : "Loading next puzzle..."}</div>
            ) : timeLeft === 0 ? (
              <div className="text-xl sm:text-2xl error text-red-400">⏰ Time's up! Mission failed.</div>
            ) : (
              <div className="text-xl sm:text-2xl error text-red-400">❌ Incorrect! Try again.</div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default CountdownStage
