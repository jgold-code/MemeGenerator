export interface Meme {
  id: string
  imageUrl: string
  caption: string
  topText?: string
  bottomText?: string
  topic: string
  timestamp: number
}

export interface UserPreferences {
  humorTone: 'sarcastic' | 'wholesome' | 'edgy' | 'absurd' | 'professional'
  captionStyle: 'classic' | 'modern' | 'minimalist'
  favoriteTopics: string[]
  imageStyle: 'realistic' | 'cartoon' | 'abstract' | 'photographic'
}

export interface GenerateMemeRequest {
  topic: string
  preferences: UserPreferences
}

export interface GenerateMemeResponse {
  memes: Meme[]
}

export interface CaptionVariation {
  topText: string
  bottomText: string
  fullCaption: string
}

