<!-- src/routes/+layout.svelte -->
<script>
  import '../app.css'
  import Layout from '$lib/components/layout/Layout.svelte'
  import { onMount, onDestroy } from 'svelte'
  import { browser } from '$app/environment'
  import { page } from '$app/stores'
  
  // Import stores directly (no dynamic imports)
  import { initializeDarkMode, closeAllModals } from '$lib/stores/ui.js'
  import { initializeCart } from '$lib/stores/cart.js'
  
  // Page transition state
  let pageTransitioning = false
  let currentPath = ''
  
  // Event handler references for cleanup
  let keydownHandler
  let clickHandler
  let resizeHandler
  let visibilityHandler
  
  // Initialize app on mount
  onMount(() => {
    if (browser) {
      // Initialize theme from localStorage or system preference
      initializeDarkMode()
      
      // Initialize cart and wishlist from localStorage
      initializeCart()
      
      // Set initial path
      currentPath = $page.url.pathname
      
      // Add smooth scrolling to document
      document.documentElement.style.scrollBehavior = 'smooth'
      
      // Initialize viewport height variable
      updateViewportHeight()
      
      // Initialize event listeners
      initializeGlobalEvents()
    }
  })
  
  // Handle page transitions
  $: if (browser && $page.url.pathname !== currentPath) {
    handlePageTransition($page.url.pathname)
  }
  
  function handlePageTransition(newPath) {
    pageTransitioning = true
    currentPath = newPath
    
    // Scroll to top on page change
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    
    // Reset transition state
    setTimeout(() => {
      pageTransitioning = false
    }, 300)
  }
  
  function initializeGlobalEvents() {
    // Create event handlers
    keydownHandler = handleGlobalKeydown
    clickHandler = handleGlobalClick
    resizeHandler = handleWindowResize
    visibilityHandler = handleVisibilityChange
    
    // Add event listeners
    document.addEventListener('keydown', keydownHandler)
    document.addEventListener('click', clickHandler)
    window.addEventListener('resize', resizeHandler)
    document.addEventListener('visibilitychange', visibilityHandler)
  }
  
  function handleGlobalKeydown(event) {
    // ESC key to close modals
    if (event.key === 'Escape') {
      closeAllModals()
    }
    
    // Ctrl/Cmd + K for search
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
      event.preventDefault()
      // Focus search input
      const searchInput = document.querySelector('input[type="text"][placeholder*="Search"]')
      if (searchInput) {
        searchInput.focus()
      }
    }
  }
  
  function handleGlobalClick(event) {
    // Close dropdowns when clicking outside
    const dropdowns = document.querySelectorAll('[data-dropdown-open="true"]')
    dropdowns.forEach(dropdown => {
      if (!dropdown.contains(event.target)) {
        dropdown.setAttribute('data-dropdown-open', 'false')
      }
    })
  }
  
  function handleWindowResize() {
    updateViewportHeight()
  }
  
  function updateViewportHeight() {
    // Update CSS custom property for viewport height
    const vh = window.innerHeight * 0.01
    document.documentElement.style.setProperty('--vh', `${vh}px`)
  }
  
  function handleVisibilityChange() {
    // Pause/resume animations based on tab visibility
    if (document.hidden) {
      document.body.classList.add('tab-hidden')
    } else {
      document.body.classList.remove('tab-hidden')
    }
  }
  
  // Cleanup on destroy
  onDestroy(() => {
    if (browser && keydownHandler) {
      document.removeEventListener('keydown', keydownHandler)
      document.removeEventListener('click', clickHandler)
      window.removeEventListener('resize', resizeHandler)
      document.removeEventListener('visibilitychange', visibilityHandler)
    }
  })
</script>

<svelte:head>
  <!-- Base meta tags -->
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  
  <!-- PWA meta tags -->
  <meta name="theme-color" content="#3B82F6" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="Unique Mart India" />
  
  <!-- Preconnect to external domains for faster loading -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  
  <!-- Load Inter font for better typography -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  
  <!-- Favicon and app icons -->
  <link rel="icon" href="/favicon.ico" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  
  <!-- Global SEO defaults -->
  <meta name="description" content="Create custom t-shirts, mugs, phone cases and more at Unique Mart India. Upload your design or choose from 5000+ unique designs. Fast delivery across India." />
  <meta name="keywords" content="custom t-shirts, printed t-shirts, personalized products, custom mugs, phone cases, unique designs, india" />
  <meta name="author" content="Unique Mart India" />
  
  <!-- Open Graph defaults -->
  <meta property="og:site_name" content="Unique Mart India" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_IN" />
  
  <!-- Twitter Card defaults -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@uniquemartindia" />
