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
      className="min-vh-100 d-flex align-items-center justify-content-center text-white"
      style={{ background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="console text-center p-4 p-sm-5">
              <h2 className="display-5 fw-bold text-white mb-4">Stage 2: Final Mission Puzzle</h2>

              <div className="d-flex flex-column align-items-center mb-5">
                <div className={`display-1 fw-bold ${timeLeft <= 10 ? "text-danger" : "text-warning"}`}>
                  {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:{String(timeLeft % 60).padStart(2, "0")}
                </div>
                <p className="fs-5 mt-3 text-white">Solve all puzzles before time runs out!</p>
                <p className="text-info mt-2">Puzzle {currentPuzzle + 1} of {puzzles.length}</p>
              </div>

              <div className="mb-5">
                <div className="fs-2 mb-4 text-info" style={{fontFamily: "monospace", letterSpacing: "0.2em"}}>
                  {puzzles[currentPuzzle].scrambled}
                </div>
                <p className="fs-4 text-primary mb-4">Hint: {puzzles[currentPuzzle].hint}</p>

                <form onSubmit={handleSubmit} className="d-flex flex-column align-items-center gap-4">
                  <div className="w-100" style={{maxWidth: "400px"}}>
                    <input
                      type="text"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      className="form-control form-control-lg text-center bg-dark text-white border-success"
                      placeholder="Enter your answer"
                      disabled={puzzleSolved || timeLeft === 0}
                      maxLength={puzzles[currentPuzzle].answer.length}
                      autoFocus
                      style={{fontFamily: "monospace", letterSpacing: "0.2em", borderRadius: "0.75rem"}}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-info btn-lg px-5 py-3"
                    disabled={puzzleSolved || timeLeft === 0 || !userAnswer.trim()}
                    style={{borderRadius: "0.5rem", fontSize: "1.25rem"}}
                  >
                    SUBMIT
                  </button>
                </form>
              </div>

              {showResult && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-4">
                  {puzzleSolved ? (
                    <div className="fs-3 text-success">✅ Correct! {currentPuzzle >= puzzles.length - 1 ? "Final clue unlocking..." : "Loading next puzzle..."}</div>
                  ) : timeLeft === 0 ? (
                    <div className="fs-3 text-danger">⏰ Time's up! Mission failed.</div>
                  ) : (
                    <div className="fs-3 text-danger">❌ Incorrect! Try again.</div>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default CountdownStage
