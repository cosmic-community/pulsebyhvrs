import { Upload, Brain, BarChart3 } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: 'Upload Conversation',
    description: 'Choose your preferred upload method'
  },
  {
    icon: Brain,
    title: 'AI Analysis',
    description: 'Our AI processes your conversation'
  },
  {
    icon: BarChart3,
    title: 'Get Insights',
    description: 'View your relationship sync score'
  }
]

export default function AnalysisSteps() {
  return (
    <div className="mb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-bg mb-4">
              <step.icon className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
            <p className="text-sm text-gray-400">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}