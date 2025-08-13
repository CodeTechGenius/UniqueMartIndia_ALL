<!-- src/lib/components/layout/Navbar.svelte -->
<script>
  import { Search, Menu, X, ShoppingCart, User, ChevronDown, Tent, Bike, Shirt, CupSoda } from 'lucide-svelte'
  import CartIcon from '$lib/components/cart/CartIcon.svelte'
  import { showLoginModal, showMobileMenu } from '$lib/stores/ui.js'
  import { categories } from '$lib/data/categories.js'
  import { goto } from '$app/navigation'
  
  let searchQuery = ''
  let showCategoryDropdown = false
  let showProductsDropdown = false
  let mobileMenuOpen = false
  
  // Unique products data
  const uniqueProducts = [
    {
      name: "Custom T-Shirts",
      slug: "customize",
      icon: Shirt,
      description: "Design your own style",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Sale",
      slug: "sale",
      icon: Tent,
      description: "Portable picnic solutions",
      color: "from-green-500 to-blue-500"
    },
    {
      name: "Categories",
      slug: "categories",
      icon: Tent,
      description: "Portable picnic solutions",
      color: "from-green-500 to-blue-500"
    },
    {
      name: "Trending",
      slug: "trending",
      icon: Bike,
      description: "Waterproof protection",
      color: "from-blue-500 to-cyan-500"
    },
      {
      name: "About",
      slug: "about",
      icon: CupSoda,
      description: "Perfect for gifts and daily use",
      color: "from-blue-500 to-cyan-500"
    },
      {
      name: "Contact",
      slug: "contact",
      icon: CupSoda,
      description: "Perfect for gifts and daily use",
      color: "from-blue-500 to-cyan-500"
    }
  ]
  
  function handleSearch() {
    if (searchQuery.trim()) {
      goto(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }
  
  function openLoginModal() {
    showLoginModal.set(true)
  }
  
  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen
  }
  
  function navigateToCategory(slug) {
    goto(`/categories/${slug}`)
    showCategoryDropdown = false
    mobileMenuOpen = false
  }
  
  function navigateToProduct(slug) {
    goto(`/${slug}`)
    showProductsDropdown = false
    mobileMenuOpen = false
  }
  
  function closeAllDropdowns() {
    showCategoryDropdown = false
    showProductsDropdown = false
  }
</script>

<nav class="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-gray-200/60 dark:border-gray-700/60 sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16">
      
      <!-- Logo -->
      <div class="flex items-center space-x-4">
        <a href="/" class="flex items-center space-x-2 group">
          <div class="w-10 h-10 bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
            <span class="text-white font-bold text-lg">U</span>
          </div>
          <div class="">
            <span class="text-xl font-bold bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Unique Mart
            </span>
            <div class="text-xs text-gray-500 dark:text-gray-400 -mt-1 font-medium">India's Unique Store</div>
          </div>
        </a>
      </div>
      
      <!-- Desktop Search Bar -->
      <div class="hidden md:flex flex-1 max-w-lg mx-8">
        <div class="relative w-full">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search class="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            bind:value={searchQuery}
            on:keydown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search for unique products..."
            class="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 dark:border-gray-600 rounded-2xl 
                   bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm
                   focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                   placeholder-gray-500 dark:placeholder-gray-400
                   text-gray-900 dark:text-white
                   transition-all duration-300
                   hover:bg-white/90 dark:hover:bg-gray-800/90
                   hover:border-emerald-300 dark:hover:border-emerald-600
                   shadow-sm hover:shadow-md"
          />
        </div>
      </div>
      
      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center space-x-6">
        
        <!-- Unique Products Dropdown -->
        <div class="relative">
          <button
            on:click={() => {showProductsDropdown = !showProductsDropdown; showCategoryDropdown = false}}
            class="flex items-center space-x-1 px-4 py-2 text-gray-700 dark:text-gray-300 
                   hover:text-emerald-600 dark:hover:text-emerald-400
                   transition-colors duration-200 group font-medium"
          >
            <span>Our Unique Products</span>
            <ChevronDown class="h-4 w-4 transform transition-transform group-hover:rotate-180" />
          </button>
          
          {#if showProductsDropdown}
            <div class="absolute top-full left-0 mt-2 w-80 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl z-50 animate-fade-in border border-gray-200/50 dark:border-gray-700/50">
              <div class="p-3">
                <h3 class="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Featured Products</h3>
                <div class="space-y-3">
                  {#each uniqueProducts as product}
                    <button
                      on:click={() => navigateToProduct(product.slug)}
                      class="w-full flex items-center space-x-4 p-2 rounded-xl
                             hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100
                             dark:hover:from-gray-700/50 dark:hover:to-gray-600/50
                             transition-all duration-300 group border border-transparent
                             hover:border-gray-200 dark:hover:border-gray-600"
                    >
                      <div class="w-12 h-12 bg-gradient-to-br {product.color} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                        <svelte:component this={product.icon} class="h-6 w-6 text-white" />
                      </div>
                      <div class="flex-1 text-left">
                        <h4 class="font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {product.name}
                        </h4>
                        <p class="text-sm text-gray-500 dark:text-gray-400">{product.description}</p>
                      </div>
                    </button>
                  {/each}
                </div>
              </div>
            </div>
          {/if}
        </div>
        
        <!-- Categories Dropdown -->
        <!-- <div class="relative">
          <button
            on:click={() => {showCategoryDropdown = !showCategoryDropdown; showProductsDropdown = false}}
            class="flex items-center space-x-1 px-4 py-2 text-gray-700 dark:text-gray-300 
                   hover:text-blue-600 dark:hover:text-blue-400
                   transition-colors duration-200 group font-medium"
          >
            <span>Categories</span>
            <ChevronDown class="h-4 w-4 transform transition-transform group-hover:rotate-180" />
          </button>
          
          {#if showCategoryDropdown}
            <div class="absolute top-full left-0 mt-2 w-64 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl z-50 animate-fade-in border border-gray-200/50 dark:border-gray-700/50">
              <div class="p-4">
                <h3 class="text-sm font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">Shop by Category</h3>
                <div class="space-y-2">
                  {#each categories as category}
                    <button
                      on:click={() => navigateToCategory(category.slug)}
                      class="w-full flex items-center space-x-3 p-3 rounded-xl
                             hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50
                             dark:hover:from-blue-900/20 dark:hover:to-purple-900/20
                             transition-all duration-200 group"
                    >
                      <div class="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg shadow-md"></div>
                      <span class="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 font-medium">
                        {category.name}
                      </span>
                    </button>
                  {/each}
                </div>
              </div>
            </div>
          {/if}
        </div> -->
        
        <!-- Cart Icon -->
        <CartIcon />
        
        <!-- Login Button -->
        <button
          on:click={openLoginModal}
          class="flex items-center space-x-2 px-6 py-2.5 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500
                 hover:from-emerald-600 hover:via-blue-600 hover:to-purple-600
                 text-white rounded-2xl transition-all duration-300 font-medium
                 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 hover:scale-105"
        >
          <User class="h-4 w-4" />
          <span>Login</span>
        </button>
      </div>
      
      <!-- Mobile Menu Button -->
      <button
        on:click={toggleMobileMenu}
        class="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        {#if mobileMenuOpen}
          <X class="h-6 w-6 text-gray-600 dark:text-gray-400" />
        {:else}
          <Menu class="h-6 w-6 text-gray-600 dark:text-gray-400" />
        {/if}
      </button>
    </div>
  </div>
  
  <!-- Mobile Menu -->
  {#if mobileMenuOpen}
    <div class="md:hidden bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl border-t border-gray-200/60 dark:border-gray-700/60 animate-fade-in">
      
      <!-- Mobile Search -->
      <div class="p-4 border-b border-gray-200/50 dark:border-gray-700/50">
        <div class="relative">
          <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            bind:value={searchQuery}
            on:keydown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search products..."
            class="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-2xl
                   bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500
                   placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white
                   transition-all duration-300"
          />
        </div>
      </div>
      
      <!-- Mobile Navigation Links -->
      <div class="py-4">
        <a href="/" 
           class="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-blue-50 dark:hover:from-emerald-900/20 dark:hover:to-blue-900/20
                  hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 font-medium">
          Home
        </a>
        
        <!-- Mobile Unique Products Section -->
        <div class="px-4 py-2">
          <h3 class="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">
            Our Unique Products
          </h3>
          {#each uniqueProducts as product}
            <button
              on:click={() => navigateToProduct(product.slug)}
              class="flex items-center space-x-3 w-full text-left px-2 py-3 rounded-xl
                     hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100
                     dark:hover:from-gray-800/50 dark:hover:to-gray-700/50
                     transition-all duration-200 group"
            >
              <div class="w-8 h-8 bg-gradient-to-br {product.color} rounded-lg flex items-center justify-center shadow-md">
                <svelte:component this={product.icon} class="h-4 w-4 text-white" />
              </div>
              <div>
                <div class="text-gray-700 dark:text-gray-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 font-medium">
                  {product.name}
                </div>
                <div class="text-xs text-gray-500 dark:text-gray-400">{product.description}</div>
              </div>
            </button>
          {/each}
        </div>
        
        <!-- Mobile Categories Section -->
        <!-- <div class="px-4 py-2">
          <h3 class="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            Categories
          </h3>
          {#each categories as category}
            <button
              on:click={() => navigateToCategory(category.slug)}
              class="block w-full text-left px-2 py-2 text-gray-700 dark:text-gray-300 
                     hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
            >
              {category.name}
            </button>
          {/each}
        </div> -->
        
        <!-- Mobile Login Button -->
        <div class="px-4 py-4 border-t border-gray-200/50 dark:border-gray-700/50">
          <button
            on:click={openLoginModal}
            class="w-full flex items-center justify-center space-x-2 py-3 px-4 
                   bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 text-white rounded-2xl
                   hover:from-emerald-600 hover:via-blue-600 hover:to-purple-600 transition-all duration-300
                   shadow-lg hover:shadow-xl font-medium"
          >
            <User class="h-5 w-5" />
            <span>Login / Sign Up</span>
          </button>
        </div>
      </div>
    </div>
  {/if}
</nav>

<!-- Click outside to close dropdowns -->
{#if showCategoryDropdown || showProductsDropdown}
  <div class="fixed inset-0 z-40" on:click={closeAllDropdowns}></div>
{/if}

<style>
  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 0.2s ease-out;
  }
</style>