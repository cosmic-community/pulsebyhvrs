import { MessageSquare, Mic, Brain, TrendingUp, Lock, Clock } from 'lucide-react'

const features = [
  {
    icon: MessageSquare,
    title: 'Chat Analysis',
    description: 'Upload WhatsApp, iMessage, or any text conversation for sentiment analysis',
    color: 'text-blue-500'
  },
  {
    icon: Mic,
    title: 'Voice Analysis',
    description: 'Analyze call recordings for tone and emotional nuances',
    color: 'text-green-500'
  },
  {
    icon: Brain,
    title: 'AI Insights',
    description: 'Powered by advanced NLP and machine learning algorithms',
    color: 'text-purple-500'
  },
  {
    icon: TrendingUp,
    title: 'Trend Tracking',
    description: 'Monitor relationship patterns over multiple analyses',
    color: 'text-yellow-500'
  },
  {
    icon: Lock,
    title: 'Encrypted Storage',
    description: 'End-to-end encryption with automatic data purging',
    color: 'text-red-500'
  },
  {
    icon: Clock,
    title: 'Fast Processing',
    description: 'Get comprehensive results in under 15 seconds',
    color: 'text-cyan-500'
  }
]

export default function Features() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-purple-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">
            Powerful Analysis Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive tools to understand your conversation dynamics
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass rounded-xl p-6 hover:bg-white/5 transition-colors"
            >
              <feature.icon className={`h-12 w-12 ${feature.color} mb-4`} />
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}