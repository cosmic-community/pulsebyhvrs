import type { HelpResource } from '@/types'
import { Phone, Globe, Mail } from 'lucide-react'

interface HelpResourceCardProps {
  resource: HelpResource;
}

export default function HelpResourceCard({ resource }: HelpResourceCardProps) {
  return (
    <div className="glass rounded-xl p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">
            {resource.metadata.resource_name}
          </h3>
          <span className="text-sm text-gray-400">
            {resource.metadata?.resource_type?.value}
          </span>
        </div>
        {resource.metadata?.priority === 1 && (
          <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
            Priority
          </span>
        )}
      </div>
      
      <p className="text-gray-300 mb-4">
        {resource.metadata.description}
      </p>
      
      <div className="space-y-2">
        {resource.metadata?.contact_information?.phone && (
          <a
            href={`tel:${resource.metadata.contact_information.phone}`}
            className="flex items-center space-x-2 text-primary-400 hover:text-primary-300"
          >
            <Phone className="h-4 w-4" />
            <span>{resource.metadata.contact_information.phone}</span>
          </a>
        )}
        
        {resource.metadata?.contact_information?.website && (
          <a
            href={resource.metadata.contact_information.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-primary-400 hover:text-primary-300"
          >
            <Globe className="h-4 w-4" />
            <span>Visit Website</span>
          </a>
        )}
        
        {resource.metadata?.contact_information?.email && (
          <a
            href={`mailto:${resource.metadata.contact_information.email}`}
            className="flex items-center space-x-2 text-primary-400 hover:text-primary-300"
          >
            <Mail className="h-4 w-4" />
            <span>{resource.metadata.contact_information.email}</span>
          </a>
        )}
      </div>
      
      {resource.metadata?.countries_available && resource.metadata.countries_available.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-xs text-gray-500">
            Available in: {resource.metadata.countries_available.join(', ')}
          </p>
        </div>
      )}
    </div>
  )
}