"use client"

import { useEffect, useState } from "react"

const StarField = () => {
  const [stars, setStars] = useState([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const generateStars = () => {
      const starArray = []
      for (let i = 0; i < 100; i++) {
        starArray.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 3,
        })
      }
      setStars(starArray)
    }

    generateStars()
  }, [])

  if (!mounted) {
    return <div className="stars fixed inset-0 bg-gray-900" style={{ background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)" }} />
  }

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark" style={{ 
      background: "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(15,23,42,1) 100%)",
      zIndex: -1,
      pointerEvents: "none"
    }}>
      {stars.map((star) => (
        <div
          key={star.id}
          className="position-absolute bg-white rounded-circle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: "4px",
            height: "4px",
            animationDelay: `${star.delay}s`,
            animation: "starTwinkle 3s infinite"
          }}
        />
      ))}
    </div>
  )
}

export default StarField
