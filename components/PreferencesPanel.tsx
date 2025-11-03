'use client'

import { useState } from 'react'
import { useUserPreferences } from '@/lib/contexts/UserPreferencesContext'

export function PreferencesPanel() {
  const { preferences, updatePreferences } = useUserPreferences()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-slate-900/30 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors"
      >
        <span className="text-sm font-medium text-gray-300">
          🎨 Customize Your Meme Style
        </span>
        <span className="text-gray-400">
          {isOpen ? '▼' : '▶'}
        </span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 space-y-6">
          {/* Humor Tone */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Humor Tone
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {(['sarcastic', 'wholesome', 'edgy', 'absurd', 'professional'] as const).map((tone) => (
                <button
                  key={tone}
                  onClick={() => updatePreferences({ humorTone: tone })}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    preferences.humorTone === tone
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  {tone.charAt(0).toUpperCase() + tone.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Caption Style */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Caption Style
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['classic', 'modern', 'minimalist'] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => updatePreferences({ captionStyle: style })}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    preferences.captionStyle === style
                      ? 'bg-pink-600 text-white'
                      : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  {style.charAt(0).toUpperCase() + style.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Image Style */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Image Style
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {(['realistic', 'cartoon', 'abstract', 'photographic'] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => updatePreferences({ imageStyle: style })}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    preferences.imageStyle === style
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  {style.charAt(0).toUpperCase() + style.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="text-xs text-gray-500 pt-2 border-t border-slate-700">
            💡 Your preferences are saved locally and will personalize future meme generations
          </div>
        </div>
      )}
    </div>
  )
}

