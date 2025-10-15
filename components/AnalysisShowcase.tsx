import type { Analysis, Insight } from '@/types'
import SyncScoreCard from './SyncScoreCard'
import InsightCard from './InsightCard'

interface AnalysisShowcaseProps {
  analysis: Analysis;
  insights: Insight[];
}

export default function AnalysisShowcase({ analysis, insights }: AnalysisShowcaseProps) {
  return (
    <section className="py-20 bg-gradient-to-b from-purple-950/10 to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">
            See It In Action
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real analysis results from actual conversations
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <SyncScoreCard analysis={analysis} />
          </div>
          
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-semibold text-white">Key Insights</h3>
            {insights.map(insight => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}