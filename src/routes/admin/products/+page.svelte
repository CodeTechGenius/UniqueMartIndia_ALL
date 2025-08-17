<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { fade, fly } from 'svelte/transition';

  // Page state
  let loading = true;
  let searchQuery = '';
  let selectedCategory = 'all';
  let selectedStatus = 'all';
  let sortBy = 'name';
  let sortOrder = 'asc';
  let currentPage = 1;
  let itemsPerPage = 12;
  let viewMode = 'grid'; // grid or table
  let selectedProducts = [];
  let showBulkActions = false;

  // Sample products data
  let products = [
    {
      id: 1,
      name: 'Custom Vintage Car T-Shirt',
      sku: 'TSH-001',
      category: 'Custom T-Shirts',
      price: 599,
      salePrice: 499,
      stock: 25,
      status: 'active',
      featured: true,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
      sales: 156,
      views: 1240,
      rating: 4.8,
      reviews: 23,
      createdAt: '2025-08-10',
      updatedAt: '2025-08-14'
    },
    {
      id: 2,
      name: 'Custom Photo Coffee Mug',
      sku: 'MUG-002',
      category: 'Custom Mugs',
      price: 349,
      salePrice: 299,
      stock: 89,
      status: 'active',
      featured: false,
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=300&h=300&fit=crop',
      sales: 234,
      views: 890,
      rating: 4.6,
      reviews: 45,
      createdAt: '2025-08-08',
      updatedAt: '2025-08-13'
    },
    {
      id: 3,
      name: 'Personalized Phone Case',
      sku: 'PHN-003',
      category: 'Phone Cases',
      price: 799,
      salePrice: 0,
      stock: 15,
      status: 'active',
      featured: true,
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=300&fit=crop',
      sales: 67,
      views: 456,
      rating: 4.9,
      reviews: 12,
      createdAt: '2025-08-05',
      updatedAt: '2025-08-12'
    },
    {
      id: 4,
      name: 'Motivational Wall Poster',
      sku: 'POS-004',
      category: 'Wall Art',
      price: 299,
      salePrice: 249,
      stock: 0,
      status: 'draft',
      featured: false,
      image: 'https://images.unsplash.com/photo-1582654596442-2f9b37d2b537?w=300&h=300&fit=crop',
      sales: 0,
      views: 123,
      rating: 0,
      reviews: 0,
      createdAt: '2025-08-15',
      updatedAt: '2025-08-15'
    },
    {
      id: 5,
      name: 'Custom Hoodie Design',
      sku: 'HOD-005',
      category: 'Hoodies',
      price: 1299,
      salePrice: 1099,
      stock: 8,
      status: 'active',
      featured: true,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop',
      sales: 45,
      views: 678,
      rating: 4.7,
      reviews: 8,
      createdAt: '2025-08-01',
      updatedAt: '2025-08-11'
    },
    {
      id: 6,
      name: 'Tote Bag Custom Print',
      sku: 'BAG-006',
      category: 'Bags',
      price: 449,
      salePrice: 0,
      stock: 32,
      status: 'archived',
      featured: false,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
      sales: 189,
      views: 1456,
      rating: 4.4,
      reviews: 34,
      createdAt: '2025-07-28',
      updatedAt: '2025-08-01'
    }
  ];

  const categories = ['Custom T-Shirts', 'Custom Mugs', 'Phone Cases', 'Wall Art', 'Hoodies', 'Bags'];
  const statuses = ['active', 'draft', 'archived'];

  // Statistics
  let stats = {
    totalProducts: 0,
    activeProducts: 0,
    draftProducts: 0,
    outOfStock: 0,
    totalRevenue: 0,
    totalViews: 0
  };

  onMount(() => {
    setTimeout(() => {
      loading = false;
      calculateStats();
    }, 800);
  });

  function calculateStats() {
    stats.totalProducts = products.length;
    stats.activeProducts = products.filter(p => p.status === 'active').length;
    stats.draftProducts = products.filter(p => p.status === 'draft').length;
    stats.outOfStock = products.filter(p => p.stock === 0).length;
    stats.totalRevenue = products.reduce((sum, p) => sum + (p.sales * (p.salePrice || p.price)), 0);
    stats.totalViews = products.reduce((sum, p) => sum + p.views, 0);
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  }

  function getStatusColor(status) {
    const colors = {
      active: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      archived: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }

  function getStockStatus(stock) {
    if (stock === 0) return { color: 'text-red-600', text: 'Out of Stock' };
    if (stock < 10) return { color: 'text-orange-600', text: 'Low Stock' };
    return { color: 'text-green-600', text: 'In Stock' };
  }

  function toggleProductSelection(productId) {
    if (selectedProducts.includes(productId)) {
      selectedProducts = selectedProducts.filter(id => id !== productId);
    } else {
      selectedProducts = [...selectedProducts, productId];
    }
    showBulkActions = selectedProducts.length > 0;
  }

  function selectAllProducts() {
    if (selectedProducts.length === filteredProducts.length) {
      selectedProducts = [];
    } else {
      selectedProducts = filteredProducts.map(p => p.id);
    }
    showBulkActions = selectedProducts.length > 0;
  }

  function bulkUpdateStatus(newStatus) {
    products = products.map(product => {
      if (selectedProducts.includes(product.id)) {
        return { ...product, status: newStatus };
      }
      return product;
    });
    selectedProducts = [];
    showBulkActions = false;
    calculateStats();
  }

  function duplicateProduct(product) {
    const newProduct = {
      ...product,
      id: Math.max(...products.map(p => p.id)) + 1,
      name: `${product.name} (Copy)`,
      sku: `${product.sku}-COPY`,
      status: 'draft',
      sales: 0,
      views: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    products = [newProduct, ...products];
    calculateStats();
  }

  function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
      products = products.filter(p => p.id !== productId);
      calculateStats();
    }
  }

  // Filtered and sorted products
  $: filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || product.status === selectedStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  $: totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  $: paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
