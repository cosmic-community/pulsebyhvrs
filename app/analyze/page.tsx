import UploadForm from '@/components/UploadForm'
import AnalysisSteps from '@/components/AnalysisSteps'

export const metadata = {
  title: 'Analyze Conversation - Pulse by HVRS',
  description: 'Upload and analyze your chat conversations',
}

export default function AnalyzePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Analyze Your Conversation
          </h1>
          <p className="text-xl text-gray-300">
            Upload your chat export to discover relationship insights
          </p>
        </div>
        
        <AnalysisSteps />
        <UploadForm />
        
        <div className="mt-12 glass rounded-xl p-6 border-yellow-500/30">
          <div className="flex items-start space-x-3">
            <span className="text-yellow-500 text-2xl">⚠️</span>
            <div>
              <h3 className="font-semibold text-yellow-400 mb-2">Important Privacy Notice</h3>
              <p className="text-sm text-gray-300">
                All conversations are processed with end-to-end encryption. 
                Data is automatically deleted after 30 days. 
                We never share your personal data with third parties.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}