</svelte:head>

<!-- Page transition wrapper -->
<div class="app-container" class:page-transitioning={pageTransitioning}>
  <Layout>
    <main class="main-content" class:transitioning={pageTransitioning}>
      <slot />
    </main>
  </Layout>
</div>

<!-- Global loading indicator -->
{#if pageTransitioning}
  <div class="page-transition-indicator">
    <div class="loading-bar"></div>
  </div>
{/if}

<style>
  :global(html) {
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    scroll-behavior: smooth;
  }
  
  :global(body) {
    margin: 0;
    padding: 0;
    min-height: 100vh;
    min-height: calc(var(--vh, 1vh) * 100);
    background-color: #ffffff;
    color: #1f2937;
    transition: background-color 0.3s ease, color 0.3s ease;
    overflow-x: hidden;
  }
  
  /* Dark mode styles */
  :global(html.dark body) {
    background-color: #111827;
    color: #f9fafb;
  }
  
  /* Disable animations when tab is hidden for performance */
  :global(.tab-hidden *) {
    animation-play-state: paused !important;
    transition: none !important;
  }
  
  /* App container */
  .app-container {
    min-height: 100vh;
    min-height: calc(var(--vh, 1vh) * 100);
    display: flex;
    flex-direction: column;
  }
  
  /* Main content area */
  .main-content {
    flex: 1;
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  
  .main-content.transitioning {
    opacity: 0.7;
    transform: translateY(10px);
  }
  
  /* Page transition indicator */
  .page-transition-indicator {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 9999;
    height: 3px;
    background: rgba(59, 130, 246, 0.1);
  }
  
  .loading-bar {
    height: 100%;
    background: linear-gradient(90deg, #3b82f6, #8b5cf6);
    animation: loading-animation 2s ease-in-out infinite;
  }
  
  @keyframes loading-animation {
    0% {
      width: 0%;
      transform: translateX(0);
    }
    50% {
      width: 100%;
      transform: translateX(0);
    }
    100% {
      width: 100%;
      transform: translateX(100%);
    }
  }
  
  /* Global scrollbar styling */
  :global(::-webkit-scrollbar) {
    width: 8px;
    height: 8px;
  }
  
  :global(::-webkit-scrollbar-track) {
    background: #f1f5f9;
  }
  
  :global(.dark ::-webkit-scrollbar-track) {
    background: #1e293b;
  }
  
  :global(::-webkit-scrollbar-thumb) {
    background: #cbd5e1;
    border-radius: 4px;
  }
  
  :global(.dark ::-webkit-scrollbar-thumb) {
    background: #475569;
  }
  
  :global(::-webkit-scrollbar-thumb:hover) {
    background: #94a3b8;
  }
  
  :global(.dark ::-webkit-scrollbar-thumb:hover) {
    background: #64748b;
  }
  
  /* Global focus styles */
  :global(*:focus) {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }
  
  :global(.focus\:ring-0:focus) {
    outline: none;
  }
  
  /* Global selection styles */
  :global(::selection) {
    background: #3b82f6;
    color: white;
  }
  
  /* Global animation classes */
  :global(.animate-in) {
    animation: slideInUp 0.6s ease-out forwards;
  }
  
  :global(.animate-fade-in) {
    animation: fadeIn 0.3s ease-out forwards;
  }
  
  :global(.animate-slide-down) {
    animation: slideDown 0.3s ease-out forwards;
  }
  
  /* Keyframes must be outside :global() */
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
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
  
  /* Global utility classes */
  :global(.glass) {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  :global(.glass-dark) {
    background: rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  :global(.gradient-text) {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  /* Mobile safe area */
  :global(.safe-top) {
    padding-top: env(safe-area-inset-top);
  }
  
  :global(.safe-bottom) {
    padding-bottom: env(safe-area-inset-bottom);
  }
  
  /* Reduced motion preferences */
  @media (prefers-reduced-motion: reduce) {
    :global(*) {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
    
    :global(.animate-in),
    :global(.animate-fade-in),
    :global(.animate-slide-down) {
      animation: none !important;
    }
  }
</style>