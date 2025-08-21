"use client"

import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center text-white bg-dark">
          <div className="container text-center">
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <div className="console p-5">
                  <h1 className="display-4 fw-bold text-danger mb-4">🚀 Mission Error</h1>
                  <p className="fs-5 text-white mb-4">
                    Houston, we have a problem! Something went wrong during your mission.
                  </p>
                  <button 
                    className="btn btn-info btn-lg"
                    onClick={() => window.location.reload()}
                  >
                    Restart Mission
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
