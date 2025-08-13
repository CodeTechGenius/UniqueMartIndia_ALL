<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let selectedCategory = 'all'
  let sortBy = 'recent'
  let viewMode = 'grid'
  let selectedItems = []
  let showFilters = false
  
  // Wishlist items with more detailed data
  const wishlistItems = [
    {
      id: 1,
      name: 'Custom Galaxy Print T-Shirt',
      price: 699,
      originalPrice: 899,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      category: 't-shirts',
      rating: 4.9,
      reviews: 1247,
      inStock: true,
      discount: 22,
      dateAdded: '2024-01-15',
      colors: ['black', 'white', 'navy'],
      sizes: ['S', 'M', 'L', 'XL'],
      badge: 'Bestseller',
      description: 'Premium cotton t-shirt with stunning galaxy print design'
    },
    {
      id: 2,
      name: 'Vintage Map Leather Journal',
      price: 499,
      originalPrice: 799,
      image: 'https://images.unsplash.com/photo-1516569422415-cb802348bb43?w=400&h=400&fit=crop',
      category: 'antique',
      rating: 5.0,
      reviews: 89,
      inStock: true,
      discount: 38,
      dateAdded: '2024-01-12',
      colors: ['brown', 'black'],
      sizes: [],
      badge: 'Rare',
      description: 'Handcrafted leather journal with vintage world map design'
    },
    {
      id: 3,
      name: 'Smart Fitness Watch Pro',
      price: 2499,
      originalPrice: 4999,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      category: 'electronics',
      rating: 4.7,
      reviews: 456,
      inStock: true,
      discount: 50,
      dateAdded: '2024-01-10',
      colors: ['black', 'silver'],
      sizes: [],
      badge: 'Sale',
      description: 'Advanced fitness tracking with heart rate monitoring'
    },
    {
      id: 4,
      name: 'Kids Educational Robot Kit',
      price: 1899,
      originalPrice: 2399,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=400&fit=crop',
      category: 'kids',
      rating: 4.8,
      reviews: 234,
      inStock: true,
      discount: 21,
      dateAdded: '2024-01-08',
      colors: ['blue', 'red'],
      sizes: [],
      badge: 'STEM',
      description: 'Interactive robot kit for learning coding and robotics'
    },
    {
      id: 5,
      name: 'Camping Solar Lantern',
      price: 899,
      originalPrice: 1299,
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400&h=400&fit=crop',
      category: 'camping',
      rating: 4.6,
      reviews: 178,
      inStock: true,
      discount: 31,
      dateAdded: '2024-01-05',
      colors: ['yellow', 'green'],
      sizes: [],
      badge: 'Eco',
      description: 'Solar-powered LED lantern perfect for outdoor adventures'
    },
    {
      id: 6,
      name: 'Motivational Quote Mug Set',
      price: 399,
      originalPrice: 599,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop',
      category: 'mugs',
      rating: 4.5,
      reviews: 123,
      inStock: false,
      discount: 33,
      dateAdded: '2024-01-03',
      colors: ['white', 'black'],
      sizes: [],
      badge: 'Set',
      description: 'Set of 2 inspirational mugs with motivational quotes'
    },
    {
      id: 7,
      name: 'Smart Kitchen Scale',
      price: 649,
      originalPrice: 1299,
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
      category: 'kitchen',
      rating: 4.4,
      reviews: 89,
      inStock: true,
      discount: 50,
      dateAdded: '2024-01-01',
      colors: ['white', 'black'],
      sizes: [],
      badge: 'Smart',
      description: 'Precision digital kitchen scale with smartphone connectivity'
    },
    {
      id: 8,
      name: 'Gaming Mouse Wireless',
      price: 999,
      originalPrice: 1999,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
      category: 'electronics',
      rating: 4.7,
      reviews: 298,
      inStock: true,
      discount: 50,
      dateAdded: '2023-12-28',
      colors: ['black', 'white'],
      sizes: [],
      badge: 'Gaming',
      description: 'High-performance wireless gaming mouse with RGB lighting'
    }
  ]
  
  // Categories for filtering
  const categories = [
    { name: 'All Items', slug: 'all', count: wishlistItems.length, icon: '💝' },
    { name: 'T-Shirts', slug: 't-shirts', count: wishlistItems.filter(i => i.category === 't-shirts').length, icon: '👕' },
    { name: 'Electronics', slug: 'electronics', count: wishlistItems.filter(i => i.category === 'electronics').length, icon: '⚡' },
    { name: 'Antique', slug: 'antique', count: wishlistItems.filter(i => i.category === 'antique').length, icon: '🏺' },
    { name: 'Kids', slug: 'kids', count: wishlistItems.filter(i => i.category === 'kids').length, icon: '🧸' },
    { name: 'Camping', slug: 'camping', count: wishlistItems.filter(i => i.category === 'camping').length, icon: '🏕️' },
    { name: 'Kitchen', slug: 'kitchen', count: wishlistItems.filter(i => i.category === 'kitchen').length, icon: '🍳' },
    { name: 'Mugs', slug: 'mugs', count: wishlistItems.filter(i => i.category === 'mugs').length, icon: '☕' }
  ]
  
  $: isMobile = innerWidth < 768
  
  // Filter and sort items
  $: filteredItems = wishlistItems.filter(item => {
    if (selectedCategory === 'all') return true
    return item.category === selectedCategory
  })
  
  $: sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price
      case 'price-high': return b.price - a.price
      case 'discount': return b.discount - a.discount
      case 'rating': return b.rating - a.rating
      case 'name': return a.name.localeCompare(b.name)
      default: return new Date(b.dateAdded) - new Date(a.dateAdded)
    }
  })
  
  $: inStockCount = filteredItems.filter(item => item.inStock).length
  $: totalValue = filteredItems.reduce((sum, item) => sum + item.price, 0)
  $: totalSavings = filteredItems.reduce((sum, item) => sum + (item.originalPrice - item.price), 0)
  
  // Functions
  function toggleItemSelection(itemId) {
    if (selectedItems.includes(itemId)) {
      selectedItems = selectedItems.filter(id => id !== itemId)
    } else {
      selectedItems = [...selectedItems, itemId]
    }
  }
  
  function selectAllItems() {
    selectedItems = sortedItems.map(item => item.id)
  }
  
  function clearSelection() {
    selectedItems = []
  }
  
  function removeFromWishlist(itemId) {
    // Remove item logic
    alert(`Removed item ${itemId} from wishlist`)
    selectedItems = selectedItems.filter(id => id !== itemId)
  }
  
  function removeSelectedItems() {
    if (selectedItems.length === 0) return
    alert(`Removed ${selectedItems.length} items from wishlist`)
    selectedItems = []
  }
  
  function addToCart(item) {
    alert(`Added ${item.name} to cart!`)
  }
  
  function addSelectedToCart() {
    if (selectedItems.length === 0) return
    const selectedProducts = sortedItems.filter(item => selectedItems.includes(item.id) && item.inStock)
    alert(`Added ${selectedProducts.length} items to cart!`)
    selectedItems = []
  }
  
  function shareWishlist() {
    // Share wishlist logic
    if (navigator.share) {
      navigator.share({
        title: 'My Wishlist - Unique Mart India',
        text: 'Check out my wishlist on Unique Mart India!',
        url: window.location.href
      })
    } else {
      // Fallback to copy link
      navigator.clipboard.writeText(window.location.href)
      alert('Wishlist link copied to clipboard!')
    }
  }
  
  onMount(() => {
    // Initialize wishlist data
  })
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>My Wishlist - Unique Mart India</title>
  <meta name="description" content="Your saved items and favorite products. Keep track of products you love and get notified about price drops and deals." />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
  
  <!-- HERO SECTION -->
  <section class="relative bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-700 text-white py-16 overflow-hidden">
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
      <div class="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
    </div>
    
    <div class="relative z-10 max-w-7xl mx-auto px-4">
      <div class="text-center">
        <div class="inline-flex items-center bg-white/20 backdrop-blur px-6 py-3 rounded-full text-lg font-bold mb-6">
          <span class="mr-2 text-2xl">💖</span>
          <span>My Wishlist</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-black mb-4">
          Your Favorite
          <span class="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
            Products
          </span>
        </h1>
        <p class="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">
          Keep track of products you love and never miss out on deals or restocks
        </p>
        
        <!-- Quick Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
          <div class="bg-white/10 backdrop-blur rounded-xl p-4">
            <div class="text-2xl font-bold">{filteredItems.length}</div>
            <div class="text-sm opacity-80">Total Items</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-xl p-4">
            <div class="text-2xl font-bold">{inStockCount}</div>
            <div class="text-sm opacity-80">In Stock</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-xl p-4">
            <div class="text-2xl font-bold">₹{totalValue.toLocaleString()}</div>
            <div class="text-sm opacity-80">Total Value</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-xl p-4">
            <div class="text-2xl font-bold text-green-300">₹{totalSavings.toLocaleString()}</div>
            <div class="text-sm opacity-80">You Save</div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- MAIN CONTENT -->
  <section class="py-8">
    <div class="max-w-7xl mx-auto px-4">
      
      <!-- FILTERS & CONTROLS -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
        
        <!-- Mobile Filter Toggle -->
        {#if isMobile}
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white">
              {filteredItems.length} Items
            </h2>
            <button 
              on:click={() => showFilters = !showFilters}
              class="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v18" />
              </svg>
              <span>Filters</span>
            </button>
          </div>
        {/if}
        
        <!-- Category Filters -->
        <div class="mb-6 {isMobile && !showFilters ? 'hidden' : ''}">
          <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Categories</h3>
          <div class="flex flex-wrap gap-3">
            {#each categories as category}
              <button
                on:click={() => selectedCategory = category.slug}
                class="flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all {selectedCategory === category.slug ? 'bg-pink-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}"
              >
                <span class="text-lg">{category.icon}</span>
                <span>{category.name}</span>
                <span class="bg-white/20 text-xs px-2 py-1 rounded-full">({category.count})</span>
              </button>
            {/each}
          </div>
        </div>
        
        <!-- Controls Bar -->
        <div class="flex flex-wrap items-center justify-between gap-4">
          <!-- Selection Controls -->
          <div class="flex items-center space-x-4">
            {#if selectedItems.length > 0}
              <div class="flex items-center space-x-2">
                <span class="text-sm text-gray-600 dark:text-gray-400">{selectedItems.length} selected</span>
                <button 
                  on:click={clearSelection}
                  class="text-sm text-red-600 hover:text-red-800 font-medium"
                >
                  Clear
                </button>
              </div>
            {:else}
              <button 
                on:click={selectAllItems}
                class="text-sm text-pink-600 hover:text-pink-800 font-medium"
              >
                Select All
              </button>
            {/if}
          </div>
          
          <!-- Sort & View Options -->
          <div class="flex items-center space-x-4">
            <select 
              bind:value={sortBy}
              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-pink-500"
            >
              <option value="recent">Recently Added</option>
              <option value="name">Name A-Z</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="discount">Best Deals</option>
              <option value="rating">Highest Rated</option>
            </select>
            
            <!-- View Toggle -->
            {#if !isMobile}
              <div class="flex items-center border border-gray-300 rounded-lg">
                <button 
                  on:click={() => viewMode = 'grid'}
                  class="p-2 {viewMode === 'grid' ? 'bg-pink-600 text-white' : 'hover:bg-gray-100'}"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button 
                  on:click={() => viewMode = 'list'}
                  class="p-2 {viewMode === 'list' ? 'bg-pink-600 text-white' : 'hover:bg-gray-100'}"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
            {/if}
          </div>
        </div>
        
        <!-- Bulk Actions -->
        {#if selectedItems.length > 0}
          <div class="mt-4 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg border border-pink-200 dark:border-pink-800">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <span class="text-pink-800 dark:text-pink-200 font-medium">
                {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''} selected
              </span>
              <div class="flex space-x-3">
                <button 
                  on:click={addSelectedToCart}
                  class="bg-pink-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-pink-700 transition-colors"
                >
                  Add to Cart
                </button>
                <button 
                  on:click={removeSelectedItems}
                  class="border border-pink-600 text-pink-600 px-4 py-2 rounded-lg font-semibold hover:bg-pink-50 dark:hover:bg-pink-900/30 transition-colors"
                >
                  Remove Selected
                </button>
              </div>
            </div>
          </div>
        {/if}
      </div>
      
      <!-- WISHLIST ITEMS -->
      {#if sortedItems.length > 0}
        {#if viewMode === 'grid'}
          <!-- GRID VIEW -->
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {#each sortedItems as item, i}
              <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-2xl transition-all duration-500 group transform hover:-translate-y-2" style="animation-delay: {i * 100}ms">
                
                <!-- Selection Checkbox -->
                <div class="absolute top-3 left-3 z-10">
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={selectedItems.includes(item.id)}
                      on:change={() => toggleItemSelection(item.id)}
                      class="sr-only peer"
                    />
                    <div class="w-6 h-6 bg-white/90 backdrop-blur-sm border-2 border-gray-300 rounded peer-checked:bg-pink-600 peer-checked:border-pink-600 flex items-center justify-center shadow-lg">
                      {#if selectedItems.includes(item.id)}
                        <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                      {/if}
                    </div>
                  </label>
                </div>
                
                <!-- Product Image -->
                <div class="relative aspect-[3/4] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  
                  <!-- Badge -->
                  <div class="absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    {item.badge}
                  </div>
                  
                  <!-- Discount Badge -->
                  <div class="absolute bottom-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                    -{item.discount}% OFF
                  </div>
                  
                  <!-- Stock Status -->
                  {#if !item.inStock}
                    <div class="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span class="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">Out of Stock</span>
                    </div>
                  {/if}
                  
                  <!-- Quick Actions -->
                  <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div class="flex space-x-2">
                      <button 
                        on:click|preventDefault={() => removeFromWishlist(item.id)}
                        class="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                      >
                        <svg class="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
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
                  <h3 class="font-bold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2 group-hover:text-pink-600 transition-colors">
                    {item.name}
                  </h3>
                  
                  <!-- Rating -->
                  <div class="flex items-center space-x-1 mb-3">
                    <div class="flex items-center">
                      {#each Array(5) as _, j}
                        <svg class="h-3 w-3 {j < Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      {/each}
                    </div>
                    <span class="text-xs text-gray-500">({item.reviews})</span>
                  </div>
                  
                  <!-- Price -->
                  <div class="flex items-center space-x-2 mb-3">
                    <span class="text-lg font-bold text-pink-600">₹{item.price}</span>
                    <span class="text-sm text-gray-500 line-through">₹{item.originalPrice}</span>
                  </div>
                  
                  <!-- Date Added -->
                  <div class="text-xs text-gray-500 mb-3">
                    Added {new Date(item.dateAdded).toLocaleDateString()}
                  </div>
                  
                  <!-- Add to Cart Button -->
                  <button 
                    on:click={() => addToCart(item)}
                    disabled={!item.inStock}
                    class="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 px-4 rounded-xl font-semibold text-sm hover:from-pink-600 hover:to-purple-600 disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:-translate-y-0.5 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    {item.inStock ? 'Add to Cart' : 'Notify When Available'}
                  </button>
                </div>
              </div>
            {/each}
          </div>
        {:else}
          <!-- LIST VIEW -->
          <div class="space-y-4">
            {#each sortedItems as item, i}
              <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 group" style="animation-delay: {i * 80}ms">
                <div class="flex flex-col md:flex-row">
                  
                  <!-- Selection + Image -->
                  <div class="relative md:w-48 aspect-[4/3] md:aspect-square overflow-hidden flex-shrink-0">
                    <!-- Selection Checkbox -->
                    <div class="absolute top-3 left-3 z-10">
                      <label class="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={selectedItems.includes(item.id)}
                          on:change={() => toggleItemSelection(item.id)}
                          class="sr-only peer"
                        />
                        <div class="w-6 h-6 bg-white/90 backdrop-blur-sm border-2 border-gray-300 rounded peer-checked:bg-pink-600 peer-checked:border-pink-600 flex items-center justify-center shadow-lg">
                          {#if selectedItems.includes(item.id)}
                            <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                            </svg>
                          {/if}
                        </div>
                      </label>
                    </div>
                    
                    <img 
                      src={item.image} 
                      alt={item.name}
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div class="absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      {item.badge}
                    </div>
                    {#if !item.inStock}
                      <div class="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span class="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">Out of Stock</span>
                      </div>
                    {/if}
                  </div>
                  
                  <!-- Product Details -->
                  <div class="flex-1 p-6">
                    <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div class="flex-1 mb-4 md:mb-0">
                        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-pink-600 transition-colors">
                          {item.name}
                        </h3>
                        <p class="text-gray-600 dark:text-gray-400 text-sm mb-3">{item.description}</p>
                        
                        <div class="flex items-center space-x-4 mb-3">
                          <div class="flex items-center space-x-1">
                            {#each Array(5) as _, j}
                              <svg class="h-4 w-4 {j < Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            {/each}
                            <span class="text-sm text-gray-500">({item.reviews} reviews)</span>
                          </div>
                          <span class="text-sm text-gray-500">Added {new Date(item.dateAdded).toLocaleDateString()}</span>
                        </div>
                        
                        <!-- Color/Size Options -->
                        {#if item.colors.length > 0}
                          <div class="flex flex-wrap gap-2 mb-3">
                            {#each item.colors.slice(0, 3) as color}
                              <div class="w-6 h-6 rounded-full border border-gray-300 {color === 'black' ? 'bg-black' : color === 'white' ? 'bg-white' : color === 'navy' ? 'bg-blue-900' : color === 'brown' ? 'bg-yellow-800' : color === 'silver' ? 'bg-gray-400' : color === 'red' ? 'bg-red-500' : color === 'blue' ? 'bg-blue-500' : color === 'yellow' ? 'bg-yellow-500' : color === 'green' ? 'bg-green-500' : 'bg-gray-400'}"></div>
                            {/each}
                            {#if item.colors.length > 3}
                              <span class="text-xs text-gray-500">+{item.colors.length - 3}</span>
                            {/if}
                          </div>
                        {/if}
                      </div>
                      
                      <!-- Price & Actions -->
                      <div class="flex flex-col items-end space-y-3">
                        <div class="text-right">
                          <div class="text-2xl font-bold text-pink-600">₹{item.price}</div>
                          <div class="text-sm text-gray-500 line-through">₹{item.originalPrice}</div>
                          <div class="text-sm text-green-600 font-semibold">Save ₹{item.originalPrice - item.price}</div>
                        </div>
                        
                        <div class="flex space-x-2">
                          <button 
                            on:click={() => removeFromWishlist(item.id)}
                            class="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <svg class="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                            </svg>
                          </button>
                          <button 
                            on:click={() => addToCart(item)}
                            disabled={!item.inStock}
                            class="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 disabled:bg-gray-400 transition-all"
                          >
                            {item.inStock ? 'Add to Cart' : 'Notify Me'}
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
      {:else}
        <!-- EMPTY WISHLIST -->
        <div class="text-center py-16">
          <div class="text-8xl mb-6">💝</div>
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Your wishlist is empty</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            Save items you love by clicking the heart icon while browsing. We'll notify you about price drops and restocks!
          </p>
          <div class="space-y-4">
            <a 
              href="/categories" 
              class="inline-block bg-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-pink-700 transform hover:-translate-y-1 transition-all shadow-lg"
            >
              Start Shopping
            </a>
            <div>
              <a href="/trending" class="text-pink-600 hover:text-pink-800 font-medium">View Trending Products →</a>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </section>
  
  <!-- FLOATING ACTION BUTTON -->
  {#if sortedItems.length > 0}
    <div class="fixed bottom-6 right-6 z-40">
      <div class="flex flex-col space-y-3">
        <!-- Share Wishlist -->
        <button 
          on:click={shareWishlist}
          class="w-14 h-14 bg-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all flex items-center justify-center"
          title="Share Wishlist"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
          </svg>
        </button>
        
        <!-- Add Selected to Cart -->
        {#if selectedItems.length > 0}
          <button 
            on:click={addSelectedToCart}
            class="w-14 h-14 bg-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all flex items-center justify-center relative"
            title="Add Selected to Cart"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5a2 2 0 11-4 0 2 2 0 014 0zm-2 5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              {selectedItems.length}
            </div>
          </button>
        {/if}
      </div>
    </div>
  {/if}
  
  <!-- RECOMMENDATIONS SECTION -->
  {#if sortedItems.length > 0}
    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">You Might Also Like</h2>
          <p class="text-gray-600 dark:text-gray-400">Based on your wishlist preferences</p>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {#each wishlistItems.slice(0, 6) as item}
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 text-center">
              <img src={item.image} alt={item.name} class="w-full aspect-square object-cover rounded-lg mb-3" />
              <h4 class="font-semibold text-sm mb-2 line-clamp-2">{item.name}</h4>
              <div class="text-pink-600 font-bold">₹{item.price}</div>
              <button class="mt-2 text-xs bg-pink-600 text-white px-3 py-1 rounded-full hover:bg-pink-700 transition-colors">
                Add to Wishlist
              </button>
            </div>
          {/each}
        </div>
      </div>
    </section>
  {/if}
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
