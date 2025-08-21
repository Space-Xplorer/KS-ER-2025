"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import confetti from "canvas-confetti"

const StarRating = ({ rating, setRating }) => {
  return (
    <div className="d-flex justify-content-center gap-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.div
          key={star}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.8 }}
          onClick={() => setRating(star)}
          className={`fs-1 ${star <= rating ? 'text-warning' : 'text-muted'}`}
          style={{cursor: "pointer"}}
        >
          ★
        </motion.div>
      ))}
    </div>
  )
}

const ClueReveal = ({ gameData }) => {
  const [showClue, setShowClue] = useState(false)
  const [clueText, setClueText] = useState("")
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)
  const [mounted, setMounted] = useState(false)

  const finalClue = "GSLV Mk-III"

  useEffect(() => {
    setMounted(true)
    
    // Trigger confetti and play sound effect
    const celebrateComplete = () => {
      if (typeof window === 'undefined') return
      
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
      })
      
      // Additional confetti bursts for more celebration
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { y: 0.8, x: 0.2 },
        })
      }, 300)
      
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { y: 0.8, x: 0.8 },
        })
      }, 600)
      
      // Create enhanced celebratory sound effect with higher volume
      try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)()
        const masterGain = audioContext.createGain()
        masterGain.connect(audioContext.destination)
        masterGain.gain.setValueAtTime(0.3, audioContext.currentTime) // Increased master volume
        
        // First triumphant chord progression
        const createTone = (frequency, startTime, duration) => {
          const oscillator = audioContext.createOscillator()
          const gainNode = audioContext.createGain()
          
          oscillator.connect(gainNode)
          gainNode.connect(masterGain)
          
          oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime + startTime)
          gainNode.gain.setValueAtTime(0.4, audioContext.currentTime + startTime) // Higher individual volume
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + startTime + duration)
          
          oscillator.start(audioContext.currentTime + startTime)
          oscillator.stop(audioContext.currentTime + startTime + duration)
        }
        
        // Enhanced celebratory melody
        createTone(523.25, 0, 0.3)     // C5
        createTone(659.25, 0.1, 0.3)   // E5
        createTone(783.99, 0.2, 0.3)   // G5
        createTone(1046.50, 0.3, 0.4)  // C6 - Higher note
        createTone(1318.51, 0.5, 0.5)  // E6 - Even higher
        createTone(1567.98, 0.7, 0.6)  // G6 - Triumphant finish
        
      } catch (error) {
        console.log('Audio context not available')
      }
    }

    celebrateComplete()

    const timer = setTimeout(() => {
      setShowClue(true)
      typeClue()
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const typeClue = () => {
    let i = 0
    const typing = setInterval(() => {
      if (i < finalClue.length) {
        setClueText(finalClue.slice(0, i + 1))
        i++
      } else {
        clearInterval(typing)
      }
    }, 150)
  }

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault()
    if (rating === 0) {
      alert("Please provide a star rating.")
      return
    }

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rating, feedback }),
      })

      if (response.ok) {
        setFeedbackSubmitted(true)
      } else {
        console.error('Feedback submission failed')
      }
    } catch (error) {
      console.error('Error submitting feedback', error)
    }
  }

  if (!mounted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-vh-100 d-flex flex-column align-items-center justify-content-center text-white"
        style={{ background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)" }}
      >
        <div className="fs-2 text-info">Loading...</div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-vh-100 d-flex flex-column align-items-center justify-content-center text-white"
      style={{ background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)" }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        className="text-center mb-5"
      >
        <div className="d-flex align-items-center justify-content-center bg-primary bg-opacity-25 border border-primary border-4 rounded-circle mx-auto mb-4" 
             style={{width: "10rem", height: "10rem"}}>
          <div className="display-1">🌟</div>
        </div>
        <h1 className="display-4 fw-bold text-white">MISSION ACCOMPLISHED</h1>
      </motion.div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div className="console text-center p-4 p-sm-5">
        <h2 className="fs-2 fw-bold mb-5 text-info">[CLUE UNLOCKED]</h2>

        {showClue && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fs-2 mb-5 text-info"
            style={{fontFamily: "monospace"}}
          >
            <span>&quot;{clueText}&quot;</span>
          </motion.div>
        )}

        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <div className={`card border-2 h-100 ${gameData.quizComplete ? "border-success bg-success bg-opacity-10" : "border-secondary bg-secondary bg-opacity-10"}`}>
              <div className="card-body text-center">
                <h3 className="card-title fs-4 fw-bold text-white">Knowledge Challenge</h3>
                <div className={gameData.quizComplete ? "text-success fs-5" : "text-muted fs-5"}>
                  {gameData.quizComplete ? "✅ Complete" : "⏳ Pending"}
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className={`card border-2 h-100 ${gameData.countdownComplete ? "border-success bg-success bg-opacity-10" : "border-secondary bg-secondary bg-opacity-10"}`}>
              <div className="card-body text-center">
                <h3 className="card-title fs-4 fw-bold text-white">Final Mission</h3>
                <div className={gameData.countdownComplete ? "text-success fs-5" : "text-muted fs-5"}>
                  {gameData.countdownComplete ? "✅ Complete" : "⏳ Pending"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }} className="mb-5 text-center">
          <p className="fs-4 text-info">Congratulations, Captain! You have successfully completed Mission KS.</p>
          <p className="mt-3 text-primary">
            The stars have aligned, and the cosmos awaits your next adventure with Kaksya Sastra.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }} className="d-flex justify-content-center">
          <div style={{maxWidth: "500px", width: "100%"}}>
            {!feedbackSubmitted ? (
              <form onSubmit={handleFeedbackSubmit} className="card bg-dark bg-opacity-75 border-info">
                <div className="card-body p-4">
                  <h3 className="card-title fs-4 fw-bold text-center text-white mb-4">We'd love your feedback!</h3>
                  <div className="mb-4 text-center">
                    <label className="form-label fs-5 text-info mb-3">Rate your experience (compulsory)</label>
                    <StarRating rating={rating} setRating={setRating} />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="feedback" className="form-label fs-5 text-info text-center d-block">Share your thoughts (optional)</label>
                    <textarea
                      id="feedback"
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      className="form-control form-control-lg bg-dark text-white border-info"
                      rows="3"
                      placeholder="What did you enjoy? What could be better?"
                      style={{borderRadius: "0.75rem"}}
                    />
                  </div>
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-info btn-lg fw-bold"
                      style={{borderRadius: "0.75rem"}}
                    >
                      Submit Feedback
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="text-center py-5">
                <div className="fs-2 text-success">
                  Thank you for your feedback!
                </div>
              </div>
            )}
          </div>
        </motion.div>

            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ClueReveal
