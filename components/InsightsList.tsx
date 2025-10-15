import type { Insight } from '@/types'
import InsightCard from './InsightCard'

interface InsightsListProps {
  insights: Insight[];
}

export default function InsightsList({ insights }: InsightsListProps) {
  if (insights.length === 0) {
    return (
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Insights</h3>
        <p className="text-gray-400">No insights available for this analysis.</p>
      </div>
    );
  }
  
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-xl font-semibold text-white mb-6">Key Insights</h3>
      
      <div className="space-y-4">
        {insights.map(insight => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </div>
    </div>
  )
}