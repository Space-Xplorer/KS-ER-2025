"use client"

import { motion } from "framer-motion"

const IntroStage = ({ onComplete }) => {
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
        transition={{ duration: 1, delay: 0.2 }}
        className="mb-4 text-center"
      >
        <div className="d-flex align-items-center justify-content-center mx-auto mb-4" style={{width: "10rem", height: "10rem"}}>
          <img
            src="/ks-logo.png"
            alt="Kaksya Sastra Space Club Logo"
            className="img-fluid"
            style={{width: "10rem", height: "10rem", objectFit: "contain"}}
          />
        </div>
        <h1
          className="display-4 fw-bold text-center text-white"
          style={{ fontFamily: "Anek Devanagari, sans-serif" }}
        >
          KAKSYA SASTRA
        </h1>
        <p className="fs-4 text-center text-white mt-2">
          Space Exploration Club
        </p>
      </motion.div>

      {/* Always-visible intro text without animation */}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="console text-center p-4 p-sm-5">
              <div className="fs-4 mb-4 text-white">
                Captain, our systems are failing. To restore them, you must solve the cosmic puzzles and complete your mission.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Static button */}
      <div className="mt-4">
        <button
          className="btn btn-info btn-lg fw-bold px-5 py-3"
          style={{fontSize: "1.25rem", borderRadius: "0.5rem"}}
          onClick={onComplete}
        >
          BEGIN MISSION
        </button>
      </div>
    </motion.div>
  )
}

export default IntroStage
