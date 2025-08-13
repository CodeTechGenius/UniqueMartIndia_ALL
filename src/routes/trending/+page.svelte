<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let selectedFilter = 'all'
  let selectedSort = 'trending'
  let selectedTimeframe = '7days'
  let currentPage = 1
  let viewMode = 'grid' // 'grid' or 'list'
  const itemsPerPage = 24

  // Trending Products Data
  const trendingProducts = [
    {
      id: 101,
      name: 'Custom Galaxy Print T-Shirt',
      price: 699,
      originalPrice: 899,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
      rating: 4.9,
      reviews: 1247,
      badge: '#1 Trending',
      category: 't-shirts',
      sold: '3.2K sold this week',
      trendScore: 98,
      colors: ['black', 'white', 'navy'],
      tags: ['space', 'galaxy', 'cosmic'],
      isNew: false,
      discount: 22
    },
    {
      id: 102,
      name: 'Wireless Gaming Headset Pro',
      price: 2999,
      originalPrice: 3799,
      image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=500&h=600&fit=crop',
      rating: 4.8,
      reviews: 892,
      badge: 'Hot',
      category: 'electronics',
      sold: '1.8K sold this week',
      trendScore: 95,
      colors: ['black', 'white'],
      tags: ['gaming', 'wireless', 'premium'],
      isNew: true,
      discount: 21
    },
    {
      id: 103,
      name: 'Vintage Travel Mug Collection',
      price: 399,
      originalPrice: 599,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=600&fit=crop',
      rating: 4.7,
      reviews: 567,
      badge: 'Rising Fast',
      category: 'mugs',
      sold: '2.1K sold this week',
      trendScore: 92,
      colors: ['brown', 'black', 'white'],
      tags: ['vintage', 'travel', 'eco-friendly'],
      isNew: false,
      discount: 33
    },
    {
      id: 104,
      name: 'Smart Camping Lantern LED',
      price: 1299,
      originalPrice: 1699,
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=500&h=600&fit=crop',
      rating: 4.9,
      reviews: 423,
      badge: 'Editor\'s Choice',
      category: 'camping',
      sold: '967 sold this week',
      trendScore: 89,
      colors: ['yellow', 'black'],
      tags: ['solar', 'waterproof', 'compact'],
      isNew: true,
      discount: 24
    },
    {
      id: 105,
      name: 'Kids Educational Robot Kit',
      price: 1899,
      originalPrice: 2399,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=600&fit=crop',
      rating: 4.8,
      reviews: 334,
      badge: 'STEM Winner',
      category: 'kids',
      sold: '756 sold this week',
      trendScore: 87,
      colors: ['blue', 'red'],
      tags: ['educational', 'coding', 'interactive'],
      isNew: false,
      discount: 21
    },
    {
      id: 106,
      name: 'Minimalist Kitchen Scale',
      price: 899,
      originalPrice: 1199,
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=600&fit=crop',
      rating: 4.6,
      reviews: 289,
      badge: 'Sleek Design',
      category: 'kitchen',
      sold: '645 sold this week',
      trendScore: 84,
      colors: ['white', 'black'],
      tags: ['minimalist', 'precise', 'compact'],
      isNew: true,
      discount: 25
    }
    // Add more products as needed
  ]

  // Categories for filtering
  const categories = [
    { name: 'All Products', slug: 'all', count: trendingProducts.length },
    { name: 'T-Shirts', slug: 't-shirts', count: trendingProducts.filter(p => p.category === 't-shirts').length },
    { name: 'Electronics', slug: 'electronics', count: trendingProducts.filter(p => p.category === 'electronics').length },
    { name: 'Mugs', slug: 'mugs', count: trendingProducts.filter(p => p.category === 'mugs').length },
    { name: 'Camping', slug: 'camping', count: trendingProducts.filter(p => p.category === 'camping').length },
    { name: 'Kids', slug: 'kids', count: trendingProducts.filter(p => p.category === 'kids').length },
    { name: 'Kitchen', slug: 'kitchen', count: trendingProducts.filter(p => p.category === 'kitchen').length }
  ]

  // Trending stats
  const trendingStats = [
    { label: 'Products Trending', value: '2.4K+', icon: '📈' },
    { label: 'Orders This Week', value: '15.2K', icon: '🛍️' },
    { label: 'Happy Customers', value: '98%', icon: '😊' },
    { label: 'Avg. Rating', value: '4.8★', icon: '⭐' }
  ]

  $: isMobile = innerWidth < 768

  // Filter and sort products
  $: filteredProducts = trendingProducts.filter(product => {
    if (selectedFilter === 'all') return true
    return product.category === selectedFilter
  })

  $: sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedSort) {
      case 'price-low': return a.price - b.price
      case 'price-high': return b.price - a.price  
      case 'rating': return b.rating - a.rating
      case 'newest': return b.isNew - a.isNew
      case 'discount': return b.discount - a.discount
      default: return b.trendScore - a.trendScore
    }
  })

  $: paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  $: totalPages = Math.ceil(sortedProducts.length / itemsPerPage)

  function addToCart(product) {
    alert(`Added ${product.name} to cart!`)
  }

  function addToWishlist(product) {
    alert(`Added ${product.name} to wishlist!`)
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Trending Products - Unique Mart India</title>
  <meta name="description" content="Discover the hottest trending products at Unique Mart India. From viral sensations to customer favorites - shop what's popular now!" />
  <meta name="keywords" content="trending products, viral products, popular items, hot deals, best sellers" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-b from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:to-blue-950">

  <!-- HERO SECTION -->
  <section class="relative bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-700 text-white py-16 overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -top-1/2 -left-1/2 w-full h-full bg-white/5 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute -bottom-1/2 -right-1/2 w-full h-full bg-white/5 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
    </div>
    
    <div class="relative z-10 max-w-7xl mx-auto px-4">
      <div class="text-center mb-8">
        <div class="inline-flex items-center space-x-2 bg-white/20 backdrop-blur px-6 py-3 rounded-full text-lg font-bold mb-6">
          <span class="animate-bounce">🔥</span>
          <span>What's Trending Now</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-black mb-6 leading-tight">
          Discover What's
          <span class="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
            HOT
          </span>
        </h1>
        <p class="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
          From viral sensations to customer favorites - shop the products everyone's talking about
        </p>
        
        <!-- Timeframe Selector -->
        <div class="flex justify-center space-x-2">
          {#each [
            { label: 'Last 7 Days', value: '7days' },
            { label: 'This Month', value: '30days' },
            { label: 'All Time', value: 'alltime' }
          ] as timeframe}
            <button 
              on:click={() => selectedTimeframe = timeframe.value}
              class="px-4 py-2 rounded-full text-sm font-medium transition-all {selectedTimeframe === timeframe.value ? 'bg-white text-purple-600' : 'bg-white/20 backdrop-blur hover:bg-white/30'}"
            >
              {timeframe.label}
            </button>
          {/each}
        </div>
      </div>
      
      <!-- Trending Stats -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {#each trendingStats as stat, i}
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6 text-center" style="animation-delay: {i * 150}ms">
            <div class="text-3xl mb-2">{stat.icon}</div>
            <div class="text-2xl md:text-3xl font-bold mb-1">{stat.value}</div>
            <div class="text-sm opacity-80">{stat.label}</div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- FILTER & CONTROLS SECTION -->
  <section class="sticky top-16 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 py-4">
      
      <!-- Mobile Filter Toggle -->
      {#if isMobile}
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white">
            Trending Products ({sortedProducts.length})
          </h2>
          <div class="flex items-center space-x-2">
            <button 
              on:click={() => viewMode = viewMode === 'grid' ? 'list' : 'grid'}
              class="p-2 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              {#if viewMode === 'grid'}
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
                </svg>
              {:else}
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5z" />
                </svg>
              {/if}
            </button>
          </div>
        </div>
      {/if}

      <!-- Category Filters -->
      <div class="flex flex-wrap gap-3 mb-4">
        {#each categories as category}
          <button
            on:click={() => selectedFilter = category.slug}
            class="px-4 py-2 rounded-full text-sm font-medium transition-all {selectedFilter === category.slug ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}"
          >
            {category.name} ({category.count})
          </button>
        {/each}
      </div>

      <!-- Sort & View Controls -->
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="text-sm text-gray-600 dark:text-gray-400">
          Showing {paginatedProducts.length} of {sortedProducts.length} trending products
        </div>
        
        <div class="flex items-center space-x-4">
          <!-- Sort Dropdown -->
          <select 
            bind:value={selectedSort}
            class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="trending">Most Trending</option>
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="discount">Best Deals</option>
          </select>
          
          <!-- Desktop View Toggle -->
          {#if !isMobile}
            <div class="flex items-center border border-gray-300 rounded-lg">
              <button 
                on:click={() => viewMode = 'grid'}
                class="p-2 {viewMode === 'grid' ? 'bg-purple-600 text-white' : 'hover:bg-gray-100'}"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button 
                on:click={() => viewMode = 'list'}
                class="p-2 {viewMode === 'list' ? 'bg-purple-600 text-white' : 'hover:bg-gray-100'}"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
                </svg>
              </button>
            </div>
          {/if}
        </div>
      </div>
    </div>
  </section>

  <!-- PRODUCTS SECTION -->
  <section class="py-8">
    <div class="max-w-7xl mx-auto px-4">
      
      {#if viewMode === 'grid'}
        <!-- GRID VIEW -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {#each paginatedProducts as product, i}
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-2xl transition-all duration-500 group transform hover:-translate-y-2" style="animation-delay: {i * 100}ms">
              
              <!-- Product Image -->
              <div class="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                
                <!-- Trending Badge -->
                <div class="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                  {product.badge}
                </div>
                
                <!-- New Badge -->
                {#if product.isNew}
                  <div class="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    NEW
                  </div>
                {/if}
                
                <!-- Discount Badge -->
                <div class="absolute bottom-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                  {product.discount}% OFF
                </div>
                
                <!-- Quick Actions -->
                <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div class="flex space-x-2">
                    <button 
                      on:click|preventDefault={() => addToWishlist(product)}
                      class="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                    >
                      <svg class="h-5 w-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                    <button class="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                      <svg class="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              
              <!-- Product Info -->
              <div class="p-4">
                <h3 class="font-bold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                  {product.name}
                </h3>
                
                <!-- Rating & Reviews -->
                <div class="flex items-center space-x-1 mb-2">
                  <div class="flex items-center">
                    {#each Array(5) as _, j}
                      <svg class="h-3 w-3 {j < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    {/each}
                  </div>
                  <span class="text-xs text-gray-500">({product.reviews})</span>
                </div>
                
                <!-- Sold Count -->
                <div class="text-xs text-green-600 font-medium mb-3">
                  📈 {product.sold}
                </div>
                
                <!-- Price -->
                <div class="flex items-center space-x-2 mb-3">
                  <span class="text-lg font-bold text-gray-900 dark:text-white">₹{product.price}</span>
                  <span class="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                </div>
                
                <!-- Add to Cart -->
                <button 
                  on:click={() => addToCart(product)}
                  class="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4 rounded-xl font-semibold text-sm hover:from-purple-700 hover:to-pink-700 transform hover:-translate-y-0.5 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <!-- LIST VIEW -->
        <div class="space-y-4">
          {#each paginatedProducts as product, i}
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 group" style="animation-delay: {i * 80}ms">
              <div class="flex flex-col md:flex-row">
                
                <!-- Product Image -->
                <div class="relative md:w-48 aspect-[4/3] md:aspect-square overflow-hidden flex-shrink-0">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div class="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    {product.badge}
                  </div>
                  {#if product.isNew}
                    <div class="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">NEW</div>
                  {/if}
                </div>
                
                <!-- Product Details -->
                <div class="flex-1 p-6">
                  <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div class="flex-1">
                      <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 transition-colors">
                        {product.name}
                      </h3>
                      
                      <div class="flex items-center space-x-4 mb-3">
                        <div class="flex items-center space-x-1">
                          {#each Array(5) as _, j}
                            <svg class="h-4 w-4 {j < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          {/each}
                          <span class="text-sm text-gray-500">({product.reviews} reviews)</span>
                        </div>
                        <span class="text-sm text-green-600 font-medium">📈 {product.sold}</span>
                      </div>
                      
                      <div class="flex flex-wrap gap-2 mb-4">
                        {#each product.tags as tag}
                          <span class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">{tag}</span>
                        {/each}
                      </div>
                    </div>
                    
                    <div class="flex flex-col items-end space-y-3">
                      <div class="text-right">
                        <div class="text-2xl font-bold text-gray-900 dark:text-white">₹{product.price}</div>
                        <div class="text-sm text-gray-500 line-through">₹{product.originalPrice}</div>
                        <div class="text-sm text-red-600 font-semibold">{product.discount}% OFF</div>
                      </div>
                      
                      <div class="flex space-x-2">
                        <button 
                          on:click={() => addToWishlist(product)}
                          class="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <svg class="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                        <button 
                          on:click={() => addToCart(product)}
                          class="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          {/each}
        </div>
      {/if}
      
      <!-- No Products -->
      {#if paginatedProducts.length === 0}
        <div class="text-center py-16">
          <div class="text-8xl mb-6">📈</div>
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">No trending products found</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">Try adjusting your filters to see more results.</p>
          <button 
            on:click={() => selectedFilter = 'all'}
            class="bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors"
          >
            View All Products
          </button>
        </div>
      {/if}
    </div>
  </section>

  <!-- PAGINATION -->
  {#if totalPages > 1}
    <section class="py-8 bg-gray-50 dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-center space-x-2">
          <button 
            on:click={() => currentPage = Math.max(1, currentPage - 1)}
            disabled={currentPage === 1}
            class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          
          {#each Array(totalPages) as _, i}
            {#if i + 1 === currentPage || Math.abs(i + 1 - currentPage) <= 2 || i === 0 || i === totalPages - 1}
              <button 
                on:click={() => currentPage = i + 1}
                class="px-4 py-2 border rounded-lg text-sm transition-colors {currentPage === i + 1 ? 'bg-purple-600 text-white border-purple-600' : 'border-gray-300 hover:bg-gray-100'}"
              >
                {i + 1}
              </button>
            {:else if Math.abs(i + 1 - currentPage) === 3}
              <span class="px-2 text-gray-500">...</span>
            {/if}
          {/each}
          
          <button 
            on:click={() => currentPage = Math.min(totalPages, currentPage + 1)}
            disabled={currentPage === totalPages}
            class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  {/if}

  <!-- CTA SECTION -->
  <section class="py-16 bg-gradient-to-r from-purple-700 via-pink-600 to-red-600 text-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="space-y-6">
        <h2 class="text-3xl md:text-4xl font-bold">Don't Miss Out!</h2>
        <p class="text-xl opacity-90">Join thousands of happy customers getting the hottest products first</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/categories" class="inline-flex items-center space-x-2 bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all">
            <span>Browse All Categories</span>
          </a>
          <a href="/customize" class="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-purple-700 transition-all">
            <span>Create Custom Product</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</div>

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  [style*="animation-delay"] {
    animation: fadeInUp 0.6s cubic-bezier(0.25, 1.1, 0.51, 1.18) forwards;
    opacity: 0;
  }
</style>