</script>

<svelte:head>
  <title>Products - Admin Dashboard</title>
  <!-- Font Awesome CSS -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
  
  <!-- Header -->
  <div class="bg-white/90 backdrop-blur-sm shadow-lg border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Product Management
          </h1>
          <p class="text-gray-600 mt-1">Manage your store products and inventory</p>
        </div>
        
        <div class="flex items-center gap-4">
          <button 
            on:click={() => goto('/admin/products/bulk-import')}
            class="flex items-center gap-2 px-4 py-2 border-2 border-blue-300 text-blue-700 rounded-xl hover:bg-blue-50 transition-all font-medium"
          >
            <i class="fas fa-upload"></i>
            Bulk Import
          </button>
          <button 
            on:click={() => goto('/admin/products/add')}
            class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium shadow-lg"
          >
            <i class="fas fa-plus"></i>
            Add Product
          </button>
        </div>
      </div>
    </div>
  </div>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    
    {#if loading}
      <!-- Loading State -->
      <div class="flex items-center justify-center py-20">
        <div class="text-center">
          <div class="w-16 h-16 border-4 border-blue-300 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p class="text-gray-600 text-lg">Loading products...</p>
        </div>
      </div>
    {:else}
      
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/50">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Total Products</p>
              <p class="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <i class="fas fa-box text-blue-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/50">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Active</p>
              <p class="text-2xl font-bold text-green-600">{stats.activeProducts}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <i class="fas fa-check-circle text-green-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/50">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Draft</p>
              <p class="text-2xl font-bold text-yellow-600">{stats.draftProducts}</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <i class="fas fa-edit text-yellow-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/50">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Out of Stock</p>
              <p class="text-2xl font-bold text-red-600">{stats.outOfStock}</p>
            </div>
            <div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <i class="fas fa-exclamation-triangle text-red-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/50">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Total Revenue</p>
              <p class="text-2xl font-bold text-purple-600">{formatCurrency(stats.totalRevenue)}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <i class="fas fa-rupee-sign text-purple-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/50">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600">Total Views</p>
              <p class="text-2xl font-bold text-indigo-600">{stats.totalViews.toLocaleString()}</p>
            </div>
            <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
              <i class="fas fa-eye text-indigo-600 text-xl"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters and Search -->
      <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border border-white/50">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          
          <!-- Search and Filters -->
          <div class="flex flex-col sm:flex-row gap-4 flex-1">
            <div class="relative flex-1">
              <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                bind:value={searchQuery}
                placeholder="Search products..."
                class="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <select 
              bind:value={selectedCategory}
              class="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="all">All Categories</option>
              {#each categories as category}
                <option value={category}>{category}</option>
              {/each}
            </select>

            <select 
              bind:value={selectedStatus}
              class="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="all">All Status</option>
              {#each statuses as status}
                <option value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
              {/each}
            </select>
          </div>

          <!-- View Toggle and Sort -->
          <div class="flex items-center gap-4">
            <div class="flex border-2 border-gray-200 rounded-xl overflow-hidden">
              <button 
                on:click={() => viewMode = 'grid'}
                class="px-4 py-2 {viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-50'} transition-all"
              >
                <i class="fas fa-th-large"></i>
              </button>
              <button 
                on:click={() => viewMode = 'table'}
                class="px-4 py-2 {viewMode === 'table' ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-50'} transition-all"
              >
                <i class="fas fa-list"></i>
              </button>
            </div>

            <select 
              bind:value={sortBy}
              class="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="stock">Sort by Stock</option>
              <option value="sales">Sort by Sales</option>
              <option value="createdAt">Sort by Date</option>
            </select>
          </div>
        </div>

        <!-- Bulk Actions -->
        {#if showBulkActions}
          <div class="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200" transition:fade>
            <div class="flex items-center justify-between">
              <span class="text-blue-700 font-medium">{selectedProducts.length} products selected</span>
              <div class="flex items-center gap-2">
                <button 
                  on:click={() => bulkUpdateStatus('active')}
                  class="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                >
                  Activate
                </button>
                <button 
                  on:click={() => bulkUpdateStatus('draft')}
                  class="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors text-sm"
                >
                  Draft
                </button>
                <button 
                  on:click={() => bulkUpdateStatus('archived')}
                  class="px-3 py-1 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
                >
                  Archive
                </button>
              </div>
            </div>
          </div>
        {/if}
      </div>

      <!-- Products Display -->
      {#if viewMode === 'grid'}
        <!-- Grid View -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {#each paginatedProducts as product (product.id)}
            <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              
              <!-- Product Image -->
              <div class="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                <!-- Selection Checkbox -->
                <div class="absolute top-3 left-3">
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.id)}
                    on:change={() => toggleProductSelection(product.id)}
                    class="w-5 h-5 text-blue-600 border-2 border-white rounded bg-white/80 backdrop-blur-sm focus:ring-blue-500"
                  />
                </div>

                <!-- Status Badge -->
                <div class="absolute top-3 right-3">
                  <span class="px-2 py-1 rounded-full text-xs font-medium {getStatusColor(product.status)}">
                    {product.status}
                  </span>
                </div>

                <!-- Featured Badge -->
                {#if product.featured}
                  <div class="absolute bottom-3 left-3">
                    <span class="px-2 py-1 bg-yellow-500 text-white rounded-full text-xs font-medium">
                      Featured
                    </span>
                  </div>
                {/if}
              </div>

              <!-- Product Info -->
              <div class="p-6">
                <div class="flex items-start justify-between mb-2">
                  <h3 class="font-bold text-gray-900 text-lg line-clamp-2">{product.name}</h3>
                </div>
                
                <p class="text-sm text-gray-600 mb-3">SKU: {product.sku}</p>
                
                <div class="flex items-center justify-between mb-3">
                  <div>
                    <span class="text-xl font-bold text-gray-900">
                      {formatCurrency(product.salePrice || product.price)}
                    </span>
                    {#if product.salePrice}
                      <span class="text-sm text-gray-500 line-through ml-2">
                        {formatCurrency(product.price)}
                      </span>
                    {/if}
                  </div>
                  <span class="text-sm font-medium {getStockStatus(product.stock).color}">
                    {getStockStatus(product.stock).text}
                  </span>
                </div>

                <!-- Stats -->
                <div class="grid grid-cols-3 gap-4 mb-4">
                  <div class="text-center">
                    <div class="text-sm font-bold text-gray-900">{product.stock}</div>
                    <div class="text-xs text-gray-500">Stock</div>
                  </div>
                  <div class="text-center">
                    <div class="text-sm font-bold text-gray-900">{product.sales}</div>
                    <div class="text-xs text-gray-500">Sales</div>
                  </div>
                  <div class="text-center">
                    <div class="text-sm font-bold text-gray-900">{product.views}</div>
                    <div class="text-xs text-gray-500">Views</div>
                  </div>
                </div>

                <!-- Actions -->
                <div class="flex items-center gap-2">
                  <button 
                    on:click={() => goto(`/admin/products/${product.id}/edit`)}
                    class="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                  >
                    <i class="fas fa-edit mr-1"></i>Edit
                  </button>
                  <button 
                    on:click={() => duplicateProduct(product)}
                    class="px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
                    title="Duplicate"
                  >
                    <i class="fas fa-copy"></i>
                  </button>
                  <button 
                    on:click={() => deleteProduct(product.id)}
                    class="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                    title="Delete"
                  >
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <!-- Table View -->
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden mb-8">
          <div class="overflow-x-auto">
            <table class="min-w-full">
              <thead class="bg-gray-50 border-b">
                <tr>
                  <th class="px-6 py-4 text-left">
                    <input
                      type="checkbox"
                      checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                      on:change={selectAllProducts}
                      class="w-5 h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sales</th>
                  <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                {#each paginatedProducts as product (product.id)}
                  <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        on:change={() => toggleProductSelection(product.id)}
                        class="w-5 h-5 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </td>
                    <td class="px-6 py-4">
                      <div class="flex items-center">
                        <img src={product.image} alt={product.name} class="w-12 h-12 rounded-lg object-cover mr-4" />
                        <div>
                          <div class="font-medium text-gray-900">{product.name}</div>
                          <div class="text-sm text-gray-500">SKU: {product.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td class="px-6 py-4">
                      <div class="font-medium text-gray-900">{formatCurrency(product.salePrice || product.price)}</div>
                      {#if product.salePrice}
                        <div class="text-sm text-gray-500 line-through">{formatCurrency(product.price)}</div>
                      {/if}
                    </td>
                    <td class="px-6 py-4">
                      <span class="font-medium {getStockStatus(product.stock).color}">
                        {product.stock}
                      </span>
                    </td>
                    <td class="px-6 py-4">
                      <span class="px-2 py-1 rounded-full text-xs font-medium {getStatusColor(product.status)}">
                        {product.status}
                      </span>
                    </td>
                    <td class="px-6 py-4">
                      <div class="text-sm text-gray-900">{product.sales} sold</div>
                      <div class="text-xs text-gray-500">{product.views} views</div>
                    </td>
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-2">
                        <button 
                          on:click={() => goto(`/admin/products/${product.id}/edit`)}
                          class="text-blue-600 hover:text-blue-800"
                          title="Edit"
                        >
                          <i class="fas fa-edit"></i>
                        </button>
                        <button 
                          on:click={() => duplicateProduct(product)}
                          class="text-gray-600 hover:text-gray-800"
                          title="Duplicate"
                        >
                          <i class="fas fa-copy"></i>
                        </button>
                        <button 
                          on:click={() => deleteProduct(product.id)}
                          class="text-red-600 hover:text-red-800"
                          title="Delete"
                        >
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </div>
      {/if}

      <!-- Pagination -->
      {#if totalPages > 1}
        <div class="flex items-center justify-between bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/50">
          <div class="text-sm text-gray-700">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredProducts.length)} of {filteredProducts.length} products
          </div>
          
          <div class="flex items-center gap-2">
            <button 
              on:click={() => currentPage = Math.max(1, currentPage - 1)}
              disabled={currentPage === 1}
              class="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i class="fas fa-chevron-left"></i>
            </button>
            
            {#each Array(totalPages) as _, i}
              {#if i + 1 === currentPage || Math.abs(i + 1 - currentPage) <= 2 || i + 1 === 1 || i + 1 === totalPages}
                <button 
                  on:click={() => currentPage = i + 1}
                  class="px-3 py-2 border rounded-lg {currentPage === i + 1 ? 'bg-blue-500 text-white border-blue-500' : 'border-gray-300 hover:bg-gray-50'}"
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
              class="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      {/if}
    {/if}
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
