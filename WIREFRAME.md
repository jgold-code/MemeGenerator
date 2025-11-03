# 🎨 MemeForge UI Wireframe

## Visual Design Overview

This document describes the user interface layout and design philosophy of MemeForge.

---

## Color Palette

### Primary Colors
- **Purple**: `#a855f7` - Primary accent, buttons
- **Pink**: `#ec4899` - Secondary accent
- **Cyan**: `#06b6d4` - Tertiary accent
- **Slate**: `#0f172a` - Background base

### Gradients
- **Main Gradient**: Pink → Purple → Cyan (header text, buttons)
- **Background**: Dark slate with subtle purple tint

### Text Colors
- **Primary Text**: `#ededed` (light gray)
- **Secondary Text**: `#9ca3af` (medium gray)
- **Accent Text**: Gradient colors

---

## Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│                     🔥 MemeForge                            │
│           AI-Generated Meme Studio                          │
│     Where Creativity Meets Comedy                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────────────────────────────────────────────────┐  │
│   │  What's the vibe? 🎯                               │  │
│   │  ┌─────────────────────────────────────────────┐   │  │
│   │  │ [Input text box]                           │   │  │
│   │  │ "e.g., 'founder life', 'debugging'..."     │   │  │
│   │  └─────────────────────────────────────────────┘   │  │
│   │                                                     │  │
│   │  ┌─────────────────────────────────────────────┐   │  │
│   │  │  ✨ Generate Memes                          │   │  │
│   │  │  [Gradient Button]                          │   │  │
│   │  └─────────────────────────────────────────────┘   │  │
│   │                                                     │  │
│   │  🎨 Customize Your Meme Style ▼                    │  │
│   │  ┌──────────────────────────────────────────────┐  │  │
│   │  │ Humor Tone:                                 │  │  │
│   │  │ [Sarcastic] [Wholesome] [Edgy] [Absurd]    │  │  │
│   │  │                                              │  │  │
│   │  │ Caption Style:                              │  │  │
│   │  │ [Classic] [Modern] [Minimalist]            │  │  │
│   │  │                                              │  │  │
│   │  │ Image Style:                                │  │  │
│   │  │ [Realistic] [Cartoon] [Abstract] [Photo]   │  │  │
│   │  └──────────────────────────────────────────────┘  │  │
│   └─────────────────────────────────────────────────────┘  │
│                                                             │
│   [Loading Animation - Only shown while generating]        │
│   ┌──────────┐                                             │
│   │   🔥     │  Cooking memes...                          │
│   │ ⚪⚪⚪   │  Generating viral content ✨               │
│   └──────────┘                                             │
│                                                             │
│   Your Fresh Memes 🔥                                      │
│   ┌─────────┐  ┌─────────┐  ┌─────────┐                  │
│   │ [Meme1] │  │ [Meme2] │  │ [Meme3] │                  │
│   │  TOP    │  │  WHEN   │  │  THAT   │                  │
│   │  TEXT   │  │  YOU    │  │ MOMENT  │                  │
│   │         │  │         │  │         │                  │
│   │ BOTTOM  │  │  CODE   │  │  WHEN   │                  │
│   │  TEXT   │  │ AT 3AM  │  │ IT WORKS│                  │
│   │────────-│  │─────────│  │─────────│                  │
│   │Caption..│  │Caption..│  │Caption..│                  │
│   │[⬇️][📋]│  │[⬇️][📋]│  │[⬇️][📋]│                  │
│   └─────────┘  └─────────┘  └─────────┘                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Breakdown

### 1. Header Section
**Location**: Top of page  
**Elements**:
- Large gradient text: "🔥 MemeForge"
- Subtitle: "AI-Generated Meme Studio"
- Tagline: "Where Creativity Meets Comedy"

**Styling**:
- 6xl font size for title
- Gradient: pink → purple → cyan
- Center aligned
- Generous padding

---

### 2. Input Card
**Location**: Below header, centered  
**Elements**:
- Label: "What's the vibe? 🎯"
- Large text input with placeholder
- Gradient button: "✨ Generate Memes"
- Error message area (conditional)

**Styling**:
- Dark semi-transparent background (`slate-900/50`)
- Backdrop blur effect
- Rounded corners (2xl)
- Purple glow on focus
- Button with gradient background
- Hover effects: opacity change, scale

**States**:
- Default: Ready for input
- Focus: Purple ring highlight
- Disabled: Reduced opacity while generating
- Error: Red border and error message below

---

### 3. Preferences Panel
**Location**: Below input card  
**Elements**:
- Collapsible section with toggle button
- Three selector groups:
  - Humor Tone (5 options)
  - Caption Style (3 options)
  - Image Style (4 options)
- Info text at bottom

**Styling**:
- Subtle background (darker than input card)
- Pills/button style for options
- Active option: Colored background
- Inactive option: Dark background, hover effect
- Smooth expand/collapse animation

