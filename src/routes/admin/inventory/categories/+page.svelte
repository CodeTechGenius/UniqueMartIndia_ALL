<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let searchQuery = ''
  let selectedCategories = []
  let currentPage = 1
  let itemsPerPage = 10
  let sortBy = 'name'
  let sortDirection = 'asc'
  let showBulkActions = false
  let showAddModal = false
  let showEditModal = false
  let showDeleteModal = false
  let selectedCategory = null
  let viewMode = 'list' // 'list' or 'tree'
  
  onMount(() => {
    mounted = true
    loadCategories()
  })
  
  // Form data for add/edit
  let formData = {
    name: '',
    slug: '',
    description: '',
    parentId: null,
    image: '',
    metaTitle: '',
    metaDescription: '',
    status: 'active',
    sortOrder: 0,
    commission: 0,
    isVisible: true,
    isFeatured: false
  }
  
  // Sample categories data
  let categories = [
    {
      id: 'CAT001',
      name: 'Clothing',
      slug: 'clothing',
      description: 'All types of clothing and apparel',
      parentId: null,
      level: 0,
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&h=200&fit=crop',
      productCount: 125,
      status: 'active',
      isVisible: true,
      isFeatured: true,
      sortOrder: 1,
      commission: 5.0,
      metaTitle: 'Clothing - Shop Latest Fashion',
      metaDescription: 'Discover the latest clothing trends and fashion styles for men and women.',
      createdAt: '2024-01-01T10:00:00',
      updatedAt: '2024-01-15T15:30:00',
      revenue: 892340,
      children: [
        {
          id: 'CAT002',
          name: 'T-Shirts',
          slug: 't-shirts',
          description: 'Casual and formal t-shirts',
          parentId: 'CAT001',
          level: 1,
          image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
          productCount: 45,
          status: 'active',
          isVisible: true,
          isFeatured: false,
          sortOrder: 1,
          commission: 5.0,
          revenue: 245680,
          children: []
        },
        {
          id: 'CAT003',
          name: 'Shirts',
          slug: 'shirts',
          description: 'Formal and casual shirts',
          parentId: 'CAT001',
          level: 1,
          image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=200&fit=crop',
          productCount: 38,
          status: 'active',
          isVisible: true,
          isFeatured: true,
          sortOrder: 2,
          commission: 5.0,
          revenue: 198450,
          children: []
        },
        {
          id: 'CAT004',
          name: 'Pants',
          slug: 'pants',
          description: 'Jeans, trousers, and casual pants',
          parentId: 'CAT001',
          level: 1,
          image: 'https://images.unsplash.com/photo-1506629905061-6b757a6b4ae0?w=200&h=200&fit=crop',
          productCount: 42,
          status: 'active',
          isVisible: true,
          isFeatured: false,
          sortOrder: 3,
          commission: 5.0,
          revenue: 267890,
          children: []
        }
      ]
    },
    {
      id: 'CAT005',
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic devices and gadgets',
      parentId: null,
      level: 0,
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop',
      productCount: 89,
      status: 'active',
      isVisible: true,
      isFeatured: true,
      sortOrder: 2,
      commission: 3.0,
      metaTitle: 'Electronics - Latest Gadgets & Devices',
      metaDescription: 'Shop the latest electronics, gadgets, and smart devices.',
      createdAt: '2024-01-02T11:30:00',
      updatedAt: '2024-01-14T12:15:00',
      revenue: 756890,
      children: [
        {
          id: 'CAT006',
          name: 'Smart Watches',
          slug: 'smart-watches',
          description: 'Fitness and smart watches',
          parentId: 'CAT005',
          level: 1,
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
          productCount: 23,
          status: 'active',
          isVisible: true,
          isFeatured: true,
          sortOrder: 1,
          commission: 3.0,
          revenue: 287650,
          children: []
        },
        {
          id: 'CAT007',
          name: 'Gaming',
          slug: 'gaming',
          description: 'Gaming accessories and peripherals',
          parentId: 'CAT005',
          level: 1,
          image: 'https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=200&h=200&fit=crop',
          productCount: 34,
          status: 'active',
          isVisible: true,
          isFeatured: false,
          sortOrder: 2,
          commission: 3.0,
          revenue: 198340,
          children: []
        },
        {
          id: 'CAT008',
          name: 'Audio',
          slug: 'audio',
          description: 'Headphones, speakers, and audio equipment',
          parentId: 'CAT005',
          level: 1,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
          productCount: 32,
          status: 'active',
          isVisible: true,
          isFeatured: true,
          sortOrder: 3,
          commission: 3.0,
          revenue: 270900,
          children: []
        }
      ]
    },
    {
      id: 'CAT009',
      name: 'Home & Living',
      slug: 'home-living',
      description: 'Home decor and living essentials',
      parentId: null,
      level: 0,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop',
      productCount: 67,
      status: 'active',
      isVisible: true,
      isFeatured: false,
      sortOrder: 3,
      commission: 7.0,
      metaTitle: 'Home & Living - Decor & Essentials',
      metaDescription: 'Transform your home with our collection of decor and living essentials.',
      createdAt: '2024-01-03T09:15:00',
      updatedAt: '2024-01-13T16:45:00',
      revenue: 445670,
      children: [
        {
          id: 'CAT010',
          name: 'Mugs & Cups',
          slug: 'mugs-cups',
          description: 'Coffee mugs, tea cups, and drinkware',
          parentId: 'CAT009',
          level: 1,
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&h=200&fit=crop',
          productCount: 28,
          status: 'active',
          isVisible: true,
          isFeatured: true,
          sortOrder: 1,
          commission: 7.0,
          revenue: 156780,
          children: []
        },
        {
          id: 'CAT011',
          name: 'Kitchen Accessories',
          slug: 'kitchen-accessories',
          description: 'Kitchen tools and accessories',
          parentId: 'CAT009',
          level: 1,
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop',
          productCount: 39,
          status: 'active',
          isVisible: true,
          isFeatured: false,
          sortOrder: 2,
          commission: 7.0,
          revenue: 288890,
          children: []
        }
      ]
    },
    {
      id: 'CAT012',
      name: 'Sports & Fitness',
      slug: 'sports-fitness',
      description: 'Sports equipment and fitness accessories',
      parentId: null,
      level: 0,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop',
      productCount: 45,
      status: 'active',
      isVisible: true,
      isFeatured: true,
      sortOrder: 4,
      commission: 4.0,
      metaTitle: 'Sports & Fitness - Equipment & Gear',
      metaDescription: 'Get fit with our range of sports equipment and fitness accessories.',
      createdAt: '2024-01-04T14:20:00',
      updatedAt: '2024-01-12T11:30:00',
      revenue: 234560,
      children: [
        {
          id: 'CAT013',
          name: 'Yoga',
          slug: 'yoga',
          description: 'Yoga mats, blocks, and accessories',
          parentId: 'CAT012',
          level: 1,
          image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=200&fit=crop',
          productCount: 18,
          status: 'active',
          isVisible: true,
          isFeatured: true,
          sortOrder: 1,
          commission: 4.0,
          revenue: 89430,
          children: []
        },
        {
          id: 'CAT014',
          name: 'Camping',
          slug: 'camping',
          description: 'Camping gear and outdoor equipment',
          parentId: 'CAT012',
          level: 1,
          image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=200&h=200&fit=crop',
          productCount: 27,
          status: 'active',
          isVisible: true,
          isFeatured: false,
          sortOrder: 2,
          commission: 4.0,
          revenue: 145130,
          children: []
        }
      ]
    },
    {
      id: 'CAT015',
      name: 'Books',
      slug: 'books',
      description: 'Books and educational materials',
      parentId: null,
      level: 0,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      productCount: 15,
      status: 'draft',
      isVisible: false,
      isFeatured: false,
      sortOrder: 5,
      commission: 10.0,
      metaTitle: 'Books - Educational & Entertainment',
      metaDescription: 'Explore our collection of educational and entertainment books.',
      createdAt: '2024-01-05T16:45:00',
      updatedAt: '2024-01-10T09:20:00',
      revenue: 67890,
      children: []
    }
  ]
  
  $: isMobile = innerWidth < 768
  
  // Flatten categories for list view
  $: flatCategories = flattenCategories(categories)
  
  // Filter and sort categories
  $: filteredCategories = flatCategories.filter(category => 
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.slug.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  $: sortedCategories = [...filteredCategories].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'name':
        aVal = a.name.toLowerCase()
        bVal = b.name.toLowerCase()
        break
      case 'products':
        aVal = a.productCount
        bVal = b.productCount
        break
      case 'revenue':
        aVal = a.revenue || 0
        bVal = b.revenue || 0
        break
      case 'created':
        aVal = new Date(a.createdAt)
        bVal = new Date(b.createdAt)
        break
      case 'status':
        aVal = a.status
        bVal = b.status
        break
      default:
        return 0
    }
    
    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1
    } else {
      return aVal < bVal ? 1 : -1
    }
  })
  
  $: paginatedCategories = sortedCategories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  
  $: totalPages = Math.ceil(sortedCategories.length / itemsPerPage)
  $: showBulkActions = selectedCategories.length > 0
  
  function flattenCategories(categories, result = []) {
    for (let category of categories) {
      result.push(category)
      if (category.children && category.children.length > 0) {
        flattenCategories(category.children, result)
      }
    }
    return result
  }
  
  function loadCategories() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
    }, 1000)
  }
  
  function toggleCategorySelection(categoryId) {
    if (selectedCategories.includes(categoryId)) {
      selectedCategories = selectedCategories.filter(id => id !== categoryId)
    } else {
      selectedCategories = [...selectedCategories, categoryId]
    }
  }
  
  function selectAllCategories() {
    if (selectedCategories.length === paginatedCategories.length) {
      selectedCategories = []
    } else {
      selectedCategories = paginatedCategories.map(category => category.id)
    }
  }
  
  function clearSelection() {
    selectedCategories = []
  }
  
  function openAddModal() {
    formData = {
      name: '',
      slug: '',
      description: '',
      parentId: null,
      image: '',
      metaTitle: '',
      metaDescription: '',
      status: 'active',
      sortOrder: 0,
      commission: 0,
      isVisible: true,
      isFeatured: false
    }
    showAddModal = true
  }
  
  function openEditModal(category) {
    selectedCategory = category
    formData = {
      name: category.name,
      slug: category.slug,
      description: category.description,
      parentId: category.parentId,
      image: category.image,
      metaTitle: category.metaTitle || '',
      metaDescription: category.metaDescription || '',
      status: category.status,
      sortOrder: category.sortOrder,
      commission: category.commission,
      isVisible: category.isVisible,
      isFeatured: category.isFeatured
    }
    showEditModal = true
  }
  
  function openDeleteModal(category) {
    selectedCategory = category
    showDeleteModal = true
  }
  
  function closeModals() {
    showAddModal = false
    showEditModal = false
    showDeleteModal = false
    selectedCategory = null
  }
  
  function generateSlug() {
    if (formData.name) {
      formData.slug = formData.name
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim('-')
    }
  }
  
  function saveCategory() {
    if (!formData.name) {
      alert('Category name is required')
      return
    }
    
    if (!formData.slug) {
      generateSlug()
    }
    
    isLoading = true
    setTimeout(() => {
      if (showEditModal) {
        alert(`Category "${formData.name}" updated successfully!`)
      } else {
        alert(`Category "${formData.name}" created successfully!`)
      }
      closeModals()
      isLoading = false
      loadCategories()
    }, 1000)
  }
  
  function deleteCategory() {
    if (selectedCategory) {
      isLoading = true
      setTimeout(() => {
        alert(`Category "${selectedCategory.name}" deleted successfully!`)
        closeModals()
        isLoading = false
        loadCategories()
      }, 1000)
    }
  }
  
  function bulkDelete() {
    if (confirm(`Delete ${selectedCategories.length} selected categories? This action cannot be undone.`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedCategories.length} categories deleted successfully!`)
        selectedCategories = []
        isLoading = false
        loadCategories()
      }, 1500)
    }
  }
  
  function bulkStatusUpdate(newStatus) {
    if (confirm(`Update ${selectedCategories.length} selected categories to "${newStatus}" status?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedCategories.length} categories updated to "${newStatus}" status!`)
        selectedCategories = []
        isLoading = false
        loadCategories()
      }, 1500)
    }
  }
  
  function exportCategories() {
    alert('Exporting categories to CSV...')
  }
  
  function importCategories() {
    alert('Opening category import wizard...')
  }
  
  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }
  
  function formatNumber(num) {
    return new Intl.NumberFormat('en-IN').format(num)
  }
  
  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }
  
  function getStatusColor(status) {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'draft': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'inactive': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getCategoryLevel(level) {
    return '—'.repeat(level)
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Categories - Unique Mart India Admin</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- PAGE HEADER -->
  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <div class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
        <a href="/admin" class="hover:text-purple-600">Dashboard</a>
        <span>→</span>
        <a href="/admin/inventory" class="hover:text-purple-600">Inventory</a>
        <span>→</span>
        <span class="text-gray-900 dark:text-white font-medium">Categories</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">🏷️</span>
        Product Categories
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {filteredCategories.length} categories • {flatCategories.reduce((sum, cat) => sum + cat.productCount, 0)} total products
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      <button 
        on:click={importCategories}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
        Import
      </button>
      
      <button 
        on:click={exportCategories}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      
      <button 
        on:click={openAddModal}
        class="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Add Category
      </button>
    </div>
  </div>
  
  <!-- CATEGORY STATS -->
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Total Categories</h3>
          <p class="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">{flatCategories.length}</p>
        </div>
        <div class="text-4xl">🏷️</div>
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Active Categories</h3>
          <p class="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{flatCategories.filter(c => c.status === 'active').length}</p>
        </div>
        <div class="text-4xl">✅</div>
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Featured Categories</h3>
          <p class="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">{flatCategories.filter(c => c.isFeatured).length}</p>
        </div>
        <div class="text-4xl">⭐</div>
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Total Revenue</h3>
          <p class="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
            {formatCurrency(flatCategories.reduce((sum, cat) => sum + (cat.revenue || 0), 0))}
          </p>
        </div>
        <div class="text-4xl">💰</div>
      </div>
    </div>
  </div>
  
  <!-- FILTERS AND SEARCH -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
    
    <!-- Search Bar and View Toggle -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div class="flex items-center space-x-4">
        <div class="relative">
          <input
            type="search"
            placeholder="Search categories..."
            bind:value={searchQuery}
            class="pl-12 pr-4 py-3 w-80 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all"
          />
          <svg class="absolute left-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        
        <div class="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
          <button 
            on:click={() => viewMode = 'list'}
            class="px-3 py-2 text-sm rounded {viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-purple-600 shadow-sm' : 'text-gray-600 dark:text-gray-400'}"
          >
            📋 List
          </button>
          <button 
            on:click={() => viewMode = 'tree'}
            class="px-3 py-2 text-sm rounded {viewMode === 'tree' ? 'bg-white dark:bg-gray-600 text-purple-600 shadow-sm' : 'text-gray-600 dark:text-gray-400'}"
          >
            🌳 Tree
          </button>
        </div>
      </div>
      
      <div class="flex items-center space-x-4">
        {#if showBulkActions}
          <div class="flex items-center space-x-2 text-sm">
            <span class="text-gray-600 dark:text-gray-400">{selectedCategories.length} selected</span>
            <button on:click={clearSelection} class="text-purple-600 hover:text-purple-800 font-medium">Clear</button>
          </div>
        {:else}
          <button on:click={selectAllCategories} class="text-sm text-purple-600 hover:text-purple-800 font-medium">
            Select All ({paginatedCategories.length})
          </button>
        {/if}
        
        <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          <option value="name">Sort by Name</option>
          <option value="products">Sort by Product Count</option>
          <option value="revenue">Sort by Revenue</option>
          <option value="created">Sort by Created Date</option>
          <option value="status">Sort by Status</option>
        </select>
        
        <button 
          on:click={() => sortDirection = sortDirection === 'asc' ? 'desc' : 'asc'}
          class="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <svg class="w-4 h-4 text-gray-600 dark:text-gray-400 {sortDirection === 'desc' ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l5-5 5 5" />
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Bulk Actions -->
    {#if showBulkActions}
      <div class="mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
        <div class="flex flex-wrap items-center gap-3">
          <span class="text-sm font-medium text-purple-800 dark:text-purple-200">Bulk Actions:</span>
          <button 
            on:click={() => bulkStatusUpdate('active')}
            class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
          >
            Set Active
          </button>
          <button 
            on:click={() => bulkStatusUpdate('draft')}
            class="px-3 py-1 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition-colors"
          >
            Set Draft
          </button>
          <button 
            on:click={() => bulkStatusUpdate('inactive')}
            class="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
          >
            Set Inactive
          </button>
          <button 
            on:click={bulkDelete}
            class="px-3 py-1 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
          >
            Delete Selected
          </button>
        </div>
      </div>
    {/if}
  </div>
  
  <!-- CATEGORIES TABLE -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
    {#if isLoading}
      <!-- Loading State -->
      <div class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span class="ml-3 text-gray-600 dark:text-gray-400">Loading categories...</span>
      </div>
    {:else if paginatedCategories.length === 0}
      <!-- Empty State -->
      <div class="flex flex-col items-center justify-center py-12">
        <div class="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
          <span class="text-4xl">🏷️</span>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Categories Found</h3>
        <p class="text-gray-600 dark:text-gray-400 text-center mb-4">
          {searchQuery ? 'No categories match your search criteria.' : 'Start by creating your first category.'}
        </p>
        {#if !searchQuery}
          <button 
            on:click={openAddModal}
            class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Add First Category
          </button>
        {/if}
      </div>
    {:else}
      
      <!-- Desktop Table View -->
      <div class="hidden lg:block overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead class="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th class="w-4 px-6 py-3">
                <input 
                  type="checkbox" 
                  checked={selectedCategories.length === paginatedCategories.length && paginatedCategories.length > 0}
                  on:change={selectAllCategories}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" 
                />
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Category</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Products</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Revenue</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Commission</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Created</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {#each paginatedCategories as category, i}
              <tr class="hover:bg-gray-50 dark:hover:bg-gray-700" style="animation-delay: {i * 50}ms">
                <td class="px-6 py-4">
                  <input 
                    type="checkbox" 
                    checked={selectedCategories.includes(category.id)}
                    on:change={() => toggleCategorySelection(category.id)}
                    class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" 
                  />
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center space-x-4">
                    <div class="flex-shrink-0">
                      {#if category.image}
                        <img src={category.image} alt={category.name} class="w-12 h-12 rounded-lg object-cover" />
                      {:else}
                        <div class="w-12 h-12 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
                          <span class="text-gray-500">🏷️</span>
                        </div>
                      {/if}
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center space-x-2">
                        <span class="text-gray-400 text-sm">{getCategoryLevel(category.level)}</span>
                        <h3 class="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                        {#if category.isFeatured}
                          <span class="inline-flex px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">
                            ⭐ Featured
                          </span>
                        {/if}
                      </div>
                      <p class="text-sm text-gray-600 dark:text-gray-400 truncate">{category.description}</p>
                      <p class="text-xs text-gray-500">/{category.slug}</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span class="font-semibold text-gray-900 dark:text-white">{formatNumber(category.productCount)}</span>
                </td>
                <td class="px-6 py-4">
                  <span class="font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(category.revenue || 0)}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <span class="text-gray-900 dark:text-white">{category.commission}%</span>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex px-2 py-1 text-xs font-medium rounded-full {getStatusColor(category.status)}">
                    {category.status}
                  </span>
                  <div class="flex items-center space-x-1 mt-1">
                    {#if category.isVisible}
                      <span class="text-xs text-green-600 dark:text-green-400">👁️ Visible</span>
                    {:else}
                      <span class="text-xs text-gray-500">👁️‍🗨️ Hidden</span>
                    {/if}
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span class="text-sm text-gray-900 dark:text-white">{formatDate(category.createdAt)}</span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex items-center justify-end space-x-2">
                    <button 
                      on:click={() => openEditModal(category)}
                      class="text-purple-600 hover:text-purple-900 dark:hover:text-purple-400 p-1" 
                      title="Edit Category"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    
                    <button 
                      on:click={() => openDeleteModal(category)}
                      class="text-red-600 hover:text-red-900 dark:hover:text-red-400 p-1" 
                      title="Delete Category"
                    >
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
      
      <!-- Mobile Card View -->
      <div class="lg:hidden">
        <div class="p-4 space-y-4">
          {#each paginatedCategories as category}
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 border border-gray-200 dark:border-gray-600">
              <div class="flex items-start justify-between mb-3">
                <div class="flex items-center space-x-3">
                  <input 
                    type="checkbox" 
                    checked={selectedCategories.includes(category.id)}
                    on:change={() => toggleCategorySelection(category.id)}
                    class="w-4 h-4 text-purple-600 rounded" 
                  />
                  {#if category.image}
                    <img src={category.image} alt={category.name} class="w-12 h-12 rounded-lg object-cover" />
                  {:else}
                    <div class="w-12 h-12 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
                      <span class="text-gray-500">🏷️</span>
                    </div>
                  {/if}
                  <div>
                    <div class="flex items-center space-x-2">
                      <span class="text-gray-400 text-sm">{getCategoryLevel(category.level)}</span>
                      <h3 class="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                    </div>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
                  </div>
                </div>
                <span class="inline-flex px-2 py-1 text-xs font-medium rounded-full {getStatusColor(category.status)}">
                  {category.status}
                </span>
              </div>
              
              <div class="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <span class="text-xs text-gray-500 dark:text-gray-400">Products</span>
                  <p class="font-semibold text-gray-900 dark:text-white">{formatNumber(category.productCount)}</p>
                </div>
                <div>
                  <span class="text-xs text-gray-500 dark:text-gray-400">Revenue</span>
                  <p class="font-semibold text-gray-900 dark:text-white">{formatCurrency(category.revenue || 0)}</p>
                </div>
                <div>
                  <span class="text-xs text-gray-500 dark:text-gray-400">Commission</span>
                  <p class="font-semibold text-gray-900 dark:text-white">{category.commission}%</p>
                </div>
                <div>
                  <span class="text-xs text-gray-500 dark:text-gray-400">Created</span>
                  <p class="font-semibold text-gray-900 dark:text-white">{formatDate(category.createdAt)}</p>
                </div>
              </div>
              
              <div class="flex items-center justify-between">
                <div class="flex space-x-2">
                  {#if category.isFeatured}
                    <span class="inline-flex px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">
                      ⭐ Featured
                    </span>
                  {/if}
                  {#if category.isVisible}
                    <span class="text-xs text-green-600 dark:text-green-400">👁️ Visible</span>
                  {:else}
                    <span class="text-xs text-gray-500">👁️‍🗨️ Hidden</span>
                  {/if}
                </div>
                
                <div class="flex space-x-2">
                  <button 
                    on:click={() => openEditModal(category)}
                    class="p-2 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button 
                    on:click={() => openDeleteModal(category)}
                    class="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>
    {/if}
    
    <!-- PAGINATION -->
    {#if totalPages > 1}
      <div class="px-6 py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div class="text-sm text-gray-700 dark:text-gray-300">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedCategories.length)} of {sortedCategories.length} categories
          </div>
          
          <div class="flex items-center space-x-2">
            <button 
              on:click={() => currentPage = Math.max(1, currentPage - 1)}
              disabled={currentPage === 1}
              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm hover:bg-white dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            
            {#each Array(Math.min(5, totalPages)) as _, i}
              {@const pageNum = i + 1}
              <button 
                on:click={() => currentPage = pageNum}
                class="px-3 py-2 border rounded-lg text-sm transition-colors {currentPage === pageNum ? 'bg-purple-600 text-white border-purple-600' : 'border-gray-300 dark:border-gray-600 hover:bg-white dark:hover:bg-gray-600'}"
              >
                {pageNum}
              </button>
            {/each}
            
            <button 
              on:click={() => currentPage = Math.min(totalPages, currentPage + 1)}
              disabled={currentPage === totalPages}
              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm hover:bg-white dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>

<!-- ADD/EDIT CATEGORY MODAL -->
{#if showAddModal || showEditModal}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
            {showEditModal ? 'Edit Category' : 'Add New Category'}
          </h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form on:submit|preventDefault={saveCategory} class="space-y-6">
          <!-- Basic Information -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category Name *
              </label>
              <input
                type="text"
                bind:value={formData.name}
                on:input={generateSlug}
                placeholder="Enter category name"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Slug
              </label>
              <input
                type="text"
                bind:value={formData.slug}
                placeholder="category-url-slug"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description
            </label>
            <textarea
              bind:value={formData.description}
              placeholder="Category description"
              rows="3"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
            ></textarea>
          </div>
          
          <!-- Parent Category and Settings -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Parent Category
              </label>
              <select
                bind:value={formData.parentId}
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value={null}>No Parent (Root Category)</option>
                {#each flatCategories.filter(c => c.level === 0) as category}
                  <option value={category.id}>{category.name}</option>
                {/each}
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status
              </label>
              <select
                bind:value={formData.status}
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Commission (%)
              </label>
              <input
                type="number"
                bind:value={formData.commission}
                min="0"
                max="100"
                step="0.1"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <!-- Checkboxes -->
          <div class="flex items-center space-x-6">
            <label class="flex items-center">
              <input
                type="checkbox"
                bind:checked={formData.isVisible}
                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
              />
              <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Visible on website</span>
            </label>
            
            <label class="flex items-center">
              <input
                type="checkbox"
                bind:checked={formData.isFeatured}
                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
              />
              <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Featured category</span>
            </label>
          </div>
          
          <!-- SEO Settings -->
          <div class="border-t border-gray-200 dark:border-gray-600 pt-6">
            <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">SEO Settings</h4>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Meta Title
                </label>
                <input
                  type="text"
                  bind:value={formData.metaTitle}
                  maxlength="60"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <p class="text-xs text-gray-500 mt-1">{formData.metaTitle.length}/60 characters</p>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sort Order
                </label>
                <input
                  type="number"
                  bind:value={formData.sortOrder}
                  min="0"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
            
            <div class="mt-4">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Meta Description
              </label>
              <textarea
                bind:value={formData.metaDescription}
                maxlength="160"
                rows="3"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
              ></textarea>
              <p class="text-xs text-gray-500 mt-1">{formData.metaDescription.length}/160 characters</p>
            </div>
          </div>
          
          <!-- Form Actions -->
          <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600">
            <button 
              type="button"
              on:click={closeModals}
              class="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isLoading}
              class="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Saving...' : (showEditModal ? 'Update Category' : 'Create Category')}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
{/if}

<!-- DELETE CONFIRMATION MODAL -->
{#if showDeleteModal && selectedCategory}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
      <div class="p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Delete Category</h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="mb-6">
          <div class="flex items-center space-x-3 mb-4">
            <div class="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h4 class="font-semibold text-gray-900 dark:text-white">Are you sure?</h4>
              <p class="text-sm text-gray-600 dark:text-gray-400">This action cannot be undone.</p>
            </div>
          </div>
          
          <p class="text-gray-700 dark:text-gray-300">
            You're about to delete the category "<strong>{selectedCategory.name}</strong>".
            {#if selectedCategory.productCount > 0}
              <br><span class="text-red-600 dark:text-red-400">Warning: This category contains {selectedCategory.productCount} products.</span>
            {/if}
          </p>
        </div>
        
        <div class="flex justify-end space-x-4">
          <button 
            on:click={closeModals}
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button 
            on:click={deleteCategory}
            disabled={isLoading}
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Deleting...' : 'Delete Category'}
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  [style*="animation-delay"] {
    animation: fadeInUp 0.6s ease-out forwards;
    opacity: 0;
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
  
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
</style>
