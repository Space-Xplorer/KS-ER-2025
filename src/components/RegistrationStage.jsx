"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const RegistrationStage = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        // Store in localStorage as backup
        localStorage.setItem("teamData", JSON.stringify(formData))
        setTimeout(() => {
          setIsSubmitting(false)
          onComplete()
        }, 1000)
      } else {
        console.error('Registration failed')
        setIsSubmitting(false)
      }
    } catch (error) {
      console.error('Error submitting registration', error)
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-vh-100 d-flex align-items-center justify-content-center" style={{background: "linear-gradient(135deg, #1e40af 0%, #000000 50%, #1f2937 100%)"}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-info bg-dark bg-opacity-50" style={{backdropFilter: "blur(10px)", borderRadius: "1rem"}}>
              <div className="card-body p-4 p-sm-5">
                <motion.h1
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center text-info mb-4 fw-bold"
                  style={{fontSize: "2rem"}}
                >
                  🚀 Mission KS
                </motion.h1>
                <motion.form
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  onSubmit={handleSubmit}
                >
                  <div className="mb-4">
                    <label htmlFor="email" className="form-label text-info fs-5">Team Member Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-control form-control-lg bg-dark text-white border-info"
                      placeholder="Enter your email"
                      style={{borderRadius: "0.75rem"}}
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="phone" className="form-label text-info fs-5">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="form-control form-control-lg bg-dark text-white border-info"
                      placeholder="Enter your phone number"
                      style={{borderRadius: "0.75rem"}}
                    />
                  </div>
                  <div className="d-grid pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-info btn-lg fw-bold"
                      style={{borderRadius: "0.75rem", fontSize: "1.25rem"}}
                    >
                      {isSubmitting ? "Registering..." : "Start Mission"}
                    </button>
                  </div>
                </motion.form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default RegistrationStage
