import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import type { GenerateMemeRequest, Meme, CaptionVariation } from '@/lib/types'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const body: GenerateMemeRequest = await request.json()
    const { topic, preferences } = body

    if (!topic || !topic.trim()) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to your .env file.' },
        { status: 500 }
      )
    }

    // Step 1: Generate caption variations using GPT-4
    const captionPrompt = buildCaptionPrompt(topic, preferences)
    const captionsResponse = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a witty meme caption writer. Generate funny, concise meme captions in the classic top-text/bottom-text format.',
        },
        {
          role: 'user',
          content: captionPrompt,
        },
      ],
      temperature: 0.9,
    })

    const captionsText = captionsResponse.choices[0]?.message?.content
    if (!captionsText) {
      throw new Error('Failed to generate captions')
    }

    // Parse caption variations
    const captionVariations = parseCaptionVariations(captionsText)

    // Step 2: Generate images and create memes
    const memes: Meme[] = await Promise.all(
      captionVariations.map(async (caption, index) => {
        const imagePrompt = buildImagePrompt(topic, caption, preferences)
        
        try {
          const imageResponse = await openai.images.generate({
            model: 'dall-e-3',
            prompt: imagePrompt,
            n: 1,
            size: '1024x1024',
            quality: 'standard',
          })

          const imageUrl = imageResponse.data[0]?.url
          if (!imageUrl) {
            throw new Error('No image URL returned')
          }

          return {
            id: `${Date.now()}-${index}`,
            imageUrl,
            caption: caption.fullCaption,
            topText: caption.topText,
            bottomText: caption.bottomText,
            topic,
            timestamp: Date.now(),
          }
        } catch (error) {
          console.error(`Failed to generate image ${index + 1}:`, error)
          // Return a fallback meme with a placeholder image
          return {
            id: `${Date.now()}-${index}`,
            imageUrl: `https://via.placeholder.com/1024/4a148c/ffffff?text=${encodeURIComponent(topic)}`,
            caption: caption.fullCaption,
            topText: caption.topText,
            bottomText: caption.bottomText,
            topic,
            timestamp: Date.now(),
          }
        }
      })
    )

    return NextResponse.json({ memes })
  } catch (error) {
    console.error('Error generating memes:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate memes' },
      { status: 500 }
    )
  }
}

function buildCaptionPrompt(topic: string, preferences: any): string {
  const toneDescriptions = {
    sarcastic: 'dripping with sarcasm and irony',
    wholesome: 'warm, positive, and uplifting',
    edgy: 'bold, provocative, and boundary-pushing',
    absurd: 'completely random and nonsensical',
    professional: 'corporate humor with a twist',
  }

  const styleDescriptions = {
    classic: 'classic meme format with TOP TEXT and BOTTOM TEXT',
    modern: 'modern short-form caption style',
    minimalist: 'minimal text, maximum impact',
  }

  return `Generate 3 funny meme captions about "${topic}".

Humor tone: ${toneDescriptions[preferences.humorTone as keyof typeof toneDescriptions]}
Caption style: ${styleDescriptions[preferences.captionStyle as keyof typeof styleDescriptions]}

Format each caption as:
TOP: [top text]
BOTTOM: [bottom text]

Make them punchy, relatable, and viral-worthy. Keep each text under 8 words.`
}

function buildImagePrompt(topic: string, caption: CaptionVariation, preferences: any): string {
  const styleDescriptions = {
    realistic: 'photorealistic, high detail',
    cartoon: 'cartoon style, animated',
    abstract: 'abstract art style, artistic',
    photographic: 'professional photography style',
  }

  const style = styleDescriptions[preferences.imageStyle as keyof typeof styleDescriptions]

  return `Create a meme-worthy image about "${topic}". ${style}. The image should be funny, expressive, and work well as a meme template. Context: ${caption.fullCaption}. DO NOT include any text in the image.`
}

function parseCaptionVariations(text: string): CaptionVariation[] {
  const variations: CaptionVariation[] = []
  const lines = text.split('\n').filter(line => line.trim())

  let currentTop = ''
  let currentBottom = ''

  for (const line of lines) {
    if (line.toUpperCase().startsWith('TOP:')) {
      currentTop = line.substring(4).trim()
    } else if (line.toUpperCase().startsWith('BOTTOM:')) {
      currentBottom = line.substring(7).trim()
      
      if (currentTop) {
        variations.push({
          topText: currentTop,
          bottomText: currentBottom,
          fullCaption: `${currentTop} / ${currentBottom}`,
        })
        currentTop = ''
        currentBottom = ''
      }
    }
  }

  // If we don't have 3 variations, generate some defaults
  while (variations.length < 3) {
    variations.push({
      topText: 'WHEN YOU',
      bottomText: `TRY ${variations.length + 1}`,
      fullCaption: `WHEN YOU / TRY ${variations.length + 1}`,
    })
  }

  return variations.slice(0, 3)
}

