import type { Insight } from '@/types'
import { TrendingUp, AlertCircle, Info, Activity } from 'lucide-react'

interface InsightCardProps {
  insight: Insight;
}

export default function InsightCard({ insight }: InsightCardProps) {
  const getIcon = () => {
    const type = insight.metadata?.insight_type?.key;
    switch (type) {
      case 'positive':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'concern':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'trend':
        return <Activity className="h-5 w-5 text-purple-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };
  
  const getBgColor = () => {
    const type = insight.metadata?.insight_type?.key;
    switch (type) {
      case 'positive':
        return 'bg-green-500/10 border-green-500/30';
      case 'concern':
        return 'bg-red-500/10 border-red-500/30';
      case 'trend':
        return 'bg-purple-500/10 border-purple-500/30';
      default:
        return 'bg-blue-500/10 border-blue-500/30';
    }
  };
  
  return (
    <div className={`rounded-lg p-4 border ${getBgColor()}`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-1">
          {getIcon()}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-300">
              {insight.metadata?.insight_type?.value || 'Insight'}
            </span>
            {insight.metadata?.confidence_score && (
              <span className="text-xs text-gray-500">
                {insight.metadata.confidence_score}% confidence
              </span>
            )}
          </div>
          <p className="text-gray-200 text-sm">
            {insight.metadata.insight_text}
          </p>
        </div>
      </div>
    </div>
  )
}