import type { Relationship } from '@/types'
import { Users, TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface RelationshipsListProps {
  relationships: Relationship[];
}

export default function RelationshipsList({ relationships }: RelationshipsListProps) {
  const getTrendIcon = (trend?: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'declining':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-yellow-500" />;
    }
  };
  
  if (relationships.length === 0) {
    return null;
  }
  
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="text-xl font-semibold text-white mb-6">Your Relationships</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {relationships.map(relationship => (
          <div key={relationship.id} className="glass rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <Users className="h-5 w-5 text-secondary-500" />
              {getTrendIcon(relationship.metadata?.trend_direction?.key)}
            </div>
            
            <h4 className="font-semibold text-white mb-1">
              {relationship.metadata.relationship_label}
            </h4>
            
            <p className="text-sm text-gray-400 mb-3">
              {relationship.metadata?.relationship_type?.value || 'Relationship'}
            </p>
            
            <div className="space-y-2 text-xs">
              {relationship.metadata?.average_sync_score && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Avg Score</span>
                  <span className="text-gray-300">{relationship.metadata.average_sync_score}%</span>
                </div>
              )}
              {relationship.metadata?.analysis_count && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Analyses</span>
                  <span className="text-gray-300">{relationship.metadata.analysis_count}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}