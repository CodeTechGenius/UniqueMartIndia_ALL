<!-- src/lib/components/cart/CartSidebar.svelte -->
<script>
  import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, Truck, Shield } from 'lucide-svelte'
  import { showCartSidebar } from '$lib/stores/ui.js'
  import { cartItems, cartCount, cartTotal, removeFromCart, updateQuantity, clearCart } from '$lib/stores/cart.js'
  import { createEventDispatcher } from 'svelte'
  
  const dispatch = createEventDispatcher()
  
  function closeCart() {
    showCartSidebar.set(false)
  }
  
  function handleQuantityChange(id, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(id)
    } else {
      updateQuantity(id, newQuantity)
    }
  }
  
  function proceedToCheckout() {
    // Handle checkout logic here
    dispatch('checkout', { items: $cartItems, total: $cartTotal })
    // You can redirect to checkout page or show checkout modal
    console.log('Proceeding to checkout with items:', $cartItems)
  }
  
  function buyNow() {
    // Handle direct purchase
    dispatch('buyNow', { items: $cartItems, total: $cartTotal })
    console.log('Buy now clicked with items:', $cartItems)
  }
  
  // Mock cart items for demo (remove this and use real cart data)
  const mockItems = [
    {
      id: 1,
      name: "Custom Printed T-Shirt",
      price: 599,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop",
      size: "L",
      color: "Blue"
    },
    {
      id: 2, 
      name: "Outdoor Camping Table",
      price: 2999,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=150&h=150&fit=crop",
      variant: "4-Seater"
    }
  ]
</script>

