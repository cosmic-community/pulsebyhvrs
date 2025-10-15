'use client'

import { useState } from 'react'
import { Upload, FileText, Type, Camera, Loader2 } from 'lucide-react'

export default function UploadForm() {
  const [uploadMethod, setUploadMethod] = useState<'file' | 'paste' | 'ocr'>('file')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsAnalyzing(true)
    
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false)
      alert('Demo mode: Analysis would be performed here')
    }, 3000)
  }
  
  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex justify-center space-x-4 mb-8">
        <button
          type="button"
          onClick={() => setUploadMethod('file')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            uploadMethod === 'file'
              ? 'bg-primary-500 text-white'
              : 'bg-white/10 text-gray-400 hover:bg-white/20'
          }`}
        >
          <FileText className="h-5 w-5 inline mr-2" />
          File Upload
        </button>
        
        <button
          type="button"
          onClick={() => setUploadMethod('paste')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            uploadMethod === 'paste'
              ? 'bg-primary-500 text-white'
              : 'bg-white/10 text-gray-400 hover:bg-white/20'
          }`}
        >
          <Type className="h-5 w-5 inline mr-2" />
          Text Paste
        </button>
        
        <button
          type="button"
          onClick={() => setUploadMethod('ocr')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            uploadMethod === 'ocr'
              ? 'bg-primary-500 text-white'
              : 'bg-white/10 text-gray-400 hover:bg-white/20'
          }`}
        >
          <Camera className="h-5 w-5 inline mr-2" />
          Screenshot OCR
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {uploadMethod === 'file' && (
          <div className="border-2 border-dashed border-gray-700 rounded-xl p-8 text-center">
            <Upload className="h-12 w-12 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-300 mb-2">Drop your chat export file here</p>
            <p className="text-sm text-gray-500">Supports .txt, .zip from WhatsApp, iMessage, etc.</p>
            <input
              type="file"
              accept=".txt,.zip"
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="mt-4 inline-block px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer transition-colors"
            >
              Choose File
            </label>
          </div>
        )}
        
        {uploadMethod === 'paste' && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Paste your conversation
            </label>
            <textarea
              className="w-full h-64 px-4 py-3 bg-white/10 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Paste your chat conversation here..."
            />
          </div>
        )}
        
        {uploadMethod === 'ocr' && (
          <div className="border-2 border-dashed border-gray-700 rounded-xl p-8 text-center">
            <Camera className="h-12 w-12 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-300 mb-2">Upload screenshot of your chat</p>
            <p className="text-sm text-gray-500">We'll extract text using OCR technology</p>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="image-upload"
            />
            <label
              htmlFor="image-upload"
              className="mt-4 inline-block px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer transition-colors"
            >
              Choose Image
            </label>
          </div>
        )}
        
        <button
          type="submit"
          disabled={isAnalyzing}
          className="w-full py-4 gradient-bg rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              Analyzing...
            </>
          ) : (
            'Start Analysis'
          )}
        </button>
      </form>
    </div>
  )
}