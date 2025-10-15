import { createBucketClient } from '@cosmicjs/sdk'
import type { 
  Analysis, 
  User, 
  Relationship, 
  Insight, 
  Conversation, 
  HelpResource, 
  TermsPolicy 
} from '@/types'

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export async function getAnalyses(): Promise<Analysis[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'analyses' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at'])
      .depth(2);
    
    const analyses = response.objects as Analysis[];
    // Sort by created date, newest first
    return analyses.sort((a, b) => {
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch analyses');
  }
}

export async function getRelationships(): Promise<Relationship[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'relationships' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(2);
    
    return response.objects as Relationship[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch relationships');
  }
}

export async function getInsights(): Promise<Insight[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'insights' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(2);
    
    return response.objects as Insight[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch insights');
  }
}

export async function getUsers(): Promise<User[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'users' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as User[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch users');
  }
}

export async function getConversations(): Promise<Conversation[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'conversations' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(2);
    
    return response.objects as Conversation[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch conversations');
  }
}

export async function getHelpResources(): Promise<HelpResource[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'help-resources', 'metadata.is_active': true })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const resources = response.objects as HelpResource[];
    // Sort by priority
    return resources.sort((a, b) => {
      const priorityA = a.metadata?.priority || 999;
      const priorityB = b.metadata?.priority || 999;
      return priorityA - priorityB;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch help resources');
  }
}

export async function getTermsPolicies(): Promise<TermsPolicy[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'terms-policies', 'metadata.is_active': true })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as TermsPolicy[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch terms and policies');
  }
}