<script>
  import { page } from '$app/stores'
  import { onMount } from 'svelte'

  export let data

  let selectedFilter = 'all'
  let selectedSort = 'popular'
  let currentPage = 1
  const itemsPerPage = 12

  $: categorySlug = $page.params.slug
  $: category = data.category
  $: products = data.products
  $: subCategories = data.subCategories

  // Filter and sort products
  $: filteredProducts = products.filter(product => {
    if (selectedFilter === 'all') return true
    return product.subCategory === selectedFilter
  })

  $: sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedSort) {
      case 'price-low': return a.price - b.price
      case 'price-high': return b.price - a.price
      case 'rating': return b.rating - a.rating
      case 'newest': return new Date(b.createdAt) - new Date(a.createdAt)
      default: return b.popularity - a.popularity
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

<svelte:head>
  <title>{category.name} - Unique Mart India</title>
  <meta name="description" content="{category.description}" />
</svelte:head>

<!-- HERO SECTION -->
<section class="relative {category.heroGradient} text-white py-12 md:py-16">
  <div class="absolute inset-0 opacity-20 "></div>
  <div class="relative z-10 max-w-7xl mx-auto px-4">
    <div class="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <nav class="text-sm mb-4 opacity-80">
          <a href="/" class="hover:text-white">Home</a> /
          <a href="/categories" class="hover:text-white">Categories</a> /
          <span class="font-medium">{category.name}</span>
        </nav>
        <h1 class="text-3xl md:text-5xl font-bold mb-4">{category.name}</h1>
        <p class="text-lg md:text-xl opacity-90 mb-6">{category.description}</p>
        <div class="flex flex-wrap gap-4">
          <span class="bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-medium">
            {products.length}+ Products
          </span>
          <span class="bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-medium">
            {category.rating}★ Average Rating
          </span>
          <span class="bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-medium">
            Free Shipping
          </span>
        </div>
      </div>
      <div class="hidden md:flex justify-center">
        <div class="relative">
          <div class="text-8xl animate-bounce" style="animation-duration: 3s;">{category.emoji}</div>
          <div class="absolute inset-0 bg-white/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- SUB-CATEGORIES SECTION -->
{#if subCategories.length > 0}
  <section class="py-8 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <h2 class="text-xl font-bold mb-6 text-gray-900 dark:text-white">Shop by Type</h2>
      <div class="flex flex-wrap gap-3">
        <button
          on:click={() => selectedFilter = 'all'}
          class="px-4 py-2 rounded-full text-sm font-medium transition-all {selectedFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}"
        >
          All ({products.length})
        </button>
        {#each subCategories as subCat}
          <button
            on:click={() => selectedFilter = subCat.slug}
            class="px-4 py-2 rounded-full text-sm font-medium transition-all {selectedFilter === subCat.slug ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}"
          >
            {subCat.name} ({subCat.count})
          </button>
        {/each}
      </div>
    </div>
  </section>
{/if}

<!-- FILTER & SORT BAR -->
<section class="py-4 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
  <div class="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
    <div class="text-sm text-gray-600 dark:text-gray-400">
      Showing {paginatedProducts.length} of {sortedProducts.length} products
    </div>
    <div class="flex items-center gap-4">
      <select 
        bind:value={selectedSort}
        class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="popular">Most Popular</option>
        <option value="newest">Newest First</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
      </select>
      <div class="flex items-center gap-2">
        <button class="p-2 border border-gray-300 rounded hover:bg-gray-100">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        </button>
        <button class="p-2 border border-gray-300 rounded hover:bg-gray-100">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</section>

<!-- PRODUCTS GRID -->
<section class="py-8 bg-white dark:bg-gray-900">
  <div class="max-w-7xl mx-auto px-4">
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
      {#each paginatedProducts as product, i}
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 group">
          <div class="relative aspect-square overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            
            <!-- Badges -->
            {#if product.badge}
              <div class="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                {product.badge}
              </div>
            {/if}
            
            <!-- Quick Actions -->
            <div class="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                on:click|preventDefault={() => addToWishlist(product)}
                class="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <svg class="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <button class="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                <svg class="h-4 w-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
            
            <!-- Sale/Discount Badge -->
            {#if product.originalPrice > product.price}
              <div class="absolute bottom-3 left-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
              </div>
            {/if}
          </div>
          
          <!-- Product Info -->
          <div class="p-4">
            <h3 class="font-bold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
            
            <!-- Rating -->
            <div class="flex items-center space-x-1 mb-3">
              <div class="flex items-center">
                {#each Array(5) as _, j}
                  <svg class="h-3 w-3 {j < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                {/each}
              </div>
              <span class="text-xs text-gray-500">({product.reviews})</span>
            </div>
            
            <!-- Price -->
            <div class="flex items-center space-x-2 mb-3">
              <span class="text-lg font-bold text-gray-900 dark:text-white">₹{product.price}</span>
              {#if product.originalPrice > product.price}
                <span class="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
              {/if}
            </div>
            
            <!-- Add to Cart -->
            <button 
              on:click={() => addToCart(product)}
              class="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-xl font-semibold text-sm hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-0.5 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Add to Cart
            </button>
          </div>
        </div>
      {/each}
    </div>
    
    <!-- No Products Found -->
    {#if paginatedProducts.length === 0}
      <div class="text-center py-16">
        <div class="text-6xl mb-4">🔍</div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">No products found</h3>
        <p class="text-gray-600 dark:text-gray-400">Try adjusting your filters or search criteria.</p>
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
          class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        
        {#each Array(totalPages) as _, i}
          {#if i + 1 === currentPage || Math.abs(i + 1 - currentPage) <= 2 || i === 0 || i === totalPages - 1}
            <button 
              on:click={() => currentPage = i + 1}
              class="px-4 py-2 border rounded-lg text-sm transition-colors {currentPage === i + 1 ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 hover:bg-gray-100'}"
            >
              {i + 1}
            </button>
          {:else if Math.abs(i + 1 - currentPage) === 3}
            <span class="px-2">...</span>
          {/if}
        {/each}
        
        <button 
          on:click={() => currentPage = Math.min(totalPages, currentPage + 1)}
          disabled={currentPage === totalPages}
          class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  </section>
{/if}

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
