'use client'

import { MemeCard } from './MemeCard'
import type { Meme } from '@/lib/types'

interface MemeGalleryProps {
  memes: Meme[]
}

export function MemeGallery({ memes }: MemeGalleryProps) {
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
        Your Fresh Memes 🔥
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {memes.map((meme) => (
          <MemeCard key={meme.id} meme={meme} />
        ))}
      </div>
    </div>
  )
}

