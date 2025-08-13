// src/lib/stores/toast.js
import { writable } from 'svelte/store'

function createToastStore() {
  const { subscribe, update } = writable([])

  return {
    subscribe,
    
    add: (toast) => {
      const id = Date.now()
      const newToast = {
        id,
        type: toast.type || 'info',
        title: toast.title || '',
        message: toast.message || '',
        duration: toast.duration || 4000,
        dismissible: toast.dismissible !== false
      }
      
      update(toasts => [...toasts, newToast])
      
      if (newToast.duration > 0) {
        setTimeout(() => {
          update(toasts => toasts.filter(t => t.id !== id))
        }, newToast.duration)
      }
      
      return id
    },
    
    remove: (id) => {
      update(toasts => toasts.filter(t => t.id !== id))
    },
    
    clear: () => {
      update(() => [])
    },
    
    success: (message, title = 'Success!') => {
      const store = createToastStore()
      return store.add({ type: 'success', title, message })
    },
    
    error: (message, title = 'Error!') => {
      const store = createToastStore()
      return store.add({ type: 'error', title, message })
    },
    
    warning: (message, title = 'Warning!') => {
      const store = createToastStore()
      return store.add({ type: 'warning', title, message })
    },
    
    info: (message, title = 'Info') => {
      const store = createToastStore()
      return store.add({ type: 'info', title, message })
    }
  }
}

export const toastStore = createToastStore()