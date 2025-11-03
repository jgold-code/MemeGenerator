# 🏗️ MemeForge Architecture

## Overview

MemeForge is built as a modern full-stack web application using Next.js 14's App Router architecture. This document explains the technical architecture, data flow, and design decisions.

---

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Client Browser                       │
│  ┌───────────────────────────────────────────────────┐  │
│  │         React Components (UI Layer)               │  │
│  │  - page.tsx (Main App)                           │  │
│  │  - MemeGallery, MemeCard, LoadingAnimation      │  │
│  │  - PreferencesPanel                              │  │
│  └───────────────┬───────────────────────────────────┘  │
│                  │                                       │
│  ┌───────────────▼───────────────────────────────────┐  │
│  │         State Management Layer                    │  │
│  │  - UserPreferencesContext (React Context)        │  │
│  │  - Local Component State (useState)              │  │
│  │  - localStorage (Persistence)                    │  │
│  └───────────────┬───────────────────────────────────┘  │
│                  │                                       │
│  ┌───────────────▼───────────────────────────────────┐  │
│  │         Canvas Rendering Layer                    │  │
│  │  - HTML5 Canvas API                              │  │
│  │  - memeRenderer utilities                        │  │
│  │  - Image + Text Compositing                      │  │
│  └───────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP/S
                     │
