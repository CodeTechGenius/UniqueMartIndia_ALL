<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let searchQuery = ''
  let selectedOrders = []
  let currentPage = 1
  let itemsPerPage = 10
  let sortBy = 'date'
  let sortDirection = 'desc'
  let showBulkActions = false
  let isLoading = false
  let mounted = false
  let showShippingModal = false
  let selectedOrderForShipping = null
  
  onMount(() => {
    mounted = true
    loadProcessingOrders()
  })
  
  // Sample processing orders data
  const processingOrders = [
    {
      id: 'UM2024003',
      customer: {
        name: 'Amit Patel',
        email: 'amit@example.com',
        phone: '+91 98765 43212',
        address: '123 MG Road, Ahmedabad, Gujarat - 380001'
      },
      products: [
        { name: 'Camping LED Lantern', quantity: 3, price: 899, image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=60&h=60&fit=crop', sku: 'CLL-001' },
        { name: 'Outdoor Backpack', quantity: 1, price: 1299, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=60&h=60&fit=crop', sku: 'OBP-002' }
      ],
      totalAmount: 3996,
      orderDate: '2024-01-14T16:45:00',
      processingStarted: '2024-01-15T09:00:00',
      estimatedShipping: '2024-01-17T12:00:00',
      paymentMethod: 'Net Banking',
      paymentStatus: 'paid',
      priority: 'high',
      processingStage: 'packaging',
      assignedTo: 'Rahul Sharma',
      trackingNumber: null,
      shippingMethod: 'Express',
      notes: 'Bulk order for camping trip - Handle with care'
    },
    {
      id: 'UM2024006',
      customer: {
        name: 'Kavya Reddy',
        email: 'kavya@example.com',
        phone: '+91 98765 43216',
        address: '456 Jubilee Hills, Hyderabad, Telangana - 500033'
      },
      products: [
        { name: 'Smart Fitness Watch Pro', quantity: 1, price: 2499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&h=60&fit=crop', sku: 'SFW-003' },
        { name: 'Wireless Earbuds', quantity: 1, price: 1299, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=60&h=60&fit=crop', sku: 'WEB-004' }
      ],
      totalAmount: 3798,
      orderDate: '2024-01-13T14:20:00',
      processingStarted: '2024-01-14T10:30:00',
      estimatedShipping: '2024-01-16T15:00:00',
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      priority: 'medium',
      processingStage: 'quality_check',
      assignedTo: 'Priya Singh',
      trackingNumber: null,
      shippingMethod: 'Standard',
      notes: 'Customer requested gift wrapping'
    },
    {
      id: 'UM2024009',
      customer: {
        name: 'Rohit Mehta',
        email: 'rohit@example.com',
        phone: '+91 98765 43217',
        address: '789 Park Street, Kolkata, West Bengal - 700016'
      },
      products: [
        { name: 'Gaming Mechanical Keyboard', quantity: 1, price: 2999, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=60&h=60&fit=crop', sku: 'GMK-005' },
        { name: 'Gaming Mouse RGB', quantity: 1, price: 999, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=60&h=60&fit=crop', sku: 'GMR-006' }
      ],
      totalAmount: 3998,
      orderDate: '2024-01-12T11:15:00',
      processingStarted: '2024-01-13T08:45:00',
      estimatedShipping: '2024-01-15T16:30:00',
      paymentMethod: 'UPI',
      paymentStatus: 'paid',
      priority: 'high',
      processingStage: 'ready_to_ship',
      assignedTo: 'Ankit Kumar',
      trackingNumber: null,
      shippingMethod: 'Express',
      notes: 'Gaming setup - Test all items before shipping'
    },
    {
      id: 'UM2024011',
      customer: {
        name: 'Neha Agarwal',
        email: 'neha@example.com',
        phone: '+91 98765 43218',
        address: '321 Sector 18, Noida, Uttar Pradesh - 201301'
      },
      products: [
        { name: 'Yoga Mat Premium', quantity: 2, price: 799, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=60&h=60&fit=crop', sku: 'YMP-007' },
        { name: 'Resistance Bands Set', quantity: 1, price: 499, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=60&h=60&fit=crop', sku: 'RBS-008' }
      ],
      totalAmount: 2097,
      orderDate: '2024-01-11T16:30:00',
      processingStarted: '2024-01-12T09:15:00',
      estimatedShipping: '2024-01-14T11:00:00',
      paymentMethod: 'Wallet',
      paymentStatus: 'paid',
      priority: 'low',
      processingStage: 'inventory_check',
      assignedTo: 'Sonal Jain',
      trackingNumber: null,
      shippingMethod: 'Standard',
      notes: 'Fitness equipment - Check for damages'
    },
    {
      id: 'UM2024013',
      customer: {
        name: 'Vikram Singh',
        email: 'vikram@example.com',
        phone: '+91 98765 43219',
        address: '654 Civil Lines, Jaipur, Rajasthan - 302006'
      },
      products: [
        { name: 'Vintage Map Journal', quantity: 3, price: 499, image: 'https://images.unsplash.com/photo-1516569422415-cb802348bb43?w=60&h=60&fit=crop', sku: 'VMJ-009' },
        { name: 'Fountain Pen Set', quantity: 1, price: 899, image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccc?w=60&h=60&fit=crop', sku: 'FPS-010' }
      ],
      totalAmount: 2396,
      orderDate: '2024-01-10T13:45:00',
      processingStarted: '2024-01-11T10:20:00',
      estimatedShipping: '2024-01-13T14:30:00',
      paymentMethod: 'COD',
      paymentStatus: 'pending',
      priority: 'medium',
      processingStage: 'packaging',
      assignedTo: 'Rajesh Kumar',
      trackingNumber: null,
      shippingMethod: 'Standard',
      notes: 'COD order - Verify payment on delivery'
    }
  ]
  
  // Processing stages
  const processingStages = [
    { value: 'inventory_check', label: 'Inventory Check', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' },
    { value: 'quality_check', label: 'Quality Check', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
    { value: 'packaging', label: 'Packaging', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' },
    { value: 'ready_to_ship', label: 'Ready to Ship', color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' }
  ]
  
  // Team members
  const teamMembers = [
    'Rahul Sharma',
    'Priya Singh', 
    'Ankit Kumar',
    'Sonal Jain',
    'Rajesh Kumar'
  ]
  
  // Shipping methods
  const shippingMethods = [
    { value: 'standard', label: 'Standard (3-5 days)', cost: 50 },
    { value: 'express', label: 'Express (1-2 days)', cost: 100 },
    { value: 'overnight', label: 'Overnight', cost: 200 }
  ]
  
  $: isMobile = innerWidth < 768
  $: filteredOrders = processingOrders.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.assignedTo.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  $: sortedOrders = [...filteredOrders].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'date':
        aVal = new Date(a.processingStarted)
        bVal = new Date(b.processingStarted)
        break
      case 'amount':
        aVal = a.totalAmount
        bVal = b.totalAmount
        break
      case 'customer':
        aVal = a.customer.name.toLowerCase()
        bVal = b.customer.name.toLowerCase()
        break
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        aVal = priorityOrder[a.priority]
        bVal = priorityOrder[b.priority]
        break
      case 'stage':
        const stageOrder = { inventory_check: 1, quality_check: 2, packaging: 3, ready_to_ship: 4 }
        aVal = stageOrder[a.processingStage]
        bVal = stageOrder[b.processingStage]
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
  
  $: paginatedOrders = sortedOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  
  $: totalPages = Math.ceil(sortedOrders.length / itemsPerPage)
  $: showBulkActions = selectedOrders.length > 0
  
  function loadProcessingOrders() {
    isLoading = true
    // Simulate API call
    setTimeout(() => {
      isLoading = false
    }, 1000)
  }
  
  function toggleOrderSelection(orderId) {
    if (selectedOrders.includes(orderId)) {
      selectedOrders = selectedOrders.filter(id => id !== orderId)
    } else {
      selectedOrders = [...selectedOrders, orderId]
    }
  }
  
  function selectAllOrders() {
    if (selectedOrders.length === paginatedOrders.length) {
      selectedOrders = []
    } else {
      selectedOrders = paginatedOrders.map(order => order.id)
    }
  }
  
  function clearSelection() {
    selectedOrders = []
  }
  
  function updateProcessingStage(orderId, newStage) {
    if (confirm(`Update order ${orderId} to "${newStage}" stage?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`Order ${orderId} moved to "${newStage}" stage!`)
        isLoading = false
        loadProcessingOrders()
      }, 1000)
    }
  }
  
  function assignOrder(orderId, member) {
    if (confirm(`Assign order ${orderId} to ${member}?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`Order ${orderId} assigned to ${member}!`)
        isLoading = false
        loadProcessingOrders()
      }, 1000)
    }
  }
  
  function markAsShipped(order) {
    selectedOrderForShipping = order
    showShippingModal = true
  }
  
  function confirmShipping() {
    if (selectedOrderForShipping) {
      const trackingNumber = document.getElementById('trackingNumber').value
      if (!trackingNumber) {
        alert('Please enter tracking number')
        return
      }
      
      isLoading = true
      setTimeout(() => {
        alert(`Order ${selectedOrderForShipping.id} marked as shipped with tracking: ${trackingNumber}`)
        showShippingModal = false
        selectedOrderForShipping = null
        isLoading = false
        loadProcessingOrders()
      }, 1000)
    }
  }
  
  function bulkUpdateStage(newStage) {
    if (confirm(`Update ${selectedOrders.length} selected orders to "${newStage}" stage?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedOrders.length} orders moved to "${newStage}" stage!`)
        selectedOrders = []
        isLoading = false
        loadProcessingOrders()
      }, 1500)
    }
  }
  
  function exportOrders() {
    alert('Exporting processing orders to CSV...')
  }
  
  function getPriorityColor(priority) {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getPaymentStatusColor(status) {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getStageColor(stage) {
    const stageInfo = processingStages.find(s => s.value === stage)
    return stageInfo ? stageInfo.color : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
  }
  
  function getStageLabel(stage) {
    const stageInfo = processingStages.find(s => s.value === stage)
    return stageInfo ? stageInfo.label : stage
  }
  
  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  function getProcessingDuration(startDate) {
    const start = new Date(startDate)
    const now = new Date()
    const diffHours = Math.floor((now - start) / (1000 * 60 * 60))
    
    if (diffHours < 24) {
      return `${diffHours}h ago`
    } else {
      const diffDays = Math.floor(diffHours / 24)
      return `${diffDays}d ago`
    }
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Processing Orders - Unique Mart India Admin</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- PAGE HEADER -->
  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <div class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
        <a href="/admin" class="hover:text-purple-600">Dashboard</a>
        <span>→</span>
        <a href="/admin/orders" class="hover:text-purple-600">Orders</a>
        <span>→</span>
        <span class="text-gray-900 dark:text-white font-medium">Processing Orders</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">⚙️</span>
        Processing Orders
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {filteredOrders.length} orders currently being processed
      </p>
    </div>
    
    <div class="flex gap-3">
      <button 
        on:click={exportOrders}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      <button 
        on:click={() => loadProcessingOrders()}
        class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all shadow-lg"
        disabled={isLoading}
      >
        <svg class="w-4 h-4 inline mr-2 {isLoading ? 'animate-spin' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        {isLoading ? 'Refreshing...' : 'Refresh'}
      </button>
    </div>
  </div>
  
  <!-- PROCESSING STAGE OVERVIEW -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {#each processingStages as stage, i}
      {@const stageCount = processingOrders.filter(order => order.processingStage === stage.value).length}
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4" style="animation-delay: {i * 100}ms">
        <div class="flex items-center justify-between mb-2">
          <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {stage.color}">
            {stage.label}
          </span>
          <span class="text-2xl font-bold text-gray-900 dark:text-white">{stageCount}</span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div class="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full" style="width: {stageCount > 0 ? (stageCount / processingOrders.length) * 100 : 0}%"></div>
        </div>
      </div>
    {/each}
  </div>
  
  <!-- FILTERS AND SEARCH -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
    
    <!-- Search Bar -->
    <div class="mb-6">
      <div class="relative max-w-md">
        <input
          type="search"
          placeholder="Search orders by ID, customer, or assigned member..."
          bind:value={searchQuery}
          class="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all"
        />
        <svg class="absolute left-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
    
    <!-- Controls -->
    <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div class="flex items-center space-x-4">
        {#if showBulkActions}
          <div class="flex items-center space-x-2 text-sm">
            <span class="text-gray-600 dark:text-gray-400">{selectedOrders.length} selected</span>
            <button on:click={clearSelection} class="text-purple-600 hover:text-purple-800 font-medium">Clear</button>
          </div>
        {:else}
          <button on:click={selectAllOrders} class="text-sm text-purple-600 hover:text-purple-800 font-medium">
            Select All ({paginatedOrders.length})
          </button>
        {/if}
      </div>
      
      <div class="flex items-center space-x-4">
        <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          <option value="date">Sort by Processing Date</option>
          <option value="amount">Sort by Amount</option>
          <option value="customer">Sort by Customer</option>
          <option value="priority">Sort by Priority</option>
          <option value="stage">Sort by Stage</option>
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
      <div class="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
        <div class="flex flex-wrap items-center gap-3">
          <span class="text-sm font-medium text-purple-800 dark:text-purple-200">Bulk Actions:</span>
          {#each processingStages as stage}
            <button 
              on:click={() => bulkUpdateStage(stage.value)}
              class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
            >
              Move to {stage.label}
            </button>
          {/each}
        </div>
      </div>
    {/if}
  </div>
  
  <!-- ORDERS TABLE -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
    {#if isLoading}
      <!-- Loading State -->
      <div class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span class="ml-3 text-gray-600 dark:text-gray-400">Loading orders...</span>
      </div>
    {:else if paginatedOrders.length === 0}
      <!-- Empty State -->
      <div class="flex flex-col items-center justify-center py-12">
        <div class="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
          <span class="text-4xl">⚙️</span>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Processing Orders</h3>
        <p class="text-gray-600 dark:text-gray-400 text-center">
          {searchQuery ? 'No orders match your search criteria.' : 'No orders are currently being processed.'}
        </p>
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
                  checked={selectedOrders.length === paginatedOrders.length && paginatedOrders.length > 0}
                  on:change={selectAllOrders}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" 
                />
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Order Details</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Customer</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Products</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Stage</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Assigned To</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {#each paginatedOrders as order}
              <tr class="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td class="px-6 py-4">
                  <input 
                    type="checkbox" 
                    checked={selectedOrders.includes(order.id)}
                    on:change={() => toggleOrderSelection(order.id)}
                    class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" 
                  />
                </td>
                <td class="px-6 py-4">
                  <div>
                    <div class="text-sm font-medium text-gray-900 dark:text-white">#{order.id}</div>
                    <div class="text-sm text-gray-500 dark:text-gray-400">{formatDate(order.orderDate)}</div>
                    <div class="text-xs text-gray-400">Processing: {getProcessingDuration(order.processingStarted)}</div>
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPriorityColor(order.priority)}">
                      {order.priority}
                    </span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div>
                    <div class="text-sm font-medium text-gray-900 dark:text-white">{order.customer.name}</div>
                    <div class="text-sm text-gray-500 dark:text-gray-400">{order.customer.email}</div>
                    <div class="text-xs text-gray-400">{order.customer.phone}</div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="space-y-1">
                    {#each order.products.slice(0, 2) as product}
                      <div class="flex items-center space-x-2">
                        <img src={product.image} alt={product.name} class="w-8 h-8 rounded object-cover" />
                        <div class="text-sm">
                          <span class="font-medium text-gray-900 dark:text-white">{product.quantity}x</span>
                          <span class="text-gray-600 dark:text-gray-400">{product.name}</span>
                        </div>
                      </div>
                    {/each}
                    {#if order.products.length > 2}
                      <div class="text-xs text-gray-500">+{order.products.length - 2} more items</div>
                    {/if}
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStageColor(order.processingStage)}">
                    {getStageLabel(order.processingStage)}
                  </span>
                  <div class="text-xs text-gray-500 mt-1">
                    Est. Ship: {formatDate(order.estimatedShipping)}
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center space-x-2">
                    <div class="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {order.assignedTo.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div class="text-sm font-medium text-gray-900 dark:text-white">{order.assignedTo}</div>
                      <div class="text-xs text-gray-500">{order.shippingMethod}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm font-semibold text-gray-900 dark:text-white">₹{order.totalAmount.toLocaleString()}</div>
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPaymentStatusColor(order.paymentStatus)}">
                    {order.paymentStatus}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex items-center justify-end space-x-2">
                    <select 
                      class="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
                      on:change={(e) => e.target.value && updateProcessingStage(order.id, e.target.value)}
                    >
                      <option value="">Change Stage</option>
                      {#each processingStages as stage}
                        <option value={stage.value}>{stage.label}</option>
                      {/each}
                    </select>
                    
                    {#if order.processingStage === 'ready_to_ship'}
                      <button 
                        on:click={() => markAsShipped(order)}
                        class="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
                      >
                        Ship Now
                      </button>
                    {/if}
                    
                    <button class="text-purple-600 hover:text-purple-900 p-1" title="View Details">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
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
          {#each paginatedOrders as order}
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 border border-gray-200 dark:border-gray-600">
              <div class="flex items-start justify-between mb-3">
                <div class="flex items-center space-x-3">
                  <input 
                    type="checkbox" 
                    checked={selectedOrders.includes(order.id)}
                    on:change={() => toggleOrderSelection(order.id)}
                    class="w-4 h-4 text-purple-600 rounded" 
                  />
                  <div>
                    <h3 class="font-semibold text-gray-900 dark:text-white">#{order.id}</h3>
                    <p class="text-sm text-gray-500">{formatDate(order.processingStarted)}</p>
                    <p class="text-xs text-gray-400">Processing: {getProcessingDuration(order.processingStarted)}</p>
                  </div>
                </div>
                <div class="text-right">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPriorityColor(order.priority)}">
                    {order.priority}
                  </span>
                </div>
              </div>
              
              <div class="mb-3">
                <h4 class="font-medium text-gray-900 dark:text-white">{order.customer.name}</h4>
                <p class="text-sm text-gray-600 dark:text-gray-400">{order.customer.email}</p>
              </div>
              
              <div class="mb-3">
                <div class="flex flex-wrap gap-2">
                  {#each order.products as product}
                    <div class="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-lg p-2">
                      <img src={product.image} alt={product.name} class="w-6 h-6 rounded object-cover" />
                      <span class="text-xs text-gray-600 dark:text-gray-400">{product.quantity}x {product.name}</span>
                    </div>
                  {/each}
                </div>
              </div>
              
              <div class="mb-3">
                <div class="flex items-center justify-between">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStageColor(order.processingStage)}">
                    {getStageLabel(order.processingStage)}
                  </span>
                  <div class="text-sm">
                    <span class="font-medium text-gray-900 dark:text-white">Assigned to:</span>
                    <span class="text-gray-600 dark:text-gray-400">{order.assignedTo}</span>
                  </div>
                </div>
              </div>
              
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-semibold text-gray-900 dark:text-white">₹{order.totalAmount.toLocaleString()}</div>
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPaymentStatusColor(order.paymentStatus)}">
                    {order.paymentStatus}
                  </span>
                </div>
                
                <div class="flex space-x-2">
                  {#if order.processingStage === 'ready_to_ship'}
                    <button 
                      on:click={() => markAsShipped(order)}
                      class="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
                    >
                      Ship
                    </button>
                  {/if}
                  <select 
                    class="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
                    on:change={(e) => e.target.value && updateProcessingStage(order.id, e.target.value)}
                  >
                    <option value="">Stage</option>
                    {#each processingStages as stage}
                      <option value={stage.value}>{stage.label}</option>
                    {/each}
                  </select>
                </div>
              </div>
              
              {#if order.notes}
                <div class="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-xs text-blue-800 dark:text-blue-300">
                  📝 {order.notes}
                </div>
              {/if}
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
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedOrders.length)} of {sortedOrders.length} orders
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

<!-- SHIPPING MODAL -->
{#if showShippingModal && selectedOrderForShipping}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
      <div class="p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Ship Order #{selectedOrderForShipping.id}</h3>
          <button 
            on:click={() => showShippingModal = false}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Customer</label>
            <p class="text-sm text-gray-900 dark:text-white">{selectedOrderForShipping.customer.name}</p>
            <p class="text-xs text-gray-500">{selectedOrderForShipping.customer.address}</p>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Shipping Method</label>
            <select class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              {#each shippingMethods as method}
                <option value={method.value} selected={selectedOrderForShipping.shippingMethod.toLowerCase() === method.value}>
                  {method.label} - ₹{method.cost}
                </option>
              {/each}
            </select>
          </div>
          
          <div>
            <label for="trackingNumber" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tracking Number</label>
            <input 
              id="trackingNumber"
              type="text" 
              placeholder="Enter tracking number"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          
          <div class="flex space-x-3 pt-4">
            <button 
              on:click={() => showShippingModal = false}
              class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              on:click={confirmShipping}
              class="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Confirm Shipping
            </button>
          </div>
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
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
</style>
