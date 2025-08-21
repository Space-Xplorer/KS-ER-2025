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
      question: "Which was India's first satellite, launched in 1975?",
      options: ["Bhaskara-I", "Aryabhata", "INSAT-1A", "Rohini"],
      correct: 1,
    },
    {
      question: "Which ISRO mission successfully inserted India into Mars orbit in 2014?",
      options: ["Gaganyaan", "Chandrayaan-1", "Mangalyaan", "INSAT-3C"],
      correct: 2,
    },
    {
      question: "Who is known as the 'Father of the Indian Space Program'?",
      options: ["Homi J. Bhabha", "Vikram Sarabhai", "A. P. J. Abdul Kalam", "Satish Dhawan"],
      correct: 1,
    },
    {
      question: "What was India's first mission to the Moon?",
      options: ["Chandrayaan-1", "Chandrayaan-2", "Chandrayaan-3", "Astrosat"],
      correct: 0,
    },
    {
      question: "Which space agency launched the Hubble Space Telescope?",
      options: ["NASA", "ESA", "ISRO", "Roscosmos"],
      correct: 0,
    },
    {
      question: "The Satish Dhawan Space Centre is located at:",
      options: ["Thiruvananthapuram", "Sriharikota", "Bengaluru", "Chennai"],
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
        triggerConfetti()
        setTimeout(onComplete, 2000)
      }
    }, 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center bg-gray-900 text-white"
      style={{ background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)" }}
    >
  <div className="console max-w-4xl w-full mx-auto text-center p-6 sm:p-8">
        <h2 className="text-3xl font-bold glow mb-8 text-white">Stage 1: Knowledge Challenge</h2>

        <div className="mb-6">
          <div className="text-sm mb-2 text-white">
            Question {currentQuestion + 1} of {questions.length}
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div
              className="bg-green-400 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-8 text-center">
          <h3 className="text-2xl mb-6 text-white">{questions[currentQuestion].question}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
        className={`button text-left p-4 sm:p-5 bg-gray-800 text-white border border-cyan-400 rounded-lg hover:bg-gray-700 transition-colors ${
                  showResult
                    ? index === questions[currentQuestion].correct
                      ? "success border-green-400 bg-green-900"
                      : selectedAnswer === index
                        ? "error border-red-400 bg-red-900"
                        : ""
                    : ""
                }`}
                onClick={() => !showResult && handleAnswerSelect(index)}
                disabled={showResult}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            ))}
          </div>
        </div>

        {showResult && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            {selectedAnswer === questions[currentQuestion].correct ? (
              <div className="text-2xl success text-green-400">✅ Correct!</div>
            ) : (
              <div className="text-2xl error text-red-400">
                ❌ Incorrect. The correct answer was {String.fromCharCode(65 + questions[currentQuestion].correct)}.
              </div>
            )}
          </motion.div>
        )}

        {currentQuestion === questions.length - 1 && showResult && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-6">
            <div className="text-xl glow text-cyan-300">
              Navigation system online! Score: {correctAnswers}/{questions.length}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default QuizStage
