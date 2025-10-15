'use client'

import Link from 'next/link'
import { ArrowRight, Heart, Shield, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-secondary-900/20 to-primary-900/20 animate-gradient bg-400%" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8 inline-flex items-center space-x-2 glass px-4 py-2 rounded-full">
          <Shield className="h-4 w-4 text-yellow-500" />
          <span className="text-sm text-yellow-400">For Entertainment Purposes Only</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="gradient-text">Decode Your</span>
          <br />
          <span className="text-white">Relationship Dynamics</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Analyze chat logs and conversations to visualize sentiment patterns 
          and emotional tones with AI-powered insights.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/analyze"
            className="group px-8 py-4 gradient-bg rounded-full text-white font-semibold flex items-center space-x-2 hover:opacity-90 transition-opacity"
          >
            <span>Start Analysis</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            href="/dashboard"
            className="px-8 py-4 glass rounded-full text-white font-semibold hover:bg-white/20 transition-colors"
          >
            View Demo Dashboard
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="glass rounded-xl p-6">
            <Heart className="h-8 w-8 text-secondary-500 mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Sync Score</h3>
            <p className="text-sm text-gray-400">
              Overall relationship harmony percentage
            </p>
          </div>
          
          <div className="glass rounded-xl p-6">
            <Zap className="h-8 w-8 text-primary-500 mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Instant Analysis</h3>
            <p className="text-sm text-gray-400">
              Results in under 15 seconds
            </p>
          </div>
          
          <div className="glass rounded-xl p-6">
            <Shield className="h-8 w-8 text-green-500 mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Privacy First</h3>
            <p className="text-sm text-gray-400">
              Auto-delete after 30 days
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}