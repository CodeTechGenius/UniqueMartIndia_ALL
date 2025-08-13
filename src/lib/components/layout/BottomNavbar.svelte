<!-- src/lib/components/layout/BottomNavbar.svelte -->
<script>
  import { Home, Grid3X3, Palette, ShoppingCart, User, Tent, Bike } from 'lucide-svelte'
  import { page } from '$app/stores'
  import { cartCount } from '$lib/stores/cart.js'
  import { showCartSidebar, showLoginModal } from '$lib/stores/ui.js'
  import { goto } from '$app/navigation'
  
  // Navigation items
  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      href: '/',
      requiresAuth: false,
      gradient: 'from-emerald-500 to-blue-500'
    },
    {
      id: 'categories',
      label: 'Categories',
      icon: Grid3X3,
      href: '/categories',
      requiresAuth: false,
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      id: 'customize',
      label: 'Customize',
      icon: Palette,
      href: '/customize',
      requiresAuth: false,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 'cart',
      label: 'Cart',
      icon: ShoppingCart,
      action: 'openCart', // Special action instead of navigation
      requiresAuth: false,
      showBadge: true,
      gradient: 'from-pink-500 to-red-500'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
      href: '/profile',
      requiresAuth: true,
      gradient: 'from-red-500 to-orange-500'
    }
  ]
  
  // Check if user is authenticated (mock for now)
  let isAuthenticated = false
  
  // Mock cart count for demo
  let mockCartCount = 2
  $: displayCartCount = $cartCount || mockCartCount
  
  function handleNavClick(item) {
    if (item.action === 'openCart') {
      // Open cart sidebar instead of navigating
      showCartSidebar.set(true)
      return
    }
    
    if (item.requiresAuth && !isAuthenticated) {
      // Show login modal instead of navigating
      showLoginModal.set(true)
    } else {
      goto(item.href)
    }
  }
  
  function isActiveRoute(item) {
    if (!item.href) return false // Cart doesn't have href
    if (item.href === '/') {
      return $page.url.pathname === '/'
    }
    return $page.url.pathname.startsWith(item.href)
  }
  
  function getActiveGradient(item) {
    return isActiveRoute(item) ? item.gradient : 'from-gray-400 to-gray-500'
  }
</script>

