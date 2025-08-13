<script>
  import { onMount } from 'svelte'
  import { browser } from '$app/environment'
  
  let innerWidth = 0
  let activeTab = 'designs'
  let selectedColor = 'white'
  let selectedSize = 'M'
  let selectedDesign = null
  let uploadedImage = null
  let customText = ''
  let textFont = 'Arial'
  let textSize = 24
  let textColor = '#000000'
  let textAlignment = 'center'
  let quantity = 1
  let basePrice = 599
  let canvasRef
  let isDragging = false
  let dragOffset = { x: 0, y: 0 }
  let designPosition = { x: 150, y: 120 }
  let designScale = 1
  
  // T-shirt colors with hex values
  const colors = [
    { name: 'White', value: 'white', hex: '#FFFFFF', border: '#E5E7EB' },
    { name: 'Black', value: 'black', hex: '#000000', border: '#000000' },
    { name: 'Navy', value: 'navy', hex: '#1E293B', border: '#1E293B' },
    { name: 'Red', value: 'red', hex: '#DC2626', border: '#DC2626' },
    { name: 'Royal Blue', value: 'blue', hex: '#2563EB', border: '#2563EB' },
    { name: 'Forest Green', value: 'green', hex: '#16A34A', border: '#16A34A' },
    { name: 'Sunshine Yellow', value: 'yellow', hex: '#EAB308', border: '#EAB308' },
    { name: 'Hot Pink', value: 'pink', hex: '#EC4899', border: '#EC4899' },
    { name: 'Purple', value: 'purple', hex: '#9333EA', border: '#9333EA' },
    { name: 'Orange', value: 'orange', hex: '#EA580C', border: '#EA580C' }
  ]
  
  // T-shirt sizes with pricing
  const sizes = [
    { name: 'XS', value: 'XS', price: 0, chest: '34"' },
    { name: 'S', value: 'S', price: 0, chest: '36"' },
    { name: 'M', value: 'M', price: 0, chest: '38"' },
    { name: 'L', value: 'L', price: 0, chest: '40"' },
    { name: 'XL', value: 'XL', price: 50, chest: '42"' },
    { name: 'XXL', value: 'XXL', price: 100, chest: '44"' }
  ]
  
  // Design categories and catalog
  const designCategories = [
    { id: 'trending', name: 'Trending', icon: '🔥' },
    { id: 'cars', name: 'Cars', icon: '🚗' },
    { id: 'cartoons', name: 'Cartoons', icon: '🎨' },
    { id: 'hollywood', name: 'Hollywood', icon: '🎬' },
    { id: 'anime', name: 'Anime', icon: '⚡' },
    { id: 'sports', name: 'Sports', icon: '⚽' },
    { id: 'music', name: 'Music', icon: '🎵' },
    { id: 'nature', name: 'Nature', icon: '🌿' }
  ]
  
  const designs = [
    {
      id: 1,
      name: 'Galaxy Wolf',
      category: 'trending',
      image: 'https://images.unsplash.com/photo-1589842615481-62146b0c4b6b?w=300&h=300&fit=crop',
      tags: ['space', 'wolf', 'galaxy'],
      premium: true
    },
    {
      id: 2,
      name: 'Retro Car',
      category: 'cars',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=300&h=300&fit=crop',
      tags: ['vintage', 'car', 'retro'],
      premium: false
    },
    {
      id: 3,
      name: 'Cool Cat',
      category: 'cartoons',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop',
      tags: ['cat', 'cool', 'sunglasses'],
      premium: false
    },
    {
      id: 4,
      name: 'Mountain Vista',
      category: 'nature',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
      tags: ['mountain', 'landscape', 'nature'],
      premium: true
    },
    {
      id: 5,
      name: 'Music Notes',
      category: 'music',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      tags: ['music', 'notes', 'melody'],
      premium: false
    },
    {
      id: 6,
      name: 'Football Hero',
      category: 'sports',
      image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=300&h=300&fit=crop',
      tags: ['football', 'sport', 'hero'],
      premium: false
    }
  ]
  
  // Font options
  const fonts = [
    { name: 'Arial', value: 'Arial, sans-serif' },
    { name: 'Helvetica', value: 'Helvetica, sans-serif' },
    { name: 'Georgia', value: 'Georgia, serif' },
    { name: 'Times', value: 'Times New Roman, serif' },
    { name: 'Courier', value: 'Courier New, monospace' },
    { name: 'Impact', value: 'Impact, sans-serif' },
    { name: 'Comic Sans', value: 'Comic Sans MS, cursive' }
  ]
  
  let selectedCategory = 'trending'
  let searchQuery = ''
  let showSizeGuide = false
  
  // Reactive calculations
  $: isMobile = innerWidth < 768
  $: currentColor = colors.find(c => c.value === selectedColor)
  $: sizePrice = sizes.find(s => s.value === selectedSize)?.price || 0
  $: totalPrice = (basePrice + sizePrice) * quantity
  $: hasContent = selectedDesign || uploadedImage || customText.trim()
  
  // Filter designs
  $: filteredDesigns = designs.filter(design => {
    const matchesCategory = selectedCategory === 'trending' || design.category === selectedCategory
    const matchesSearch = design.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         design.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })
  
  // Handle design selection
  function selectDesign(design) {
    selectedDesign = design
    uploadedImage = null
    customText = ''
    activeTab = 'preview'
  }
  
  // Handle image upload
  function handleImageUpload(event) {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }
      
      const reader = new FileReader()
      reader.onload = (e) => {
        uploadedImage = e.target.result
        selectedDesign = null
        customText = ''
        activeTab = 'preview'
      }
      reader.readAsDataURL(file)
    } else {
      alert('Please select a valid image file')
    }
  }
  
  // Handle text changes
  function updateText() {
    if (customText.trim()) {
      selectedDesign = null
      uploadedImage = null
    }
  }
  
  // Add to cart function
  function addToCart() {
    if (!hasContent) {
      alert('Please add a design, upload an image, or enter custom text')
      return
    }
    
    const cartItem = {
      id: Date.now().toString(),
      type: 'custom-tshirt',
      color: selectedColor,
      size: selectedSize,
      design: selectedDesign,
      uploadedImage,
      customText: customText.trim(),
      textFont,
      textSize,
      textColor,
      textAlignment,
      quantity,
      price: totalPrice / quantity,
      totalPrice
    }
    
    // Add to cart logic here
    alert(`Added ${quantity} custom T-shirt(s) to cart! Total: ₹${totalPrice}`)
  }
  
  onMount(() => {
    // Initialize canvas or any other setup
  })
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Customize T-Shirt - Unique Mart India</title>
  <meta name="description" content="Design your own custom T-shirt with our professional design studio. Upload images, add text, or choose from thousands of designs." />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
  
  <!-- HERO SECTION -->
  <section class="relative bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white py-12 overflow-hidden">
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
    </div>
    
    <div class="relative z-10 max-w-7xl mx-auto px-4">
      <div class="text-center">
        <div class="inline-flex items-center space-x-2 bg-white/20 backdrop-blur px-6 py-3 rounded-full text-lg font-bold mb-6">
          <span class="animate-bounce">🎨</span>
          <span>Design Studio</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-black mb-4">Create Your Perfect T-Shirt</h1>
        <p class="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">
          Express yourself with our professional design tools. Upload your art, add custom text, or choose from thousands of designs.
        </p>
        <div class="flex flex-wrap justify-center gap-4 text-sm">
          <span class="bg-white/20 backdrop-blur px-4 py-2 rounded-full">✨ Premium Quality Prints</span>
          <span class="bg-white/20 backdrop-blur px-4 py-2 rounded-full">🚚 Free Shipping on Orders ₹999+</span>
          <span class="bg-white/20 backdrop-blur px-4 py-2 rounded-full">💯 100% Satisfaction Guarantee</span>
        </div>
      </div>
    </div>
  </section>

  <!-- MAIN CUSTOMIZATION AREA -->
  <section class="py-8">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid lg:grid-cols-2 gap-8">
        
        <!-- LEFT SIDE - PREVIEW & PRODUCT OPTIONS -->
        <div class="space-y-6">
          
          <!-- T-SHIRT PREVIEW -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 class="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
              <span class="mr-2">👕</span>
              Live Preview
            </h2>
            
            <!-- T-Shirt Canvas -->
            <div class="relative bg-gray-100 dark:bg-gray-700 rounded-xl p-8 flex items-center justify-center min-h-[400px]">
              <!-- T-Shirt SVG -->
              <div class="relative">
              <img src="/PlanWhiteTshirt.png" alt="Plan White T-shirt" class="w-64 h-auto rounded-lg shadow-lg" />

                <!-- <svg viewBox="0 0 400 450" class="w-full max-w-sm h-auto">
                  <path
                    d="M80 120 L80 80 L120 80 L120 40 L280 40 L280 80 L320 80 L320 120 L360 120 L360 160 L320 160 L320 420 L80 420 L80 160 L40 160 L40 120 Z"
                    fill={currentColor?.hex || '#FFFFFF'}
                    stroke="#e5e7eb"
                    stroke-width="2"
                  />
                  
                  <rect
                    x="140"
                    y="140"
                    width="120"
                    height="120"
                    fill="transparent"
                    stroke="#d1d5db"
                    stroke-width="1"
                    stroke-dasharray="4,4"
                    opacity="0.5"
                  />
                </svg> -->
                
                <!-- Design Overlay -->
                {#if hasContent}
                  <div 
                    class="absolute inset-0 flex items-center justify-center"
                    style="top: 31%; left: 35%; width: 30%; height: 27%;"
                  >
                    {#if selectedDesign}
                      <img
                        src={selectedDesign.image}
                        alt={selectedDesign.name}
                        class="max-w-full max-h-full object-contain rounded"
                      />
                    {:else if uploadedImage}
                      <img
                        src={uploadedImage}
                        alt="Custom design"
                        class="max-w-full max-h-full object-contain rounded"
                      />
                    {:else if customText.trim()}
                      <div 
                        class="text-center flex items-center justify-center h-full w-full"
                        style="color: {textColor}; font-family: {textFont}; font-size: {textSize * 0.6}px; text-align: {textAlignment};"
                      >
                        <span class="break-words">{customText}</span>
                      </div>
                    {/if}
                  </div>
                {/if}
                
                <!-- No Design Message -->
                {#if !hasContent}
                  <div class="absolute inset-0 flex items-center justify-center text-center text-gray-500 dark:text-gray-400" style="top: 35%; left: 35%; width: 30%; height: 20%;">
                    <div class="text-xs">
                      <div class="text-2xl mb-2">🎨</div>
                      <p>Your design will appear here</p>
                    </div>
                  </div>
                {/if}
              </div>
            </div>
            
            <!-- Product Info -->
            <div class="mt-6 text-center">
              <h3 class="text-lg font-bold text-gray-900 dark:text-white capitalize">
                {currentColor?.name} T-Shirt - Size {selectedSize}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Premium Cotton Blend • Unisex Fit • Machine Washable
              </p>
            </div>
          </div>
          
          <!-- COLOR SELECTION -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h3 class="text-xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
              <span class="mr-2">🎨</span>
              Choose Color
            </h3>
            <div class="grid grid-cols-5 sm:grid-cols-10 gap-3">
              {#each colors as color}
                <button
                  on:click={() => selectedColor = color.value}
                  class="relative w-12 h-12 rounded-full border-2 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 {selectedColor === color.value ? 'ring-2 ring-blue-500 ring-offset-2 scale-110' : ''}"
                  style="background-color: {color.hex}; border-color: {color.border}"
                  title={color.name}
                >
                  {#if selectedColor === color.value}
                    <svg class="w-6 h-6 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" fill={color.value === 'white' || color.value === 'yellow' ? '#000000' : '#FFFFFF'} viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                  {/if}
                </button>
              {/each}
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-3">
              Selected: <span class="font-semibold">{currentColor?.name}</span>
            </p>
          </div>
          
          <!-- SIZE SELECTION -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                <span class="mr-2">📏</span>
                Choose Size
              </h3>
              <button
                on:click={() => showSizeGuide = !showSizeGuide}
                class="text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Size Guide
              </button>
            </div>
            
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-4">
              {#each sizes as size}
                <button
                  on:click={() => selectedSize = size.value}
                  class="p-3 border-2 rounded-xl font-medium transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 {selectedSize === size.value ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300' : 'border-gray-300 dark:border-gray-600'}"
                >
                  <div class="text-center">
                    <div class="font-bold text-lg">{size.name}</div>
                    <div class="text-xs text-gray-500 dark:text-gray-400">{size.chest}</div>
                    {#if size.price > 0}
                      <div class="text-xs text-green-600 dark:text-green-400">+₹{size.price}</div>
                    {/if}
                  </div>
                </button>
              {/each}
            </div>
            
            <!-- Size Guide Modal -->
            {#if showSizeGuide}
              <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mt-4">
                <div class="flex items-center justify-between mb-3">
                  <h4 class="font-semibold text-gray-900 dark:text-white">Size Guide (Chest Measurement)</h4>
                  <button
                    on:click={() => showSizeGuide = false}
                    class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    ✕
                  </button>
                </div>
                <div class="grid grid-cols-3 gap-4 text-sm">
                  {#each sizes as size}
                    <div class="text-center p-2 rounded {selectedSize === size.value ? 'bg-blue-100 dark:bg-blue-900/30' : ''}">
                      <div class="font-bold">{size.name}</div>
                      <div class="text-gray-600 dark:text-gray-400">{size.chest}</div>
                    </div>
                  {/each}
                </div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
                  Measurements are approximate. For best fit, measure across the chest under the arms.
                </p>
              </div>
            {/if}
          </div>
          
          <!-- QUANTITY & PRICING -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h3 class="text-xl font-bold mb-4 text-gray-900 dark:text-white flex items-center">
              <span class="mr-2">🛒</span>
              Quantity & Price
            </h3>
            
            <div class="flex items-center justify-between mb-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Quantity</label>
                <div class="flex items-center space-x-3">
                  <button
                    on:click={() => quantity = Math.max(1, quantity - 1)}
                    class="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 text-lg font-bold"
                  >
                    −
                  </button>
                  <span class="text-2xl font-bold w-12 text-center">{quantity}</span>
                  <button
                    on:click={() => quantity = Math.min(10, quantity + 1)}
                    class="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 text-lg font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <div class="text-right">
                <div class="text-sm text-gray-600 dark:text-gray-400">Price per item</div>
                <div class="text-3xl font-bold text-gray-900 dark:text-white">₹{basePrice + sizePrice}</div>
                {#if sizePrice > 0}
                  <div class="text-xs text-gray-500">Includes ₹{sizePrice} size premium</div>
                {/if}
              </div>
            </div>
            
            <div class="border-t border-gray-200 dark:border-gray-600 pt-4">
              <div class="flex justify-between items-center mb-4">
                <span class="text-lg font-semibold text-gray-900 dark:text-white">Total Amount</span>
                <span class="text-3xl font-bold text-blue-600 dark:text-blue-400">₹{totalPrice}</span>
              </div>
              
              <button
                on:click={addToCart}
                disabled={!hasContent}
                class="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {hasContent ? `Add ${quantity} T-shirt${quantity > 1 ? 's' : ''} to Cart` : 'Add Your Design First'}
              </button>
              
              {#if !hasContent}
                <p class="text-sm text-gray-500 dark:text-gray-400 text-center mt-2">
                  Choose a design, upload an image, or add custom text to continue
                </p>
              {/if}
            </div>
          </div>
        </div>
        
        <!-- RIGHT SIDE - DESIGN OPTIONS -->
        <div class="space-y-6">
          
          <!-- CUSTOMIZATION TABS -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
            <!-- Tab Headers -->
            <div class="border-b border-gray-200 dark:border-gray-700">
              <nav class="flex">
                {#each [
                  { id: 'designs', name: 'Design Catalog', icon: '🎨' },
                  { id: 'upload', name: 'Upload Image', icon: '📁' },
                  { id: 'text', name: 'Add Text', icon: '✏️' },
                  { id: 'preview', name: 'Preview', icon: '👀' }
                ] as tab}
                  <button
                    on:click={() => activeTab = tab.id}
                    class="flex-1 px-4 py-4 text-sm font-medium text-center border-b-2 transition-all {activeTab === tab.id ? 'border-blue-500 text-blue-600 bg-blue-50 dark:bg-blue-900/20' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}"
                  >
                    <div class="flex items-center justify-center space-x-2">
                      <span>{tab.icon}</span>
                      <span class="hidden sm:inline">{tab.name}</span>
                    </div>
                  </button>
                {/each}
              </nav>
            </div>
            
            <!-- Tab Content -->
            <div class="p-6 max-h-[600px] overflow-y-auto">
              
              {#if activeTab === 'designs'}
                <!-- DESIGN CATALOG -->
                <div class="space-y-6">
                  <!-- Search -->
                  <div class="relative">
                    <input
                      type="text"
                      placeholder="Search designs..."
                      bind:value={searchQuery}
                      class="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                  </div>
                  
                  <!-- Category Filter -->
                  <div class="flex flex-wrap gap-2">
                    {#each designCategories as category}
                      <button
                        on:click={() => selectedCategory = category.id}
                        class="px-3 py-2 rounded-full text-sm font-medium transition-all {selectedCategory === category.id ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}"
                      >
                        <span class="mr-1">{category.icon}</span>
                        {category.name}
                      </button>
                    {/each}
                  </div>
                  
                  <!-- Design Grid -->
                  <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {#each filteredDesigns as design}
                      <button
                        on:click={() => selectDesign(design)}
                        class="group relative aspect-square bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden hover:ring-2 hover:ring-blue-500 transition-all duration-200 {selectedDesign?.id === design.id ? 'ring-2 ring-blue-500' : ''}"
                      >
                        <img
                          src={design.image}
                          alt={design.name}
                          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        
                        {#if design.premium}
                          <div class="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                            ✨ PRO
                          </div>
                        {/if}
                        
                        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                          <h4 class="text-white text-sm font-medium truncate">{design.name}</h4>
                          <div class="flex flex-wrap gap-1 mt-1">
                            {#each design.tags.slice(0, 2) as tag}
                              <span class="bg-white/20 text-white text-xs px-2 py-0.5 rounded">{tag}</span>
                            {/each}
                          </div>
                        </div>
                        
                        {#if selectedDesign?.id === design.id}
                          <div class="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                            <div class="bg-blue-500 text-white rounded-full p-2">
                              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                              </svg>
                            </div>
                          </div>
                        {/if}
                      </button>
                    {/each}
                  </div>
                  
                  {#if filteredDesigns.length === 0}
                    <div class="text-center py-12">
                      <div class="text-6xl mb-4">🔍</div>
                      <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">No designs found</h3>
                      <p class="text-gray-600 dark:text-gray-400">Try adjusting your search or category filter.</p>
                    </div>
                  {/if}
                </div>
                
              {:else if activeTab === 'upload'}
                <!-- IMAGE UPLOAD -->
                <div class="space-y-6">
                  <div class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-blue-500 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      on:change={handleImageUpload}
                      class="hidden"
                      id="file-upload"
                    />
                    <label for="file-upload" class="cursor-pointer block">
                      <div class="text-6xl mb-4">📁</div>
                      <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Upload Your Design</h3>
                      <p class="text-gray-600 dark:text-gray-400 mb-4">
                        Drag and drop an image here, or click to browse
                      </p>
                      <div class="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors inline-block">
                        Choose File
                      </div>
                    </label>
                  </div>
                  
                  {#if uploadedImage}
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                      <div class="flex items-center justify-between mb-3">
                        <h4 class="font-semibold text-gray-900 dark:text-white">Uploaded Image</h4>
                        <button
                          on:click={() => uploadedImage = null}
                          class="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Remove
                        </button>
                      </div>
                      <div class="bg-white dark:bg-gray-800 rounded-lg p-4">
                        <img src={uploadedImage} alt="Uploaded design" class="max-w-full max-h-48 mx-auto object-contain rounded" />
                      </div>
                    </div>
                  {/if}
                  
                  <!-- Upload Guidelines -->
                  <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4">
                    <h4 class="font-semibold text-yellow-800 dark:text-yellow-200 mb-2 flex items-center">
                      <span class="mr-2">💡</span>
                      Upload Guidelines
                    </h4>
                    <ul class="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                      <li>• Use high-resolution images (300 DPI recommended)</li>
                      <li>• PNG format with transparent background works best</li>
                      <li>• Maximum file size: 5MB</li>
                      <li>• Avoid copyrighted material</li>
                      <li>• Square or landscape orientation preferred</li>
                    </ul>
                  </div>
                </div>
                
              {:else if activeTab === 'text'}
                <!-- TEXT CUSTOMIZATION -->
                <div class="space-y-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Text</label>
                    <textarea
                      bind:value={customText}
                      on:input={updateText}
                      placeholder="Enter your custom text here..."
                      rows="4"
                      maxlength="100"
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    ></textarea>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{customText.length}/100 characters</p>
                  </div>
                  
                  <!-- Font Settings -->
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Font Family</label>
                      <select
                        bind:value={textFont}
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        {#each fonts as font}
                          <option value={font.value}>{font.name}</option>
                        {/each}
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Font Size</label>
                      <input
                        type="range"
                        min="12"
                        max="48"
                        bind:value={textSize}
                        class="w-full"
                      />
                      <div class="text-sm text-gray-600 dark:text-gray-400 text-center mt-1">{textSize}px</div>
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Text Color</label>
                      <input
                        type="color"
                        bind:value={textColor}
                        class="w-full h-12 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Alignment</label>
                      <div class="flex space-x-2">
                        {#each [
                          { value: 'left', icon: '⬅️', label: 'Left' },
                          { value: 'center', icon: '⬆️', label: 'Center' },
                          { value: 'right', icon: '➡️', label: 'Right' }
                        ] as align}
                          <button
                            on:click={() => textAlignment = align.value}
                            class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium transition-all {textAlignment === align.value ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-600' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}"
                          >
                            <span class="mr-1">{align.icon}</span>
                            {align.label}
                          </button>
                        {/each}
                      </div>
                    </div>
                  </div>
                  
                  <!-- Text Preview -->
                  {#if customText.trim()}
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                      <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Text Preview</h4>
                      <div 
                        class="bg-white dark:bg-gray-800 p-6 rounded-lg text-center min-h-[100px] flex items-center justify-center"
                        style="color: {textColor}; font-family: {textFont}; font-size: {textSize}px; text-align: {textAlignment};"
                      >
                        <span class="break-words max-w-full">{customText}</span>
                      </div>
                    </div>
                  {/if}
                </div>
                
              {:else if activeTab === 'preview'}
                <!-- PREVIEW & SUMMARY -->
                <div class="space-y-6">
                  <h3 class="text-xl font-bold text-gray-900 dark:text-white">Design Summary</h3>
                  
                  <div class="space-y-4">
                    <!-- Current Design -->
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                      <h4 class="font-semibold text-gray-900 dark:text-white mb-2">Current Design</h4>
                      {#if selectedDesign}
                        <div class="flex items-center space-x-3">
                          <img src={selectedDesign.image} alt={selectedDesign.name} class="w-16 h-16 rounded-lg object-cover" />
                          <div>
                            <p class="font-medium">{selectedDesign.name}</p>
                            <p class="text-sm text-gray-600 dark:text-gray-400">From catalog</p>
                          </div>
                        </div>
                      {:else if uploadedImage}
                        <div class="flex items-center space-x-3">
                          <img src={uploadedImage} alt="Uploaded design" class="w-16 h-16 rounded-lg object-cover" />
                          <div>
                            <p class="font-medium">Uploaded Image</p>
                            <p class="text-sm text-gray-600 dark:text-gray-400">Custom upload</p>
                          </div>
                        </div>
                      {:else if customText.trim()}
                        <div class="bg-white dark:bg-gray-800 p-4 rounded-lg">
                          <p class="font-medium mb-2">Custom Text</p>
                          <div 
                            class="text-center p-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded"
                            style="color: {textColor}; font-family: {textFont}; font-size: {Math.min(textSize, 20)}px; text-align: {textAlignment};"
                          >
                            {customText}
                          </div>
                        </div>
                      {:else}
                        <div class="text-center py-8 text-gray-500 dark:text-gray-400">
                          <div class="text-4xl mb-2">🎨</div>
                          <p>No design selected yet</p>
                        </div>
                      {/if}
                    </div>
                    
                    <!-- Product Details -->
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                      <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Product Details</h4>
                      <div class="space-y-2 text-sm">
                        <div class="flex justify-between">
                          <span class="text-gray-600 dark:text-gray-400">Color:</span>
                          <span class="font-medium flex items-center">
                            <div class="w-4 h-4 rounded-full mr-2" style="background-color: {currentColor?.hex}"></div>
                            {currentColor?.name}
                          </span>
                        </div>
                        <div class="flex justify-between">
                          <span class="text-gray-600 dark:text-gray-400">Size:</span>
                          <span class="font-medium">{selectedSize} ({sizes.find(s => s.value === selectedSize)?.chest})</span>
                        </div>
                        <div class="flex justify-between">
                          <span class="text-gray-600 dark:text-gray-400">Quantity:</span>
                          <span class="font-medium">{quantity}</span>
                        </div>
                        <div class="flex justify-between border-t border-gray-200 dark:border-gray-600 pt-2 mt-2">
                          <span class="text-gray-600 dark:text-gray-400">Total Price:</span>
                          <span class="font-bold text-lg text-blue-600 dark:text-blue-400">₹{totalPrice}</span>
                        </div>
                      </div>
                    </div>
                    
                    <!-- Action Buttons -->
                    <div class="space-y-3">
                      <button
                        on:click={addToCart}
                        disabled={!hasContent}
                        class="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                      >
                        Add to Cart • ₹{totalPrice}
                      </button>
                      
                      <div class="grid grid-cols-2 gap-3">
                        <button class="px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          Save Design
                        </button>
                        <button class="px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          Share Design
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              {/if}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- FEATURES SECTION -->
  <section class="py-16 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why Choose Our Custom T-Shirts?</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Premium quality materials and professional printing techniques ensure your custom design looks amazing and lasts long.
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each [
          { icon: '🎨', title: 'Professional Printing', desc: 'High-quality DTG printing for vibrant, long-lasting colors' },
          { icon: '👕', title: 'Premium Cotton', desc: '100% cotton blend fabric, soft and comfortable to wear' },
          { icon: '🚚', title: 'Fast Delivery', desc: 'Custom printed and shipped within 2-3 business days' },
          { icon: '💯', title: 'Satisfaction Guarantee', desc: 'Not happy? Get a full refund within 30 days' }
        ] as feature}
          <div class="text-center group">
            <div class="text-4xl mb-4 transform group-hover:scale-110 transition-transform">{feature.icon}</div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
            <p class="text-gray-600 dark:text-gray-400">{feature.desc}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>
</div>

<style>
  /* Custom scrollbar */
  .overflow-y-auto::-webkit-scrollbar {
    width: 6px;
  }
  
  .overflow-y-auto::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }
  
  .overflow-y-auto::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 10px;
  }
  
  .overflow-y-auto::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
  
  /* Animation classes */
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
  
  .animate-fade-in {
    animation: fadeInUp 0.6s ease-out;
  }
</style>
