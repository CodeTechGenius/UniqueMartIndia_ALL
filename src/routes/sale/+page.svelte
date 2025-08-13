<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let currentSlide = 0
  let isAutoPlaying = true
  let slideInterval
  let timeLeft = {
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  }
  
  // Sale banners for hero carousel
  const saleSlides = [
    {
      title: "MEGA SALE",
      subtitle: "Up to 70% OFF",
      description: "Biggest sale of the year! Don't miss out on incredible deals",
      bgClass: "bg-gradient-to-br from-red-600 via-pink-600 to-orange-500",
      ctaText: "Shop Now",
      ctaLink: "#deals",
      emoji: "🔥",
      badge: "LIMITED TIME"
    },
    {
      title: "FLASH DEALS",
      subtitle: "24 Hours Only",
      description: "Lightning deals that disappear fast. Grab them while you can!",
      bgClass: "bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700",
      ctaText: "Grab Deals",
      ctaLink: "#flash-deals",
      emoji: "⚡",
      badge: "FLASH SALE"
    },
    {
      title: "CLEARANCE",
      subtitle: "Final Markdowns",
      description: "Last chance to get these products at unbeatable prices",
      bgClass: "bg-gradient-to-br from-green-600 via-teal-600 to-blue-600",
      ctaText: "Clear Stock",
      ctaLink: "#clearance",
      emoji: "🎯",
      badge: "FINAL SALE"
    }
  ]
  
  // Deal categories
  const dealCategories = [
    { name: 'All Deals', slug: 'all', count: 245, icon: '💥' },
    { name: 'T-Shirts', slug: 't-shirts', count: 89, icon: '👕' },
    { name: 'Electronics', slug: 'electronics', count: 34, icon: '⚡' },
    { name: 'Home & Kitchen', slug: 'kitchen', count: 67, icon: '🏠' },
    { name: 'Kids & Toys', slug: 'kids', count: 43, icon: '🧸' },
    { name: 'Camping', slug: 'camping', count: 12, icon: '🏕️' }
  ]
  
  // Flash deals (limited time)
  const flashDeals = [
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      originalPrice: 2999,
      salePrice: 1499,
      image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop',
      discount: 50,
      rating: 4.8,
      reviews: 234,
      stock: 8,
      timeLeft: { hours: 6, minutes: 23, seconds: 45 },
      badge: 'FLASH DEAL'
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      originalPrice: 4999,
      salePrice: 2499,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      discount: 50,
      rating: 4.7,
      reviews: 189,
      stock: 3,
      timeLeft: { hours: 6, minutes: 23, seconds: 45 },
      badge: 'ALMOST GONE'
    },
    {
      id: 3,
      name: 'Portable Bluetooth Speaker',
      originalPrice: 1999,
      salePrice: 899,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
      discount: 55,
      rating: 4.6,
      reviews: 156,
      stock: 15,
      timeLeft: { hours: 6, minutes: 23, seconds: 45 },
      badge: 'HOT DEAL'
    }
  ]
  
  // Sale products
  const saleProducts = [
    {
      id: 101,
      name: 'Custom Galaxy T-Shirt Collection',
      originalPrice: 899,
      salePrice: 449,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
      discount: 50,
      rating: 4.9,
      reviews: 567,
      category: 't-shirts',
      badge: 'BESTSELLER',
      colors: ['black', 'white', 'navy'],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 102,
      name: 'Smart Kitchen Scale Digital',
      originalPrice: 1299,
      salePrice: 649,
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=500&fit=crop',
      discount: 50,
      rating: 4.7,
      reviews: 234,
      category: 'kitchen',
      badge: 'PREMIUM',
      colors: ['white', 'black'],
      sizes: []
    },
    {
      id: 103,
      name: 'Kids Educational Robot Kit',
      originalPrice: 2399,
      salePrice: 1199,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=500&fit=crop',
      discount: 50,
      rating: 4.8,
      reviews: 178,
      category: 'kids',
      badge: 'STEM WINNER',
      colors: ['blue', 'red'],
      sizes: []
    },
    {
      id: 104,
      name: 'Camping LED Lantern Solar',
      originalPrice: 1699,
      salePrice: 849,
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400&h=500&fit=crop',
      discount: 50,
      rating: 4.9,
      reviews: 345,
      category: 'camping',
      badge: 'ECO-FRIENDLY',
      colors: ['yellow', 'black'],
      sizes: []
    },
    {
      id: 105,
      name: 'Vintage Motivational Mug Set',
      originalPrice: 599,
      salePrice: 299,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=500&fit=crop',
      discount: 50,
      rating: 4.6,
      reviews: 123,
      category: 'kitchen',
      badge: 'GIFT SET',
      colors: ['white', 'black'],
      sizes: []
    },
    {
      id: 106,
      name: 'Gaming Mouse Wireless RGB',
      originalPrice: 1999,
      salePrice: 999,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=500&fit=crop',
      discount: 50,
      rating: 4.8,
      reviews: 298,
      category: 'electronics',
      badge: 'GAMING',
      colors: ['black', 'white'],
      sizes: []
    }
  ]
  
  let selectedCategory = 'all'
  let sortBy = 'discount'
  
  // Reactive filtering
  $: isMobile = innerWidth < 768
  $: filteredProducts = saleProducts.filter(product => 
    selectedCategory === 'all' || product.category === selectedCategory
  )
  
  $: sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.salePrice - b.salePrice
      case 'price-high': return b.salePrice - a.salePrice
      case 'discount': return b.discount - a.discount
      case 'rating': return b.rating - a.rating
      default: return b.discount - a.discount
    }
  })
  
  // Carousel functions
  onMount(() => {
    startAutoSlide()
    startCountdown()
    return () => {
      if (slideInterval) clearInterval(slideInterval)
    }
  })
  
  function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval)
    slideInterval = setInterval(() => {
      if (isAutoPlaying) nextSlide()
    }, 4000)
  }
  
  function nextSlide() {
    currentSlide = (currentSlide + 1) % saleSlides.length
  }
  
  function prevSlide() {
    currentSlide = currentSlide === 0 ? saleSlides.length - 1 : currentSlide - 1
  }
  
  function goToSlide(index) {
    currentSlide = index
    startAutoSlide()
  }
  
  // Countdown timer
  function startCountdown() {
    setInterval(() => {
      timeLeft.seconds--
      if (timeLeft.seconds < 0) {
        timeLeft.seconds = 59
        timeLeft.minutes--
        if (timeLeft.minutes < 0) {
          timeLeft.minutes = 59
          timeLeft.hours--
          if (timeLeft.hours < 0) {
            timeLeft.hours = 23
            timeLeft.days--
          }
        }
      }
      timeLeft = { ...timeLeft }
    }, 1000)
  }
  
  function addToCart(product) {
    alert(`Added ${product.name} to cart for ₹${product.salePrice}!`)
  }
  
  function addToWishlist(product) {
    alert(`Added ${product.name} to wishlist!`)
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Mega Sale - Up to 70% OFF | Unique Mart India</title>
  <meta name="description" content="Biggest sale of the year! Get up to 70% off on thousands of products. Limited time offers, flash deals, and clearance items." />
  <meta name="keywords" content="sale, discount, offers, deals, clearance, flash sale, mega sale" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-b from-red-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:to-red-950">
  
  <!-- HERO CAROUSEL -->
  <section class="relative h-80 md:h-96 xl:h-[500px] overflow-hidden">
    {#each saleSlides as slide, i}
      <div class="absolute inset-0 transition-all duration-1000 {slide.bgClass} {currentSlide === i ? 'opacity-100 scale-100' : 'opacity-0 scale-110'} shadow-xl">
        <!-- Animated Background Elements -->
        <div class="absolute inset-0 overflow-hidden">
          <div class="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-bounce"></div>
          <div class="absolute top-20 right-20 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
          <div class="absolute bottom-20 left-1/3 w-16 h-16 bg-white/10 rounded-full blur-xl animate-bounce" style="animation-delay: 1s"></div>
        </div>
        
        <div class="relative z-10 h-full flex items-center px-5 md:px-12">
          <div class="max-w-7xl mx-auto w-full">
            <div class="grid md:grid-cols-2 gap-8 items-center">
              
              <!-- Content -->
              <div class="text-white space-y-6">
                <div class="inline-flex items-center bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide">
                  <span class="animate-pulse mr-2">🚨</span>
                  {slide.badge}
                </div>
                
                <div class="space-y-4">
                  <h1 class="text-4xl md:text-7xl font-black leading-tight">
                    {slide.title}
                  </h1>
                  <div class="text-2xl md:text-4xl font-bold text-yellow-300 animate-pulse">
                    {slide.subtitle}
                  </div>
                </div>
                
                <p class="text-lg md:text-xl opacity-90 max-w-lg">{slide.description}</p>
                
                <!-- Countdown Timer -->
                <div class="bg-white/20 backdrop-blur rounded-2xl p-4 inline-block">
                  <div class="text-sm font-semibold mb-2 text-center">⏰ Sale Ends In:</div>
                  <div class="flex space-x-4 text-center">
                    <div class="bg-white/30 rounded-lg p-2 min-w-[60px]">
                      <div class="text-2xl font-bold">{timeLeft.days}</div>
                      <div class="text-xs">Days</div>
                    </div>
                    <div class="bg-white/30 rounded-lg p-2 min-w-[60px]">
                      <div class="text-2xl font-bold">{timeLeft.hours}</div>
                      <div class="text-xs">Hours</div>
                    </div>
                    <div class="bg-white/30 rounded-lg p-2 min-w-[60px]">
                      <div class="text-2xl font-bold">{timeLeft.minutes}</div>
                      <div class="text-xs">Mins</div>
                    </div>
                    <div class="bg-white/30 rounded-lg p-2 min-w-[60px]">
                      <div class="text-2xl font-bold">{timeLeft.seconds}</div>
                      <div class="text-xs">Secs</div>
                    </div>
                  </div>
                </div>
                
                <a 
                  href={slide.ctaLink}
                  class="inline-flex items-center space-x-3 bg-white text-red-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-100 transform hover:-translate-y-1 transition-all duration-300 shadow-2xl"
                >
                  <span>{slide.ctaText}</span>
                  <span class="text-2xl">{slide.emoji}</span>
                </a>
              </div>
              
              <!-- Visual Element -->
              <div class="hidden md:flex items-center justify-center">
                <div class="relative">
                  <div class="text-[10rem] animate-bounce" style="animation-duration: 2s;">
                    {slide.emoji}
                  </div>
                  <div class="absolute inset-0 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    {/each}
    
    <!-- Carousel Controls -->
    <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 z-20">
      <div class="flex space-x-2">
        {#each saleSlides as _, i}
          <button
            on:click={() => goToSlide(i)}
            class="w-3 h-3 rounded-full transition-all {currentSlide === i ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'}"
          ></button>
        {/each}
      </div>
    </div>
    
    <button on:click={prevSlide} class="absolute left-5 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 text-white z-20">
      <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
    </button>
    <button on:click={nextSlide} class="absolute right-5 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 text-white z-20">
      <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
    </button>
  </section>
  
  <!-- FLASH DEALS SECTION -->
  <section id="flash-deals" class="py-12 bg-gradient-to-r from-purple-900 to-red-900 text-white">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-8">
        <div class="inline-flex items-center bg-white/20 backdrop-blur px-6 py-3 rounded-full mb-4">
          <span class="animate-pulse text-xl mr-2">⚡</span>
          <span class="font-bold text-lg">FLASH DEALS</span>
        </div>
        <h2 class="text-3xl md:text-4xl font-bold mb-2">Lightning Fast Savings</h2>
        <p class="text-lg opacity-90">Limited quantity, limited time - grab them before they're gone!</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        {#each flashDeals as deal, i}
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/20" style="animation-delay: {i * 200}ms">
            <div class="relative aspect-square mb-4 rounded-xl overflow-hidden">
              <img src={deal.image} alt={deal.name} class="w-full h-full object-cover" />
              <div class="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                {deal.badge}
              </div>
              <div class="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                -{deal.discount}%
              </div>
            </div>
            
            <h3 class="font-bold text-lg mb-2 line-clamp-2">{deal.name}</h3>
            
            <div class="flex items-center justify-between mb-3">
              <div>
                <span class="text-2xl font-bold">₹{deal.salePrice}</span>
                <span class="text-sm line-through opacity-75 ml-2">₹{deal.originalPrice}</span>
              </div>
              <div class="text-right">
                <div class="text-sm opacity-75">Only {deal.stock} left</div>
                <div class="flex items-center text-sm">
                  <span class="text-yellow-400">★</span>
                  <span>{deal.rating} ({deal.reviews})</span>
                </div>
              </div>
            </div>
            
            <!-- Mini Countdown -->
            <div class="bg-red-600/30 rounded-lg p-3 mb-4 text-center">
              <div class="text-xs mb-1">⏰ Hurry! Deal ends in:</div>
              <div class="flex justify-center space-x-2 text-sm font-bold">
                <span>{deal.timeLeft.hours}h</span>
                <span>{deal.timeLeft.minutes}m</span>
                <span>{deal.timeLeft.seconds}s</span>
              </div>
            </div>
            
            <button 
              on:click={() => addToCart(deal)}
              class="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl font-bold hover:from-red-600 hover:to-pink-600 transform hover:-translate-y-1 transition-all shadow-lg"
            >
              Grab Deal Now!
            </button>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- MAIN SALE SECTION -->
  <section id="deals" class="py-12">
    <div class="max-w-7xl mx-auto px-4">
      
      <!-- Section Header -->
      <div class="text-center mb-8">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          🔥 Mega Sale Collection
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Thousands of products at unbeatable prices. Shop now and save big on your favorite items!
        </p>
      </div>
      
      <!-- Filters & Controls -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
        
        <!-- Category Filters -->
        <div class="mb-6">
          <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Shop by Category</h3>
          <div class="flex flex-wrap gap-3">
            {#each dealCategories as category}
              <button
                on:click={() => selectedCategory = category.slug}
                class="flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all {selectedCategory === category.slug ? 'bg-red-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}"
              >
                <span class="text-lg">{category.icon}</span>
                <span>{category.name}</span>
                <span class="bg-white/20 text-xs px-2 py-1 rounded-full">({category.count})</span>
              </button>
            {/each}
          </div>
        </div>
        
        <!-- Sort & View Options -->
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="text-sm text-gray-600 dark:text-gray-400">
            Showing {sortedProducts.length} sale items
          </div>
          
          <div class="flex items-center space-x-4">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</label>
            <select 
              bind:value={sortBy}
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500"
            >
              <option value="discount">Highest Discount</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>
      
      <!-- Products Grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {#each sortedProducts as product, i}
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group transform hover:-translate-y-2" style="animation-delay: {i * 100}ms">
            
            <!-- Product Image -->
            <div class="relative aspect-[3/4] overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              
              <!-- Discount Badge -->
              <div class="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse">
                -{product.discount}% OFF
              </div>
              
              <!-- Category Badge -->
              <div class="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-bold">
                {product.badge}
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
              
              <!-- Sale Timer -->
              <div class="absolute bottom-3 left-3 right-3 bg-red-600/90 text-white text-center py-1 rounded text-xs font-bold">
                ⏰ Sale ends in 2 days!
              </div>
            </div>
            
            <!-- Product Info -->
            <div class="p-4">
              <h3 class="font-bold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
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
              
              <!-- Pricing -->
              <div class="mb-3">
                <div class="flex items-center space-x-2">
                  <span class="text-xl font-bold text-red-600">₹{product.salePrice}</span>
                  <span class="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                </div>
                <div class="text-sm text-green-600 font-semibold">
                  You Save: ₹{product.originalPrice - product.salePrice}
                </div>
              </div>
              
              <!-- Color Options -->
              {#if product.colors.length > 0}
                <div class="flex items-center space-x-1 mb-3">
                  {#each product.colors.slice(0, 3) as color}
                    <div class="w-4 h-4 rounded-full border border-gray-300 {color === 'black' ? 'bg-black' : color === 'white' ? 'bg-white' : color === 'navy' ? 'bg-blue-900' : color === 'red' ? 'bg-red-500' : color === 'blue' ? 'bg-blue-500' : color === 'yellow' ? 'bg-yellow-500' : 'bg-gray-400'}"></div>
                  {/each}
                  {#if product.colors.length > 3}
                    <span class="text-xs text-gray-500">+{product.colors.length - 3}</span>
                  {/if}
                </div>
              {/if}
              
              <!-- Add to Cart -->
              <button 
                on:click={() => addToCart(product)}
                class="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 px-4 rounded-xl font-semibold text-sm hover:from-red-600 hover:to-pink-600 transform hover:-translate-y-0.5 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Add to Cart
              </button>
            </div>
          </div>
        {/each}
      </div>
      
      <!-- Load More Button -->
      <div class="text-center mt-12">
        <button class="bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-red-600 hover:to-pink-600 transform hover:-translate-y-1 transition-all shadow-lg">
          Load More Deals
        </button>
      </div>
    </div>
  </section>
  
  <!-- CLEARANCE SECTION -->
  <section id="clearance" class="py-16 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="space-y-8">
        <div>
          <div class="text-6xl mb-4">🎯</div>
          <h2 class="text-4xl md:text-5xl font-bold mb-4">Final Clearance</h2>
          <p class="text-xl md:text-2xl opacity-90 mb-6">
            Last chance to grab these products at rock-bottom prices!
          </p>
        </div>
        
        <div class="bg-white/20 backdrop-blur rounded-2xl p-6 inline-block">
          <div class="text-lg font-semibold mb-2">Limited Stock - Final Markdowns</div>
          <div class="text-3xl font-bold text-yellow-300">Up to 80% OFF</div>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#deals" 
            class="inline-flex items-center space-x-2 bg-white text-red-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-100 transition-all shadow-xl"
          >
            <span>Shop Clearance</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a 
            href="/categories" 
            class="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-red-600 transition-all"
          >
            <span>Browse All Categories</span>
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
