<!-- src/lib/components/cart/CartIcon.svelte -->
<script>
  import { ShoppingBag, ShoppingCart } from 'lucide-svelte'
  import { cartCount, cartTotal } from '$lib/stores/cart.js'
  import { showCartSidebar } from '$lib/stores/ui.js'
  import { createEventDispatcher } from 'svelte'
  
  const dispatch = createEventDispatcher()
  
  export let variant = 'default' // 'default', 'minimal', 'floating'
  export let size = 'md' // 'sm', 'md', 'lg'
  export let showTotal = false
  
  function openCart() {
    showCartSidebar.set(true)
    dispatch('cartClick')
  }
  
  // Size classes
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10', 
    lg: 'w-12 h-12'
  }
  
  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  }
  
  // Animation state
  let isAnimating = false
  
  // Mock cart count for demo (remove when using real cart)
  let mockCartCount = 2
  let mockCartTotal = 4197
  
  // Trigger animation when cart count changes
  $: displayCount = $cartCount || mockCartCount
  $: displayTotal = $cartTotal || mockCartTotal
  
  $: if (displayCount > 0) {
    isAnimating = true
    setTimeout(() => isAnimating = false, 600)
  }
</script>

{#if variant === 'floating'}
  <!-- Floating Cart Button -->
  <button
    on:click={openCart}
    class="fixed bottom-24 right-4 z-30 {sizeClasses[size]}
           bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500
           hover:from-emerald-600 hover:via-blue-600 hover:to-purple-600
           text-white rounded-full shadow-xl hover:shadow-2xl
           transform hover:scale-110 transition-all duration-300
           flex items-center justify-center
           {isAnimating ? 'animate-bounce' : ''}"
  >
    <ShoppingBag class={iconSizes[size]} />
    
    {#if displayCount > 0}
      <div class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
        {displayCount > 99 ? '99+' : displayCount}
      </div>
    {/if}
  </button>

{:else if variant === 'minimal'}
  <!-- Minimal Cart Icon -->
  <button
    on:click={openCart}
    class="relative p-2 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-200 group"
  >
    <ShoppingCart class="{iconSizes[size]} group-hover:scale-110 transition-transform" />
    
    {#if displayCount > 0}
      <div class="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-emerald-500 to-blue-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
        {displayCount > 9 ? '9+' : displayCount}
      </div>
    {/if}
  </button>

{:else}
  <!-- Default Cart Button with Details -->
  <button
    on:click={openCart}
    class="relative flex items-center space-x-3 p-3 rounded-2xl
           bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 
           hover:from-emerald-50 hover:to-blue-50 dark:hover:from-emerald-900/20 dark:hover:to-blue-900/20
           border border-gray-200 dark:border-gray-600
           hover:border-emerald-300 dark:hover:border-emerald-600
           transition-all duration-300 group shadow-sm hover:shadow-lg
           {isAnimating ? 'animate-pulse' : ''}"
  >
    <!-- Icon Container -->
    <div class="relative">
      <div class="p-2 bg-white dark:bg-gray-700 rounded-xl shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-emerald-50 group-hover:to-blue-50 dark:group-hover:from-emerald-900/20 dark:group-hover:to-blue-900/20">
        <ShoppingCart class="{iconSizes[size]} text-gray-700 dark:text-gray-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-all duration-300 group-hover:scale-110" />
      </div>
      
      <!-- Badge -->
      {#if displayCount > 0}
        <div class="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg {isAnimating ? 'animate-bounce' : 'animate-pulse'}">
          {displayCount > 99 ? '99+' : displayCount}
        </div>
      {/if}
    </div>
    
    <!-- Cart Details -->
    <div class="hidden lg:block text-left">
      <div class="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
        {displayCount === 0 ? 'Cart Empty' : `${displayCount} ${displayCount === 1 ? 'Item' : 'Items'}`}
      </div>
      {#if showTotal && displayTotal > 0}
        <div class="text-xs text-gray-500 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 font-medium transition-colors">
          ₹{displayTotal.toLocaleString()}
        </div>
      {:else if displayCount > 0}
        <div class="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
          Click to view
        </div>
      {/if}
    </div>
    
    <!-- Hover Effect -->
    <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
  </button>
{/if}

<!-- Quick Add Animation -->
{#if isAnimating}
  <div class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none">
    <div class="bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-6 py-3 rounded-2xl shadow-2xl animate-fade-in-out">
      <div class="flex items-center space-x-3">
        <ShoppingCart class="h-5 w-5" />
        <div>
          <div class="font-bold">Added to Cart!</div>
          <div class="text-sm opacity-90">Item successfully added</div>
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  @keyframes fade-in-out {
    0% { 
      opacity: 0; 
      transform: translate(-50%, -50%) scale(0.8) translateY(20px); 
    }
    50% { 
      opacity: 1; 
      transform: translate(-50%, -50%) scale(1) translateY(0px); 
    }
    100% { 
      opacity: 0; 
      transform: translate(-50%, -50%) scale(0.8) translateY(-20px); 
    }
  }
  
  .animate-fade-in-out {
    animation: fade-in-out 2.5s ease-in-out;
  }
</style>