// src/lib/stores/ui.js
import { writable } from 'svelte/store'

// Modal states
export const showLoginModal = writable(false)
export const showCartSidebar = writable(false)
export const showMobileMenu = writable(false)

// Loading states
export const isLoading = writable(false)
export const loadingMessage = writable('')

// Toast notifications
export const toasts = writable([])

// Theme
export const darkMode = writable(false)

// Search
export const searchQuery = writable('')
export const searchResults = writable([])
export const isSearching = writable(false)

// Product filters
export const selectedCategory = writable('')
export const selectedFilters = writable({
  category: '',
  priceRange: [0, 2000],
  sizes: [],
  colors: [],
  sortBy: 'popular'
})

// UI Helper Functions
export function showToast(message, type = 'info', duration = 3000) {
  const id = Math.random().toString(36).substr(2, 9)
  const toast = {
    id,
    message,
    type, // 'success', 'error', 'warning', 'info'
    duration
  }
  
  toasts.update(currentToasts => [...currentToasts, toast])
  
  // Auto remove toast
  setTimeout(() => {
    toasts.update(currentToasts => 
      currentToasts.filter(t => t.id !== id)
    )
  }, duration)
  
  return id
}

export function removeToast(id) {
  toasts.update(currentToasts => 
    currentToasts.filter(t => t.id !== id)
  )
}

export function toggleDarkMode() {
  darkMode.update(value => {
    const newValue = !value
    // Update document class
    if (typeof document !== 'undefined') {
      if (newValue) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      // Save to localStorage
      localStorage.setItem('darkMode', newValue.toString())
    }
    return newValue
  })
}

// Initialize dark mode from localStorage
export function initializeDarkMode() {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('darkMode')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldBeDark = saved ? saved === 'true' : prefersDark
    
    darkMode.set(shouldBeDark)
    
    if (shouldBeDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }
}

// Modal management
export function openModal(modalName) {
  switch (modalName) {
    case 'login':
      showLoginModal.set(true)
      break
    case 'cart':
      showCartSidebar.set(true)
      break
    default:
      console.warn(`Unknown modal: ${modalName}`)
  }
}

export function closeAllModals() {
  showLoginModal.set(false)
  showCartSidebar.set(false)
  showMobileMenu.set(false)
}

// Loading management
export function setLoading(loading, message = '') {
  isLoading.set(loading)
  loadingMessage.set(message)
}

// Search management
export function performSearch(query) {
  searchQuery.set(query)
  isSearching.set(true)
  
  // Simulate API call
  setTimeout(() => {
    // Mock search results
    const mockResults = [
      { id: 1, name: 'Vintage Car T-Shirt', price: 599, image: '/api/placeholder/200/250' },
      { id: 2, name: 'Marvel Heroes Tee', price: 699, image: '/api/placeholder/200/250' },
      { id: 3, name: 'Custom Photo T-Shirt', price: 799, image: '/api/placeholder/200/250' }
    ].filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase())
    )
    
    searchResults.set(mockResults)
    isSearching.set(false)
  }, 1000)
}

export function clearSearch() {
  searchQuery.set('')
  searchResults.set([])
  isSearching.set(false)
}