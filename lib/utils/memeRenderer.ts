/**
 * Utility functions for rendering memes with text overlays
 */

export interface MemeRenderOptions {
  topText?: string
  bottomText?: string
  fontSize?: number
  fontFamily?: string
  textColor?: string
  strokeColor?: string
  strokeWidth?: number
}

/**
 * Render text on an image canvas with meme-style formatting
 */
export function renderMemeText(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  options: MemeRenderOptions
) {
  const {
    topText,
    bottomText,
    fontSize = Math.max(canvas.width / 15, 30),
    fontFamily = 'Impact, Arial Black, sans-serif',
    textColor = 'white',
    strokeColor = 'black',
    strokeWidth = fontSize / 10,
  } = options

  // Configure text style
  ctx.font = `bold ${fontSize}px ${fontFamily}`
  ctx.fillStyle = textColor
  ctx.strokeStyle = strokeColor
  ctx.lineWidth = strokeWidth
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'

  // Draw top text
  if (topText) {
    const topY = fontSize / 2
    const lines = wrapText(ctx, topText.toUpperCase(), canvas.width - 20)
    
    lines.forEach((line, index) => {
      const y = topY + (index * fontSize * 1.2)
      ctx.strokeText(line, canvas.width / 2, y)
      ctx.fillText(line, canvas.width / 2, y)
    })
  }

  // Draw bottom text
  if (bottomText) {
    const lines = wrapText(ctx, bottomText.toUpperCase(), canvas.width - 20)
    const bottomY = canvas.height - (fontSize * 1.5) - ((lines.length - 1) * fontSize * 1.2)
    
    lines.forEach((line, index) => {
      const y = bottomY + (index * fontSize * 1.2)
      ctx.strokeText(line, canvas.width / 2, y)
      ctx.fillText(line, canvas.width / 2, y)
    })
  }
}

/**
 * Wrap text to fit within a maximum width
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let currentLine = words[0]

  for (let i = 1; i < words.length; i++) {
    const word = words[i]
    const width = ctx.measureText(currentLine + ' ' + word).width
    
    if (width < maxWidth) {
      currentLine += ' ' + word
    } else {
      lines.push(currentLine)
      currentLine = word
    }
  }
  
  lines.push(currentLine)
  return lines
}

/**
 * Load an image and return a promise
 */
export function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    
    img.onload = () => resolve(img)
    img.onerror = reject
    
    img.src = url
  })
}

/**
 * Download a canvas as an image file
 */
export function downloadCanvas(canvas: HTMLCanvasElement, filename: string) {
  canvas.toBlob((blob) => {
    if (!blob) return

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = filename
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  })
}

/**
 * Copy canvas image to clipboard
 */
export async function copyCanvasToClipboard(canvas: HTMLCanvasElement): Promise<boolean> {
  try {
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve)
    })

    if (!blob) return false

    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob })
    ])

    return true
  } catch (error) {
    console.error('Failed to copy to clipboard:', error)
    return false
  }
}

