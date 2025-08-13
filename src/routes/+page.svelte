<script>
  import { onMount } from 'svelte'

  let innerWidth = 0
  let currentSlide = 0
  let isAutoPlaying = true
  let slideInterval

  // HERO CAROUSEL SLIDES
  const heroSlides = [
    {
      title: "Design Custom Products",
      subtitle: "Personalize Your Style",
      description: "Print your ideas on T-shirts, mugs, and more with our design studio.",
      bgClass: "bg-gradient-to-br from-blue-700 via-indigo-600 to-emerald-500",
      ctaText: "Start Personalizing",
      ctaLink: "/customize",
      emoji: "🖌️"
    },
    {
      title: "Discover Unique Collections",
      subtitle: "Not Just Printables",
      description: "Explore rare, fun, and unforgettable products you can't find elsewhere.",
      bgClass: "bg-gradient-to-br from-pink-700 via-pink-500 to-yellow-500",
      ctaText: "Browse Collections",
      ctaLink: "#collections",
      emoji: "🛒"
    },
    {
      title: "Gifts for All Ages",
      subtitle: "For Kids, Families & Collectors",
      description: "From educational toys to antiques, surprise everyone with something unique.",
      bgClass: "bg-gradient-to-br from-orange-700 via-pink-400 to-yellow-500",
      ctaText: "Explore Gifts",
      ctaLink: "#kids-unique",
      emoji: "🎁"
    }
  ]

  // KEY PRODUCT CATEGORIES
  const categories = [
    {
      name: 'Printed T-Shirts',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=400&fit=crop',
      count: '2000+ designs',
      badge: 'Personalize',
      href: '/categories/t-shirts',
      description: 'Express yourself with custom art.'
    },
    {
      name: 'Custom Mugs',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=400&fit=crop',
      count: '800+ mugs',
      badge: 'Gift',
      href: '/categories/mugs',
      description: 'Touch hearts, one cup at a time.'
    },
    {
      name: 'Camping Equipment',
      image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=500&h=400&fit=crop',
      count: '350+ items',
      badge: 'Outdoor',
      href: '/categories/camping',
      description: 'Adventure-ready gear for outdoors.'
    },
    {
      name: 'Kitchen Gadgets',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=400&fit=crop',
      count: '500+ gadgets',
      badge: 'Unique',
      href: '/categories/kitchen',
      description: 'Clever tools for home chefs.'
    },
    {
      name: 'Electronics & Wireless',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=400&fit=crop',
      count: '200+ unique techs',
      badge: 'Latest',
      href: '/categories/electronics',
      description: 'Smart & playful new gadgets.'
    },
    {
      name: 'Kids Learning Toys',
      image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=500&h=400&fit=crop',
      count: '1500+ toys',
      badge: 'Edu',
      href: '/categories/kids',
      description: 'For fun & learning (age 3–12).'
    },
    {
      name: 'Antique & Handcrafted',
      image: 'https://images.unsplash.com/photo-1512813382946-944c2e5bf6d1?w=500&h=400&fit=crop',
      count: '130+ antiques',
      badge: 'Rare',
      href: '/categories/antique',
      description: 'Collect unique or vintage items.'
    },
    {
      name: 'Pet Accessories',
      image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=500&h=400&fit=crop',
      count: '320+ SKUs',
      badge: 'Paw',
      href: '/categories/pets',
      description: "Gifts for furry family."
    }
  ]

  // FEATURED PRODUCTS
  const products = [
    {
      id: 101,
      name: 'Vintage Map Leather Journal',
      price: 499,
      originalPrice: 799,
      image: 'https://images.unsplash.com/photo-1516569422415-cb802348bb43?w=400&h=550&fit=crop',
      rating: 5,
      reviews: 92,
      badge: 'Antique',
      colors: ['brown', 'black'],
      sold: '569 sold'
    },
    {
      id: 102,
      name: 'Personalized Photo Mug',
      price: 299,
      originalPrice: 399,
      image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&h=550&fit=crop',
      rating: 4.9,
      reviews: 120,
      badge: 'Gift',
      colors: ['white'],
      sold: '1.2K sold'
    },
    {
      id: 103,
      name: 'Kids Electronic Microscope',
      price: 999,
      originalPrice: 1499,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=550&fit=crop',
      rating: 4.8,
      reviews: 86,
      badge: 'Explore',
      colors: ['blue', 'pink'],
      sold: '311 sold'
    },
    {
      id: 104,
      name: 'Hiking LED Lantern',
      price: 699,
      originalPrice: 999,
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400&h=550&fit=crop',
      rating: 4.7,
      reviews: 125,
      badge: 'Camping',
      colors: ['yellow', 'green'],
      sold: '836 sold'
    },
    {
      id: 105,
      name: 'Wireless Earbuds w/Charging Case',
      price: 2199,
      originalPrice: 2799,
      image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400&h=550&fit=crop',
      rating: 4.9,
      reviews: 203,
      badge: 'Trending',
      colors: ['white', 'black'],
      sold: '2.1K sold'
    },
    {
      id: 106,
      name: 'Printed T-shirt: India Pride',
      price: 699,
      originalPrice: 949,
      image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&h=550&fit=crop',
      rating: 4.8,
      reviews: 320,
      badge: 'Personalise',
      colors: ['white', 'navy', 'red'],
      sold: '2.7K sold'
    }
  ]

  // KEY FEATURES
  const features = [
    {
      icon: '🚚',
      title: 'Free Delivery',
      description: 'On all orders above ₹999',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🖌️',
      title: 'Design Studio',
      description: 'DIY customizer for printables.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '⚡',
      title: 'Fast Dispatch',
      description: 'Ships in 1–2 days nationwide',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: '🛡️',
      title: 'Buyer Protection',
      description: 'No Risk. Full refund if not happy.',
      color: 'from-green-500 to-teal-500'
    }
  ]

  // TESTIMONIALS
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      text: 'The personalized gifts and quirky kitchen gadgets are a hit with everyone in my family!',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop'
    },
    {
      name: 'Rahul Kumar',
      location: 'Delhi',
      rating: 5,
      text: 'Camping tools are top-notch. Got a vintage wall clock too. Love the range and fast shipping!',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    },
    {
      name: 'Sneha Patel',
      location: 'Bangalore',
      rating: 5,
      text: 'My custom T-shirt and kid’s microscope both arrived perfect. The site is super easy to use.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    }
  ]

  // Animate entry for category/product cards etc
  $: isMobile = innerWidth < 768

  // HERO CAROUSEL LOGIC
  onMount(() => {
    startAutoSlide()
    return () => { if (slideInterval) clearInterval(slideInterval) }
  })
  function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval)
    slideInterval = setInterval(() => { if (isAutoPlaying) nextSlide() }, 5000)
  }
  function nextSlide() { currentSlide = (currentSlide + 1) % heroSlides.length }
  function prevSlide() { currentSlide = currentSlide === 0 ? heroSlides.length - 1 : currentSlide - 1 }
  function goToSlide(index) { currentSlide = index; startAutoSlide() }
  function toggleAutoPlay() { isAutoPlaying = !isAutoPlaying; if (isAutoPlaying) startAutoSlide() }

  // DEMO ADD TO CART/WISHLIST
  function addToCart(product) { alert(`Added ${product.name} to cart!`) }
  function addToWishlist(product) { alert(`Wishlisted ${product.name}!`) }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Unique Mart India — Unique, Custom & Rare Products Online</title>
  <meta name="description" content="India's coolest market for printables, camping, kitchen, kids, antique, pet, and tech products. Custom, curated & fun!" />
  <meta name="keywords" content="personalized products, printed t-shirts, mugs, camping, kitchen, antiques, gadgets, kids, india" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-b from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:to-blue-950">
  <!-- HERO SECTION -->
  <section class="relative h-80 md:h-96 xl:h-[520px] overflow-hidden">
    {#each heroSlides as slide, i}
      <div class="absolute inset-0 transition-all duration-1000 {slide.bgClass} {currentSlide === i ? 'opacity-100 scale-100' : 'opacity-0 scale-110'} shadow-xl">
        <div class="absolute inset-0 opacity-10">
          <div class="absolute inset-0 bg-white/5 rounded-full blur-2xl rotate-45"></div>
        </div>
        <div class="relative z-10 h-full flex items-center px-5 md:px-12">
          <div class="max-w-7xl mx-auto w-full">
            <div class="grid md:grid-cols-2 gap-8 items-center">
              <!-- Content -->
              <div class="text-white space-y-7">
                <span class="inline-block bg-white/20 backdrop-blur px-5 py-2 rounded-full text-base font-bold uppercase tracking-wide">{slide.subtitle}</span>
                <h1 class="text-3xl md:text-5xl font-black">{slide.title}</h1>
                <p class="text-lg md:text-2xl opacity-90 max-w-md">{slide.description}</p>
                <div class="flex flex-col sm:flex-row gap-4 pt-2">
                  <a href={slide.ctaLink} class="inline-flex items-center space-x-2 bg-white text-indigo-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg">
                    <span>{slide.ctaText}</span>
                    <span>{slide.emoji}</span>
                  </a>
                  <a href="/categories" class="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-indigo-600 transition-all">Browse All</a>
                </div>
              </div>
              <!-- Visual Element -->
              <div class="hidden md:flex items-center justify-center">
                <div class="relative">
                  <div class="text-[8rem] animate-bounce" style="animation-duration: 2.8s;">{slide.emoji}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    {/each}
    <!-- Carousel Controls -->
    <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-6 z-20">
      <div class="flex space-x-3">
        {#each heroSlides as _, i}
          <button on:click={() => goToSlide(i)}
            class="w-3 h-3 rounded-full transition-all {currentSlide === i ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}">
          </button>
        {/each}
      </div>
      <button on:click={toggleAutoPlay}
        class="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30">
        {#if isAutoPlaying}
          <svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>
        {:else}
          <svg class="h-4 w-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" /></svg>
        {/if}
      </button>
    </div>
    <button on:click={prevSlide}
      class="absolute left-5 top-1/2 transform -translate-y-1/2 w-11 h-11 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 text-white z-20">
      <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
    </button>
    <button on:click={nextSlide}
      class="absolute right-5 top-1/2 transform -translate-y-1/2 w-11 h-11 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 text-white z-20">
      <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
    </button>
  </section>

  <!-- STATISTICS -->
  <section class="py-8">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        {#each [
            { number: '120K+', label: 'Happy Customers', icon: '😊' },
            { number: '3200+', label: 'Rare Finds', icon: '⭐' },
            { number: '24/7', label: 'Support', icon: '📞' },
            { number: '4.9★', label: 'Site Rating', icon: '👏' }
        ] as stat, i}
          <div class="text-center transform hover:scale-105 transition duration-200" style="animation-delay: {i*120}ms">
            <div class="text-3xl mb-1">{stat.icon}</div>
            <div class="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">{stat.number}</div>
            <div class="text-sm text-gray-700 font-medium">{stat.label}</div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- DIVERSE CATEGORIES SECTION -->
  <section id="collections" class="py-10 md:py-16 bg-gradient-to-br from-orange-50 via-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-10">
        <span class="text-lg font-semibold text-purple-700">Explore Our Range</span>
        <h2 class="text-3xl md:text-4xl font-bold mb-2 mt-1 text-gray-800 dark:text-white">Personalized to Unique, All in One Market</h2>
        <p class="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">From custom printables to camping, tech, antiques, and gifts for all.</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-7">
        {#each categories as category, i}
          <a href={category.href} class="rounded-xl overflow-hidden shadow hover:shadow-xl bg-white dark:bg-gray-900 transition-all group relative" style="animation-delay: {i*130}ms">
            <img src={category.image} alt={category.name} class="w-full aspect-[4/3] object-cover group-hover:scale-110 transition duration-700" loading="lazy" />
            <div class="absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white shadow-lg">{category.badge}</div>
            <div class="absolute top-3 right-3 px-3 py-1 text-xs font-bold rounded-full bg-white/80 text-gray-900 shadow-lg">{category.count}</div>
            <div class="p-4">
              <h3 class="font-bold mb-1 group-hover:text-indigo-600 dark:group-hover:text-pink-300">{category.name}</h3>
              <p class="text-sm text-gray-600 line-clamp-2">{category.description}</p>
            </div>
          </a>
        {/each}
      </div>
      <div class="text-center mt-8">
        <a href="/categories" class="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold text-lg shadow hover:bg-indigo-700 transition-all">See All Categories <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg></a>
      </div>
    </div>
  </section>

  <!-- FEATURED PRODUCTS -->
  <section class="py-14 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex flex-wrap items-center justify-between mb-8">
        <div>
          <span class="text-green-600 font-semibold text-lg">Just Arrived</span>
          <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Trending & Unique Products</h2>
        </div>
        <a href="/trending" class="hidden md:inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold group">Shop All <svg class="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg></a>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        {#each products as product, idx}
          <div class="rounded-2xl overflow-hidden shadow hover:shadow-2xl group bg-white dark:bg-gray-800 transition-all" style="animation-delay: {idx * 110}ms">
            <div class="relative aspect-[3/4] overflow-hidden">
              <img src={product.image} alt={product.name} class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600" />
              <div class="absolute top-3 left-3 bg-black/60 text-white px-2 py-1 rounded font-bold text-xs">{product.badge}</div>
              <div class="absolute bottom-3 left-3 bg-white/90 text-black px-2 py-1 rounded text-xs">{product.sold}</div>
            </div>
            <div class="p-3">
              <h4 class="font-bold text-gray-900 dark:text-white text-sm mb-1 line-clamp-2 group-hover:text-indigo-600">{product.name}</h4>
              <div class="flex items-center gap-1 mb-1">
                {#each Array(5) as _, j}
                  <svg class="h-3 w-3 {j < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                {/each}
                <span class="text-xs text-gray-500">({product.reviews})</span>
              </div>
              <div class="flex gap-2 items-center mb-2">
                <span class="text-lg font-bold">₹{product.price}</span>
                <span class="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
                <span class="text-xs bg-green-100 text-green-800 px-1.5 py-0.5 rounded-full font-semibold">{Math.round((1-product.price/product.originalPrice)*100)}% OFF</span>
              </div>
              <button on:click={() => addToCart(product)} class="w-full mt-2 bg-gradient-to-r from-blue-700 to-indigo-600 text-white py-2 px-4 rounded-xl font-semibold text-sm hover:from-blue-800 hover:to-indigo-700 transition-all shadow hover:shadow-lg">Add to Cart</button>
              <div class="mt-1 text-right">
                <button on:click={() => addToWishlist(product)} class="inline-flex items-center gap-1 text-pink-600 hover:text-pink-800 text-xs">
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  Wishlist
                </button>
              </div>
            </div>
          </div>
        {/each}
      </div>
      <div class="text-center mt-8 md:hidden">
        <a href="/trending" class="inline-flex items-center gap-2 bg-emerald-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-emerald-700 shadow-lg">View All <svg class="h-5 w-5" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg></a>
      </div>
    </div>
  </section>

  <!-- FEATURES GRID -->
  <section class="py-12 bg-gradient-to-br from-indigo-100 via-white to-cyan-100 dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-10">
        <span class="text-lg font-semibold text-indigo-600">Why Shop With Us?</span>
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">More Reasons to Love Unique Mart</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each features as feature, i}
          <div class="text-center group" style="animation-delay: {i*180}ms">
            <div class="relative mb-6 inline-block">
              <div class="w-20 h-20 mx-auto bg-gradient-to-r {feature.color} rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-200">
                <span class="text-3xl">{feature.icon}</span>
              </div>
            </div>
            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
            <p class="text-gray-600 dark:text-gray-400">{feature.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- CUSTOMER TESTIMONIALS -->
  <section class="py-14 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <span class="text-yellow-600 font-semibold text-lg">Customer Love</span>
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">What People Are Saying</h2>
      </div>
      <div class="flex flex-col md:flex-row gap-8 justify-center">
        {#each testimonials as testimonial, i}
          <div class="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-800 dark:to-gray-700 p-7 rounded-2xl flex-1 min-w-[270px] shadow hover:shadow-xl transition duration-200" style="animation-delay: {i*190}ms">
            <div class="flex items-center mb-4 gap-3">
              <img src={testimonial.image} alt={testimonial.name} class="w-12 h-12 rounded-full object-cover" />
              <div>
                <div class="font-bold text-gray-900 dark:text-white">{testimonial.name}</div>
                <div class="text-sm text-gray-500">{testimonial.location}</div>
              </div>
            </div>
            <div class="flex mb-2">
              {#each Array(testimonial.rating) as _}
                <svg class="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              {/each}
            </div>
            <blockquote class="text-gray-700 dark:text-gray-200 italic">&ldquo;{testimonial.text}&rdquo;</blockquote>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- FINAL CTA -->
  <section class="py-16 bg-gradient-to-r from-purple-700 via-indigo-800 to-blue-700 relative overflow-hidden">
    <div class="max-w-4xl mx-auto px-4 text-center relative z-10">
      <div class="space-y-8">
        <h2 class="text-4xl md:text-5xl font-black text-white leading-tight">Ready for a Shopping Adventure?</h2>
        <p class="text-xl md:text-2xl text-blue-100 max-w-xl mx-auto">Thousands of customers trust us for unique, creative, and memorable finds. Will you be next?</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/customize" class="inline-flex items-center space-x-3 bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-purple-50 shadow-xl">Start Designing</a>
          <a href="/categories" class="inline-flex items-center space-x-3 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-700 transition-all">Browse Unique Products</a>
        </div>
      </div>
    </div>
  </section> 
</div>

<style>
  .line-clamp-2 {
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px);} to { opacity: 1; transform: translateY(0);} }
  [style*="animation-delay"] {animation: fadeInUp 0.7s cubic-bezier(.25,1.1,.51,1.18) both;opacity:0;}
</style>
