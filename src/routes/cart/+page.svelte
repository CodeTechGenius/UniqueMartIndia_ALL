<script>
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  import { cartStore } from '$lib/stores/cart.js'
  import { 
    ShoppingCart, Minus, Plus, Trash2, ArrowLeft, Heart, 
    Tag, Truck, Shield, CreditCard, ChevronRight, Gift,
    Star, AlertCircle, CheckCircle
  } from 'lucide-svelte'
  
  let cart = { items: [], total: 0, itemCount: 0 }
  let promoCode = ''
  let appliedPromo = null
  let innerWidth = 0
  
  $: isMobile = innerWidth < 768
  $: subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  $: discount = appliedPromo ? (subtotal * appliedPromo.discount) / 100 : 0
  $: shipping = subtotal > 500 ? 0 : 50
  $: total = subtotal - discount + shipping
  
  // Mock promo codes
  const promoCodes = {
    'WELCOME10': { discount: 10, minAmount: 299, description: '10% off on orders above ₹299' },
    'SAVE20': { discount: 20, minAmount: 799, description: '20% off on orders above ₹799' },
    'FIRST50': { discount: 50, minAmount: 1000, description: '50% off on first order above ₹1000' }
  }
  
  onMount(() => {
    const unsubscribe = cartStore.subscribe(value => {
      cart = value
    })
    
    cartStore.loadFromStorage()
    
    return unsubscribe
  })
  
  function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
      removeItem(productId)
    } else {
      cartStore.updateQuantity(productId, newQuantity)
    }
  }
  
  function removeItem(productId) {
    cartStore.removeItem(productId)
  }
  
  function applyPromoCode() {
    const code = promoCode.toUpperCase().trim()
    const promo = promoCodes[code]
    
    if (!promo) {
      // Show error toast
      return
    }
    
    if (subtotal < promo.minAmount) {
      // Show minimum amount error
      return
    }
    
    appliedPromo = { ...promo, code }
    promoCode = ''
  }
  
  function removePromoCode() {
    appliedPromo = null
  }
  
  function proceedToCheckout() {
    if (cart.items.length === 0) return
    goto('/checkout')
  }
  
  function continueShopping() {
    goto('/categories')
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Shopping Cart - Unique Mart India</title>
  <meta name="description" content="Review your cart items and proceed to checkout for your custom products." />
</svelte:head>

<div class="min-h-screen bg-gray-50 dark:bg-gray-900">
  
  <!-- Header -->
  <div class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 {isMobile ? 'hidden' : 'block'}">
    <div class="max-w-6xl mx-auto px-4 py-6">
      <div class="flex items-center space-x-3">
        <ShoppingCart class="h-6 w-6 text-blue-600" />
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Shopping Cart</h1>
        {#if cart.itemCount > 0}
          <span class="text-sm text-gray-500 dark:text-gray-400">({cart.itemCount} items)</span>
        {/if}
      </div>
    </div>
  </div>

  <div class="max-w-6xl mx-auto px-4 py-6">
    {#if cart.items.length === 0}
      <!-- Empty Cart -->
      <div class="text-center py-16">
        <div class="w-32 h-32 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingCart class="h-16 w-16 text-gray-400" />
        </div>
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Your cart is empty</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            on:click={continueShopping}
            class="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            <span>Continue Shopping</span>
            <ArrowLeft class="h-5 w-5 transform rotate-180" />
          </button>
          <a 
            href="/trending" 
            class="inline-flex items-center space-x-2 border-2 border-blue-600 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-2xl font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
          >
            <span>View Trending</span>
          </a>
        </div>
      </div>
    {:else}
      <!-- Cart Content -->
      <div class="grid lg:grid-cols-3 gap-8">
        
        <!-- Cart Items -->
        <div class="lg:col-span-2">
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            
            <!-- Header -->
            <div class="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
              <h2 class="text-lg font-semibold text-gray-900 dark:text-white">
                Cart Items ({cart.itemCount})
              </h2>
            </div>
            
            <!-- Items List -->
            <div class="divide-y divide-gray-100 dark:divide-gray-700">
              {#each cart.items as item}
                <div class="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div class="flex {isMobile ? 'flex-col space-y-4' : 'items-center space-x-6'}">
                    
                    <!-- Product Image -->
                    <div class="flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        class="w-24 h-24 object-cover rounded-xl border border-gray-200 dark:border-gray-600"
                      />
                    </div>
                    
                    <!-- Product Details -->
                    <div class="flex-1 min-w-0">
                      <div class="flex {isMobile ? 'flex-col' : 'items-start justify-between'}">
                        
                        <!-- Left Side -->
                        <div class="flex-1 {isMobile ? 'mb-4' : 'mr-6'}">
                          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-1 line-clamp-2">
                            {item.name}
                          </h3>
                          <p class="text-sm text-blue-600 dark:text-blue-400 mb-2">{item.category}</p>
                          
                          <!-- Rating -->
                          {#if item.rating}
                            <div class="flex items-center space-x-1 mb-2">
                              <div class="flex">
                                {#each Array(5) as _, j}
                                  <Star class="h-3 w-3 {j < Math.floor(item.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}" />
                                {/each}
                              </div>
                              <span class="text-xs text-gray-500">({item.reviews || 0})</span>
                            </div>
                          {/if}
                          
                          <!-- Price -->
                          <div class="flex items-center space-x-2 mb-3">
                            <span class="text-xl font-bold text-gray-900 dark:text-white">
                              ₹{item.price}
                            </span>
                            {#if item.originalPrice && item.originalPrice > item.price}
                              <span class="text-sm text-gray-500 line-through">
                                ₹{item.originalPrice}
                              </span>
                              <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                              </span>
                            {/if}
                          </div>
                          
                          <!-- Mobile Actions -->
                          {#if isMobile}
                            <div class="flex items-center justify-between">
                              <!-- Quantity Controls -->
                              <div class="flex items-center bg-gray-100 dark:bg-gray-700 rounded-xl">
                                <button 
                                  on:click={() => updateQuantity(item.id, item.quantity - 1)}
                                  class="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus class="h-4 w-4" />
                                </button>
                                <span class="w-12 text-center font-semibold text-gray-900 dark:text-white">
                                  {item.quantity}
                                </span>
                                <button 
                                  on:click={() => updateQuantity(item.id, item.quantity + 1)}
                                  class="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                                >
                                  <Plus class="h-4 w-4" />
                                </button>
                              </div>
                              
                              <!-- Remove Button -->
                              <button 
                                on:click={() => removeItem(item.id)}
                                class="w-10 h-10 flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                              >
                                <Trash2 class="h-4 w-4" />
                              </button>
                            </div>
                          {/if}
                        </div>
                        
                        <!-- Right Side (Desktop) -->
                        {#if !isMobile}
                          <div class="text-right">
                            <!-- Quantity Controls -->
                            <div class="flex items-center bg-gray-100 dark:bg-gray-700 rounded-xl mb-4">
                              <button 
                                on:click={() => updateQuantity(item.id, item.quantity - 1)}
                                class="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <Minus class="h-4 w-4" />
                              </button>
                              <span class="w-12 text-center font-semibold text-gray-900 dark:text-white">
                                {item.quantity}
                              </span>
                              <button 
                                on:click={() => updateQuantity(item.id, item.quantity + 1)}
                                class="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              >
                                <Plus class="h-4 w-4" />
                              </button>
                            </div>
                            
                            <!-- Subtotal -->
                            <div class="text-xl font-bold text-gray-900 dark:text-white mb-4">
                              ₹{item.price * item.quantity}
                            </div>
                            
                            <!-- Actions -->
                            <div class="flex space-x-2 justify-end">
                              <button class="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors">
                                <Heart class="h-4 w-4" />
                              </button>
                              <button 
                                on:click={() => removeItem(item.id)}
                                class="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                              >
                                <Trash2 class="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        {/if}
                      </div>
                      
                      <!-- Mobile Subtotal -->
                      {#if isMobile}
                        <div class="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                          <div class="flex justify-between items-center">
                            <span class="text-sm text-gray-600 dark:text-gray-400">Subtotal:</span>
                            <span class="text-lg font-bold text-gray-900 dark:text-white">
                              ₹{item.price * item.quantity}
                            </span>
                          </div>
                        </div>
                      {/if}
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        </div>
        
        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="sticky top-6 space-y-6">
            
            <!-- Promo Code -->
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <Tag class="h-5 w-5 text-green-500" />
                <span>Promo Code</span>
              </h3>
              
              {#if appliedPromo}
                <!-- Applied Promo -->
                <div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <div class="flex items-center space-x-2">
                        <CheckCircle class="h-4 w-4 text-green-600" />
                        <span class="font-semibold text-green-800 dark:text-green-300">{appliedPromo.code}</span>
                      </div>
                      <p class="text-xs text-green-700 dark:text-green-400 mt-1">
                        {appliedPromo.description}
                      </p>
                    </div>
                    <button 
                      on:click={removePromoCode}
                      class="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              {:else}
                <!-- Promo Input -->
                <div class="space-y-3">
                  <div class="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Enter promo code"
                      bind:value={promoCode}
                      class="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button 
                      on:click={applyPromoCode}
                      disabled={!promoCode.trim()}
                      class="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  
                  <!-- Available Codes -->
                  <div class="text-xs text-gray-500 dark:text-gray-400">
                    Try: WELCOME10, SAVE20, FIRST50
                  </div>
                </div>
              {/if}
            </div>
            
            <!-- Order Summary -->
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Order Summary</h3>
              
              <div class="space-y-4">
                <!-- Subtotal -->
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">Subtotal ({cart.itemCount} items)</span>
                  <span class="font-semibold text-gray-900 dark:text-white">₹{subtotal}</span>
                </div>
                
                <!-- Discount -->
                {#if discount > 0}
                  <div class="flex justify-between text-green-600 dark:text-green-400">
                    <span>Discount ({appliedPromo.code})</span>
                    <span>-₹{discount}</span>
                  </div>
                {/if}
                
                <!-- Shipping -->
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">Shipping</span>
                  <span class="font-semibold text-gray-900 dark:text-white">
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                
                {#if shipping === 0}
                  <div class="text-xs text-green-600 dark:text-green-400 flex items-center space-x-1">
                    <CheckCircle class="h-3 w-3" />
                    <span>Free shipping on orders above ₹500</span>
                  </div>
                {:else}
                  <div class="text-xs text-gray-500 dark:text-gray-400 flex items-center space-x-1">
                    <AlertCircle class="h-3 w-3" />
                    <span>Add ₹{500 - subtotal} more for free shipping</span>
                  </div>
                {/if}
                
                <!-- Total -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div class="flex justify-between items-center">
                    <span class="text-lg font-semibold text-gray-900 dark:text-white">Total</span>
                    <span class="text-2xl font-bold text-gray-900 dark:text-white">₹{total}</span>
                  </div>
                </div>
              </div>
              
              <!-- Checkout Button -->
              <button 
                on:click={proceedToCheckout}
                class="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <CreditCard class="h-5 w-5" />
                <span>Proceed to Checkout</span>
                <ChevronRight class="h-5 w-5" />
              </button>
              
              <!-- Continue Shopping -->
              <button 
                on:click={continueShopping}
                class="w-full mt-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-2xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
            
            <!-- Security Features -->
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h4 class="font-semibold text-gray-900 dark:text-white mb-4">Why shop with us?</h4>
              <div class="space-y-3">
                {#each [
                  { icon: Shield, text: 'Secure payments', color: 'text-green-500' },
                  { icon: Truck, text: 'Fast delivery', color: 'text-blue-500' },
                  { icon: Gift, text: 'Easy returns', color: 'text-purple-500' }
                ] as feature}
                  <div class="flex items-center space-x-3">
                    <svelte:component this={feature.icon} class="h-5 w-5 {feature.color}" />
                    <span class="text-sm text-gray-600 dark:text-gray-400">{feature.text}</span>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>