<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let searchQuery = ''
  let selectedOrders = []
  let currentPage = 1
  let itemsPerPage = 10
  let sortBy = 'shippedDate'
  let sortDirection = 'desc'
  let filterStatus = 'all'
  let filterCarrier = 'all'
  let filterDateRange = '7d'
  let showBulkActions = false
  let showTrackingModal = false
  let showUpdateModal = false
  let selectedOrder = null
  
  onMount(() => {
    mounted = true
    loadShippedOrders()
  })
  
  // Filter options
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'in_transit', label: 'In Transit' },
    { value: 'out_for_delivery', label: 'Out for Delivery' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'delivery_attempted', label: 'Delivery Attempted' },
    { value: 'returned', label: 'Returned' }
  ]
  
  const carrierOptions = [
    { value: 'all', label: 'All Carriers' },
    { value: 'delhivery', label: 'Delhivery' },
    { value: 'bluedart', label: 'Blue Dart' },
    { value: 'fedex', label: 'FedEx' },
    { value: 'dtdc', label: 'DTDC' },
    { value: 'ecom_express', label: 'Ecom Express' },
    { value: 'xpressbees', label: 'XpressBees' }
  ]
  
  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range' }
  ]
  
  // Sample shipped orders data
  let shippedOrders = [
    {
      id: 'ORD-2024-001',
      orderNumber: 'UMI001234',
      customer: {
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 98765 43210',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face'
      },
      shippingAddress: {
        name: 'Rajesh Kumar',
        line1: '123 MG Road',
        line2: 'Near Metro Station',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        country: 'India'
      },
      items: [
        {
          id: 'ITEM001',
          name: 'Custom Galaxy T-Shirt',
          sku: 'CGT-001',
          image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=60&h=60&fit=crop',
          quantity: 2,
          price: 699,
          size: 'L',
          color: 'Navy Blue'
        }
      ],
      shipping: {
        carrier: 'delhivery',
        carrierName: 'Delhivery',
        trackingNumber: 'DLV123456789',
        method: 'Express Delivery',
        cost: 99,
        estimatedDelivery: '2024-01-18',
        actualDelivery: null
      },
      orderDate: '2024-01-15T10:30:00',
      shippedDate: '2024-01-15T16:45:00',
      status: 'in_transit',
      priority: 'normal',
      totalAmount: 1497,
      paymentMethod: 'UPI',
      paymentStatus: 'paid',
      trackingUpdates: [
        {
          status: 'shipped',
          message: 'Package shipped from Mumbai warehouse',
          location: 'Mumbai, MH',
          timestamp: '2024-01-15T16:45:00',
          isDelivered: false
        },
        {
          status: 'in_transit',
          message: 'Package in transit to destination city',
          location: 'Mumbai Sorting Hub',
          timestamp: '2024-01-16T08:30:00',
          isDelivered: false
        }
      ],
      notes: 'Customer requested express delivery',
      tags: ['express', 'verified_address']
    },
    {
      id: 'ORD-2024-002',
      orderNumber: 'UMI001235',
      customer: {
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 87654 32109',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face'
      },
      shippingAddress: {
        name: 'Priya Sharma',
        line1: '456 Brigade Road',
        line2: 'Apartment 4B',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        country: 'India'
      },
      items: [
        {
          id: 'ITEM002',
          name: 'Smart Fitness Watch Pro',
          sku: 'SFW-002',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&h=60&fit=crop',
          quantity: 1,
          price: 2499,
          color: 'Black'
        },
        {
          id: 'ITEM003',
          name: 'Yoga Mat Premium',
          sku: 'YMP-005',
          image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=60&h=60&fit=crop',
          quantity: 1,
          price: 799,
          color: 'Purple'
        }
      ],
      shipping: {
        carrier: 'bluedart',
        carrierName: 'Blue Dart',
        trackingNumber: 'BD987654321',
        method: 'Standard Delivery',
        cost: 149,
        estimatedDelivery: '2024-01-20',
        actualDelivery: '2024-01-19T14:30:00'
      },
      orderDate: '2024-01-14T15:20:00',
      shippedDate: '2024-01-15T09:15:00',
      status: 'delivered',
      priority: 'high',
      totalAmount: 3447,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      trackingUpdates: [
        {
          status: 'shipped',
          message: 'Package shipped from Bangalore warehouse',
          location: 'Bangalore, KA',
          timestamp: '2024-01-15T09:15:00',
          isDelivered: false
        },
        {
          status: 'in_transit',
          message: 'Package reached destination facility',
          location: 'Bangalore East Hub',
          timestamp: '2024-01-18T12:00:00',
          isDelivered: false
        },
        {
          status: 'out_for_delivery',
          message: 'Out for delivery',
          location: 'Bangalore East',
          timestamp: '2024-01-19T09:30:00',
          isDelivered: false
        },
        {
          status: 'delivered',
          message: 'Package delivered successfully',
          location: 'Brigade Road, Bangalore',
          timestamp: '2024-01-19T14:30:00',
          isDelivered: true
        }
      ],
      notes: 'High priority customer',
      tags: ['high_priority', 'premium_customer']
    },
    {
      id: 'ORD-2024-003',
      orderNumber: 'UMI001236',
      customer: {
        name: 'Amit Patel',
        email: 'amit.patel@email.com',
        phone: '+91 76543 21098',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face'
      },
      shippingAddress: {
        name: 'Amit Patel',
        line1: '789 CG Road',
        line2: 'Office Complex',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '380001',
        country: 'India'
      },
      items: [
        {
          id: 'ITEM004',
          name: 'Gaming Mouse RGB',
          sku: 'GMR-006',
          image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=60&h=60&fit=crop',
          quantity: 1,
          price: 999,
          color: 'Black'
        }
      ],
      shipping: {
        carrier: 'fedex',
        carrierName: 'FedEx',
        trackingNumber: 'FX456789123',
        method: 'Overnight Delivery',
        cost: 199,
        estimatedDelivery: '2024-01-17',
        actualDelivery: null
      },
      orderDate: '2024-01-14T11:45:00',
      shippedDate: '2024-01-14T18:30:00',
      status: 'delivery_attempted',
      priority: 'urgent',
      totalAmount: 1198,
      paymentMethod: 'Net Banking',
      paymentStatus: 'paid',
      trackingUpdates: [
        {
          status: 'shipped',
          message: 'Package shipped from Delhi warehouse',
          location: 'Delhi, DL',
          timestamp: '2024-01-14T18:30:00',
          isDelivered: false
        },
        {
          status: 'in_transit',
          message: 'Package in transit',
          location: 'Ahmedabad Hub',
          timestamp: '2024-01-16T14:20:00',
          isDelivered: false
        },
        {
          status: 'out_for_delivery',
          message: 'Out for delivery',
          location: 'Ahmedabad West',
          timestamp: '2024-01-17T10:00:00',
          isDelivered: false
        },
        {
          status: 'delivery_attempted',
          message: 'Delivery attempted - customer not available',
          location: 'CG Road, Ahmedabad',
          timestamp: '2024-01-17T15:45:00',
          isDelivered: false
        }
      ],
      notes: 'Customer requested office delivery, delivery attempted but office closed',
      tags: ['urgent', 'office_delivery', 'retry_required']
    }
  ]
  
  $: isMobile = innerWidth < 768
  
  // Filter and sort orders
  $: filteredOrders = shippedOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.shipping.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus
    const matchesCarrier = filterCarrier === 'all' || order.shipping.carrier === filterCarrier
    
    return matchesSearch && matchesStatus && matchesCarrier
  })
  
  $: sortedOrders = [...filteredOrders].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'shippedDate':
        aVal = new Date(a.shippedDate)
        bVal = new Date(b.shippedDate)
        break
      case 'orderNumber':
        aVal = a.orderNumber.toLowerCase()
        bVal = b.orderNumber.toLowerCase()
        break
      case 'customer':
        aVal = a.customer.name.toLowerCase()
        bVal = b.customer.name.toLowerCase()
        break
      case 'status':
        aVal = a.status
        bVal = b.status
        break
      case 'amount':
        aVal = a.totalAmount
        bVal = b.totalAmount
        break
      case 'estimatedDelivery':
        aVal = new Date(a.shipping.estimatedDelivery)
        bVal = new Date(b.shipping.estimatedDelivery)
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
  
  // Statistics
  $: orderStats = {
    total: shippedOrders.length,
    shipped: shippedOrders.filter(o => o.status === 'shipped').length,
    inTransit: shippedOrders.filter(o => o.status === 'in_transit').length,
    outForDelivery: shippedOrders.filter(o => o.status === 'out_for_delivery').length,
    delivered: shippedOrders.filter(o => o.status === 'delivered').length,
    deliveryIssues: shippedOrders.filter(o => o.status === 'delivery_attempted' || o.status === 'returned').length
  }
  
  function loadShippedOrders() {
    isLoading = true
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
  
  function openTrackingModal(order) {
    selectedOrder = order
    showTrackingModal = true
  }
  
  function openUpdateModal(order) {
    selectedOrder = order
    showUpdateModal = true
  }
  
  function closeModals() {
    showTrackingModal = false
    showUpdateModal = false
    selectedOrder = null
  }
  
  function updateOrderStatus(orderId, newStatus) {
    if (confirm(`Update order ${orderId} status to "${newStatus}"?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`Order ${orderId} status updated to "${newStatus}"!`)
        isLoading = false
        loadShippedOrders()
      }, 1000)
    }
  }
  
  function bulkUpdateStatus(newStatus) {
    if (confirm(`Update ${selectedOrders.length} selected orders to "${newStatus}" status?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedOrders.length} orders updated to "${newStatus}" status!`)
        selectedOrders = []
        isLoading = false
        loadShippedOrders()
      }, 1500)
    }
  }
  
  function sendTrackingEmail(orderId) {
    if (confirm('Send tracking information email to customer?')) {
      alert(`Tracking email sent for order ${orderId}!`)
    }
  }
  
  function markAsDelivered(orderId) {
    if (confirm('Mark this order as delivered?')) {
      updateOrderStatus(orderId, 'delivered')
    }
  }
  
  function reportDeliveryIssue(orderId) {
    const issue = prompt('Describe the delivery issue:')
    if (issue) {
      alert(`Delivery issue reported for order ${orderId}: ${issue}`)
    }
  }
  
  function exportOrders() {
    alert('Exporting shipped orders to CSV...')
  }
  
  function printShippingLabel(orderId) {
    alert(`Printing shipping label for order ${orderId}...`)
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
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  function getStatusColor(status) {
    switch (status) {
      case 'shipped': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      case 'in_transit': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'out_for_delivery': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'delivery_attempted': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'returned': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getStatusLabel(status) {
    switch (status) {
      case 'shipped': return 'Shipped'
      case 'in_transit': return 'In Transit'
      case 'out_for_delivery': return 'Out for Delivery'
      case 'delivered': return 'Delivered'
      case 'delivery_attempted': return 'Delivery Attempted'
      case 'returned': return 'Returned'
      default: return status
    }
  }
  
  function getPriorityColor(priority) {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'normal': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getCarrierLogo(carrier) {
    const logos = {
      delhivery: '🚛',
      bluedart: '✈️',
      fedex: '📦',
      dtdc: '🚚',
      ecom_express: '🏃',
      xpressbees: '⚡'
    }
    return logos[carrier] || '📫'
  }
  
  function getDaysUntilDelivery(estimatedDelivery) {
    const today = new Date()
    const deliveryDate = new Date(estimatedDelivery)
    const diffTime = deliveryDate - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return 'Overdue'
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Tomorrow'
    return `${diffDays} days`
  }
  
  function getDeliveryStatus(order) {
    if (order.status === 'delivered') return 'Delivered'
    if (order.shipping.actualDelivery) return 'Delivered'
    
    const today = new Date()
    const estimatedDate = new Date(order.shipping.estimatedDelivery)
    
    if (today > estimatedDate) return 'Delayed'
    return 'On Time'
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Shipped Orders - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Shipped Orders</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">🚚</span>
        Shipped Orders
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {filteredOrders.length} orders • {orderStats.delivered} delivered • {orderStats.inTransit} in transit
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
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
        on:click={() => loadShippedOrders()}
        class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all shadow-lg"
        disabled={isLoading}
      >
        <svg class="w-4 h-4 inline mr-2 {isLoading ? 'animate-spin' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        {isLoading ? 'Loading...' : 'Refresh'}
      </button>
    </div>
  </div>
  
  <!-- ORDER STATISTICS -->
  <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
    {#each [
      { title: 'Total Shipped', value: orderStats.total, icon: '📦', color: 'from-blue-500 to-cyan-600' },
      { title: 'In Transit', value: orderStats.inTransit, icon: '🚛', color: 'from-yellow-500 to-orange-600' },
      { title: 'Out for Delivery', value: orderStats.outForDelivery, icon: '🚚', color: 'from-orange-500 to-red-600' },
      { title: 'Delivered', value: orderStats.delivered, icon: '✅', color: 'from-green-500 to-emerald-600' },
      { title: 'Delivery Issues', value: orderStats.deliveryIssues, icon: '⚠️', color: 'from-red-500 to-pink-600' },
      { title: 'Shipped Today', value: 5, icon: '📅', color: 'from-purple-500 to-indigo-600' }
    ] as stat, i}
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all" style="animation-delay: {i * 100}ms">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">{formatNumber(stat.value)}</p>
          </div>
          <div class="p-3 bg-gradient-to-r {stat.color} rounded-lg shadow-lg">
            <span class="text-2xl">{stat.icon}</span>
          </div>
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
          placeholder="Search by order number, customer, or tracking number..."
          bind:value={searchQuery}
          class="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all"
        />
        <svg class="absolute left-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
    
    <!-- Filters and Controls -->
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
        <select bind:value={filterStatus} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          {#each statusOptions as status}
            <option value={status.value}>{status.label}</option>
          {/each}
        </select>
        
        <select bind:value={filterCarrier} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          {#each carrierOptions as carrier}
            <option value={carrier.value}>{carrier.label}</option>
          {/each}
        </select>
        
        <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          <option value="shippedDate">Sort by Shipped Date</option>
          <option value="orderNumber">Sort by Order Number</option>
          <option value="customer">Sort by Customer</option>
          <option value="status">Sort by Status</option>
          <option value="amount">Sort by Amount</option>
          <option value="estimatedDelivery">Sort by Delivery Date</option>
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
            on:click={() => bulkUpdateStatus('delivered')}
            class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
          >
            Mark as Delivered
          </button>
          <button 
            on:click={() => bulkUpdateStatus('delivery_attempted')}
            class="px-3 py-1 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition-colors"
          >
            Delivery Attempted
          </button>
          <button 
            class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            Send Tracking Email
          </button>
        </div>
      </div>
    {/if}
  </div>
  
  <!-- ORDERS LIST -->
  <div class="space-y-4">
    {#if isLoading}
      <!-- Loading State -->
      <div class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span class="ml-3 text-gray-600 dark:text-gray-400">Loading shipped orders...</span>
      </div>
    {:else if paginatedOrders.length === 0}
      <!-- Empty State -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-12">
        <div class="flex flex-col items-center justify-center">
          <div class="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <span class="text-4xl">🚚</span>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Shipped Orders Found</h3>
          <p class="text-gray-600 dark:text-gray-400 text-center">
            {searchQuery ? 'No orders match your search criteria.' : 'No shipped orders available at the moment.'}
          </p>
        </div>
      </div>
    {:else}
      {#each paginatedOrders as order, i}
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6" style="animation-delay: {i * 100}ms">
          
          <!-- Order Header -->
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center space-x-3">
              <input 
                type="checkbox" 
                checked={selectedOrders.includes(order.id)}
                on:change={() => toggleOrderSelection(order.id)}
                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" 
              />
              
              <div>
                <div class="flex items-center space-x-2 mb-1">
                  <h3 class="font-semibold text-lg text-gray-900 dark:text-white">{order.orderNumber}</h3>
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(order.status)}">
                    {getStatusLabel(order.status)}
                  </span>
                  {#if order.priority !== 'normal'}
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPriorityColor(order.priority)}">
                      {order.priority}
                    </span>
                  {/if}
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  Shipped on {formatDate(order.shippedDate)}
                </p>
              </div>
            </div>
            
            <div class="text-right">
              <p class="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(order.totalAmount)}</p>
              <p class="text-sm text-gray-600 dark:text-gray-400">{order.paymentMethod}</p>
            </div>
          </div>
          
          <!-- Customer and Shipping Info -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            <!-- Customer Info -->
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white mb-3">Customer Details</h4>
              <div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <img src={order.customer.avatar} alt={order.customer.name} class="w-12 h-12 rounded-full" />
                <div>
                  <p class="font-medium text-gray-900 dark:text-white">{order.customer.name}</p>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{order.customer.email}</p>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{order.customer.phone}</p>
                </div>
              </div>
            </div>
            
            <!-- Shipping Info -->
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white mb-3">Shipping Details</h4>
              <div class="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div class="flex items-center space-x-2 mb-2">
                  <span class="text-xl">{getCarrierLogo(order.shipping.carrier)}</span>
                  <span class="font-medium text-gray-900 dark:text-white">{order.shipping.carrierName}</span>
                  <span class="text-sm text-gray-600 dark:text-gray-400">({order.shipping.method})</span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Tracking: <span class="font-mono text-purple-600 dark:text-purple-400">{order.shipping.trackingNumber}</span>
                </p>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  Est. Delivery: {formatDate(order.shipping.estimatedDelivery)} 
                  <span class="ml-1 text-xs {getDeliveryStatus(order) === 'Delayed' ? 'text-red-600' : 'text-green-600'}">
                    ({getDaysUntilDelivery(order.shipping.estimatedDelivery)})
                  </span>
                </p>
              </div>
            </div>
          </div>
          
          <!-- Items -->
          <div class="mb-4">
            <h4 class="font-medium text-gray-900 dark:text-white mb-3">Order Items ({order.items.length})</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {#each order.items as item}
                <div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <img src={item.image} alt={item.name} class="w-12 h-12 rounded-lg object-cover" />
                  <div class="flex-1 min-w-0">
                    <p class="font-medium text-gray-900 dark:text-white truncate">{item.name}</p>
                    <p class="text-sm text-gray-600 dark:text-gray-400">SKU: {item.sku}</p>
                    <div class="flex items-center justify-between mt-1">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Qty: {item.quantity}</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatCurrency(item.price)}</span>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
          
          <!-- Shipping Address -->
          <div class="mb-4">
            <h4 class="font-medium text-gray-900 dark:text-white mb-2">Shipping Address</h4>
            <div class="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p class="text-sm text-gray-900 dark:text-white">
                {order.shippingAddress.name}<br/>
                {order.shippingAddress.line1}<br/>
                {#if order.shippingAddress.line2}{order.shippingAddress.line2}<br/>{/if}
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}<br/>
                {order.shippingAddress.country}
              </p>
            </div>
          </div>
          
          <!-- Recent Tracking Update -->
          {#if order.trackingUpdates.length > 0}
            {@const latestUpdate = order.trackingUpdates[order.trackingUpdates.length - 1]}
            <div class="mb-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-2">Latest Tracking Update</h4>
              <div class="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div class="flex items-center space-x-2 mb-1">
                  <span class="text-lg">📍</span>
                  <span class="font-medium text-blue-800 dark:text-blue-300">{latestUpdate.message}</span>
                </div>
                <p class="text-sm text-blue-600 dark:text-blue-400">
                  {latestUpdate.location} • {formatDate(latestUpdate.timestamp)}
                </p>
              </div>
            </div>
          {/if}
          
          <!-- Tags and Notes -->
          {#if order.tags.length > 0 || order.notes}
            <div class="mb-4">
              {#if order.tags.length > 0}
                <div class="flex flex-wrap gap-2 mb-2">
                  {#each order.tags as tag}
                    <span class="inline-flex px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
                      #{tag}
                    </span>
                  {/each}
                </div>
              {/if}
              {#if order.notes}
                <p class="text-sm text-gray-600 dark:text-gray-400 italic">Note: {order.notes}</p>
              {/if}
            </div>
          {/if}
          
          <!-- Actions -->
          <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200 dark:border-gray-600">
            <div class="flex flex-wrap gap-2">
              <button 
                on:click={() => openTrackingModal(order)}
                class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Track Package
              </button>
              
              <button 
                on:click={() => sendTrackingEmail(order.id)}
                class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
              >
                Send Tracking Email
              </button>
              
              {#if order.status !== 'delivered'}
                <button 
                  on:click={() => markAsDelivered(order.id)}
                  class="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Mark Delivered
                </button>
              {/if}
              
              {#if order.status === 'delivery_attempted' || order.status === 'returned'}
                <button 
                  on:click={() => reportDeliveryIssue(order.id)}
                  class="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
                >
                  Report Issue
                </button>
              {/if}
            </div>
            
            <div class="flex gap-2">
              <button 
                on:click={() => printShippingLabel(order.id)}
                class="px-3 py-1 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
              >
                Print Label
              </button>
              
              <button 
                on:click={() => openUpdateModal(order)}
                class="px-3 py-1 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      {/each}
    {/if}
    
    <!-- PAGINATION -->
    {#if totalPages > 1}
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 px-6 py-4">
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

<!-- TRACKING MODAL -->
{#if showTrackingModal && selectedOrder}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Package Tracking</h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Order Info -->
        <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Order Number</p>
              <p class="font-semibold text-gray-900 dark:text-white">{selectedOrder.orderNumber}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Tracking Number</p>
              <p class="font-mono text-purple-600 dark:text-purple-400">{selectedOrder.shipping.trackingNumber}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Carrier</p>
              <div class="flex items-center space-x-2">
                <span class="text-lg">{getCarrierLogo(selectedOrder.shipping.carrier)}</span>
                <span class="font-medium text-gray-900 dark:text-white">{selectedOrder.shipping.carrierName}</span>
              </div>
            </div>
            <div>
              <p class="text-sm text-gray-600 dark:text-gray-400">Est. Delivery</p>
              <p class="font-semibold text-gray-900 dark:text-white">{formatDate(selectedOrder.shipping.estimatedDelivery)}</p>
            </div>
          </div>
        </div>
        
        <!-- Tracking Timeline -->
        <div class="space-y-4">
          <h4 class="font-semibold text-gray-900 dark:text-white">Tracking History</h4>
          <div class="space-y-4">
            {#each selectedOrder.trackingUpdates.reverse() as update, index}
              <div class="flex items-start space-x-4">
                <div class="flex flex-col items-center">
                  <div class="w-4 h-4 rounded-full {update.isDelivered ? 'bg-green-500' : index === 0 ? 'bg-blue-500' : 'bg-gray-300'} {index === 0 ? 'ring-4 ring-blue-100' : ''}"></div>
                  {#if index < selectedOrder.trackingUpdates.length - 1}
                    <div class="w-0.5 h-8 bg-gray-300 dark:bg-gray-600 mt-2"></div>
                  {/if}
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <p class="font-medium text-gray-900 dark:text-white">{update.message}</p>
                    <span class="text-sm text-gray-600 dark:text-gray-400">{formatDate(update.timestamp)}</span>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{update.location}</p>
                  {#if update.isDelivered}
                    <span class="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full mt-1">
                      ✓ Delivered
                    </span>
                  {/if}
                </div>
              </div>
            {/each}
          </div>
        </div>
        
        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600 mt-6">
          <button 
            on:click={closeModals}
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
          <button 
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View on Carrier Website
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}

<!-- UPDATE STATUS MODAL -->
{#if showUpdateModal && selectedOrder}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Update Order Status</h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="space-y-4">
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">Order: {selectedOrder.orderNumber}</p>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">Current Status: 
              <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(selectedOrder.status)}">
                {getStatusLabel(selectedOrder.status)}
              </span>
            </p>
          </div>
          
          <div class="space-y-3">
            {#each statusOptions.filter(s => s.value !== 'all' && s.value !== selectedOrder.status) as status}
              <button 
                on:click={() => {updateOrderStatus(selectedOrder.id, status.value); closeModals()}}
                class="w-full p-3 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span class="font-medium text-gray-900 dark:text-white">{status.label}</span>
              </button>
            {/each}
          </div>
        </div>
        
        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600 mt-6">
          <button 
            on:click={closeModals}
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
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
