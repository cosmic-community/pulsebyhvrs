// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
  thumbnail?: string;
  published_at?: string;
  status?: string;
}

// User type
export interface User extends CosmicObject {
  type: 'users';
  metadata: {
    full_name: string;
    email: string;
    phone_number?: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    auth_provider?: {
      key: string;
      value: string;
    };
    disclaimer_accepted?: boolean;
    disclaimer_accepted_date?: string;
    privacy_settings?: {
      data_retention_days: number;
      allow_cloud_processing: boolean;
      share_anonymous_data: boolean;
    };
    account_status?: {
      key: string;
      value: string;
    };
    subscription_tier?: {
      key: string;
      value: string;
    };
  };
}

// Analysis type
export interface Analysis extends CosmicObject {
  type: 'analyses';
  metadata: {
    user?: User | string;
    relationship?: Relationship | string;
    analysis_type?: {
      key: string;
      value: string;
    };
    sync_score: number;
    sentiment_breakdown: {
      positive: number;
      neutral: number;
      negative: number;
    };
    emotional_profile?: {
      joy: number;
      trust: number;
      anticipation: number;
      sadness: number;
      anger: number;
    };
    key_metrics?: {
      avg_response_time_minutes: number;
      message_length_ratio: number;
      conversation_initiator_ratio: number;
      emoji_usage_score: number;
      positive_keyword_density: number;
    };
    sentiment_timeline_data?: {
      timestamps: string[];
      scores: number[];
    };
    peak_moments?: Array<{
      timestamp: string;
      message: string;
      score: number;
    }>;
    valley_moments?: Array<{
      timestamp: string;
      message: string;
      score: number;
    }>;
    analysis_date: string;
    processing_time?: number;
    conversation_reference?: Conversation | string;
  };
}

// Relationship type
export interface Relationship extends CosmicObject {
  type: 'relationships';
  metadata: {
    user?: User | string;
    relationship_label: string;
    relationship_type?: {
      key: string;
      value: string;
    };
    start_date?: string;
    analysis_count?: number;
    average_sync_score?: number;
    trend_direction?: {
      key: string;
      value: string;
    };
    last_analysis_date?: string;
    notes?: string;
  };
}

// Insight type
export interface Insight extends CosmicObject {
  type: 'insights';
  metadata: {
    analysis?: Analysis | string;
    insight_type?: {
      key: string;
      value: string;
    };
    insight_text: string;
    supporting_data?: any;
    confidence_score?: number;
    priority?: {
      key: string;
      value: string;
    };
    visual_chart_type?: {
      key: string;
      value: string;
    };
    chart_data?: any;
  };
}

// Conversation type
export interface Conversation extends CosmicObject {
  type: 'conversations';
  metadata: {
    user?: User | string;
    conversation_type?: {
      key: string;
      value: string;
    };
    platform?: {
      key: string;
      value: string;
    };
    upload_method?: {
      key: string;
      value: string;
    };
    participants?: string[];
    message_count?: number;
    duration_minutes?: number;
    start_date?: string;
    end_date?: string;
    content_hash?: string;
    storage_location?: {
      key: string;
      value: string;
    };
    expiry_date?: string;
  };
}

// Help Resource type
export interface HelpResource extends CosmicObject {
  type: 'help-resources';
  metadata: {
    resource_name: string;
    resource_type?: {
      key: string;
      value: string;
    };
    description: string;
    contact_information?: {
      phone?: string;
      website?: string;
      email?: string;
    };
    countries_available?: string[];
    priority?: number;
    trigger_keywords?: string[];
    is_active?: boolean;
  };
}

// Terms & Policies type
export interface TermsPolicy extends CosmicObject {
  type: 'terms-policies';
  metadata: {
    document_type?: {
      key: string;
      value: string;
    };
    version: string;
    content: string;
    effective_date: string;
    is_active?: boolean;
    key_points?: string[];
  };
}