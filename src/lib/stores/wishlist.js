// src/lib/stores/wishlist.js
import { writable } from 'svelte/store'

function createWishlistStore() {
  const { subscribe, set, update } = writable({
    items: []
  })

  return {
    subscribe,
    
    addItem: (product) => update(wishlist => {
      const exists = wishlist.items.find(item => item.id === product.id)
      if (!exists) {
        wishlist.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.image,
          category: product.category,
          rating: product.rating,
          inStock: product.inStock,
          addedAt: new Date().toISOString()
        })
        
        if (typeof window !== 'undefined') {
          localStorage.setItem('unique-mart-wishlist', JSON.stringify(wishlist))
        }
      }
      return wishlist
    }),
    
    removeItem: (productId) => update(wishlist => {
      wishlist.items = wishlist.items.filter(item => item.id !== productId)
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('unique-mart-wishlist', JSON.stringify(wishlist))
      }
      
      return wishlist
    }),
    
    toggleItem: (product) => update(wishlist => {
      const existingIndex = wishlist.items.findIndex(item => item.id === product.id)
      
      if (existingIndex > -1) {
        wishlist.items.splice(existingIndex, 1)
      } else {
        wishlist.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.image,
          category: product.category,
          rating: product.rating,
          inStock: product.inStock,
          addedAt: new Date().toISOString()
        })
      }
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('unique-mart-wishlist', JSON.stringify(wishlist))
      }
      
      return wishlist
    }),
    
    isInWishlist: (productId) => {
      let isIn = false
      const unsubscribe = subscribe(wishlist => {
        isIn = wishlist.items.some(item => item.id === productId)
      })
      unsubscribe()
      return isIn
    },
    
    clear: () => {
      set({ items: [] })
      if (typeof window !== 'undefined') {
        localStorage.removeItem('unique-mart-wishlist')
      }
    },
    
    loadFromStorage: () => {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('unique-mart-wishlist')
        if (saved) {
          try {
            set(JSON.parse(saved))
          } catch (e) {
            console.error('Failed to load wishlist from storage:', e)
            set({ items: [] })
          }
        }
      }
    }
  }
}

export const wishlistStore = createWishlistStore()