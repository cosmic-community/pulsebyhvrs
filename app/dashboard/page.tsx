import DashboardHeader from '@/components/DashboardHeader'
import SyncScoreCard from '@/components/SyncScoreCard'
import EmotionalWheel from '@/components/EmotionalWheel'
import SentimentChart from '@/components/SentimentChart'
import InsightsList from '@/components/InsightsList'
import RelationshipsList from '@/components/RelationshipsList'
import { getAnalyses, getRelationships, getInsights } from '@/lib/cosmic'

export const metadata = {
  title: 'Dashboard - Pulse by HVRS',
  description: 'View your relationship analysis dashboard',
}

export default async function DashboardPage() {
  const [analyses, relationships, insights] = await Promise.all([
    getAnalyses(),
    getRelationships(),
    getInsights()
  ]);

  const latestAnalysis = analyses[0];
  const latestInsights = latestAnalysis 
    ? insights.filter(i => {
        const analysisId = typeof i.metadata?.analysis === 'object' 
          ? i.metadata.analysis.id 
          : i.metadata?.analysis;
        return analysisId === latestAnalysis.id;
      })
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DashboardHeader />
        
        {latestAnalysis ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <SyncScoreCard analysis={latestAnalysis} />
            </div>
            
            <div className="lg:col-span-2">
              <SentimentChart analysis={latestAnalysis} />
            </div>
            
            <div className="lg:col-span-1">
              <EmotionalWheel analysis={latestAnalysis} />
            </div>
            
            <div className="lg:col-span-2">
              <InsightsList insights={latestInsights} />
            </div>
            
            <div className="lg:col-span-3">
              <RelationshipsList relationships={relationships} />
            </div>
          </div>
        ) : (
          <div className="mt-12 text-center">
            <div className="glass rounded-2xl p-12">
              <h2 className="text-2xl font-semibold mb-4">No Analysis Data Available</h2>
              <p className="text-gray-400">Upload a conversation to get started with your first analysis.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}