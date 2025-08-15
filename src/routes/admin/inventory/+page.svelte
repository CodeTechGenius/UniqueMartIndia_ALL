<script>
  import { onMount } from 'svelte'
  
  let searchQuery = ''
  let selectedCategory = 'all'
  let sortBy = 'name'
  let currentPage = 1
  let itemsPerPage = 10
  let selectedProducts = []
  let showBulkActions = false
  
  // Sample products data
  const products = [
    {
      id: 1,
      name: 'Custom Galaxy Print T-Shirt',
      sku: 'TS-GAL-001',
      category: 'T-Shirts',
      price: 699,
      mrp: 899,
      discount: 22,
      stock: 45,
      lowStockThreshold: 10,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=80&h=80&fit=crop',
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      name: 'Smart Fitness Watch Pro',
      sku: 'EL-FIT-002',
      category: 'Electronics',
      price: 2499,
      mrp: 4999,
      discount: 50,
      stock: 3,
      lowStockThreshold: 8,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop',
      lastUpdated: '2024-01-14'
    },
    {
      id: 3,
      name: 'Vintage Map Leather Journal',
      sku: 'AN-JOU-003',
      category: 'Antique',
      price: 499,
      mrp: 799,
      discount: 38,
      stock: 2,
      lowStockThreshold: 15,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1516569422415-cb802348bb43?w=80&h=80&fit=crop',
      lastUpdated: '2024-01-13'
    },
    {
      id: 4,
      name: 'Gaming Mouse Wireless RGB',
      sku: 'EL-MOU-004',
      category: 'Electronics',
      price: 999,
      mrp: 1999,
      discount: 50,
      stock: 1,
      lowStockThreshold: 12,
      status: 'inactive',
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=80&h=80&fit=crop',
      lastUpdated: '2024-01-12'
    },
    {
      id: 5,
      name: 'Motivational Quote Mug Set',
      sku: 'MU-QUO-005',
      category: 'Mugs',
      price: 399,
      mrp: 599,
      discount: 33,
      stock: 28,
      lowStockThreshold: 20,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=80&h=80&fit=crop',
      lastUpdated: '2024-01-11'
    },
    {
      id: 6,
      name: 'Camping LED Solar Lantern',
      sku: 'CM-LAN-006',
      category: 'Camping',
      price: 899,
      mrp: 1299,
      discount: 31,
      stock: 15,
      lowStockThreshold: 10,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=80&h=80&fit=crop',
      lastUpdated: '2024-01-10'
    }
  ]
  
  const categories = [
    { name: 'All Products', value: 'all', count: products.length },
    { name: 'T-Shirts', value: 'T-Shirts', count: products.filter(p => p.category === 'T-Shirts').length },
    { name: 'Electronics', value: 'Electronics', count: products.filter(p => p.category === 'Electronics').length },
    { name: 'Mugs', value: 'Mugs', count: products.filter(p => p.category === 'Mugs').length },
    { name: 'Antique', value: 'Antique', count: products.filter(p => p.category === 'Antique').length },
    { name: 'Camping', value: 'Camping', count: products.filter(p => p.category === 'Camping').length }
  ]
  
  // Filtered and sorted products
  $: filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })
  
  $: sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'name': return a.name.localeCompare(b.name)
      case 'price': return a.price - b.price
      case 'stock': return a.stock - b.stock
      case 'updated': return new Date(b.lastUpdated) - new Date(a.lastUpdated)
      default: return 0
    }
  })
  
  $: paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  
  $: totalPages = Math.ceil(sortedProducts.length / itemsPerPage)
  
  $: showBulkActions = selectedProducts.length > 0
  
  function toggleProductSelection(productId) {
    if (selectedProducts.includes(productId)) {
      selectedProducts = selectedProducts.filter(id => id !== productId)
    } else {
      selectedProducts = [...selectedProducts, productId]
    }
  }
  
  function selectAllProducts() {
    selectedProducts = paginatedProducts.map(p => p.id)
  }
  
  function clearSelection() {
    selectedProducts = []
  }
  
  function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
      alert(`Product ${productId} deleted successfully!`)
    }
  }
  
  function bulkDelete() {
    if (confirm(`Are you sure you want to delete ${selectedProducts.length} selected products?`)) {
      alert(`${selectedProducts.length} products deleted successfully!`)
      selectedProducts = []
    }
  }
  
  function bulkStatusUpdate(status) {
    alert(`${selectedProducts.length} products marked as ${status}!`)
    selectedProducts = []
  }
  
  function getStockStatus(product) {
    if (product.stock === 0) return { class: 'text-red-600', text: 'Out of Stock' }
    if (product.stock <= product.lowStockThreshold) return { class: 'text-orange-600', text: 'Low Stock' }
    return { class: 'text-green-600', text: 'In Stock' }
  }
</script>

