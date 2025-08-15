<script>
  import { onMount } from 'svelte'
  
  let searchQuery = ''
  let selectedStatus = 'all'
  let selectedDateRange = '7days'
  let currentPage = 1
  let itemsPerPage = 10
  let selectedOrders = []
  
  // Sample orders data
  const orders = [
    {
      id: 'UM2024001',
      customer: {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '+91 98765 43210'
      },
      products: [
        { name: 'Custom Galaxy T-Shirt', quantity: 2, price: 699 },
        { name: 'Motivational Mug', quantity: 1, price: 299 }
      ],
      total: 1697,
      status: 'pending',
      paymentStatus: 'paid',
      shippingAddress: 'Mumbai, Maharashtra',
      orderDate: '2024-01-15T10:30:00',
      expectedDelivery: '2024-01-20',
      trackingNumber: null
    },
    {
      id: 'UM2024002',
      customer: {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91 98765 43211'
      },
      products: [
        { name: 'Smart Fitness Watch', quantity: 1, price: 2499 }
      ],
      total: 2499,
      status: 'processing',
      paymentStatus: 'paid',
      shippingAddress: 'Delhi, New Delhi',
      orderDate: '2024-01-14T15:45:00',
      expectedDelivery: '2024-01-19',
      trackingNumber: null
    },
    {
      id: 'UM2024003',
      customer: {
        name: 'Amit Patel',
        email: 'amit@example.com',
        phone: '+91 98765 43212'
      },
      products: [
        { name: 'Camping LED Lantern', quantity: 1, price: 899 }
      ],
      total: 899,
      status: 'shipped',
      paymentStatus: 'paid',
      shippingAddress: 'Bangalore, Karnataka',
      orderDate: '2024-01-13T09:15:00',
      expectedDelivery: '2024-01-18',
      trackingNumber: 'TRK123456789'
    },
    {
      id: 'UM2024004',
      customer: {
        name: 'Sneha Gupta',
        email: 'sneha@example.com',
        phone: '+91 98765 43213'
      },
      products: [
        { name: 'Vintage Map Journal', quantity: 1, price: 499 }
      ],
      total: 499,
      status: 'delivered',
      paymentStatus: 'paid',
      shippingAddress: 'Chennai, Tamil Nadu',
      orderDate: '2024-01-12T14:20:00',
      expectedDelivery: '2024-01-17',
      trackingNumber: 'TRK123456790'
    },
    {
      id: 'UM2024005',
      customer: {
        name: 'Karan Singh',
        email: 'karan@example.com',
        phone: '+91 98765 43214'
      },
      products: [
        { name: 'Gaming Mouse RGB', quantity: 2, price: 999 }
      ],
      total: 1998,
      status: 'cancelled',
      paymentStatus: 'refunded',
      shippingAddress: 'Pune, Maharashtra',
      orderDate: '2024-01-11T11:30:00',
      expectedDelivery: null,
      trackingNumber: null
    }
  ]
  
  // Status options
  const statusOptions = [
    { value: 'all', label: 'All Orders', count: orders.length },
    { value: 'pending', label: 'Pending', count: orders.filter(o => o.status === 'pending').length },
    { value: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
    { value: 'shipped', label: 'Shipped', count: orders.filter(o => o.status === 'shipped').length },
    { value: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
    { value: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length }
  ]
  
  // Order stats
  $: orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length
  }
  
  // Filtered orders
  $: filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus
    return matchesSearch && matchesStatus
  })
  
  $: paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  
  $: totalPages = Math.ceil(filteredOrders.length / itemsPerPage)
  
  function getStatusColor(status) {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'processing': return 'bg-blue-100 text-blue-800'
      case 'shipped': return 'bg-purple-100 text-purple-800'
      case 'delivered': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }
  
  function getPaymentStatusColor(status) {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'refunded': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }
  
  function updateOrderStatus(orderId, newStatus) {
    if (confirm(`Update order ${orderId} status to "${newStatus}"?`)) {
      alert(`Order ${orderId} status updated to "${newStatus}"!`)
      // Update logic here
    }
  }
  
  function generateTrackingNumber(orderId) {
    const tracking = `TRK${Date.now().toString().slice(-9)}`
    alert(`Tracking number generated for order ${orderId}: ${tracking}`)
  }
</script>