<!-- Cart Sidebar Overlay -->
{#if $showCartSidebar}
  <div class="fixed inset-0 z-50 overflow-hidden">
    <!-- Background Overlay -->
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" on:click={closeCart}></div>
    
    <!-- Cart Sidebar -->
    <div class="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 flex flex-col">
      
      <!-- Header -->
      <div class="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
            <ShoppingBag class="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white">Shopping Cart</h2>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              {$cartCount || mockItems.length} {($cartCount || mockItems.length) === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>
        <button
          on:click={closeCart}
          class="p-2 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-xl transition-colors"
        >
          <X class="h-6 w-6 text-gray-500 dark:text-gray-400" />
        </button>
      </div>
      
      <!-- Cart Items -->
      <div class="flex-1 overflow-y-auto p-6 space-y-4">
        {#if ($cartItems && $cartItems.length > 0) || mockItems.length > 0}
          {#each mockItems as item (item.id)}
            <div class="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl">
              <!-- Product Image -->
              <div class="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} class="w-full h-full object-cover" />
              </div>
              
              <!-- Product Details -->
              <div class="flex-1 min-w-0">
                <h3 class="font-semibold text-gray-900 dark:text-white text-sm leading-tight mb-1">
                  {item.name}
                </h3>
                
                <!-- Variants -->
                <div class="flex flex-wrap gap-2 mb-2">
                  {#if item.size}
                    <span class="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-lg">
                      Size: {item.size}
                    </span>
                  {/if}
                  {#if item.color}
                    <span class="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs rounded-lg">
                      {item.color}
                    </span>
                  {/if}
                  {#if item.variant}
                    <span class="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-lg">
                      {item.variant}
                    </span>
                  {/if}
                </div>
                
                <!-- Price and Quantity -->
                <div class="flex items-center justify-between">
                  <span class="font-bold text-emerald-600 dark:text-emerald-400">
                    ₹{item.price.toLocaleString()}
                  </span>
                  
                  <!-- Quantity Controls -->
                  <div class="flex items-center space-x-2">
                    <button
                      on:click={() => handleQuantityChange(item.id, item.quantity - 1)}
                      class="w-8 h-8 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
                    >
                      <Minus class="h-3 w-3 text-gray-600 dark:text-gray-400" />
                    </button>
                    
                    <span class="w-8 text-center font-medium text-gray-900 dark:text-white">
                      {item.quantity}
                    </span>
                    
                    <button
                      on:click={() => handleQuantityChange(item.id, item.quantity + 1)}
                      class="w-8 h-8 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
                    >
                      <Plus class="h-3 w-3 text-gray-600 dark:text-gray-400" />
                    </button>
                    
                    <button
                      on:click={() => removeFromCart(item.id)}
                      class="ml-2 p-1 text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                    >
                      <Trash2 class="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          {/each}
        {:else}
          <!-- Empty Cart -->
          <div class="text-center py-12">
            <div class="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag class="h-12 w-12 text-gray-400" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Your cart is empty</h3>
            <p class="text-gray-500 dark:text-gray-400 mb-6">Add some products to get started!</p>
            <button
              on:click={closeCart}
              class="px-6 py-3 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-blue-600 transition-all duration-200"
            >
              Continue Shopping
            </button>
          </div>
        {/if}
      </div>
      
      <!-- Footer with Totals and Actions -->
      {#if ($cartItems && $cartItems.length > 0) || mockItems.length > 0}
        <div class="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 p-6 space-y-4">
          
          <!-- Order Summary -->
          <div class="space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">Subtotal</span>
              <span class="font-medium text-gray-900 dark:text-white">₹{(mockItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)).toLocaleString()}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-600 dark:text-gray-400">Shipping</span>
              <span class="font-medium text-green-600 dark:text-green-400">Free</span>
            </div>
            <div class="border-t border-gray-300 dark:border-gray-600 pt-2">
              <div class="flex justify-between">
                <span class="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                <span class="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  ₹{(mockItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
          
          <!-- Trust Badges -->
          <div class="flex items-center justify-center space-x-6 py-3 bg-white dark:bg-gray-800 rounded-xl">
            <div class="flex items-center space-x-2">
              <Shield class="h-4 w-4 text-green-500" />
              <span class="text-xs text-gray-600 dark:text-gray-400">Secure</span>
            </div>
            <div class="flex items-center space-x-2">
              <Truck class="h-4 w-4 text-blue-500" />
              <span class="text-xs text-gray-600 dark:text-gray-400">Fast Delivery</span>
            </div>
          </div>
          
          <!-- Action Buttons -->
          <div class="space-y-3">
            <!-- Buy Now Button -->
            <button
              on:click={buyNow}
              class="w-full flex items-center justify-center space-x-2 py-4 px-6 
                     bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 
                     hover:from-emerald-600 hover:via-blue-600 hover:to-purple-600
                     text-white font-bold rounded-2xl transition-all duration-300 
                     shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <CreditCard class="h-5 w-5" />
              <span>Buy Now - ₹{(mockItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)).toLocaleString()}</span>
            </button>
            
            <!-- Add to Cart / Checkout -->
            <button
              on:click={proceedToCheckout}
              class="w-full py-3 px-6 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 
                     font-semibold rounded-2xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 
                     transition-all duration-200"
            >
              Proceed to Checkout
            </button>
          </div>
          
          <!-- Continue Shopping -->
          <button
            on:click={closeCart}
            class="w-full text-center text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors py-2"
          >
            ← Continue Shopping
          </button>
        </div>
      {/if}
    </div>
  </div>
{/if}

<style>
  /* Custom scrollbar for cart items */
  :global(.cart-items) {
    scrollbar-width: thin;
    scrollbar-color: rgb(209 213 219) transparent;
  }
  
  :global(.cart-items::-webkit-scrollbar) {
    width: 6px;
  }
  
  :global(.cart-items::-webkit-scrollbar-track) {
    background: transparent;
  }
  
  :global(.cart-items::-webkit-scrollbar-thumb) {
    background-color: rgb(209 213 219);
    border-radius: 3px;
  }
  
  :global(.cart-items::-webkit-scrollbar-thumb:hover) {
    background-color: rgb(156 163 175);
  }
</style>