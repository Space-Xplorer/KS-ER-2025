"use client"

import { motion } from "framer-motion"

const Loading = ({ message = "Initializing Mission..." }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-vh-100 d-flex flex-column align-items-center justify-content-center text-white bg-dark"
      style={{ background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)" }}
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="mb-4"
        >
          <div className="display-1">🚀</div>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="fs-3 text-info"
        >
          {message}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4"
        >
          <div className="d-flex justify-content-center gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="bg-info rounded-circle"
                style={{ width: "8px", height: "8px" }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Loading
