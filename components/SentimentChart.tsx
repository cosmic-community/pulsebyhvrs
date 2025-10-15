'use client'

import type { Analysis } from '@/types'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface SentimentChartProps {
  analysis: Analysis;
}

export default function SentimentChart({ analysis }: SentimentChartProps) {
  const timelineData = analysis.metadata.sentiment_timeline_data;
  
  if (!timelineData || !timelineData.timestamps || !timelineData.scores) {
    return (
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Sentiment Over Time</h3>
        <p className="text-gray-400">No timeline data available</p>
      </div>
    );
  }
  
  const data = timelineData.timestamps.map((timestamp, index) => ({
    date: new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: timelineData.scores[index] || 0
  }));
  
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-xl font-semibold text-white mb-6">Sentiment Over Time</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="date" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px'
            }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#A855F7"
            strokeWidth={3}
            dot={{ fill: '#EC4899', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
      
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        {analysis.metadata.peak_moments && analysis.metadata.peak_moments.length > 0 && (
          <div className="glass rounded-lg p-3">
            <p className="text-green-400 font-semibold mb-1">Peak Moment</p>
            <p className="text-gray-300 text-xs">{analysis.metadata.peak_moments[0]?.message}</p>
          </div>
        )}
        {analysis.metadata.valley_moments && analysis.metadata.valley_moments.length > 0 && (
          <div className="glass rounded-lg p-3">
            <p className="text-red-400 font-semibold mb-1">Valley Moment</p>
            <p className="text-gray-300 text-xs">{analysis.metadata.valley_moments[0]?.message}</p>
          </div>
        )}
      </div>
    </div>
  )
}