**Interaction**:
- Click header to toggle open/closed
- Click option to select
- Selection persists via localStorage

---

### 4. Loading Animation
**Location**: Center of page (replaces gallery)  
**Elements**:
- Spinning circles (nested, opposite directions)
- Center emoji: 🔥 (bouncing)
- Text: "Cooking memes..."
- Subtitle: "Generating viral content ✨"
- Three bouncing dots

**Styling**:
- Purple and pink accents
- Smooth CSS animations
- Pulsing text
- Staggered dot animation

**State**: Only visible when `isGenerating === true`

---

### 5. Meme Gallery
**Location**: Bottom of page  
**Elements**:
- Section title: "Your Fresh Memes 🔥"
- Grid of 3 meme cards
- Responsive layout (1-3 columns based on screen size)

**Layout**:
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column
- Gap between cards: 2rem

---

### 6. Meme Card
**Location**: Within gallery grid  
**Elements**:
- Canvas with rendered meme image + text
- Caption text below image
- Two action buttons: Download, Copy

**Styling**:
- Card background: Semi-transparent dark
- Border: Subtle purple glow
- Hover effect: Scale up slightly, brighter border
- Image aspect ratio: 1:1 (square)
- Buttons: Full width, split evenly

**Canvas Rendering**:
- Load DALL-E image as background
- Overlay text with:
  - Font: Impact
  - Color: White
  - Stroke: Black, thick
  - Position: Top and bottom
  - Auto-wrap long text

**Buttons**:
- Download (Purple): Saves PNG file
- Copy (Pink): Copies to clipboard
- Icons: ⬇️ (download), 📋 (copy), ✅ (copied)
- Hover effect: Darker shade
- Disabled state: While downloading

---

## Responsive Design

### Desktop (1024px+)
- Full 3-column gallery
- Wide input card (max-width: 4xl)
- All preferences on one row

### Tablet (768px - 1023px)
- 2-column gallery
- Input card adapts to screen
- Preferences wrap to 2 rows

### Mobile (<768px)
- Single column gallery
- Full-width input card
- Preferences stack vertically
- Larger touch targets

---

## Animations

### Page Load
- Fade in from top (header)
- Slide up (input card)
- Subtle delays for stagger effect

### Button Interactions
- Scale down on click (active state)
- Scale up on hover
- Smooth color transitions

### Loading State
- Spinning circles (infinite)
- Bouncing emoji (2s loop)
- Pulsing text (3s loop)
- Staggered dot bounce (0ms, 150ms, 300ms)

### Meme Cards
- Fade in on load
- Scale up on hover
- Smooth canvas rendering

### Preferences Panel
- Slide down animation when opening
- Height transition
- Arrow rotation (▶ to ▼)

---

## Accessibility

### Keyboard Navigation
- Tab through all interactive elements
- Enter to submit form
- Space to toggle preferences
- Arrow keys for option selection

### Screen Readers
- Proper ARIA labels
- Alt text for images
- Semantic HTML structure
- Form labels associated with inputs

### Color Contrast
- WCAG AA compliance
- High contrast text on backgrounds
- Focus indicators visible

### Touch Targets
- Minimum 44x44px touch areas
- Generous spacing between buttons
- No hover-only interactions

---

## Visual Hierarchy

### Primary Focus (Level 1)
- Main header title
- Generate button
- Meme images

### Secondary Focus (Level 2)
- Input field
- Preference selectors
- Action buttons

### Tertiary Focus (Level 3)
- Captions
- Help text
- Info messages

---

## Micro-interactions

### Input Field
- Glow on focus
- Placeholder animation
- Error shake animation

### Buttons
- Ripple effect on click
- Loading spinner during action
- Success checkmark feedback

### Preferences
- Smooth color transition on select
- Haptic feedback (mobile)
- Subtle scale on interaction

### Meme Cards
- Hover shadow increase
- Border glow intensity
- Button state changes

---

## Design Philosophy

### Principles
1. **Delight First**: Fun, playful, energetic
2. **Clarity**: Clear hierarchy, obvious actions
3. **Speed**: Fast loading, instant feedback
4. **Modern**: Glassmorphism, gradients, smooth animations
5. **Accessible**: Usable by everyone

### Inspiration
- Modern SaaS products (Linear, Vercel)
- Creative tools (Figma, Canva)
- Meme culture aesthetics
- Synthwave/cyberpunk color schemes

---

## Future UI Enhancements

### Planned
- Gallery view toggle (grid/list)
- Meme comparison slider
- History sidebar
- Dark/light theme toggle
- Custom color picker

### Advanced
- Drag-and-drop image upload
- Real-time text editing on canvas
- Animation previews
- Social share preview
- Collaborative meme boards

---

This wireframe serves as the single source of truth for MemeForge's visual design. All implementation should follow these specifications for consistency.

