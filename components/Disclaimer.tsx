import { AlertTriangle } from 'lucide-react'

export default function Disclaimer() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-950 to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-8 border-yellow-500/30">
          <div className="flex items-center space-x-3 mb-6">
            <AlertTriangle className="h-8 w-8 text-yellow-500 flex-shrink-0" />
            <h2 className="text-2xl font-bold text-yellow-400">Important Disclaimer</h2>
          </div>
          
          <div className="space-y-4 text-gray-300">
            <p className="font-semibold text-white">
              FOR ENTERTAINMENT PURPOSES ONLY
            </p>
            <p>
              Pulse by HVRS is designed as an entertainment application that provides 
              sentiment analysis of conversations. The results, scores, and insights 
              provided by this app are:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>NOT a substitute for professional psychological or relationship counseling</li>
              <li>NOT medical or therapeutic advice</li>
              <li>NOT scientifically validated relationship assessments</li>
              <li>For entertainment and informational purposes only</li>
            </ul>
            <p>
              The app uses AI algorithms to analyze text patterns and should not be used 
              as the sole basis for making important relationship decisions. Always prioritize 
              direct communication with your partner and seek professional help when needed.
            </p>
            <p className="font-semibold text-yellow-400 mt-6">
              By using this app, you acknowledge that you understand and accept these limitations.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}