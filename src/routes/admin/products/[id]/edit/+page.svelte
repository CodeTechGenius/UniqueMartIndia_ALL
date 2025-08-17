<script>
  import { page } from '$app/stores'
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  
  let innerWidth = 0
  let isLoading = false
  let isSaving = false
  let mounted = false
  let activeTab = 'basic'
  let showImageUpload = false
  let dragOver = false
  
  // Get product ID from URL params
  $: productId = $page.params.id
  
  onMount(() => {
    mounted = true
    loadProduct()
  })
  
  // Form data structure
  let formData = {
    // Basic Information
    name: '',
    description: '',
    shortDescription: '',
    sku: '',
    barcode: '',
    
    // Pricing
    price: '',
    comparePrice: '',
    costPrice: '',
    
    // Inventory
    trackQuantity: true,
    quantity: '',
    lowStockThreshold: '',
    
    // Shipping
    weight: '',
    dimensions: {
      length: '',
      width: '',
      height: ''
    },
    
    // SEO
    metaTitle: '',
    metaDescription: '',
    urlHandle: '',
    
    // Organization
    category: '',
    tags: [],
    vendor: '',
    productType: '',
    
    // Visibility
    status: 'active',
    visibility: 'visible',
    availableDate: '',
    
    // Images
    images: [],
    
    // Variants
    hasVariants: false,
    variants: []
  }
  
  // Sample existing product data (in real app, this would come from API)
  const existingProduct = {
    id: '5',
    name: 'Custom Galaxy T-Shirt',
    description: 'Experience the cosmos with our stunning Custom Galaxy T-Shirt. This premium quality cotton t-shirt features a breathtaking galaxy print that will make you stand out from the crowd. Perfect for casual wear, gaming sessions, or expressing your love for the universe.\n\nFeatures:\n- 100% premium cotton fabric\n- Vibrant galaxy print design\n- Comfortable regular fit\n- Machine washable\n- Available in multiple sizes',
    shortDescription: 'Premium cotton t-shirt with stunning galaxy print design. Comfortable, durable, and perfect for expressing your cosmic style.',
    sku: 'CGT-001',
    barcode: '1234567890123',
    price: '699',
    comparePrice: '999',
    costPrice: '350',
    trackQuantity: true,
    quantity: '150',
    lowStockThreshold: '10',
    weight: '0.2',
    dimensions: {
      length: '70',
      width: '50',
      height: '1'
    },
    metaTitle: 'Custom Galaxy T-Shirt - Premium Cotton Cosmic Design',
    metaDescription: 'Shop our premium Custom Galaxy T-Shirt featuring stunning cosmic design. Made from 100% cotton, perfect fit, and vibrant colors. Order now!',
    urlHandle: 'custom-galaxy-t-shirt',
    category: 'clothing',
    tags: ['t-shirt', 'galaxy', 'cosmic', 'casual', 'cotton'],
    vendor: 'Unique Mart',
    productType: 'Apparel',
    status: 'active',
    visibility: 'visible',
    availableDate: '2024-01-01',
    images: [
      {
        id: 'img1',
        url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
        alt: 'Galaxy T-Shirt Front View',
        isPrimary: true
      },
      {
        id: 'img2', 
        url: 'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=800&h=800&fit=crop',
        alt: 'Galaxy T-Shirt Back View',
        isPrimary: false
      },
      {
        id: 'img3',
        url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&fit=crop',
        alt: 'Galaxy T-Shirt Side View',
        isPrimary: false
      }
    ],
    hasVariants: true,
    variants: [
      {
        id: 'var1',
        name: 'Small / Black',
        sku: 'CGT-001-S-BLK',
        price: '699',
        quantity: '25',
        options: { size: 'Small', color: 'Black' }
      },
      {
        id: 'var2',
        name: 'Medium / Black', 
        sku: 'CGT-001-M-BLK',
        price: '699',
        quantity: '50',
        options: { size: 'Medium', color: 'Black' }
      },
      {
        id: 'var3',
        name: 'Large / Black',
        sku: 'CGT-001-L-BLK', 
        price: '699',
        quantity: '40',
        options: { size: 'Large', color: 'Black' }
      },
      {
        id: 'var4',
        name: 'Medium / Navy',
        sku: 'CGT-001-M-NAV',
        price: '699', 
        quantity: '35',
        options: { size: 'Medium', color: 'Navy' }
      }
    ]
  }
  
  // Form validation
  let errors = {}
  
  // Categories and options
  const categories = [
    { value: 'clothing', label: 'Clothing' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'home', label: 'Home & Living' },
    { value: 'sports', label: 'Sports & Fitness' },
    { value: 'books', label: 'Books' }
  ]
  
  const productTypes = [
    'Apparel', 'Electronics', 'Accessories', 'Home Decor', 'Fitness Equipment', 'Books', 'Games', 'Tools'
  ]
  
  const vendors = [
    'Unique Mart', 'Brand Partner A', 'Brand Partner B', 'Private Label'
  ]
  
  let newTag = ''
  let newVariant = {
    name: '',
    sku: '',
    price: '',
    quantity: '',
    options: {}
  }
  
  $: isMobile = innerWidth < 768
  
  function loadProduct() {
    isLoading = true
    
    // Simulate API call
    setTimeout(() => {
      // Load existing product data into form
      formData = { ...existingProduct }
      formData.availableDate = existingProduct.availableDate
      generateUrlHandle()
      isLoading = false
    }, 1000)
  }
  
  function validateForm() {
    errors = {}
    
    if (!formData.name.trim()) {
      errors.name = 'Product name is required'
    }
    
    if (!formData.description.trim()) {
      errors.description = 'Product description is required'
    }
    
    if (!formData.sku.trim()) {
      errors.sku = 'SKU is required'
    }
    
    if (!formData.price || parseFloat(formData.price) <= 0) {
      errors.price = 'Valid price is required'
    }
    
    if (formData.comparePrice && parseFloat(formData.comparePrice) <= parseFloat(formData.price)) {
      errors.comparePrice = 'Compare price should be higher than selling price'
    }
    
    if (formData.trackQuantity && (!formData.quantity || parseInt(formData.quantity) < 0)) {
      errors.quantity = 'Valid quantity is required'
    }
    
    if (!formData.category) {
      errors.category = 'Category is required'
    }
    
    return Object.keys(errors).length === 0
  }
  
  function generateUrlHandle() {
    if (formData.name) {
      formData.urlHandle = formData.name
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim('-')
    }
  }
  
  function addTag() {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      formData.tags = [...formData.tags, newTag.trim()]
      newTag = ''
    }
  }
  
  function removeTag(tagToRemove) {
    formData.tags = formData.tags.filter(tag => tag !== tagToRemove)
  }
  
  function addVariant() {
    if (newVariant.name && newVariant.sku) {
      formData.variants = [...formData.variants, { ...newVariant, id: Date.now().toString() }]
      newVariant = { name: '', sku: '', price: '', quantity: '', options: {} }
    }
  }
  
  function removeVariant(variantId) {
    formData.variants = formData.variants.filter(v => v.id !== variantId)
  }
  
  function handleImageUpload(event) {
    const files = Array.from(event.target.files || event.dataTransfer.files)
    
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const newImage = {
            id: Date.now().toString() + Math.random(),
            url: e.target.result,
            alt: file.name,
            isPrimary: formData.images.length === 0
          }
          formData.images = [...formData.images, newImage]
        }
        reader.readAsDataURL(file)
      }
    })
    
    showImageUpload = false
    dragOver = false
  }
  
  function removeImage(imageId) {
    formData.images = formData.images.filter(img => img.id !== imageId)
    
    // If removed image was primary, make first image primary
    if (formData.images.length > 0 && !formData.images.some(img => img.isPrimary)) {
      formData.images[0].isPrimary = true
    }
  }
  
  function setPrimaryImage(imageId) {
    formData.images = formData.images.map(img => ({
      ...img,
      isPrimary: img.id === imageId
    }))
  }
  
  function handleDragOver(event) {
    event.preventDefault()
    dragOver = true
  }
  
  function handleDragLeave(event) {
    event.preventDefault()
    dragOver = false
  }
  
  function handleDrop(event) {
    event.preventDefault()
    handleImageUpload(event)
  }
  
  async function saveProduct() {
    if (!validateForm()) {
      // Scroll to first error
      const firstErrorElement = document.querySelector('.error')
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
      return
    }
    
    isSaving = true
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert('Product updated successfully!')
      goto('/admin/products')
      
    } catch (error) {
      alert('Error saving product. Please try again.')
    } finally {
      isSaving = false
    }
  }
  
  function previewProduct() {
    // Open product preview in new tab
    window.open(`/products/${formData.urlHandle}`, '_blank')
  }
  
  function duplicateProduct() {
    if (confirm('Create a duplicate of this product?')) {
      // Navigate to create new product with current data
      goto('/admin/products/add?duplicate=' + productId)
    }
  }
  
  function deleteProduct() {
    if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      isLoading = true
      setTimeout(() => {
        alert('Product deleted successfully!')
        goto('/admin/products')
      }, 1000)
    }
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Edit Product: {formData.name} - Unique Mart Admin</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- PAGE HEADER -->
  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <div class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
        <a href="/admin" class="hover:text-purple-600">Dashboard</a>
        <span>→</span>
        <a href="/admin/products" class="hover:text-purple-600">Products</a>
        <span>→</span>
        <span class="text-gray-900 dark:text-white font-medium">Edit Product</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">✏️</span>
        Edit Product
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Product ID: #{productId} • Last updated: 2 hours ago
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      <button 
        on:click={previewProduct}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        Preview
      </button>
      
      <button 
        on:click={duplicateProduct}
        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-lg"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        Duplicate
      </button>
      
      <button 
        on:click={deleteProduct}
        class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-lg"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        Delete
      </button>
      
      <button 
        on:click={saveProduct}
        disabled={isSaving}
        class="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg disabled:opacity-50"
      >
        {#if isSaving}
          <svg class="w-4 h-4 inline mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Saving...
        {:else}
          <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          Save Changes
        {/if}
      </button>
    </div>
  </div>
  
  {#if isLoading}
    <!-- Loading State -->
    <div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      <span class="ml-3 text-gray-600 dark:text-gray-400">Loading product...</span>
    </div>
  {:else}
    <!-- TABS -->
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div class="border-b border-gray-200 dark:border-gray-700">
        <nav class="flex overflow-x-auto">
          {#each [
            { id: 'basic', label: 'Basic Info', icon: 'fas fa-info-circle' },
            { id: 'pricing', label: 'Pricing', icon: 'fas fa-dollar-sign' },
            { id: 'inventory', label: 'Inventory', icon: 'fas fa-boxes' },
            { id: 'shipping', label: 'Shipping', icon: 'fas fa-truck' },
            { id: 'seo', label: 'SEO', icon: 'fas fa-search' },
            { id: 'images', label: 'Images', icon: 'fas fa-images' },
            { id: 'variants', label: 'Variants', icon: 'fas fa-layer-group' }
          ] as tab}
            <button
              on:click={() => activeTab = tab.id}
              class="flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors whitespace-nowrap {activeTab === tab.id ? 'border-purple-500 text-purple-600 dark:text-purple-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}"
            >
              <i class="{tab.icon}"></i>
              <span>{tab.label}</span>
            </button>
          {/each}
        </nav>
      </div>
      
      <div class="p-6">
        
        <!-- BASIC INFO TAB -->
        {#if activeTab === 'basic'}
          <div class="space-y-6">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  bind:value={formData.name}
                  on:input={generateUrlHandle}
                  placeholder="Enter product name"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all {errors.name ? 'border-red-500' : ''}"
                />
                {#if errors.name}
                  <p class="mt-1 text-sm text-red-600 error">{errors.name}</p>
                {/if}
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  SKU *
                </label>
                <input
                  type="text"
                  bind:value={formData.sku}
                  placeholder="Enter SKU"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all {errors.sku ? 'border-red-500' : ''}"
                />
                {#if errors.sku}
                  <p class="mt-1 text-sm text-red-600 error">{errors.sku}</p>
                {/if}
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Short Description
              </label>
              <textarea
                bind:value={formData.shortDescription}
                placeholder="Brief description for product listings"
                rows="3"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none transition-all"
              ></textarea>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Product Description *
              </label>
              <textarea
                bind:value={formData.description}
                placeholder="Detailed product description"
                rows="8"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none transition-all {errors.description ? 'border-red-500' : ''}"
              ></textarea>
              {#if errors.description}
                <p class="mt-1 text-sm text-red-600 error">{errors.description}</p>
              {/if}
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category *
                </label>
                <select
                  bind:value={formData.category}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all {errors.category ? 'border-red-500' : ''}"
                >
                  <option value="">Select category</option>
                  {#each categories as category}
                    <option value={category.value}>{category.label}</option>
                  {/each}
                </select>
                {#if errors.category}
                  <p class="mt-1 text-sm text-red-600 error">{errors.category}</p>
                {/if}
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Product Type
                </label>
                <select
                  bind:value={formData.productType}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                >
                  <option value="">Select type</option>
                  {#each productTypes as type}
                    <option value={type}>{type}</option>
                  {/each}
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Vendor
                </label>
                <select
                  bind:value={formData.vendor}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                >
                  <option value="">Select vendor</option>
                  {#each vendors as vendor}
                    <option value={vendor}>{vendor}</option>
                  {/each}
                </select>
              </div>
            </div>
            
            <!-- Tags -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tags
              </label>
              <div class="flex flex-wrap gap-2 mb-3">
                {#each formData.tags as tag}
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
                    {tag}
                    <button on:click={() => removeTag(tag)} class="ml-2 text-purple-600 hover:text-purple-800">
                      <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                      </svg>
                    </button>
                  </span>
                {/each}
              </div>
              <div class="flex space-x-2">
                <input
                  type="text"
                  bind:value={newTag}
                  placeholder="Add tag"
                  on:keydown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                />
                <button
                  on:click={addTag}
                  class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
            
            <!-- Status -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status
                </label>
                <select
                  bind:value={formData.status}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Visibility
                </label>
                <select
                  bind:value={formData.visibility}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                >
                  <option value="visible">Visible</option>
                  <option value="hidden">Hidden</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Available Date
                </label>
                <input
                  type="date"
                  bind:value={formData.availableDate}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                />
              </div>
            </div>
          </div>
        {/if}
        
        <!-- PRICING TAB -->
        {#if activeTab === 'pricing'}
          <div class="space-y-6">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Price *
                </label>
                <div class="relative">
                  <span class="absolute left-3 top-3 text-gray-500">₹</span>
                  <input
                    type="number"
                    bind:value={formData.price}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all {errors.price ? 'border-red-500' : ''}"
                  />
                </div>
                {#if errors.price}
                  <p class="mt-1 text-sm text-red-600 error">{errors.price}</p>
                {/if}
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Compare at Price
                </label>
                <div class="relative">
                  <span class="absolute left-3 top-3 text-gray-500">₹</span>
                  <input
                    type="number"
                    bind:value={formData.comparePrice}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all {errors.comparePrice ? 'border-red-500' : ''}"
                  />
                </div>
                {#if errors.comparePrice}
                  <p class="mt-1 text-sm text-red-600 error">{errors.comparePrice}</p>
                {/if}
                <p class="mt-1 text-xs text-gray-500">Customers will see a discount if this is higher than price</p>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cost per Item
                </label>
                <div class="relative">
                  <span class="absolute left-3 top-3 text-gray-500">₹</span>
                  <input
                    type="number"
                    bind:value={formData.costPrice}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                  />
                </div>
                <p class="mt-1 text-xs text-gray-500">Used for profit calculations</p>
              </div>
            </div>
            
            {#if formData.price && formData.costPrice}
              <div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <h4 class="font-medium text-green-800 dark:text-green-300 mb-2">Profit Analysis</h4>
                <div class="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span class="text-green-600 dark:text-green-400">Profit:</span>
                    <span class="font-medium">₹{(parseFloat(formData.price) - parseFloat(formData.costPrice)).toFixed(2)}</span>
                  </div>
                  <div>
                    <span class="text-green-600 dark:text-green-400">Margin:</span>
                    <span class="font-medium">{(((parseFloat(formData.price) - parseFloat(formData.costPrice)) / parseFloat(formData.price)) * 100).toFixed(1)}%</span>
                  </div>
                  {#if formData.comparePrice}
                    <div>
                      <span class="text-green-600 dark:text-green-400">Discount:</span>
                      <span class="font-medium">{(((parseFloat(formData.comparePrice) - parseFloat(formData.price)) / parseFloat(formData.comparePrice)) * 100).toFixed(1)}%</span>
                    </div>
                  {/if}
                </div>
              </div>
            {/if}
          </div>
        {/if}
        
        <!-- INVENTORY TAB -->
        {#if activeTab === 'inventory'}
          <div class="space-y-6">
            <div class="flex items-center space-x-3">
              <input
                type="checkbox"
                bind:checked={formData.trackQuantity}
                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
              />
              <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                Track quantity
              </label>
            </div>
            
            {#if formData.trackQuantity}
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    bind:value={formData.quantity}
                    placeholder="0"
                    min="0"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all {errors.quantity ? 'border-red-500' : ''}"
                  />
                  {#if errors.quantity}
                    <p class="mt-1 text-sm text-red-600 error">{errors.quantity}</p>
                  {/if}
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Low Stock Threshold
                  </label>
                  <input
                    type="number"
                    bind:value={formData.lowStockThreshold}
                    placeholder="5"
                    min="0"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                  />
                  <p class="mt-1 text-xs text-gray-500">Get notified when inventory is low</p>
                </div>
              </div>
              
              {#if formData.quantity && formData.lowStockThreshold && parseInt(formData.quantity) <= parseInt(formData.lowStockThreshold)}
                <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div class="flex items-center">
                    <svg class="w-5 h-5 text-yellow-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                    <span class="text-yellow-800 dark:text-yellow-300 font-medium">Low Stock Warning</span>
                  </div>
                  <p class="text-yellow-700 dark:text-yellow-200 mt-1">Current quantity is at or below the low stock threshold.</p>
                </div>
              {/if}
            {/if}
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Barcode (ISBN, UPC, GTIN, etc.)
              </label>
              <input
                type="text"
                bind:value={formData.barcode}
                placeholder="Enter barcode"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
              />
            </div>
          </div>
        {/if}
        
        <!-- SHIPPING TAB -->
        {#if activeTab === 'shipping'}
          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                bind:value={formData.weight}
                placeholder="0.0"
                min="0"
                step="0.1"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                Dimensions (cm)
              </label>
              <div class="grid grid-cols-3 gap-4">
                <div>
                  <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Length</label>
                  <input
                    type="number"
                    bind:value={formData.dimensions.length}
                    placeholder="0"
                    min="0"
                    step="0.1"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                  />
                </div>
                <div>
                  <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Width</label>
                  <input
                    type="number"
                    bind:value={formData.dimensions.width}
                    placeholder="0"
                    min="0"
                    step="0.1"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                  />
                </div>
                <div>
                  <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Height</label>
                  <input
                    type="number"
                    bind:value={formData.dimensions.height}
                    placeholder="0"
                    min="0"
                    step="0.1"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        {/if}
        
        <!-- SEO TAB -->
        {#if activeTab === 'seo'}
          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Search Engine Listing Preview
              </label>
              <div class="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                <div class="text-blue-600 text-lg hover:underline cursor-pointer">
                  {formData.metaTitle || formData.name || 'Product Name'}
                </div>
                <div class="text-green-600 text-sm">
                  uniquemart.com/products/{formData.urlHandle || 'product-url'}
                </div>
                <div class="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  {formData.metaDescription || formData.shortDescription || 'Product description will appear here...'}
                </div>
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Page Title
              </label>
              <input
                type="text"
                bind:value={formData.metaTitle}
                placeholder={formData.name}
                maxlength="60"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
              />
              <p class="mt-1 text-xs text-gray-500">{formData.metaTitle.length}/60 characters</p>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Meta Description
              </label>
              <textarea
                bind:value={formData.metaDescription}
                placeholder={formData.shortDescription}
                maxlength="160"
                rows="3"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none transition-all"
              ></textarea>
              <p class="mt-1 text-xs text-gray-500">{formData.metaDescription.length}/160 characters</p>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                URL Handle
              </label>
              <div class="flex">
                <span class="inline-flex items-center px-3 py-3 border border-r-0 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-600 text-gray-500 dark:text-gray-400 text-sm rounded-l-lg">
                  uniquemart.com/products/
                </span>
                <input
                  type="text"
                  bind:value={formData.urlHandle}
                  class="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-r-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
                />
              </div>
            </div>
          </div>
        {/if}
        
        <!-- IMAGES TAB -->
        {#if activeTab === 'images'}
          <div class="space-y-6">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-medium text-gray-900 dark:text-white">Product Images</h3>
              <button
                on:click={() => showImageUpload = true}
                class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Images
              </button>
            </div>
            
            <!-- Image Upload Area -->
            {#if showImageUpload}
              <div
                class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center transition-colors {dragOver ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' : ''}"
                on:dragover={handleDragOver}
                on:dragleave={handleDragLeave}
                on:drop={handleDrop}
              >
                <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p class="text-gray-600 dark:text-gray-400 mb-2">Drag and drop images here, or click to select</p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  on:change={handleImageUpload}
                  class="hidden"
                  id="imageUpload"
                />
                <label for="imageUpload" class="cursor-pointer px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                  Choose Files
                </label>
                <button
                  on:click={() => showImageUpload = false}
                  class="ml-3 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                >
                  Cancel
                </button>
              </div>
            {/if}
            
            <!-- Image Grid -->
            {#if formData.images.length > 0}
              <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {#each formData.images as image, index}
                  <div class="relative group">
                    <img src={image.url} alt={image.alt} class="w-full h-48 object-cover rounded-lg border border-gray-200 dark:border-gray-600" />
                    
                    {#if image.isPrimary}
                      <div class="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
                        Primary
                      </div>
                    {/if}
                    
                    <div class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center space-x-2">
                      <button
                        on:click={() => setPrimaryImage(image.id)}
                        class="px-3 py-1 bg-white text-gray-900 rounded text-sm hover:bg-gray-100 transition-colors"
                      >
                        Set Primary
                      </button>
                      <button
                        on:click={() => removeImage(image.id)}
                        class="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                {/each}
              </div>
            {:else}
              <div class="text-center py-12 text-gray-500 dark:text-gray-400">
                <svg class="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p>No images uploaded yet</p>
              </div>
            {/if}
          </div>
        {/if}
        
        <!-- VARIANTS TAB -->
        {#if activeTab === 'variants'}
          <div class="space-y-6">
            <div class="flex items-center space-x-3">
              <input
                type="checkbox"
                bind:checked={formData.hasVariants}
                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
              />
              <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                This product has variants (size, color, etc.)
              </label>
            </div>
            
            {#if formData.hasVariants}
              <div class="space-y-4">
                <h4 class="font-medium text-gray-900 dark:text-white">Product Variants</h4>
                
                <!-- Add New Variant -->
                <div class="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                  <h5 class="font-medium text-gray-900 dark:text-white mb-3">Add New Variant</h5>
                  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input
                      type="text"
                      bind:value={newVariant.name}
                      placeholder="Variant name"
                      class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                    />
                    <input
                      type="text"
                      bind:value={newVariant.sku}
                      placeholder="SKU"
                      class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                    />
                    <input
                      type="number"
                      bind:value={newVariant.price}
                      placeholder="Price"
                      class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                    />
                    <input
                      type="number"
                      bind:value={newVariant.quantity}
                      placeholder="Quantity"
                      class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                  <button
                    on:click={addVariant}
                    class="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Add Variant
                  </button>
                </div>
                
                <!-- Existing Variants -->
                {#if formData.variants.length > 0}
                  <div class="space-y-3">
                    {#each formData.variants as variant}
                      <div class="border border-gray-300 dark:border-gray-600 rounded-lg p-4 flex items-center justify-between">
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
                          <div>
                            <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Name</label>
                            <input
                              type="text"
                              bind:value={variant.name}
                              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                          <div>
                            <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">SKU</label>
                            <input
                              type="text"
                              bind:value={variant.sku}
                              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                          <div>
                            <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Price</label>
                            <input
                              type="number"
                              bind:value={variant.price}
                              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                          <div>
                            <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">Quantity</label>
                            <input
                              type="number"
                              bind:value={variant.quantity}
                              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                        </div>
                        <button
                          on:click={() => removeVariant(variant.id)}
                          class="ml-4 p-2 text-red-600 hover:text-red-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9zM4 5a2 2 0 012-2v1a1 1 0 002 0V3h8v1a1 1 0 102 0V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zM8 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    {/each}
                  </div>
                {:else}
                  <p class="text-gray-500 dark:text-gray-400 text-center py-8">No variants created yet</p>
                {/if}
              </div>
            {/if}
          </div>
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
</style>
