import type { Analysis } from '@/types'

interface EmotionalWheelProps {
  analysis: Analysis;
}

export default function EmotionalWheel({ analysis }: EmotionalWheelProps) {
  const emotions = analysis.metadata.emotional_profile || {
    joy: 0,
    trust: 0,
    anticipation: 0,
    sadness: 0,
    anger: 0
  };
  
  const emotionColors = {
    joy: 'bg-yellow-500',
    trust: 'bg-green-500',
    anticipation: 'bg-purple-500',
    sadness: 'bg-blue-500',
    anger: 'bg-red-500'
  };
  
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-xl font-semibold text-white mb-6">Emotional Profile</h3>
      
      <div className="space-y-4">
        {Object.entries(emotions).map(([emotion, value]) => (
          <div key={emotion}>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-gray-300 capitalize">{emotion}</span>
              <span className="text-sm text-gray-400">{value}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${emotionColors[emotion as keyof typeof emotionColors]} transition-all duration-500`}
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-white/10">
        <p className="text-xs text-gray-400">
          Based on linguistic patterns and emoji usage in your conversations
        </p>
      </div>
    </div>
  )
}