import Hero from '@/components/Hero'
import Features from '@/components/Features'
import AnalysisShowcase from '@/components/AnalysisShowcase'
import Disclaimer from '@/components/Disclaimer'
import { getAnalyses, getRelationships, getInsights } from '@/lib/cosmic'

export default async function HomePage() {
  const [analyses, relationships, insights] = await Promise.all([
    getAnalyses(),
    getRelationships(),
    getInsights()
  ]);

  // Get the latest analysis for showcase
  const latestAnalysis = analyses[0];
  const latestInsights = latestAnalysis 
    ? insights.filter(i => {
        const analysisId = typeof i.metadata?.analysis === 'object' 
          ? i.metadata.analysis.id 
          : i.metadata?.analysis;
        return analysisId === latestAnalysis.id;
      }).slice(0, 3)
    : [];

  return (
    <div className="relative">
      <Hero />
      <Features />
      {latestAnalysis && (
        <AnalysisShowcase 
          analysis={latestAnalysis} 
          insights={latestInsights}
        />
      )}
      <Disclaimer />
    </div>
  )
}