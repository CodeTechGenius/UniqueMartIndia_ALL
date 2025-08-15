<script>
  import { page } from '$app/stores'
  import { onMount } from 'svelte'
  import { browser } from '$app/environment'
  
  let sidebarOpen = false
  let sidebarExpanded = false
  let innerWidth = 0
  let currentTime = new Date()
  let hoverTimer
  let mounted = false
  
  // Update time every second
  onMount(() => {
    mounted = true
    const interval = setInterval(() => {
      currentTime = new Date()
    }, 1000)
    
    return () => clearInterval(interval)
  })
  
  // Admin user info
  const adminUser = {
    name: 'Admin User',
    email: 'admin@uniquemart.in',
    role: 'Super Administrator',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
  }
  
  // Navigation menu items
  const menuItems = [
    {
      title: 'Dashboard',
      icon: '🏠',
      href: '/admin',
      badge: null,
      submenu: []
    },
    {
      title: 'Order Management',
      icon: '📋',
      href: '/admin/orders',
      badge: '23',
      submenu: [
        { title: 'All Orders', href: '/admin/orders', icon: '📄' },
        { title: 'Pending Orders', href: '/admin/orders/pending', icon: '⏳' },
        { title: 'Processing', href: '/admin/orders/processing', icon: '⚙️' },
        { title: 'Shipped Orders', href: '/admin/orders/shipped', icon: '🚚' },
        { title: 'Delivered Orders', href: '/admin/orders/delivered', icon: '✅' },
        { title: 'Returns', href: '/admin/orders/returns', icon: '↩️' }
      ]
    },
    {
      title: 'Inventory Management',
      icon: '📦',
      href: '/admin/inventory',
      badge: null,
      submenu: [
        { title: 'All Products', href: '/admin/inventory', icon: '📋' },
        { title: 'Add Product', href: '/admin/inventory/add', icon: '➕' },
        { title: 'Categories', href: '/admin/inventory/categories', icon: '🏷️' },
        { title: 'Stock Alerts', href: '/admin/inventory/alerts', icon: '⚠️' },
        { title: 'Import/Export', href: '/admin/inventory/import', icon: '📤' }
      ]
    },
    {
      title: 'Product Management',
      icon: '🛍️',
      href: '/admin/products',
      badge: null,
      submenu: [
        { title: 'All Products', href: '/admin/products', icon: '📦' },
        { title: 'Add New Product', href: '/admin/products/add', icon: '➕' },
        { title: 'Product Reviews', href: '/admin/products/reviews', icon: '⭐' },
        { title: 'Bulk Actions', href: '/admin/products/bulk', icon: '🔄' }
      ]
    },
    {
      title: 'Analytics',
      icon: '📊',
      href: '/admin/analytics',
      badge: 'new',
      submenu: [
        { title: 'Sales Analytics', href: '/admin/analytics/sales', icon: '💰' },
        { title: 'Product Analytics', href: '/admin/analytics/products', icon: '📈' },
        { title: 'Customer Analytics', href: '/admin/analytics/customers', icon: '👥' },
        { title: 'Traffic Analytics', href: '/admin/analytics/traffic', icon: '🌐' }
      ]
    },
    {
      title: 'Customers',
      icon: '👥',
      href: '/admin/customers',
      badge: null,
      submenu: []
    },
    {
      title: 'Settings',
      icon: '⚙️',
      href: '/admin/settings',
      badge: null,
      submenu: [
        { title: 'General Settings', href: '/admin/settings/general', icon: '🔧' },
        { title: 'Payment Settings', href: '/admin/settings/payments', icon: '💳' },
        { title: 'Shipping Settings', href: '/admin/settings/shipping', icon: '📦' },
        { title: 'Email Settings', href: '/admin/settings/email', icon: '📧' },
        { title: 'Security Settings', href: '/admin/settings/security', icon: '🔐' }
      ]
    }
  ]
  
  let expandedMenu = null
  
  $: isMobile = innerWidth < 1024
  $: currentPath = $page.url.pathname
  
  // Properly handle sidebar states
  $: {
    if (isMobile) {
      // On mobile, sidebar is either open or closed (overlay)
      sidebarExpanded = sidebarOpen
    } else {
      // On desktop, sidebar can be collapsed (icon only) or expanded (full width)
      // sidebarOpen doesn't matter on desktop
    }
  }
  
  function handleSidebarEnter() {
    if (!browser || isMobile) return
    if (hoverTimer) clearTimeout(hoverTimer)
    hoverTimer = setTimeout(() => {
      sidebarExpanded = true
    }, 200)
  }
  
  function handleSidebarLeave() {
    if (!browser || isMobile) return
    if (hoverTimer) clearTimeout(hoverTimer)
    hoverTimer = setTimeout(() => {
      sidebarExpanded = false
      expandedMenu = null
    }, 300)
  }
  
  function toggleMobileSidebar() {
    if (isMobile) {
      sidebarOpen = !sidebarOpen
    }
  }
  
  function closeMobileSidebar() {
    if (isMobile) {
      sidebarOpen = false
    }
  }
  
  function toggleSubmenu(index) {
    if ((isMobile && sidebarOpen) || (!isMobile && sidebarExpanded)) {
      expandedMenu = expandedMenu === index ? null : index
    }
  }
  
  function isActiveRoute(href) {
    return currentPath === href || currentPath.startsWith(href + '/')
  }
  
  // Get proper sidebar width class
  function getSidebarWidth() {
    if (isMobile) {
      return sidebarOpen ? 'w-72' : 'w-0'
    } else {
      return sidebarExpanded ? 'w-72' : 'w-16'
    }
  }
  
  // Get proper main content margin
  function getMainMargin() {
    if (isMobile) {
      return 'ml-0' // No margin on mobile, sidebar is overlay
    } else {
      return sidebarExpanded ? 'ml-72' : 'ml-16'
    }
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Admin Dashboard - Unique Mart India</title>
  <meta name="description" content="Unique Mart India Admin Dashboard - Complete business management system" />
</svelte:head>

<!-- FIXED ADMIN DASHBOARD LAYOUT -->
<div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
  
  <!-- FIXED SIDEBAR WITH PROPER Z-INDEX -->
  <aside 
    class="fixed inset-y-0 left-0 z-50 {getSidebarWidth()} bg-white dark:bg-gray-800 shadow-2xl border-r border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden transition-all duration-300 ease-in-out {isMobile ? (sidebarOpen ? 'translate-x-0' : '-translate-x-full') : 'translate-x-0'}"
    on:mouseenter={handleSidebarEnter}
    on:mouseleave={handleSidebarLeave}
    role="navigation"
    aria-label="Main navigation"
  >
    
    <!-- LOGO SECTION -->
    <div class="flex items-center h-16 px-4 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white flex-shrink-0">
      <div class="flex items-center space-x-3 min-w-0 w-full">
        <div class="w-8 h-8 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center flex-shrink-0">
          <span class="text-white font-bold text-sm">UM</span>
        </div>
        <div class="transition-all duration-300 overflow-hidden {(isMobile && sidebarOpen) || (!isMobile && sidebarExpanded) ? 'opacity-100 w-auto' : 'opacity-0 w-0'}">
          <h1 class="text-lg font-bold whitespace-nowrap">Unique Mart</h1>
          <p class="text-xs text-white/80 whitespace-nowrap">Admin Dashboard</p>
        </div>
        
        <!-- Close button for mobile -->
        {#if isMobile}
          <button 
            on:click={closeMobileSidebar}
            class="ml-auto p-2 rounded-lg hover:bg-white/20 transition-colors flex-shrink-0 {sidebarOpen ? 'block' : 'hidden'}"
            aria-label="Close sidebar"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        {/if}
      </div>
    </div>
    
    <!-- NAVIGATION MENU -->
    <nav class="flex-1 py-4 space-y-1 overflow-y-auto">
      {#each menuItems as item, index}
        <div class="relative px-3">
          <div class="relative group">
            <button
              on:click={() => {
                if (item.submenu.length > 0) {
                  toggleSubmenu(index)
                } else if (item.href !== '#') {
                  closeMobileSidebar()
                  // Navigate to the page here if needed
                }
              }}
              class="w-full flex items-center px-3 py-3 text-sm font-medium rounded-xl transition-all duration-200 {isActiveRoute(item.href) ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}"
              aria-label={item.title}
            >
              <!-- Icon (Always Visible) -->
              <div class="flex items-center justify-center w-6 h-6 flex-shrink-0">
                <span class="text-lg">{item.icon}</span>
              </div>
              
              <!-- Text and Badge (Visible when expanded) -->
              <div class="flex items-center justify-between w-full ml-3 transition-all duration-300 overflow-hidden {(isMobile && sidebarOpen) || (!isMobile && sidebarExpanded) ? 'opacity-100 w-auto' : 'opacity-0 w-0'}">
                <span class="whitespace-nowrap">{item.title}</span>
                
                <div class="flex items-center space-x-2 flex-shrink-0">
                  {#if item.badge}
                    <span class="px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-full">
                      {item.badge}
                    </span>
                  {/if}
                  
                  {#if item.submenu.length > 0}
                    <svg class="w-4 h-4 transition-transform {expandedMenu === index ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  {/if}
                </div>
              </div>
            </button>
            
            <!-- Tooltip for collapsed state (Desktop only) -->
            {#if !isMobile && !sidebarExpanded}
              <div class="absolute left-full top-1/2 transform -translate-y-1/2 ml-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
                {item.title}
                {#if item.badge}
                  <span class="ml-2 px-2 py-1 text-xs font-bold bg-red-500 rounded-full">
                    {item.badge}
                  </span>
                {/if}
              </div>
            {/if}
          </div>
          
          <!-- Submenu -->
          {#if item.submenu.length > 0 && expandedMenu === index && ((isMobile && sidebarOpen) || (!isMobile && sidebarExpanded))}
            <div class="mt-2 ml-6 space-y-1 border-l-2 border-purple-200 dark:border-purple-800 pl-4">
              {#each item.submenu as subitem}
                <a 
                  href={subitem.href}
                  on:click={closeMobileSidebar}
                  class="flex items-center w-full px-3 py-2 text-sm rounded-lg transition-all duration-200 {isActiveRoute(subitem.href) ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20'}"
                >
                  <span class="text-sm mr-3">{subitem.icon}</span>
                  <span class="whitespace-nowrap">{subitem.title}</span>
                </a>
              {/each}
            </div>
          {/if}
        </div>
      {/each}
    </nav>
    
    <!-- ADMIN PROFILE -->
    <div class="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-750 flex-shrink-0">
      <div class="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
        <div class="relative flex-shrink-0">
          <img src={adminUser.avatar} alt={adminUser.name} class="w-10 h-10 rounded-full ring-2 ring-purple-500" />
          <div class="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white dark:border-gray-800 rounded-full"></div>
        </div>
        
        <!-- Profile Info (Visible when expanded) -->
        <div class="flex-1 min-w-0 transition-all duration-300 overflow-hidden {(isMobile && sidebarOpen) || (!isMobile && sidebarExpanded) ? 'opacity-100 w-auto' : 'opacity-0 w-0'}">
          <p class="text-sm font-semibold text-gray-900 dark:text-white truncate">{adminUser.name}</p>
          <p class="text-xs text-purple-600 dark:text-purple-400 truncate">{adminUser.role}</p>
        </div>
        
        <!-- Logout Button -->
        <button class="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex-shrink-0">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </div>
  </aside>
  
  <!-- MAIN CONTENT AREA WITH PROPER MARGINS -->
  <div class="flex-1 flex flex-col min-h-screen transition-all duration-300 {getMainMargin()}">
    
    <!-- FIXED HEADER WITH PROPER Z-INDEX -->
    <header class="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 h-16">
      <div class="flex items-center justify-between px-4 lg:px-6 py-4 h-full">
        
        <!-- Left Section -->
        <div class="flex items-center space-x-4">
          <!-- Mobile menu button -->
          <button 
            on:click={toggleMobileSidebar}
            class="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle sidebar"
          >
            <svg class="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <!-- Page Title -->
          <div>
            <h1 class="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
              Admin Dashboard
            </h1>
          </div>
        </div>
        
        <!-- Center Section - Search -->
        <div class="hidden md:flex flex-1 max-w-md mx-4">
          <div class="relative w-full">
            <input 
              type="search" 
              placeholder="Search anything..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all"
            />
            <svg class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        
        <!-- Right Section -->
        <div class="flex items-center space-x-2 lg:space-x-4">
          <!-- Notifications -->
          <button class="relative p-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-all">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5.5 5.5L9 17h5V9a3 3 0 016 0v8z" />
            </svg>
            <span class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">3</span>
          </button>
          
          <!-- Time -->
          <div class="hidden lg:block text-right">
            <div class="text-sm font-semibold text-gray-900 dark:text-white">
              {mounted ? currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}
            </div>
            <div class="text-xs text-gray-500 dark:text-gray-400">
              {mounted ? currentTime.toLocaleDateString() : '--/--/----'}
            </div>
          </div>
          
          <!-- Profile Menu -->
          <div class="relative">
            <button class="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <img src={adminUser.avatar} alt={adminUser.name} class="w-8 h-8 rounded-full" />
              <span class="hidden lg:block text-sm font-medium text-gray-700 dark:text-gray-300">{adminUser.name}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
    
    <!-- PAGE CONTENT WITH PROPER SPACING -->
    <main class="flex-1 p-4 lg:p-6 overflow-x-hidden bg-gray-50 dark:bg-gray-900">
      <div class="max-w-7xl mx-auto">
        <slot />
      </div>
    </main>
    
    <!-- FOOTER -->
    <footer class="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 lg:px-6 py-4 mt-auto">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div class="text-sm text-gray-600 dark:text-gray-400">
          © 2024 Unique Mart India. All rights reserved.
        </div>
        <div class="flex items-center justify-between lg:justify-end space-x-4 mt-2 lg:mt-0">
          <span class="text-sm text-gray-500 dark:text-gray-400">v2.1.0</span>
          <div class="flex items-center space-x-1">
            <div class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span class="text-xs text-gray-500 dark:text-gray-400">Online</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
  
  <!-- Mobile overlay with proper z-index -->
  {#if isMobile && sidebarOpen}
    <div 
      class="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity" 
      on:click={closeMobileSidebar}
      role="button"
      tabindex="0"
      aria-label="Close sidebar"
    ></div>
  {/if}
</div>

<style>
  /* Ensure proper z-index layering */
  .z-40 {
    z-index: 40;
  }
  
  .z-50 {
    z-index: 50;
  }
  
  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
  }
  
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  
  ::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;
  }
  
  .dark ::-webkit-scrollbar-thumb {
    background: #4b5563;
  }
  
  /* Smooth transitions for all elements */
  * {
    transition-property: margin, width, transform, opacity;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 300ms;
  }
</style>
