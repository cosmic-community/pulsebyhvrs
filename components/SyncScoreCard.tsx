import type { Analysis } from '@/types'
import { Heart, TrendingUp } from 'lucide-react'

interface SyncScoreCardProps {
  analysis: Analysis;
}

export default function SyncScoreCard({ analysis }: SyncScoreCardProps) {
  const syncScore = analysis.metadata.sync_score;
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };
  
  return (
    <div className="glass rounded-2xl p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full blur-3xl" />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Sync Score</h3>
          <Heart className="h-6 w-6 text-secondary-500" />
        </div>
        
        <div className="text-center py-8">
          <div className={`text-7xl font-bold ${getScoreColor(syncScore)} mb-2`}>
            {syncScore}%
          </div>
          <p className="text-gray-400 text-sm">Overall Relationship Harmony</p>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Positive</span>
            <span className="text-green-400">{analysis.metadata.sentiment_breakdown.positive}%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Neutral</span>
            <span className="text-yellow-400">{analysis.metadata.sentiment_breakdown.neutral}%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Negative</span>
            <span className="text-red-400">{analysis.metadata.sentiment_breakdown.negative}%</span>
          </div>
        </div>
        
        {analysis.metadata.relationship && typeof analysis.metadata.relationship === 'object' && (
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Relationship</span>
              <span className="text-sm text-white">{analysis.metadata.relationship.metadata.relationship_label}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}