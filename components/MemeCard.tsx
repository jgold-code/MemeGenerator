'use client'

import { useState, useRef, useEffect } from 'react'
import type { Meme } from '@/lib/types'

interface MemeCardProps {
  meme: Meme
}

export function MemeCard({ meme }: MemeCardProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Render meme with text overlay on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = meme.imageUrl

    img.onload = () => {
      // Set canvas size to image size
      canvas.width = img.width
      canvas.height = img.height

      // Draw image
      ctx.drawImage(img, 0, 0)

      // Configure text style
      const fontSize = Math.max(img.width / 15, 30)
      ctx.font = `bold ${fontSize}px Impact, Arial Black, sans-serif`
      ctx.fillStyle = 'white'
      ctx.strokeStyle = 'black'
      ctx.lineWidth = fontSize / 10
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'

      // Draw top text
      if (meme.topText) {
        const topY = fontSize / 2
        ctx.strokeText(meme.topText.toUpperCase(), canvas.width / 2, topY)
        ctx.fillText(meme.topText.toUpperCase(), canvas.width / 2, topY)
      }

      // Draw bottom text
      if (meme.bottomText) {
        const bottomY = canvas.height - fontSize * 1.5
        ctx.strokeText(meme.bottomText.toUpperCase(), canvas.width / 2, bottomY)
        ctx.fillText(meme.bottomText.toUpperCase(), canvas.width / 2, bottomY)
      }
    }
  }, [meme])

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      const canvas = canvasRef.current
      if (!canvas) return

      canvas.toBlob((blob) => {
        if (!blob) return

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.download = `meme-${meme.id}.png`
        link.href = url
        link.click()
        URL.revokeObjectURL(url)
      })
    } catch (error) {
      console.error('Download failed:', error)
    } finally {
      setIsDownloading(false)
    }
  }

  const handleCopy = async () => {
    try {
      const canvas = canvasRef.current
      if (!canvas) return

      canvas.toBlob(async (blob) => {
        if (!blob) return

        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ])
        setIsCopied(true)
        setTimeout(() => setIsCopied(false), 2000)
      })
    } catch (error) {
      console.error('Copy failed:', error)
      // Fallback: copy URL
      navigator.clipboard.writeText(meme.imageUrl)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    }
  }

  return (
    <div className="group relative bg-slate-900/50 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-[1.02]">
      {/* Canvas for rendering meme */}
      <div className="relative aspect-square overflow-hidden bg-slate-800">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Caption */}
      <div className="p-4">
        <p className="text-sm text-gray-300 line-clamp-2">
          {meme.caption}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="p-4 pt-0 flex gap-2">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isDownloading ? '⏳' : '⬇️'} Download
        </button>
        <button
          onClick={handleCopy}
          className="flex-1 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg text-sm font-medium transition-colors"
        >
          {isCopied ? '✅ Copied!' : '📋 Copy'}
        </button>
      </div>
    </div>
  )
}

