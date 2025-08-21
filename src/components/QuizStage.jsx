"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const QuizStage = ({ onComplete, triggerConfetti }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)

  const questions = [
    {
      question: "Which Indian satellite was named after an ancient mathematician and astronomer?",
      options: ["Bhaskara-I", "Aryabhata", "Brahmagupta", "Varahamihira"],
      correct: 1,
    },
    {
      question: "What remarkable achievement did India's Mars Orbiter Mission (Mangalyaan) accomplish?",
      options: ["First to land on Mars", "Cheapest Mars mission ever", "Discovered water on Mars", "First Asian mission to Mars"],
      correct: 1,
    },
    {
      question: "Who founded ISRO and is considered the father of India's space program?",
      options: ["Homi J. Bhabha", "Vikram Sarabhai", "A. P. J. Abdul Kalam", "Satish Dhawan"],
      correct: 1,
    },
    {
      question: "Which Chandrayaan mission successfully detected water molecules on the Moon?",
      options: ["Chandrayaan-1", "Chandrayaan-2", "Chandrayaan-3", "None of them"],
      correct: 0,
    },
    {
      question: "What is the name of ISRO's heaviest rocket capable of launching 4-ton satellites?",
      options: ["PSLV", "GSLV Mark II", "GSLV Mark III", "SLV-3"],
      correct: 2,
    },
    {
      question: "Which Indian space center is known as the 'Spaceport of India'?",
      options: ["VSSC Thiruvananthapuram", "SDSC Sriharikota", "ISAC Bengaluru", "SAC Ahmedabad"],
      correct: 1,
    },
  ]

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex)
    setShowResult(true)

    const isCorrect = answerIndex === questions[currentQuestion].correct

    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1)
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        // Enhanced confetti celebration for quiz completion
        if (triggerConfetti) {
          triggerConfetti()
          // Additional confetti bursts
          setTimeout(() => triggerConfetti(), 500)
          setTimeout(() => triggerConfetti(), 1000)
        }
        setTimeout(onComplete, 2500)
      }
    }, 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-vh-100 d-flex flex-column align-items-center justify-content-center text-white"
      style={{ background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="console text-center p-4 p-sm-5">
              <h2 className="display-5 fw-bold text-white mb-4">Stage 1: Knowledge Challenge</h2>

              <div className="mb-4">
                <div className="text-white mb-3">
                  Question {currentQuestion + 1} of {questions.length}
                </div>
                <div className="progress mb-4" style={{height: "8px"}}>
                  <div
                    className="progress-bar bg-success"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="mb-5 text-center">
                <h3 className="fs-3 mb-4 text-white">{questions[currentQuestion].question}</h3>

                <div className="row g-3">
                  {questions[currentQuestion].options.map((option, index) => (
                    <div key={index} className="col-md-6">
                      <button
                        className={`btn w-100 p-3 text-start border border-info bg-dark text-white quiz-option ${
                          showResult
                            ? index === questions[currentQuestion].correct
                              ? "border-success bg-success bg-opacity-25"
                              : selectedAnswer === index
                                ? "border-danger bg-danger bg-opacity-25"
                                : ""
                            : "btn-outline-info"
                        }`}
                        onClick={() => !showResult && handleAnswerSelect(index)}
                        disabled={showResult}
                        style={{borderRadius: "0.5rem"}}
                      >
                        {String.fromCharCode(65 + index)}. {option}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {showResult && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                  {selectedAnswer === questions[currentQuestion].correct ? (
                    <div className="fs-3 text-success">✅ Correct!</div>
                  ) : (
                    <div className="fs-3 text-danger">
                      ❌ Incorrect. The correct answer was {String.fromCharCode(65 + questions[currentQuestion].correct)}.
                    </div>
                  )}
                </motion.div>
              )}

              {currentQuestion === questions.length - 1 && showResult && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-4">
                  <div className="fs-4 text-info">
                    Navigation system online! Score: {correctAnswers}/{questions.length}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default QuizStage
