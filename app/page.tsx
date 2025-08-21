'use client'

import dynamic from 'next/dynamic'

const App = dynamic(() => import('../src/App'), { 
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-2xl text-cyan-300">Loading Mission KS...</div>
    </div>
  )
})

export default function Home() {
  return <App />
}