<svelte:head>
  <title>Inventory Management - Admin Dashboard</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- Header -->
  <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Inventory Management</h1>
      <p class="text-gray-600 dark:text-gray-400">Manage your product inventory, stock levels, and pricing</p>
    </div>
    <div class="flex space-x-3">
      <button class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
        Export CSV
      </button>
      <a href="/admin/inventory/add" class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center space-x-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        <span>Add Product</span>
      </a>
    </div>
  </div>
  
  <!-- Filters & Search -->
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
    
    <!-- Search -->
    <div class="mb-6">
      <div class="relative max-w-md">
        <input
          type="search"
          placeholder="Search products by name or SKU..."
          bind:value={searchQuery}
          class="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        <svg class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
    
    <!-- Category Filters -->
    <div class="flex flex-wrap gap-2 mb-4">
      {#each categories as category}
        <button
          on:click={() => selectedCategory = category.value}
          class="px-3 py-2 text-sm font-medium rounded-lg transition-colors {selectedCategory === category.value ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}"
        >
          {category.name} ({category.count})
        </button>
      {/each}
    </div>
    
    <!-- Controls -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center space-x-4">
        {#if showBulkActions}
          <div class="flex items-center space-x-2">
            <span class="text-sm text-gray-600">{selectedProducts.length} selected</span>
            <button on:click={clearSelection} class="text-sm text-gray-500 hover:text-gray-700">Clear</button>
          </div>
        {:else}
          <button on:click={selectAllProducts} class="text-sm text-purple-600 hover:text-purple-800">Select All</button>
        {/if}
      </div>
      
      <div class="flex items-center space-x-4">
        <select bind:value={sortBy} class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700">
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
          <option value="stock">Sort by Stock</option>
          <option value="updated">Sort by Last Updated</option>
        </select>
      </div>
    </div>
    
    <!-- Bulk Actions -->
    {#if showBulkActions}
      <div class="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
        <div class="flex flex-wrap items-center gap-3">
          <span class="text-sm font-medium text-purple-800 dark:text-purple-200">Bulk Actions:</span>
          <button on:click={() => bulkStatusUpdate('active')} class="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700">
            Mark Active
          </button>
          <button on:click={() => bulkStatusUpdate('inactive')} class="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700">
            Mark Inactive
          </button>
          <button on:click={bulkDelete} class="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700">
            Delete Selected
          </button>
        </div>
      </div>
    {/if}
  </div>
  
  <!-- Products Table -->
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead class="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th class="w-4 px-6 py-3">
              <input type="checkbox" on:change={selectAllProducts} class="w-4 h-4 text-purple-600 rounded" />
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">SKU</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Category</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Price</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Stock</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {#each paginatedProducts as product}
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td class="px-6 py-4 whitespace-nowrap">
                <input 
                  type="checkbox" 
                  checked={selectedProducts.includes(product.id)}
                  on:change={() => toggleProductSelection(product.id)}
                  class="w-4 h-4 text-purple-600 rounded" 
                />
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <img class="h-12 w-12 rounded-lg object-cover" src={product.image} alt={product.name} />
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900 dark:text-white">{product.name}</div>
                    <div class="text-sm text-gray-500">Updated: {new Date(product.lastUpdated).toLocaleDateString()}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {product.sku}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                  {product.category}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                <div>
                  <div class="font-semibold">₹{product.price}</div>
                  <div class="text-xs text-gray-500 line-through">₹{product.mrp}</div>
                  <div class="text-xs text-green-600">{product.discount}% OFF</div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <div>
                  <div class="font-semibold text-gray-900 dark:text-white">{product.stock} units</div>
                  <div class="text-xs {getStockStatus(product).class}">
                    {getStockStatus(product).text}
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-medium rounded-full {product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}">
                  {product.status}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div class="flex items-center justify-end space-x-2">
                  <a href="/admin/inventory/{product.id}" class="text-purple-600 hover:text-purple-900">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </a>
                  <button on:click={() => deleteProduct(product.id)} class="text-red-600 hover:text-red-900">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
    
    <!-- Pagination -->
    {#if totalPages > 1}
      <div class="px-6 py-3 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
        <div class="flex items-center justify-between">
          <div class="text-sm text-gray-700 dark:text-gray-300">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedProducts.length)} of {sortedProducts.length} products
          </div>
          <div class="flex space-x-2">
            <button 
              on:click={() => currentPage = Math.max(1, currentPage - 1)}
              disabled={currentPage === 1}
              class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50"
            >
              Previous
            </button>
            
            {#each Array(totalPages) as _, i}
              {#if i + 1 === currentPage || Math.abs(i + 1 - currentPage) <= 2 || i === 0 || i === totalPages - 1}
                <button 
                  on:click={() => currentPage = i + 1}
                  class="px-3 py-1 border rounded text-sm {currentPage === i + 1 ? 'bg-purple-600 text-white border-purple-600' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'}"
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
              class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>
