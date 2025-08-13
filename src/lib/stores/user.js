// src/lib/stores/user.js
import { writable } from 'svelte/store'

function createUserStore() {
  const { subscribe, set, update } = writable({
    isLoggedIn: false,
    user: null,
    orders: []
  })

  return {
    subscribe,
    
    login: (userData) => update(state => {
      const user = {
        id: userData.id || 1,
        name: userData.name || 'John Doe',
        email: userData.email || 'john@example.com',
        phone: userData.phone || '+91 9876543210',
        avatar: userData.avatar || '👤',
        memberSince: userData.memberSince || '2024',
        addresses: userData.addresses || [
          {
            id: 1,
            type: 'Home',
            name: 'John Doe',
            phone: '+91 9876543210',
            address: '123 Main Street, Apartment 4B',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            isDefault: true
          }
        ]
      }
      
      state.isLoggedIn = true
      state.user = user
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('unique-mart-user', JSON.stringify(state))
      }
      
      return state
    }),
    
    logout: () => {
      set({ isLoggedIn: false, user: null, orders: [] })
      if (typeof window !== 'undefined') {
        localStorage.removeItem('unique-mart-user')
      }
    },
    
    updateProfile: (userData) => update(state => {
      if (state.user) {
        state.user = { ...state.user, ...userData }
        
        if (typeof window !== 'undefined') {
          localStorage.setItem('unique-mart-user', JSON.stringify(state))
        }
      }
      return state
    }),
    
    addOrder: (order) => update(state => {
      const newOrder = {
        id: Date.now(),
        date: new Date().toISOString(),
        status: 'pending',
        total: order.total,
        items: order.items,
        ...order
      }
      
      state.orders.unshift(newOrder)
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('unique-mart-user', JSON.stringify(state))
      }
      
      return state
    }),
    
    loadFromStorage: () => {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('unique-mart-user')
        if (saved) {
          try {
            set(JSON.parse(saved))
          } catch (e) {
            console.error('Failed to load user from storage:', e)
            set({ isLoggedIn: false, user: null, orders: [] })
          }
        }
      }
    }
  }
}

export const userStore = createUserStore()