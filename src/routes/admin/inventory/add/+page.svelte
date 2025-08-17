<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { fade, fly } from 'svelte/transition';

  // Form state
  let currentStep = 1;
  let totalSteps = 4;
  let isSubmitting = false;
  let formErrors = {};
  let uploadProgress = 0;
  let imageFiles = [];
  let imagePreviews = [];

  // Product data for e-commerce
  let product = {
    // Basic Product Information
    productName: '',
    productSlug: '',
    sku: '',
    category: '',
    subcategory: '',
    brand: '',
    shortDescription: '',
    fullDescription: '',
    
    // Pricing & Variants
    basePrice: 0,
    salePrice: 0,
    compareAtPrice: 0,
    costPerItem: 0,
    currency: 'INR',
    taxable: true,
    taxRate: 18,
    
    // Inventory & Shipping
    trackQuantity: true,
    quantity: 0,
    lowStockThreshold: 5,
    allowBackorders: false,
    requiresShipping: true,
    weight: 0,
    weightUnit: 'kg',
    dimensions: {
      length: 0,
      width: 0,
      height: 0,
      unit: 'cm'
    },
    
    // E-commerce Specific
    metaTitle: '',
    metaDescription: '',
    seoUrl: '',
    featured: false,
    status: 'active', // active, draft, archived
    visibility: 'visible', // visible, hidden, search-hidden
    
    // Product Images
    images: [],
    thumbnailIndex: 0,
    
    // Product Variants (for customizable products)
    hasVariants: false,
    variants: [],
    options: [], // color, size, material, etc.
    
    // Additional E-commerce Fields
    tags: [],
    collections: [],
    relatedProducts: [],
    crossSellProducts: [],
    vendor: '',
    productType: 'physical', // physical, digital, service
    
    // Publishing
    availableDate: '',
    publishedAt: '',
    salesChannels: ['website'], // website, amazon, facebook, etc.
    
    // Reviews & Ratings
    enableReviews: true,
    averageRating: 0,
    reviewCount: 0
  };

  // E-commerce specific categories
  const categories = [
    'Custom T-Shirts',
    'Hoodies & Sweatshirts', 
    'Custom Mugs',
    'Phone Cases',
    'Wall Art & Posters',
    'Bags & Accessories',
    'Home & Living',
    'Stationery',
    'Tech Accessories',
    'Gifts & Personalized Items'
  ];

  const subcategories = {
    'Custom T-Shirts': ['Printed T-Shirts', 'Graphic Tees', 'Typography Shirts', 'Photo T-Shirts'],
    'Hoodies & Sweatshirts': ['Pullover Hoodies', 'Zip-up Hoodies', 'Crew Neck Sweatshirts'],
    'Custom Mugs': ['Coffee Mugs', 'Travel Mugs', 'Photo Mugs', 'Couple Mugs'],
    'Phone Cases': ['iPhone Cases', 'Samsung Cases', 'Custom Photo Cases', 'Designer Cases'],
    'Wall Art & Posters': ['Motivational Posters', 'Abstract Art', 'Photo Prints', 'Canvas Art']
  };

  const productTypes = [
    { value: 'physical', label: 'Physical Product', icon: 'fas fa-box' },
    { value: 'digital', label: 'Digital Product', icon: 'fas fa-download' },
    { value: 'service', label: 'Service', icon: 'fas fa-handshake' },
    { value: 'subscription', label: 'Subscription', icon: 'fas fa-sync-alt' }
  ];

  const salesChannels = [
    { id: 'website', name: 'Your Website', enabled: true },
    { id: 'amazon', name: 'Amazon', enabled: false },
    { id: 'flipkart', name: 'Flipkart', enabled: false },
    { id: 'facebook', name: 'Facebook Shop', enabled: false },
    { id: 'instagram', name: 'Instagram Shop', enabled: false }
  ];

  onMount(() => {
    generateSKU();
    updateSlug();
  });

  function generateSKU() {
    const prefix = product.category ? product.category.substring(0, 3).toUpperCase().replace(/\s/g, '') : 'PRD';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 100).toString().padStart(2, '0');
    product.sku = `${prefix}-${timestamp}-${random}`;
  }

  function updateSlug() {
    if (product.productName) {
      product.productSlug = product.productName
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim('-');
      
      product.seoUrl = `/products/${product.productSlug}`;
      
      if (!product.metaTitle) {
        product.metaTitle = product.productName;
      }
    }
  }

  function handleCategoryChange() {
    product.subcategory = '';
    generateSKU();
  }

  async function handleImageUpload(event) {
    const files = Array.from(event.target.files);
    
    for (let file of files) {
      if (file.size > 5 * 1024 * 1024) {
        formErrors.images = 'Each image must be less than 5MB';
        continue;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = {
          url: e.target.result,
          name: file.name,
          size: file.size,
          alt: product.productName || 'Product image'
        };
        product.images = [...product.images, imageData];
        imagePreviews = [...imagePreviews, e.target.result];
      };
      reader.readAsDataURL(file);
    }
  }

  function removeImage(index) {
    product.images = product.images.filter((_, i) => i !== index);
    imagePreviews = imagePreviews.filter((_, i) => i !== index);
    if (product.thumbnailIndex >= product.images.length) {
      product.thumbnailIndex = 0;
    }
  }

  function setThumbnail(index) {
    product.thumbnailIndex = index;
  }

  function nextStep() {
    if (validateStep(currentStep)) {
      currentStep = Math.min(currentStep + 1, totalSteps);
    }
  }

  function previousStep() {
    currentStep = Math.max(currentStep - 1, 1);
  }

  function validateStep(step) {
    formErrors = {};
    let isValid = true;

    switch (step) {
      case 1: // Basic Information
        if (!product.productName.trim()) {
          formErrors.productName = 'Product name is required';
          isValid = false;
        }
        if (!product.category) {
          formErrors.category = 'Category is required';
          isValid = false;
        }
        if (!product.shortDescription.trim()) {
          formErrors.shortDescription = 'Short description is required';
          isValid = false;
        }
        break;
      
      case 2: // Pricing
        if (product.basePrice <= 0) {
          formErrors.basePrice = 'Base price must be greater than 0';
          isValid = false;
        }
        if (product.salePrice > 0 && product.salePrice >= product.basePrice) {
          formErrors.salePrice = 'Sale price must be less than base price';
          isValid = false;
        }
        break;
      
      case 3: // Inventory & Shipping
        if (product.trackQuantity && product.quantity < 0) {
          formErrors.quantity = 'Quantity cannot be negative';
          isValid = false;
        }
        break;
    }

    return isValid;
  }

  async function submitForm() {
    if (!validateStep(currentStep)) return;
    
    isSubmitting = true;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Adding product to inventory:', product);
      
      // Success
      alert('✅ Product added to inventory successfully!');
      goto('/admin/inventory');
      
    } catch (error) {
      console.error('Error adding product:', error);
      alert('❌ Error adding product. Please try again.');
    } finally {
      isSubmitting = false;
    }
  }

  function addTag() {
    const tagInput = document.getElementById('tagInput');
    const tag = tagInput.value.trim();
    if (tag && !product.tags.includes(tag)) {
      product.tags = [...product.tags, tag];
      tagInput.value = '';
    }
  }

  function removeTag(tagToRemove) {
    product.tags = product.tags.filter(tag => tag !== tagToRemove);
  }

  function calculateProfitMargin() {
    if (product.basePrice > 0 && product.costPerItem > 0) {
      return (((product.basePrice - product.costPerItem) / product.basePrice) * 100).toFixed(1);
    }
    return 0;
  }

  $: progressPercentage = (currentStep / totalSteps) * 100;
  $: subcategoryOptions = subcategories[product.category] || [];
  $: updateSlug(product.productName);
  $: profitMargin = calculateProfitMargin();