┌────────────────────▼────────────────────────────────────┐
│                   Next.js Server                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │         API Routes (/api/*)                       │  │
│  │  - generate-memes/route.ts                       │  │
│  └───────────────┬───────────────────────────────────┘  │
│                  │                                       │
│  ┌───────────────▼───────────────────────────────────┐  │
│  │         Business Logic Layer                      │  │
│  │  - Caption Generation Logic                      │  │
│  │  - Image Prompt Engineering                      │  │
│  │  - Response Formatting                           │  │
│  └───────────────┬───────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                  External APIs                           │
│  ┌─────────────────────────┐  ┌──────────────────────┐  │
│  │   OpenAI GPT-4 API     │  │   DALL-E 3 API       │  │
│  │   (Caption Generation)  │  │   (Image Generation) │  │
│  └─────────────────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## Data Flow

### Meme Generation Flow

```
User Input (Topic)
    │
    ├── User Preferences (Context)
    │
    ▼
[1] POST /api/generate-memes
    │
    ├─────────────────────────────┐
    │                             │
    ▼                             ▼
[2] GPT-4 API Call          [3] Build Caption Prompt
    (Generate 3 captions)        - Include humor tone
    │                             - Include caption style
    ▼                             
[4] Parse Caption Response
    - Extract TOP/BOTTOM text
    - Format variations
    │
    ▼
[5] Parallel DALL-E 3 API Calls (x3)
    - Generate image for each caption
    - Include image style preference
    │
    ▼
[6] Construct Meme Objects
    {
      id, imageUrl, caption,
      topText, bottomText,
      topic, timestamp
    }
    │
    ▼
[7] Return JSON Response
    │
    ▼
[8] Client Receives Memes
    │
    ▼
[9] Render in MemeGallery
    │
    ▼
[10] MemeCard Canvas Rendering
     - Load image
     - Draw text overlay
     - Apply Impact font styling
     │
     ▼
[11] Display to User
     - Download button
     - Copy button
```

---

## Component Architecture

### Component Hierarchy

```
App (layout.tsx)
└── UserPreferencesProvider
    └── Main Page (page.tsx)
        ├── Header
        ├── Input Section
        │   ├── Topic Input
        │   ├── Generate Button
        │   └── Error Display
        ├── PreferencesPanel
        │   ├── Humor Tone Selector
        │   ├── Caption Style Selector
        │   └── Image Style Selector
        ├── LoadingAnimation (conditional)
        └── MemeGallery (conditional)
            └── MemeCard (x3)
                ├── Canvas (with text overlay)
                ├── Caption Text
                └── Action Buttons
                    ├── Download
                    └── Copy
```

### Component Responsibilities

#### **page.tsx** (Main Page)
- Manages meme generation state
- Handles API communication
- Orchestrates UI flow
- Error handling

#### **MemeGallery**
- Grid layout for memes
- Responsive design
- Passes meme data to cards

#### **MemeCard**
- Individual meme rendering
- Canvas-based text overlay
- Download functionality
- Clipboard copy functionality

#### **LoadingAnimation**
- Visual feedback during generation
- Animated elements
- No business logic

#### **PreferencesPanel**
- User preference UI
- Collapsible panel
- Writes to context

---

## State Management

### React Context (UserPreferencesContext)

**Purpose**: Global user preferences that persist across sessions

**Stored Data**:
```typescript
{
  humorTone: 'sarcastic' | 'wholesome' | 'edgy' | 'absurd' | 'professional'
  captionStyle: 'classic' | 'modern' | 'minimalist'
  imageStyle: 'realistic' | 'cartoon' | 'abstract' | 'photographic'
  favoriteTopics: string[]
}
```

**Persistence**: localStorage (key: `memeforge-preferences`)

**Access Pattern**:
```typescript
const { preferences, updatePreferences, addFavoriteTopic } = useUserPreferences()
```

### Local Component State

**page.tsx State**:
- `topic`: Current input text
- `memes`: Generated meme array
- `isGenerating`: Loading state
- `error`: Error message

**MemeCard State**:
- `isDownloading`: Download in progress
- `isCopied`: Copy success feedback

---

## API Design

### Endpoint: `/api/generate-memes`

**Method**: POST

**Request Structure**:
```typescript
{
  topic: string           // User's input topic
  preferences: {          // From UserPreferencesContext
    humorTone: string
    captionStyle: string
    imageStyle: string
    favoriteTopics: string[]
  }
}
```

**Response Structure** (Success):
```typescript
{
  memes: [
    {
      id: string                 // Unique identifier
      imageUrl: string           // DALL-E generated image URL
      caption: string            // Full caption text
      topText: string            // Top meme text
      bottomText: string         // Bottom meme text
      topic: string              // Original topic
      timestamp: number          // Generation time
    }
  ]
}
```

**Response Structure** (Error):
```typescript
{
  error: string              // Human-readable error message
}
```

**Status Codes**:
- `200`: Success
- `400`: Bad request (missing topic)
- `500`: Server error (API failure, configuration error)

---

## AI Integration

### OpenAI GPT-4 (Caption Generation)

**Model**: `gpt-4-turbo-preview`

**Temperature**: `0.9` (high creativity)

**System Prompt**:
```
You are a witty meme caption writer. Generate funny, concise meme 
captions in the classic top-text/bottom-text format.
```

**User Prompt** (Dynamic):
```
Generate 3 funny meme captions about "{topic}".

Humor tone: {toneDescription}
Caption style: {styleDescription}

Format each caption as:
TOP: [top text]
BOTTOM: [bottom text]

Make them punchy, relatable, and viral-worthy. Keep each text under 8 words.
```

**Response Parsing**:
- Extract lines starting with `TOP:` and `BOTTOM:`
- Pair them into caption variations
- Generate fallbacks if parsing fails

### DALL-E 3 (Image Generation)

**Model**: `dall-e-3`

**Size**: `1024x1024` (square format)

**Quality**: `standard`

**Prompt Engineering**:
```
Create a meme-worthy image about "{topic}". {imageStyle}. 
The image should be funny, expressive, and work well as a 
meme template. Context: {caption}. DO NOT include any text 
in the image.
```

**Key Considerations**:
- Instruct to avoid text in image (we overlay it)
- Include context from caption for relevance
- Adapt style based on user preferences

---

## Canvas Rendering

### Text Overlay Process

1. **Load Image**: Fetch DALL-E generated image
2. **Create Canvas**: Set dimensions to match image
3. **Draw Image**: Render as background
4. **Configure Text Style**:
   - Font: `Impact, Arial Black, sans-serif`
   - Color: White fill
   - Stroke: Black, thick outline
   - Transform: Uppercase
5. **Calculate Positions**:
   - Top text: Near top edge
   - Bottom text: Near bottom edge
6. **Text Wrapping**: Auto-wrap long text
7. **Multi-layer Rendering**: Stroke then fill for outline effect

### Download Flow

1. User clicks "Download"
2. `canvas.toBlob()` creates PNG blob
3. Create object URL from blob
4. Programmatically click download link
5. Cleanup: Revoke object URL

### Copy Flow

1. User clicks "Copy"
2. `canvas.toBlob()` creates PNG blob
3. `navigator.clipboard.write()` with ClipboardItem
4. Show success feedback
5. Fallback: Copy image URL if clipboard API unavailable

---

## Performance Considerations

### Optimization Strategies

1. **Parallel Generation**:
   - Generate all 3 memes simultaneously
   - Use `Promise.all()` for concurrent DALL-E calls

2. **Error Handling**:
   - Individual meme failures don't break entire batch
   - Fallback placeholder images for failed generations

3. **Canvas Rendering**:
   - Render on-demand (useEffect with image load)
   - Lazy load images with proper error handling

4. **State Management**:
   - Minimal re-renders (React.memo where beneficial)
   - Context only for truly global state

5. **Bundle Size**:
   - Tree-shaking with ES modules
   - Dynamic imports for heavy components (if needed)

### Future Performance Improvements

- **Caching**: Cache identical topic+preference combinations
- **CDN**: Host generated images on CDN
- **Streaming**: Stream generation progress to client
- **Web Workers**: Offload canvas rendering to worker thread
- **Image Optimization**: Compress images before download

---

## Security Considerations

### Implemented

1. **API Key Protection**:
   - Stored in environment variables
   - Never exposed to client

2. **Input Validation**:
   - Check for empty topics
   - Sanitize user input

3. **CORS Configuration**:
   - Proper Next.js image domain configuration

4. **Safe DOM Manipulation**:
   - Use React's safe JSX rendering
   - Canvas API for text (no `innerHTML`)

### Future Security Enhancements

- **Rate Limiting**: Prevent API abuse
- **Input Sanitization**: XSS prevention on user inputs
- **Content Moderation**: Filter inappropriate topics
- **Authentication**: User accounts with OAuth
- **CSRF Protection**: Tokens for authenticated routes

---

## Error Handling

### Client-Side Errors

- Empty topic validation
- Network errors (API unreachable)
- API errors (displayed to user)
- Canvas rendering failures (silently retry)

### Server-Side Errors

- Missing API key → 500 with helpful message
- OpenAI API failures → 500 with error details
- Individual image failures → Use placeholder, continue

### User Experience

- Clear error messages
- Graceful degradation
- Loading states for async operations
- Retry capabilities

---

## Testing Strategy (Recommended)

### Unit Tests

- Utility functions (`memeRenderer.ts`)
- Caption parsing logic
- Image prompt building

### Integration Tests

- API route end-to-end
- Mock OpenAI responses
- Error scenarios

### E2E Tests

- Full meme generation flow
- Download functionality
- Preferences persistence

### Manual Testing

- Cross-browser compatibility
- Mobile responsiveness
- Accessibility (WCAG)

---

## Deployment Architecture

### Vercel Deployment

```
GitHub Repository
    │
    ▼
Vercel Build Pipeline
    ├── npm install
    ├── npm run build (Next.js build)
    └── Deploy to Edge Network
        │
        ├── Static Assets → CDN
        ├── API Routes → Serverless Functions
        └── Pages → Edge Functions (streaming)
```

### Environment Setup

**Required Environment Variables**:
- `OPENAI_API_KEY` (Secret)

**Build Settings**:
- Framework: Next.js
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`

---

## Scaling Considerations

### Current Limitations

- **Rate Limits**: OpenAI API rate limits apply
- **Cost**: Each generation costs ~$0.05 (DALL-E 3)
- **Latency**: ~10-30 seconds per generation
- **Concurrency**: Limited by OpenAI account tier

### Scaling Solutions

1. **Caching Layer**:
   - Redis for topic+preference combinations
   - Reduces API calls by 70%+

2. **Queue System**:
   - Bull/BullMQ for background processing
   - Handle bursts of traffic

3. **Database**:
   - PostgreSQL/Supabase for meme history
   - Enable social features

4. **CDN**:
   - Cloudinary for image hosting
   - Reduce bandwidth costs

5. **Monitoring**:
   - Sentry for error tracking
   - PostHog for usage analytics

---

## Future Architecture Improvements

### Short-term

- Add TypeScript strict mode
- Implement proper error boundaries
- Add Storybook for component development
- Set up CI/CD with GitHub Actions

### Medium-term

- Migrate to tRPC for type-safe API
- Add Prisma + PostgreSQL for persistence
- Implement Redis caching
- Add authentication (NextAuth.js)

### Long-term

- Microservices architecture (separate image service)
- Real-time collaboration (WebSockets)
- Mobile apps (React Native + shared logic)
- Enterprise features (teams, billing)

---

## Conclusion

MemeForge is architected as a scalable, maintainable modern web application with clear separation of concerns, type safety, and extensibility. The modular design allows for easy feature additions while the solid foundation ensures performance and reliability.

---

**Last Updated**: November 2025  
**Version**: 1.0.0