<nav class="fixed bottom-0 left-0 right-0 bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl border-t border-gray-200/60 dark:border-gray-700/60 z-40 safe-area-pb shadow-2xl">
  <div class="grid grid-cols-5 h-16 px-2">
    {#each navItems as item}
      <button
        on:click={() => handleNavClick(item)}
        class="flex flex-col items-center justify-center space-y-1 p-2 relative group transition-all duration-300 rounded-2xl mx-1
               {isActiveRoute(item) ? 'text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}"
      >
        
        <!-- Active Background -->
        {#if isActiveRoute(item)}
          <div class="absolute inset-0 bg-gradient-to-br {item.gradient} rounded-2xl shadow-lg animate-fade-in"></div>
        {/if}
        
        <!-- Icon Container -->
        <div class="relative flex items-center justify-center z-10">
          <!-- Icon Background for Active State -->
          {#if isActiveRoute(item)}
            <div class="absolute inset-0 bg-white/20 rounded-xl animate-pulse"></div>
          {/if}
          
          <!-- Icon -->
          <div class="relative z-10 p-1.5 rounded-xl transition-all duration-300
                      {isActiveRoute(item) ? 'scale-110' : 'group-hover:bg-gray-100 dark:group-hover:bg-gray-800 group-hover:scale-105'}">
            <svelte:component 
              this={item.icon} 
              class="h-5 w-5 transition-all duration-300 {isActiveRoute(item) ? 'scale-110 drop-shadow-sm' : ''}" 
            />
          </div>
          
          <!-- Enhanced Badge for Cart -->
          {#if item.showBadge && displayCartCount > 0}
            <div class="absolute -top-1 -right-1 min-w-[20px] h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg animate-bounce border-2 border-white dark:border-gray-900">
              {displayCartCount > 99 ? '99+' : displayCartCount}
            </div>
          {/if}
          
          <!-- Auth Required Indicator -->
          {#if item.requiresAuth && !isAuthenticated}
            <div class="absolute -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse border border-white dark:border-gray-900"></div>
          {/if}
        </div>
        
        <!-- Label -->
        <span class="text-xs font-medium transition-all duration-300 relative z-10
                     {isActiveRoute(item) ? 'scale-105 font-bold drop-shadow-sm' : ''}">
          {item.label}
        </span>
        
        <!-- Hover Ripple Effect -->
        <div class="absolute inset-0 rounded-2xl overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br {item.gradient} opacity-0 group-hover:opacity-10 transform scale-0 group-active:scale-100 transition-all duration-200 rounded-2xl"></div>
        </div>
        
        <!-- Special Cart Animation -->
        {#if item.id === 'cart' && displayCartCount > 0}
          <div class="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-red-500/10 rounded-2xl animate-pulse"></div>
        {/if}
      </button>
    {/each}
  </div>
  
  <!-- Enhanced Floating Action Button -->
  <div class="absolute -top-8 left-1/2 transform -translate-x-1/2">
    <!-- <button 
      on:click={() => goto('/customize')}
      class="w-16 h-16 bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-500
             hover:from-emerald-600 hover:via-blue-600 hover:to-purple-600
             text-white rounded-full shadow-2xl hover:shadow-3xl
             flex items-center justify-center
             transform hover:scale-110 transition-all duration-300
             border-4 border-white dark:border-gray-900
             group relative overflow-hidden"
    >
      <div class="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full transform rotate-45 group-hover:scale-150 transition-transform duration-500"></div>
      
      <Palette class="h-7 w-7 relative z-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" />
      
      <div class="absolute inset-0 bg-gradient-to-br from-emerald-400 to-purple-400 rounded-full animate-ping opacity-20"></div>
    </button> -->
    
    <!-- FAB Label -->
    <div class="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <span class="bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs px-3 py-1 rounded-full font-medium shadow-lg">
        Customize
      </span>
    </div>
  </div>
</nav>

<!-- Quick Access Badges (Show when cart has items) -->
{#if displayCartCount > 0}
  <div class="fixed bottom-20 right-4 z-30">
    <button
      on:click={() => showCartSidebar.set(true)}
      class="w-14 h-14 bg-gradient-to-br from-pink-500 to-red-500 text-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-300 animate-bounce"
    >
      <ShoppingCart class="h-6 w-6" />
      <div class="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full flex items-center justify-center">
        {displayCartCount}
      </div>
    </button>
  </div>
{/if}

<!-- Product Quick Actions (when not on home page) -->
{#if $page.url.pathname !== '/'}
  <div class="fixed bottom-20 left-4 z-30 flex flex-col space-y-3">
    <!-- Camping Table Quick Access -->
    <button
      on:click={() => goto('/products/outdoor-aluminum-folding-table')}
      class="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transform hover:scale-110 transition-all duration-300"
      title="Camping Table"
    >
      <Tent class="h-5 w-5" />
    </button>
    
    <!-- Bike Cover Quick Access -->
    <button
      on:click={() => goto('/products/bike-blazer-cover')}
      class="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transform hover:scale-110 transition-all duration-300"
      title="Bike Cover"
    >
      <Bike class="h-5 w-5" />
    </button>
  </div>
{/if}

<!-- Safe area padding for devices with home indicator -->
<style>
  .safe-area-pb {
    padding-bottom: max(env(safe-area-inset-bottom), 8px);
  }
  
  @keyframes fade-in {
    from { 
      opacity: 0; 
      transform: scale(0.8);
    }
    to { 
      opacity: 1; 
      transform: scale(1);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  /* Enhanced shadow for floating elements */
  .shadow-3xl {
    box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
  }
  
  /* Smooth transitions for better UX */
  nav {
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  /* Hide on scroll down, show on scroll up */
  nav.hidden {
    transform: translateY(100%);
  }
  
  /* Enhance the active state animation */
  @keyframes active-glow {
    0%, 100% { 
      box-shadow: 0 0 20px rgba(var(--primary-rgb), 0.3);
    }
    50% { 
      box-shadow: 0 0 30px rgba(var(--primary-rgb), 0.5);
    }
  }
  
  /* Custom pulse animation for cart */
  @keyframes cart-pulse {
    0%, 100% { 
      transform: scale(1);
      opacity: 1;
    }
    50% { 
      transform: scale(1.05);
      opacity: 0.8;
    }
  }
</style>