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
  
  onMount(() => {
    mounted = true
    loadPendingOrders()
  })
  
  // Sample pending orders data
  const pendingOrders = [
    {
      id: 'UM2024001',
      customer: {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '+91 98765 43210',
        address: 'Mumbai, Maharashtra'
      },
      products: [
        { name: 'Custom Galaxy T-Shirt', quantity: 2, price: 699, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=60&h=60&fit=crop' },
        { name: 'Motivational Mug', quantity: 1, price: 299, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=60&h=60&fit=crop' }
      ],
      totalAmount: 1697,
      orderDate: '2024-01-15T10:30:00',
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      priority: 'high',
      notes: 'Customer requested express delivery'
    },
    {
      id: 'UM2024005',
      customer: {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91 98765 43211',
        address: 'Delhi, New Delhi'
      },
      products: [
        { name: 'Smart Fitness Watch', quantity: 1, price: 2499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&h=60&fit=crop' }
      ],
      totalAmount: 2499,
      orderDate: '2024-01-15T09:15:00',
      paymentMethod: 'UPI',
      paymentStatus: 'paid',
      priority: 'medium',
      notes: 'First time customer'
    },
    {
      id: 'UM2024008',
      customer: {
        name: 'Amit Patel',
        email: 'amit@example.com',
        phone: '+91 98765 43212',
        address: 'Ahmedabad, Gujarat'
      },
      products: [
        { name: 'Camping LED Lantern', quantity: 3, price: 899, image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=60&h=60&fit=crop' },
        { name: 'Outdoor Backpack', quantity: 1, price: 1299, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=60&h=60&fit=crop' }
      ],
      totalAmount: 3996,
      orderDate: '2024-01-14T16:45:00',
      paymentMethod: 'Net Banking',
      paymentStatus: 'paid',
      priority: 'low',
      notes: 'Bulk order for camping trip'
    },
    {
      id: 'UM2024012',
      customer: {
        name: 'Sneha Gupta',
        email: 'sneha@example.com',
        phone: '+91 98765 43213',
        address: 'Pune, Maharashtra'
      },
      products: [
        { name: 'Vintage Map Journal', quantity: 2, price: 499, image: 'https://images.unsplash.com/photo-1516569422415-cb802348bb43?w=60&h=60&fit=crop' }
      ],
      totalAmount: 998,
      orderDate: '2024-01-14T11:20:00',
      paymentMethod: 'Wallet',
      paymentStatus: 'paid',
      priority: 'medium',
      notes: 'Gift wrapping requested'
    },
    {
      id: 'UM2024015',
      customer: {
        name: 'Karan Singh',
        email: 'karan@example.com',
        phone: '+91 98765 43214',
        address: 'Jaipur, Rajasthan'
      },
      products: [
        { name: 'Gaming Mouse RGB', quantity: 1, price: 999, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=60&h=60&fit=crop' },
        { name: 'Mechanical Keyboard', quantity: 1, price: 2999, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=60&h=60&fit=crop' }
      ],
      totalAmount: 3998,
      orderDate: '2024-01-13T14:30:00',
      paymentMethod: 'COD',
      paymentStatus: 'pending',
      priority: 'high',
      notes: 'Verify address before shipping'
    },
    {
      id: 'UM2024018',
      customer: {
        name: 'Meera Nair',
        email: 'meera@example.com',
        phone: '+91 98765 43215',
        address: 'Kochi, Kerala'
      },
      products: [
        { name: 'Yoga Mat Premium', quantity: 1, price: 799, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=60&h=60&fit=crop' }
      ],
      totalAmount: 799,
      orderDate: '2024-01-13T08:45:00',
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      priority: 'low',
      notes: 'Customer prefers morning delivery'
    }
  ]
  
  $: isMobile = innerWidth < 768
  $: filteredOrders = pendingOrders.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  $: sortedOrders = [...filteredOrders].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'date':
        aVal = new Date(a.orderDate)
        bVal = new Date(b.orderDate)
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
  
  function loadPendingOrders() {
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
  
  function updateOrderStatus(orderId, newStatus) {
    if (confirm(`Update order ${orderId} status to "${newStatus}"?`)) {
      isLoading = true
      // Simulate API call
      setTimeout(() => {
        alert(`Order ${orderId} status updated to "${newStatus}"!`)
        isLoading = false
        // Remove from pending list or refresh data
        loadPendingOrders()
      }, 1000)
    }
  }
  
  function bulkUpdateStatus(newStatus) {
    if (confirm(`Update ${selectedOrders.length} selected orders to "${newStatus}"?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedOrders.length} orders updated to "${newStatus}"!`)
        selectedOrders = []
        isLoading = false
        loadPendingOrders()
      }, 1500)
    }
  }
  
  function exportOrders() {
    alert('Exporting pending orders to CSV...')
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
  
  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Pending Orders - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Pending Orders</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">⏳</span>
        Pending Orders
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {filteredOrders.length} orders awaiting processing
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
        on:click={() => loadPendingOrders()}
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
  
  <!-- FILTERS AND SEARCH -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
    
    <!-- Search Bar -->
    <div class="mb-6">
      <div class="relative max-w-md">
        <input
          type="search"
          placeholder="Search orders by ID, customer name, or email..."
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
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
          <option value="customer">Sort by Customer</option>
          <option value="priority">Sort by Priority</option>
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
          <button 
            on:click={() => bulkUpdateStatus('processing')}
            class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            Mark as Processing
          </button>
          <button 
            on:click={() => bulkUpdateStatus('shipped')}
            class="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
          >
            Mark as Shipped
          </button>
          <button 
            on:click={() => bulkUpdateStatus('cancelled')}
            class="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
          >
            Cancel Orders
          </button>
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
          <span class="text-4xl">📋</span>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Pending Orders</h3>
        <p class="text-gray-600 dark:text-gray-400 text-center">
          {searchQuery ? 'No orders match your search criteria.' : 'All orders have been processed!'}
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
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Priority</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Payment</th>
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
                    {#if order.notes}
                      <div class="text-xs text-gray-400 mt-1 italic">{order.notes}</div>
                    {/if}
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
                    {#each order.products as product}
                      <div class="flex items-center space-x-2">
                        <img src={product.image} alt={product.name} class="w-8 h-8 rounded object-cover" />
                        <div class="text-sm">
                          <span class="font-medium text-gray-900 dark:text-white">{product.quantity}x</span>
                          <span class="text-gray-600 dark:text-gray-400">{product.name}</span>
                        </div>
                      </div>
                    {/each}
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm font-semibold text-gray-900 dark:text-white">₹{order.totalAmount.toLocaleString()}</div>
                  <div class="text-xs text-gray-500">{order.paymentMethod}</div>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPriorityColor(order.priority)}">
                    {order.priority}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPaymentStatusColor(order.paymentStatus)}">
                    {order.paymentStatus}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex items-center justify-end space-x-2">
                    <select 
                      class="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
                      on:change={(e) => e.target.value && updateOrderStatus(order.id, e.target.value)}
                    >
                      <option value="">Change Status</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    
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
                    <p class="text-sm text-gray-500">{formatDate(order.orderDate)}</p>
                  </div>
                </div>
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPriorityColor(order.priority)}">
                  {order.priority}
                </span>
              </div>
              
              <div class="mb-3">
                <h4 class="font-medium text-gray-900 dark:text-white">{order.customer.name}</h4>
                <p class="text-sm text-gray-600 dark:text-gray-400">{order.customer.email}</p>
                <p class="text-xs text-gray-500">{order.customer.address}</p>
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
              
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-semibold text-gray-900 dark:text-white">₹{order.totalAmount.toLocaleString()}</div>
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPaymentStatusColor(order.paymentStatus)}">
                    {order.paymentStatus}
                  </span>
                </div>
                
                <div class="flex space-x-2">
                  <select 
                    class="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
                    on:change={(e) => e.target.value && updateOrderStatus(order.id, e.target.value)}
                  >
                    <option value="">Update</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="cancelled">Cancelled</option>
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

<style>
  /* Smooth animations */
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
