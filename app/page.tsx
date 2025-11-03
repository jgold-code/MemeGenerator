'use client'

import { useState } from 'react'
import { MemeGallery } from '@/components/MemeGallery'
import { LoadingAnimation } from '@/components/LoadingAnimation'
import { PreferencesPanel } from '@/components/PreferencesPanel'
import { useUserPreferences } from '@/lib/contexts/UserPreferencesContext'
import type { Meme } from '@/lib/types'

export default function Home() {
  const [topic, setTopic] = useState('')
  const [memes, setMemes] = useState<Meme[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { preferences } = useUserPreferences()

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic!')
      return
    }

    setIsGenerating(true)
    setError(null)
    setMemes([])

    try {
      const response = await fetch('/api/generate-memes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic: topic.trim(),
          preferences,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate memes')
      }

      const data = await response.json()
      setMemes(data.memes)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleGenerate()
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
            🔥 MemeForge
          </h1>
          <p className="text-xl text-gray-300">
            AI-Generated Meme Studio - Where Creativity Meets Comedy
          </p>
        </div>

        {/* Main Input Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20">
            <div className="mb-6">
              <label htmlFor="topic" className="block text-sm font-medium text-gray-300 mb-2">
                What&apos;s the vibe? 🎯
              </label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="e.g., 'founder life', 'late-night debugging', 'coffee addiction'"
                className="w-full px-6 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                disabled={isGenerating}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !topic.trim()}
              className="w-full py-4 px-6 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-bold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </span>
              ) : (
                '✨ Generate Memes'
              )}
            </button>

            {error && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400">
                {error}
              </div>
            )}
          </div>

          {/* Preferences Panel */}
          <div className="mt-6">
            <PreferencesPanel />
          </div>
        </div>

        {/* Loading Animation */}
        {isGenerating && <LoadingAnimation />}

        {/* Meme Gallery */}
        {memes.length > 0 && !isGenerating && (
          <MemeGallery memes={memes} />
        )}

        {/* Empty State */}
        {!isGenerating && memes.length === 0 && !error && topic && (
          <div className="text-center text-gray-500 mt-12">
            <p className="text-lg">Enter a topic and hit generate to create some fire memes! 🔥</p>
          </div>
        )}
      </div>
    </main>
  )
}

