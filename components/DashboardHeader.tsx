'use client'

import { Calendar, TrendingUp } from 'lucide-react'

export default function DashboardHeader() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold gradient-text mb-2">
        Relationship Dashboard
      </h1>
      <div className="flex items-center space-x-4 text-gray-400">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4" />
          <span>{currentDate}</span>
        </div>
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-4 w-4 text-green-500" />
          <span className="text-green-400">Trending Positive</span>
        </div>
      </div>
    </div>
  )
}