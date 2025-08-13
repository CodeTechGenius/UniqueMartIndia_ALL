// src/lib/stores/cart.js
import { writable, derived } from 'svelte/store'
import { showToast } from './ui.js'

// Cart state
export const cartItems = writable([])
export const cartOpen = writable(false)

// Derived stores
export const cartCount = derived(cartItems, ($cartItems) => 
  $cartItems.reduce((count, item) => count + item.quantity, 0)
)

export const cartTotal = derived(cartItems, ($cartItems) => 
  $cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
)

export const cartSubtotal = derived(cartItems, ($cartItems) => 
  $cartItems.reduce((subtotal, item) => subtotal + (item.price * item.quantity), 0)
)

// Calculate shipping (free shipping over ₹999)
export const shippingCost = derived(cartSubtotal, ($cartSubtotal) => 
  $cartSubtotal >= 999 ? 0 : 99
)

// Calculate final total with shipping
export const cartFinalTotal = derived(
  [cartSubtotal, shippingCost], 
  ([$cartSubtotal, $shippingCost]) => $cartSubtotal + $shippingCost
)

// Cart management functions
export function addToCart(product, options = {}) {
  cartItems.update(items => {
    // Create unique item ID based on product and options
    const itemId = `${product.id}-${options.size || 'default'}-${options.color || 'default'}`
    
    const existingItemIndex = items.findIndex(item => item.itemId === itemId)
    
    if (existingItemIndex >= 0) {
      // Update quantity of existing item
      items[existingItemIndex].quantity += options.quantity || 1
    } else {
      // Add new item
      const newItem = {
        itemId,
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        quantity: options.quantity || 1,
        size: options.size || 'M',
        color: options.color || 'White',
        customization: options.customization || null,
        dateAdded: new Date().toISOString()
      }
      items.push(newItem)
    }
    
    return items
  })
  
  // Save to localStorage
  saveCartToStorage()
  
  // Show success toast
  showToast(`${product.name} added to cart!`, 'success')
  
  return true
}

export function removeFromCart(itemId) {
  let removedItem = null
  
  cartItems.update(items => {
    const itemIndex = items.findIndex(item => item.itemId === itemId)
    if (itemIndex >= 0) {
      removedItem = items[itemIndex]
      items.splice(itemIndex, 1)
    }
    return items
  })
  
  saveCartToStorage()
  
  if (removedItem) {
    showToast(`${removedItem.name} removed from cart`, 'info')
  }
}

export function updateQuantity(itemId, newQuantity) {
  if (newQuantity <= 0) {
    removeFromCart(itemId)
    return
  }
  
  cartItems.update(items => {
    const item = items.find(item => item.itemId === itemId)
    if (item) {
      item.quantity = newQuantity
    }
    return items
  })
  
  saveCartToStorage()
}

export function increaseQuantity(itemId) {
  cartItems.update(items => {
    const item = items.find(item => item.itemId === itemId)
    if (item) {
      item.quantity += 1
    }
    return items
  })
  
  saveCartToStorage()
}

export function decreaseQuantity(itemId) {
  cartItems.update(items => {
    const item = items.find(item => item.itemId === itemId)
    if (item) {
      if (item.quantity > 1) {
        item.quantity -= 1
      } else {
        // Remove item if quantity becomes 0
        return items.filter(i => i.itemId !== itemId)
      }
    }
    return items
  })
  
  saveCartToStorage()
}

export function clearCart() {
  cartItems.set([])
  saveCartToStorage()
  showToast('Cart cleared', 'info')
}

export function applyCoupon(couponCode) {
  // Mock coupon validation
  const validCoupons = {
    'WELCOME10': { discount: 10, type: 'percentage' },
    'SAVE100': { discount: 100, type: 'fixed' },
    'FREESHIP': { discount: 0, type: 'free_shipping' }
  }
  
  const coupon = validCoupons[couponCode.toUpperCase()]
  
  if (coupon) {
    showToast(`Coupon "${couponCode}" applied successfully!`, 'success')
    return coupon
  } else {
    showToast('Invalid coupon code', 'error')
    return null
  }
}

// Wishlist functionality
export const wishlistItems = writable([])

export function addToWishlist(product) {
  wishlistItems.update(items => {
    if (!items.find(item => item.id === product.id)) {
      items.push(product)
      showToast(`${product.name} added to wishlist`, 'success')
    } else {
      showToast('Item already in wishlist', 'info')
    }
    return items
  })
  
  saveWishlistToStorage()
}

export function removeFromWishlist(productId) {
  wishlistItems.update(items => {
    const filtered = items.filter(item => item.id !== productId)
    if (filtered.length !== items.length) {
      showToast('Item removed from wishlist', 'info')
    }
    return filtered
  })
  
  saveWishlistToStorage()
}

export function moveToCartFromWishlist(product) {
  addToCart(product)
  removeFromWishlist(product.id)
}

// Storage functions
export function saveCartToStorage() {
  if (typeof window !== 'undefined') {
    cartItems.subscribe(items => {
      localStorage.setItem('cart', JSON.stringify(items))
    })()
  }
}

export function loadCartFromStorage() {
  if (typeof window !== 'undefined') {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      try {
        const items = JSON.parse(savedCart)
        cartItems.set(items)
      } catch (error) {
        console.error('Error loading cart from storage:', error)
        cartItems.set([])
      }
    }
  }
}

export function saveWishlistToStorage() {
  if (typeof window !== 'undefined') {
    wishlistItems.subscribe(items => {
      localStorage.setItem('wishlist', JSON.stringify(items))
    })()
  }
}

export function loadWishlistFromStorage() {
  if (typeof window !== 'undefined') {
    const savedWishlist = localStorage.getItem('wishlist')
    if (savedWishlist) {
      try {
        const items = JSON.parse(savedWishlist)
        wishlistItems.set(items)
      } catch (error) {
        console.error('Error loading wishlist from storage:', error)
        wishlistItems.set([])
      }
    }
  }
}

// Initialize cart and wishlist from storage
export function initializeCart() {
  loadCartFromStorage()
  loadWishlistFromStorage()
}

// Get cart summary for checkout
export function getCartSummary() {
  let summary = {}
  
  cartItems.subscribe(items => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const shipping = subtotal >= 999 ? 0 : 99
    const total = subtotal + shipping
    
    summary = {
      itemCount: items.reduce((count, item) => count + item.quantity, 0),
      subtotal,
      shipping,
      total,
      freeShippingEligible: subtotal >= 999,
      freeShippingAmount: subtotal >= 999 ? 0 : 999 - subtotal
    }
  })()
  
  return summary
}