import HelpResourceCard from '@/components/HelpResourceCard'
import { getHelpResources, getTermsPolicies } from '@/lib/cosmic'

export const metadata = {
  title: 'Help & Support - Pulse by HVRS',
  description: 'Mental health resources and support',
}

export default async function HelpPage() {
  const [resources, policies] = await Promise.all([
    getHelpResources(),
    getTermsPolicies()
  ]);

  const disclaimer = policies.find(p => 
    p.metadata?.document_type?.key === 'disclaimer'
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Help & Support
          </h1>
          <p className="text-xl text-gray-300">
            Resources for emotional well-being and support
          </p>
        </div>
        
        {disclaimer && (
          <div className="mb-8 glass rounded-xl p-6">
            <div dangerouslySetInnerHTML={{ __html: disclaimer.metadata.content }} />
          </div>
        )}
        
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-white">Crisis Resources</h2>
          {resources.length > 0 ? (
            resources.map(resource => (
              <HelpResourceCard key={resource.id} resource={resource} />
            ))
          ) : (
            <div className="glass rounded-xl p-6">
              <p className="text-gray-300">No resources available at this time.</p>
            </div>
          )}
        </div>
        
        <div className="mt-12 text-center text-gray-400 text-sm">
          <p>
            If you are in immediate danger, please contact your local emergency services.
          </p>
        </div>
      </div>
    </div>
  )
}