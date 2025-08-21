// Performance monitoring utility
export const trackEvent = (eventName, properties = {}) => {
  if (typeof window !== 'undefined') {
    // Google Analytics 4 (if you add GA_ID to environment)
    if (window.gtag) {
      window.gtag('event', eventName, properties)
    }
    
    // Console logging for development
    if (process.env.NODE_ENV === 'development') {
      console.log(`Event: ${eventName}`, properties)
    }
  }
}

export const trackPageView = (url) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
      page_path: url,
    })
  }
}

export const trackUserProgress = (stage, score = null, timeSpent = null) => {
  trackEvent('user_progress', {
    stage,
    score,
    time_spent: timeSpent,
    timestamp: new Date().toISOString(),
  })
}

export const trackQuizCompletion = (score, totalQuestions, timeSpent) => {
  trackEvent('quiz_completed', {
    score,
    total_questions: totalQuestions,
    success_rate: (score / totalQuestions) * 100,
    time_spent: timeSpent,
  })
}

export const trackMissionComplete = (totalTime, finalScore) => {
  trackEvent('mission_completed', {
    total_time: totalTime,
    final_score: finalScore,
    completion_rate: 100,
  })
}
