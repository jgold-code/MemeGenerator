'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { UserPreferences } from '@/lib/types'

const defaultPreferences: UserPreferences = {
  humorTone: 'sarcastic',
  captionStyle: 'classic',
  favoriteTopics: [],
  imageStyle: 'photographic',
}

interface UserPreferencesContextType {
  preferences: UserPreferences
  updatePreferences: (newPreferences: Partial<UserPreferences>) => void
  addFavoriteTopic: (topic: string) => void
}

const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined)

export function UserPreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences)

  // Load preferences from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('memeforge-preferences')
    if (stored) {
      try {
        setPreferences(JSON.parse(stored))
      } catch (e) {
        console.error('Failed to parse stored preferences:', e)
      }
    }
  }, [])

  // Save preferences to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('memeforge-preferences', JSON.stringify(preferences))
  }, [preferences])

  const updatePreferences = (newPreferences: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...newPreferences }))
  }

  const addFavoriteTopic = (topic: string) => {
    setPreferences((prev) => ({
      ...prev,
      favoriteTopics: [...new Set([...prev.favoriteTopics, topic])].slice(-10), // Keep last 10
    }))
  }

  return (
    <UserPreferencesContext.Provider value={{ preferences, updatePreferences, addFavoriteTopic }}>
      {children}
    </UserPreferencesContext.Provider>
  )
}

export function useUserPreferences() {
  const context = useContext(UserPreferencesContext)
  if (context === undefined) {
    throw new Error('useUserPreferences must be used within a UserPreferencesProvider')
  }
  return context
}

