// src/lib/stores/theme.js
import { writable } from 'svelte/store'

function createThemeStore() {
  const { subscribe, set, update } = writable('light')

  return {
    subscribe,
    
    toggle: () => update(theme => {
      const newTheme = theme === 'light' ? 'dark' : 'light'
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('unique-mart-theme', newTheme)
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
      }
      
      return newTheme
    }),
    
    set: (newTheme) => {
      set(newTheme)
      if (typeof window !== 'undefined') {
        localStorage.setItem('unique-mart-theme', newTheme)
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
      }
    },
    
    initialize: () => {
      if (typeof window !== 'undefined') {
        const savedTheme = localStorage.getItem('unique-mart-theme')
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        
        const theme = savedTheme || (prefersDark ? 'dark' : 'light')
        
        set(theme)
        document.documentElement.classList.toggle('dark', theme === 'dark')
        
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
          if (!localStorage.getItem('unique-mart-theme')) {
            const newTheme = e.matches ? 'dark' : 'light'
            set(newTheme)
            document.documentElement.classList.toggle('dark', newTheme === 'dark')
          }
        })
      }
    }
  }
}

export const themeStore = createThemeStore()