</script>

<svelte:head>
  <title>Add Product to Inventory - Unique Mart India</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
  
  <!-- Header -->
  <div class="bg-white/90 backdrop-blur-sm shadow-lg border-b border-gray-200 sticky top-0 z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button 
            on:click={() => goto('/admin/inventory')}
            class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <i class="fas fa-arrow-left text-gray-600 text-lg"></i>
          </button>
          <div>
            <h1 class="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Add New Product
            </h1>
            <p class="text-gray-600 mt-1">Step {currentStep} of {totalSteps} - Add products to sell on your website</p>
          </div>
        </div>
        
        <!-- Progress Indicator -->
        <div class="hidden md:flex items-center gap-2">
          <div class="text-sm font-medium text-gray-600">Progress:</div>
          <div class="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              class="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500"
              style="width: {progressPercentage}%"
            ></div>
          </div>
          <div class="text-sm font-bold text-blue-600">{Math.round(progressPercentage)}%</div>
        </div>
      </div>
    </div>
  </div>

  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    
    <!-- Step Navigation -->
    <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border border-white/50">
      <div class="flex items-center justify-between">
        {#each Array(totalSteps) as _, index}
          <div class="flex items-center">
            <div class="flex items-center">
              <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all {
                currentStep > index + 1 ? 'bg-green-500 text-white' : 
                currentStep === index + 1 ? 'bg-blue-500 text-white' : 
                'bg-gray-300 text-gray-600'
              }">
                {currentStep > index + 1 ? '✓' : index + 1}
              </div>
              <span class="ml-3 text-sm font-medium {currentStep >= index + 1 ? 'text-blue-600' : 'text-gray-400'} hidden sm:block">
                {['Product Info', 'Pricing', 'Inventory', 'SEO & Publish'][index]}
              </span>
            </div>
            {#if index < totalSteps - 1}
              <div class="w-16 sm:w-24 h-0.5 bg-gray-300 mx-4 {currentStep > index + 1 ? 'bg-green-500' : ''}"></div>
            {/if}
          </div>
        {/each}
      </div>
    </div>

    <!-- Form Content -->
    <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden">
      
      <!-- Step 1: Product Information -->
      {#if currentStep === 1}
        <div class="p-8" transition:fly={{ x: -50, duration: 300 }}>
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i class="fas fa-box text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-2">Product Information</h3>
            <p class="text-gray-600">Enter the basic details about your product</p>
          </div>

          <div class="space-y-6">
            <!-- Product Name and SKU -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <i class="fas fa-tag mr-2 text-blue-500"></i>Product Name *
                </label>
                <input
                  type="text"
                  bind:value={product.productName}
                  on:input={updateSlug}
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all {formErrors.productName ? 'border-red-300' : ''}"
                  placeholder="e.g., Custom Vintage Car T-Shirt"
                />
                {#if formErrors.productName}
                  <p class="text-red-600 text-sm mt-1">{formErrors.productName}</p>
                {/if}
              </div>

              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <i class="fas fa-barcode mr-2 text-green-500"></i>SKU
                </label>
                <div class="flex gap-2">
                  <input
                    type="text"
                    bind:value={product.sku}
                    class="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    placeholder="Auto-generated"
                  />
                  <button
                    type="button"
                    on:click={generateSKU}
                    class="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors"
                    title="Generate New SKU"
                  >
                    <i class="fas fa-sync-alt"></i>
                  </button>
                </div>
              </div>
            </div>

            <!-- Category and Brand -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <i class="fas fa-th-large mr-2 text-purple-500"></i>Category *
                </label>
                <select
                  bind:value={product.category}
                  on:change={handleCategoryChange}
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all {formErrors.category ? 'border-red-300' : ''}"
                >
                  <option value="">Select Category</option>
                  {#each categories as category}
                    <option value={category}>{category}</option>
                  {/each}
                </select>
                {#if formErrors.category}
                  <p class="text-red-600 text-sm mt-1">{formErrors.category}</p>
                {/if}
              </div>

              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <i class="fas fa-list mr-2 text-indigo-500"></i>Subcategory
                </label>
                <select
                  bind:value={product.subcategory}
                  disabled={!product.category}
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-100"
                >
                  <option value="">Select Subcategory</option>
                  {#each subcategoryOptions as subcategory}
                    <option value={subcategory}>{subcategory}</option>
                  {/each}
                </select>
              </div>

              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <i class="fas fa-trademark mr-2 text-orange-500"></i>Brand
                </label>
                <input
                  type="text"
                  bind:value={product.brand}
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Your brand name"
                />
              </div>
            </div>

            <!-- Product Type -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-4">
                <i class="fas fa-cube mr-2 text-teal-500"></i>Product Type
              </label>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                {#each productTypes as type}
                  <label class="relative cursor-pointer">
                    <input
                      type="radio"
                      bind:group={product.productType}
                      value={type.value}
                      class="sr-only"
                    />
                    <div class="p-4 border-2 rounded-xl text-center transition-all {
                      product.productType === type.value 
                        ? 'border-blue-500 bg-blue-50 text-blue-700' 
                        : 'border-gray-200 hover:border-gray-300'
                    }">
                      <i class="{type.icon} text-2xl mb-2"></i>
                      <div class="text-sm font-medium">{type.label}</div>
                    </div>
                  </label>
                {/each}
              </div>
            </div>

            <!-- Descriptions -->
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <i class="fas fa-align-left mr-2 text-pink-500"></i>Short Description *
                </label>
                <textarea
                  bind:value={product.shortDescription}
                  rows="2"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none {formErrors.shortDescription ? 'border-red-300' : ''}"
                  placeholder="A brief, catchy description for product listings..."
                ></textarea>
                {#if formErrors.shortDescription}
                  <p class="text-red-600 text-sm mt-1">{formErrors.shortDescription}</p>
                {/if}
              </div>

              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <i class="fas fa-file-alt mr-2 text-cyan-500"></i>Full Description
                </label>
                <textarea
                  bind:value={product.fullDescription}
                  rows="6"
                  class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                  placeholder="Detailed product description including features, materials, care instructions, etc..."
                ></textarea>
              </div>
            </div>

            <!-- Product Images -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                <i class="fas fa-images mr-2 text-yellow-500"></i>Product Images
              </label>
              
              <!-- Image Upload Area -->
              <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors mb-4">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  on:change={handleImageUpload}
                  class="hidden"
                  id="imageUpload"
                />
                <label for="imageUpload" class="cursor-pointer">
                  <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-cloud-upload-alt text-gray-400 text-2xl"></i>
                  </div>
                  <p class="text-gray-600 font-medium">Click to upload product images</p>
                  <p class="text-sm text-gray-500">PNG, JPG up to 5MB each. Multiple images supported.</p>
                </label>
              </div>

              <!-- Image Previews -->
              {#if product.images.length > 0}
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {#each product.images as image, index}
                    <div class="relative group">
                      <img 
                        src={image.url} 
                        alt={image.alt}
                        class="w-full h-32 object-cover rounded-xl border-2 {index === product.thumbnailIndex ? 'border-blue-500' : 'border-gray-200'}"
                      />
                      
                      <!-- Image Controls -->
                      <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-2">
                        <button
                          type="button"
                          on:click={() => setThumbnail(index)}
                          class="p-2 bg-white text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-xs"
                          title="Set as thumbnail"
                        >
                          <i class="fas fa-star"></i>
                        </button>
                        <button
                          type="button"
                          on:click={() => removeImage(index)}
                          class="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-xs"
                          title="Remove image"
                        >
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                      
                      {#if index === product.thumbnailIndex}
                        <div class="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded-lg text-xs font-bold">
                          Main
                        </div>
                      {/if}
                    </div>
                  {/each}
                </div>
              {/if}
            </div>
          </div>
        </div>
      {/if}

      <!-- Step 2: Pricing -->
      {#if currentStep === 2}
        <div class="p-8" transition:fly={{ x: -50, duration: 300 }}>
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i class="fas fa-rupee-sign text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-2">Pricing Information</h3>
            <p class="text-gray-600">Set your product pricing and cost details</p>
          </div>

          <div class="space-y-8">
            <!-- Main Pricing -->
            <div class="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
              <h4 class="text-lg font-semibold text-green-900 mb-6 flex items-center gap-2">
                <i class="fas fa-tag"></i>Product Pricing
              </h4>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Base Price (₹) *</label>
                  <input
                    type="number"
                    bind:value={product.basePrice}
                    min="0"
                    step="0.01"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all {formErrors.basePrice ? 'border-red-300' : ''}"
                    placeholder="0.00"
                  />
                  {#if formErrors.basePrice}
                    <p class="text-red-600 text-sm mt-1">{formErrors.basePrice}</p>
                  {/if}
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Sale Price (₹)</label>
                  <input
                    type="number"
                    bind:value={product.salePrice}
                    min="0"
                    step="0.01"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all {formErrors.salePrice ? 'border-red-300' : ''}"
                    placeholder="0.00"
                  />
                  {#if formErrors.salePrice}
                    <p class="text-red-600 text-sm mt-1">{formErrors.salePrice}</p>
                  {/if}
                  <p class="text-sm text-gray-500 mt-1">Leave empty if no sale price</p>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Compare at Price (₹)</label>
                  <input
                    type="number"
                    bind:value={product.compareAtPrice}
                    min="0"
                    step="0.01"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                    placeholder="0.00"
                  />
                  <p class="text-sm text-gray-500 mt-1">Original price to show discounts</p>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Cost per Item (₹)</label>
                  <input
                    type="number"
                    bind:value={product.costPerItem}
                    min="0"
                    step="0.01"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                    placeholder="0.00"
                  />
                  <p class="text-sm text-gray-500 mt-1">Your cost for profit calculations</p>
                </div>
              </div>

              <!-- Profit Margin Display -->
              {#if product.basePrice > 0 && product.costPerItem > 0}
                <div class="mt-6 p-4 bg-white rounded-xl border border-green-300">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-medium text-gray-700">Profit Margin:</span>
                    <span class="text-lg font-bold text-green-600">{profitMargin}%</span>
                  </div>
                  <div class="flex items-center justify-between mt-2">
                    <span class="text-sm font-medium text-gray-700">Profit per Sale:</span>
                    <span class="text-lg font-bold text-green-600">₹{(product.basePrice - product.costPerItem).toFixed(2)}</span>
                  </div>
                </div>
              {/if}
            </div>

            <!-- Tax Settings -->
            <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
              <h4 class="text-lg font-semibold text-blue-900 mb-6 flex items-center gap-2">
                <i class="fas fa-receipt"></i>Tax Settings
              </h4>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    bind:checked={product.taxable}
                    id="taxable"
                    class="w-5 h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label for="taxable" class="text-sm font-medium text-gray-700">
                    This product is taxable
                  </label>
                </div>

                {#if product.taxable}
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Tax Rate (%)</label>
                    <input
                      type="number"
                      bind:value={product.taxRate}
                      min="0"
                      max="100"
                      step="0.01"
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>
                {/if}
              </div>
            </div>

            <!-- Price Preview -->
            <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
              <h4 class="text-lg font-semibold text-purple-900 mb-4">Price Preview</h4>
              <div class="bg-white rounded-xl p-4 border border-purple-300">
                <div class="flex items-center justify-between">
                  <div>
                    <div class="text-2xl font-bold text-gray-900">
                      ₹{product.salePrice > 0 ? product.salePrice : product.basePrice}
                    </div>
                    {#if product.salePrice > 0 && product.compareAtPrice > 0}
                      <div class="text-lg text-gray-500 line-through">₹{product.compareAtPrice}</div>
                      <div class="text-sm text-green-600 font-medium">
                        Save ₹{(product.compareAtPrice - product.salePrice).toFixed(2)} 
                        ({Math.round(((product.compareAtPrice - product.salePrice) / product.compareAtPrice) * 100)}% off)
                      </div>
                    {/if}
                    {#if product.taxable}
                      <div class="text-sm text-gray-500">+ {product.taxRate}% tax</div>
                    {/if}
                  </div>
                  <div class="text-right">
                    <div class="text-sm text-gray-600">Customer Pays</div>
                    <div class="text-xl font-bold text-green-600">
                      ₹{((product.salePrice > 0 ? product.salePrice : product.basePrice) * (1 + (product.taxable ? product.taxRate / 100 : 0))).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      {/if}

      <!-- Step 3: Inventory & Shipping -->
      {#if currentStep === 3}
        <div class="p-8" transition:fly={{ x: -50, duration: 300 }}>
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i class="fas fa-boxes text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-2">Inventory & Shipping</h3>
            <p class="text-gray-600">Configure stock levels and shipping options</p>
          </div>

          <div class="space-y-8">
            <!-- Inventory Tracking -->
            <div class="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200">
              <h4 class="text-lg font-semibold text-orange-900 mb-6 flex items-center gap-2">
                <i class="fas fa-warehouse"></i>Inventory Management
              </h4>
              
              <div class="space-y-6">
                <div class="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    bind:checked={product.trackQuantity}
                    id="trackQuantity"
                    class="w-5 h-5 text-orange-600 border-2 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <label for="trackQuantity" class="text-sm font-medium text-gray-700">
                    Track quantity for this product
                  </label>
                </div>

                {#if product.trackQuantity}
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Current Stock *</label>
                      <input
                        type="number"
                        bind:value={product.quantity}
                        min="0"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all {formErrors.quantity ? 'border-red-300' : ''}"
                        placeholder="0"
                      />
                      {#if formErrors.quantity}
                        <p class="text-red-600 text-sm mt-1">{formErrors.quantity}</p>
                      {/if}
                    </div>

                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Low Stock Alert</label>
                      <input
                        type="number"
                        bind:value={product.lowStockThreshold}
                        min="0"
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                        placeholder="5"
                      />
                      <p class="text-sm text-gray-500 mt-1">Alert when stock is below this level</p>
                    </div>

                    <div class="flex items-center space-x-3 pt-8">
                      <input
                        type="checkbox"
                        bind:checked={product.allowBackorders}
                        id="allowBackorders"
                        class="w-5 h-5 text-orange-600 border-2 border-gray-300 rounded focus:ring-orange-500"
                      />
                      <label for="allowBackorders" class="text-sm font-medium text-gray-700">
                        Allow backorders when out of stock
                      </label>
                    </div>
                  </div>
                {/if}
              </div>
            </div>

            <!-- Shipping Settings -->
            <div class="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
              <h4 class="text-lg font-semibold text-blue-900 mb-6 flex items-center gap-2">
                <i class="fas fa-shipping-fast"></i>Shipping Information
              </h4>
              
              <div class="space-y-6">
                <div class="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    bind:checked={product.requiresShipping}
                    id="requiresShipping"
                    class="w-5 h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label for="requiresShipping" class="text-sm font-medium text-gray-700">
                    This product requires shipping
                  </label>
                </div>

                {#if product.requiresShipping}
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Weight</label>
                      <div class="flex gap-2">
                        <input
                          type="number"
                          bind:value={product.weight}
                          min="0"
                          step="0.01"
                          class="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          placeholder="0.00"
                        />
                        <select
                          bind:value={product.weightUnit}
                          class="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        >
                          <option value="kg">kg</option>
                          <option value="g">g</option>
                          <option value="lb">lb</option>
                          <option value="oz">oz</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Dimensions Unit</label>
                      <select
                        bind:value={product.dimensions.unit}
                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      >
                        <option value="cm">Centimeters (cm)</option>
                        <option value="in">Inches (in)</option>
                        <option value="mm">Millimeters (mm)</option>
                      </select>
                    </div>

                    <div class="md:col-span-2">
                      <label class="block text-sm font-semibold text-gray-700 mb-2">Package Dimensions</label>
                      <div class="grid grid-cols-3 gap-4">
                        <input
                          type="number"
                          bind:value={product.dimensions.length}
                          min="0"
                          step="0.01"
                          class="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          placeholder="Length"
                        />
                        <input
                          type="number"
                          bind:value={product.dimensions.width}
                          min="0"
                          step="0.01"
                          class="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          placeholder="Width"
                        />
                        <input
                          type="number"
                          bind:value={product.dimensions.height}
                          min="0"
                          step="0.01"
                          class="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          placeholder="Height"
                        />
                      </div>
                    </div>
                  </div>
                {/if}
              </div>
            </div>
          </div>
        </div>
      {/if}

      <!-- Step 4: SEO & Publishing -->
      {#if currentStep === 4}
        <div class="p-8" transition:fly={{ x: -50, duration: 300 }}>
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i class="fas fa-globe text-white text-2xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-2">SEO & Publishing</h3>
            <p class="text-gray-600">Optimize for search engines and configure publishing options</p>
          </div>

          <div class="space-y-8">
            <!-- SEO Settings -->
            <div class="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6 border border-purple-200">
              <h4 class="text-lg font-semibold text-purple-900 mb-6 flex items-center gap-2">
                <i class="fas fa-search"></i>Search Engine Optimization
              </h4>
              
              <div class="space-y-6">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Meta Title</label>
                  <input
                    type="text"
                    bind:value={product.metaTitle}
                    maxlength="60"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                    placeholder="SEO title for search engines"
                  />
                  <p class="text-sm text-gray-500 mt-1">{product.metaTitle.length}/60 characters</p>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Meta Description</label>
                  <textarea
                    bind:value={product.metaDescription}
                    maxlength="160"
                    rows="3"
                    class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all resize-none"
                    placeholder="Brief description for search engine results"
                  ></textarea>
                  <p class="text-sm text-gray-500 mt-1">{product.metaDescription.length}/160 characters</p>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">URL Handle</label>
                  <div class="flex items-center">
                    <span class="text-gray-500 bg-gray-100 px-3 py-3 rounded-l-xl border border-r-0">yoursite.com/products/</span>
                    <input
                      type="text"
                      bind:value={product.productSlug}
                      class="flex-1 px-4 py-3 border-2 border-gray-200 rounded-r-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                      placeholder="product-url-handle"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Publishing Options -->
            <div class="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
              <h4 class="text-lg font-semibold text-green-900 mb-6 flex items-center gap-2">
                <i class="fas fa-rocket"></i>Publishing Options
              </h4>
              
              <div class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Product Status</label>
                    <select
                      bind:value={product.status}
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                    >
                      <option value="active">Active</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Visibility</label>
                    <select
                      bind:value={product.visibility}
                      class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                    >
                      <option value="visible">Visible</option>
                      <option value="hidden">Hidden</option>
                      <option value="search-hidden">Hidden from search</option>
                    </select>
                  </div>
                </div>

                <div class="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    bind:checked={product.featured}
                    id="featured"
                    class="w-5 h-5 text-green-600 border-2 border-gray-300 rounded focus:ring-green-500"
                  />
                  <label for="featured" class="text-sm font-medium text-gray-700">
                    Feature this product on homepage
                  </label>
                </div>

                <div class="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    bind:checked={product.enableReviews}
                    id="enableReviews"
                    class="w-5 h-5 text-green-600 border-2 border-gray-300 rounded focus:ring-green-500"
                  />
                  <label for="enableReviews" class="text-sm font-medium text-gray-700">
                    Allow customer reviews for this product
                  </label>
                </div>
              </div>
            </div>

            <!-- Sales Channels -->
            <div class="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
              <h4 class="text-lg font-semibold text-blue-900 mb-6 flex items-center gap-2">
                <i class="fas fa-store"></i>Sales Channels
              </h4>
              
              <div class="space-y-4">
                {#each salesChannels as channel}
                  <div class="flex items-center justify-between p-4 bg-white rounded-xl border border-blue-300">
                    <div class="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        bind:checked={channel.enabled}
                        id="channel-{channel.id}"
                        class="w-5 h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label for="channel-{channel.id}" class="text-sm font-medium text-gray-700">
                        {channel.name}
                      </label>
                    </div>
                    <div class="text-sm text-gray-500">
                      {channel.enabled ? 'Available' : 'Not available'}
                    </div>
                  </div>
                {/each}
              </div>
            </div>

            <!-- Tags -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Product Tags</label>
              <div class="flex flex-wrap gap-2 mb-3">
                {#each product.tags as tag}
                  <span class="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    {tag}
                    <button on:click={() => removeTag(tag)} class="ml-1 text-blue-600 hover:text-blue-800">
                      <i class="fas fa-times text-xs"></i>
                    </button>
                  </span>
                {/each}
              </div>
              <div class="flex gap-2">
                <input
                  type="text"
                  id="tagInput"
                  class="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Add tags (e.g., summer, casual, cotton)"
                  on:keydown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <button
                  type="button"
                  on:click={addTag}
                  class="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors font-medium"
                >
                  Add Tag
                </button>
              </div>
            </div>
          </div>
        </div>
      {/if}

      <!-- Footer Navigation -->
      <div class="bg-gradient-to-r from-gray-50 to-blue-50 px-8 py-6 border-t flex items-center justify-between">
        <div>
          {#if currentStep > 1}
            <button
              on:click={previousStep}
              class="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-medium"
              disabled={isSubmitting}
            >
              <i class="fas fa-arrow-left"></i>
              Previous
            </button>
          {/if}
        </div>

        <div>
          {#if currentStep < totalSteps}
            <button
              on:click={nextStep}
              class="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium shadow-lg"
              disabled={isSubmitting}
            >
              Next Step
              <i class="fas fa-arrow-right"></i>
            </button>
          {:else}
            <button
              on:click={submitForm}
              class="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all font-medium shadow-lg disabled:opacity-50"
              disabled={isSubmitting}
            >
              {#if isSubmitting}
                <div class="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                Adding Product...
              {:else}
                <i class="fas fa-store"></i>
                Add to Store
              {/if}
            </button>
          {/if}
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