<svelte:head>
  <title>Order Management - Admin Dashboard</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- Header -->
  <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Order Management</h1>
      <p class="text-gray-600 dark:text-gray-400">Track and manage all customer orders</p>
    </div>
    <div class="flex space-x-3">
      <button class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
        Export Orders
      </button>
      <button class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
        Bulk Update
      </button>
    </div>
  </div>
  
  <!-- Order Stats -->
  <div class="grid grid-cols-2 md:grid-cols-6 gap-4">
    {#each [
      { label: 'Total Orders', value: orderStats.total, color: 'from-blue-500 to-cyan-500', icon: '📊' },
      { label: 'Pending', value: orderStats.pending, color: 'from-yellow-500 to-orange-500', icon: '⏳' },
      { label: 'Processing', value: orderStats.processing, color: 'from-blue-500 to-indigo-500', icon: '⚙️' },
      { label: 'Shipped', value: orderStats.shipped, color: 'from-purple-500 to-pink-500', icon: '🚚' },
      { label: 'Delivered', value: orderStats.delivered, color: 'from-green-500 to-emerald-500', icon: '✅' },
      { label: 'Cancelled', value: orderStats.cancelled, color: 'from-red-500 to-rose-500', icon: '❌' }
    ] as stat}
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
          </div>
          <div class="w-10 h-10 bg-gradient-to-r {stat.color} rounded-lg flex items-center justify-center">
            <span class="text-xl">{stat.icon}</span>
          </div>
        </div>
      </div>
    {/each}
  </div>
  
  <!-- Filters -->
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
    
    <!-- Search -->
    <div class="mb-6">
      <div class="relative max-w-md">
        <input
          type="search"
          placeholder="Search by Order ID, Customer Name, or Email..."
          bind:value={searchQuery}
          class="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        <svg class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
    
    <!-- Status Filters -->
    <div class="flex flex-wrap gap-2 mb-4">
      {#each statusOptions as status}
        <button
          on:click={() => selectedStatus = status.value}
          class="px-3 py-2 text-sm font-medium rounded-lg transition-colors {selectedStatus === status.value ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}"
        >
          {status.label} ({status.count})
        </button>
      {/each}
    </div>
    
    <!-- Additional Filters -->
    <div class="flex flex-wrap items-center gap-4">
      <select bind:value={selectedDateRange} class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700">
        <option value="7days">Last 7 Days</option>
        <option value="30days">Last 30 Days</option>
        <option value="90days">Last 90 Days</option>
        <option value="all">All Time</option>
      </select>
    </div>
  </div>
  
  <!-- Orders Table -->
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead class="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Order Details</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Customer</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Products</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Total</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Payment</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {#each paginatedOrders as order}
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td class="px-6 py-4 whitespace-nowrap">
                <div>
                  <div class="text-sm font-medium text-gray-900 dark:text-white">#{order.id}</div>
                  <div class="text-sm text-gray-500">
                    {new Date(order.orderDate).toLocaleDateString()} at {new Date(order.orderDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                  {#if order.trackingNumber}
                    <div class="text-xs text-purple-600">Track: {order.trackingNumber}</div>
                  {/if}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div>
                  <div class="text-sm font-medium text-gray-900 dark:text-white">{order.customer.name}</div>
                  <div class="text-sm text-gray-500">{order.customer.email}</div>
                  <div class="text-xs text-gray-500">{order.shippingAddress}</div>
                </div>
              </td>
              <td class="px-6 py-4">
                <div class="max-w-xs">
                  {#each order.products as product, i}
                    <div class="text-sm {i > 0 ? 'mt-1' : ''}">
                      <span class="font-medium text-gray-900 dark:text-white">{product.quantity}x</span>
                      <span class="text-gray-600 dark:text-gray-400">{product.name}</span>
                    </div>
                  {/each}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-semibold text-gray-900 dark:text-white">₹{order.total.toLocaleString()}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="space-y-1">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(order.status)}">
                    {order.status}
                  </span>
                  {#if order.expectedDelivery && order.status !== 'delivered' && order.status !== 'cancelled'}
                    <div class="text-xs text-gray-500">
                      Expected: {new Date(order.expectedDelivery).toLocaleDateString()}
                    </div>
                  {/if}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPaymentStatusColor(order.paymentStatus)}">
                  {order.paymentStatus}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div class="flex items-center justify-end space-x-2">
                  <!-- Status Update Dropdown -->
                  <div class="relative inline-block text-left">
                    <select 
                      class="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700"
                      on:change={(e) => updateOrderStatus(order.id, e.target.value)}
                    >
                      <option value="">Update Status</option>
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  
                  <!-- Generate Tracking -->
                  {#if order.status === 'processing' && !order.trackingNumber}
                    <button 
                      on:click={() => generateTrackingNumber(order.id)}
                      class="text-blue-600 hover:text-blue-900 text-xs"
                      title="Generate Tracking Number"
                    >
                      📦 Track
                    </button>
                  {/if}
                  
                  <!-- View Details -->
                  <a href="/admin/orders/{order.id}" class="text-purple-600 hover:text-purple-900" title="View Details">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </a>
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
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of {filteredOrders.length} orders
          </div>
          <div class="flex space-x-2">
            <button 
              on:click={() => currentPage = Math.max(1, currentPage - 1)}
              disabled={currentPage === 1}
              class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50"
            >
              Previous
            </button>
            
            {#each Array(Math.min(5, totalPages)) as _, i}
              <button 
                on:click={() => currentPage = i + 1}
                class="px-3 py-1 border rounded text-sm {currentPage === i + 1 ? 'bg-purple-600 text-white border-purple-600' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'}"
              >
                {i + 1}
              </button>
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
