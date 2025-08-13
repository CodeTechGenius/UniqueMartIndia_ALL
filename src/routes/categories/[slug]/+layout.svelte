<script>
  import { page } from '$app/stores'
  import { onMount } from 'svelte'

  export let data

  let showCategoryNav = false
  let innerWidth = 0

  $: categorySlug = $page.params.slug
  $: isMobile = innerWidth < 768

  // Category navigation items
  const categoryNavItems = [
    { name: 'T-Shirts', slug: 't-shirts', icon: '👕' },
    { name: 'Mugs', slug: 'mugs', icon: '☕' },
    { name: 'Camping', slug: 'camping', icon: '🏕️' },
    { name: 'Kitchen', slug: 'kitchen', icon: '🍳' },
    { name: 'Electronics', slug: 'electronics', icon: '⚡' },
    { name: 'Kids Toys', slug: 'kids', icon: '🧸' },
    { name: 'Antiques', slug: 'antique', icon: '🏺' },
    { name: 'Pet Care', slug: 'pets', icon: '🐾' }
  ]

  onMount(() => {
    // Auto-hide mobile category nav on scroll
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      if (Math.abs(window.scrollY - lastScrollY) > 50) {
        showCategoryNav = false
        lastScrollY = window.scrollY
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  })
</script>

<svelte:window bind:innerWidth />

<!-- Category-specific Layout -->
<div class="min-h-screen bg-gray-50 dark:bg-gray-900">
  
  <!-- Category Navigation Bar (Desktop) -->
  {#if !isMobile}
    <nav class="sticky top-16 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-between py-3">
          <!-- Categories List -->
          <div class="flex items-center space-x-6">
            <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Categories:</span>
            <div class="flex items-center space-x-4">
              {#each categoryNavItems as item}
                <a 
                  href="/categories/{item.slug}"
                  class="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all {categorySlug === item.slug ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700'}"
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              {/each}
            </div>
          </div>
          
          <!-- Quick Actions -->
          <div class="flex items-center space-x-3">
            <button class="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button class="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v18" />
              </svg>
            </button>
            <a 
              href="/categories" 
              class="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              All Categories
            </a>
          </div>
        </div>
      </div>
    </nav>
  {/if}

  <!-- Mobile Category Toggle -->
  {#if isMobile}
    <div class="fixed top-16 left-0 right-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <button 
        on:click={() => showCategoryNav = !showCategoryNav}
        class="w-full px-4 py-3 flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        <div class="flex items-center space-x-2">
          <span>Browse Categories</span>
          <span class="text-blue-600 dark:text-blue-400">({categoryNavItems.length})</span>
        </div>
        <svg 
          class="w-5 h-5 transform transition-transform {showCategoryNav ? 'rotate-180' : ''}" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      <!-- Mobile Category Dropdown -->
      {#if showCategoryNav}
        <div class="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
          <div class="grid grid-cols-2 gap-1 p-3">
            {#each categoryNavItems as item}
              <a 
                href="/categories/{item.slug}"
                on:click={() => showCategoryNav = false}
                class="flex items-center space-x-2 p-3 rounded-lg transition-all {categorySlug === item.slug ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : 'text-gray-600 hover:bg-white dark:text-gray-400 dark:hover:bg-gray-600'}"
              >
                <span class="text-lg">{item.icon}</span>
                <span class="text-sm font-medium">{item.name}</span>
              </a>
            {/each}
          </div>
          <div class="border-t border-gray-200 dark:border-gray-600 p-3">
            <a 
              href="/categories" 
              on:click={() => showCategoryNav = false}
              class="block w-full text-center py-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              View All Categories
            </a>
          </div>
        </div>
      {/if}
    </div>
  {/if}

  <!-- Page Content -->
  <main class="{isMobile ? 'pt-12' : 'pt-0'}">
    <slot />
  </main>

  <!-- Category-specific Footer/CTA -->
  <section class="py-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <h3 class="text-2xl md:text-3xl font-bold mb-4">
        Can't Find What You're Looking For?
      </h3>
      <p class="text-lg opacity-90 mb-6">
        Explore more categories or create a custom product just for you
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a 
          href="/categories" 
          class="inline-flex items-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span>Browse All Categories</span>
        </a>
        <a 
          href="/customize" 
          class="inline-flex items-center space-x-2 border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          <span>Create Custom Product</span>
        </a>
      </div>
    </div>
  </section>
</div>

<style>
  /* Smooth transitions for mobile dropdown */
  .mobile-category-nav {
    animation: slideDown 0.3s ease-out;
  }
  
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
