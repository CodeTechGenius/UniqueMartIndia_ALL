<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let searchQuery = ''
  let selectedOrders = []
  let currentPage = 1
  let itemsPerPage = 10
  let sortBy = 'deliveredDate'
  let sortDirection = 'desc'
  let filterRating = 'all'
  let filterCarrier = 'all'
  let filterDateRange = '30d'
  let showBulkActions = false
  let showDeliveryModal = false
  let showFeedbackModal = false
  let showReturnModal = false
  let selectedOrder = null
  
  onMount(() => {
    mounted = true
    loadDeliveredOrders()
  })
  
  // Filter options
  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '5', label: '5 Stars' },
    { value: '4', label: '4+ Stars' },
    { value: '3', label: '3+ Stars' },
    { value: '2', label: '2+ Stars' },
    { value: '1', label: '1+ Stars' },
    { value: 'no_rating', label: 'No Rating' }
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
    { value: '12m', label: 'Last 12 Months' },
    { value: 'custom', label: 'Custom Range' }
  ]
  
  // Sample delivered orders data
  let deliveredOrders = [
    {
      id: 'ORD-2024-001',
      orderNumber: 'UMI001234',
      customer: {
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 98765 43210',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
        isReturning: true,
        totalOrders: 15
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
          color: 'Navy Blue',
          rating: 5,
          review: 'Excellent quality! The print is vibrant and the fabric is very comfortable.'
        }
      ],
      shipping: {
        carrier: 'delhivery',
        carrierName: 'Delhivery',
        trackingNumber: 'DLV123456789',
        method: 'Express Delivery',
        cost: 99,
        estimatedDelivery: '2024-01-18',
        actualDelivery: '2024-01-17T14:30:00'
      },
      orderDate: '2024-01-15T10:30:00',
      shippedDate: '2024-01-15T16:45:00',
      deliveredDate: '2024-01-17T14:30:00',
      totalAmount: 1497,
      paymentMethod: 'UPI',
      paymentStatus: 'paid',
      deliveryTime: {
        expectedDays: 3,
        actualDays: 2,
        isEarly: true
      },
      feedback: {
        overallRating: 5,
        deliveryRating: 5,
        productRating: 5,
        serviceRating: 4,
        comment: 'Great experience! Product arrived earlier than expected and quality is excellent.',
        hasPhotos: true,
        isRecommended: true,
        submittedAt: '2024-01-18T10:15:00'
      },
      deliveryProof: {
        type: 'photo',
        url: 'https://images.unsplash.com/photo-1586627384406-16f0a8e12c2d?w=400&h=300&fit=crop',
        signedBy: 'Customer',
        timestamp: '2024-01-17T14:30:00'
      },
      returnEligible: true,
      returnWindow: 30,
      tags: ['early_delivery', 'excellent_rating', 'repeat_customer'],
      notes: 'Customer very satisfied with early delivery'
    },
    {
      id: 'ORD-2024-002',
      orderNumber: 'UMI001235',
      customer: {
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 87654 32109',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face',
        isReturning: false,
        totalOrders: 1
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
          color: 'Black',
          rating: 4,
          review: 'Good product but battery life could be better'
        },
        {
          id: 'ITEM003',
          name: 'Yoga Mat Premium',
          sku: 'YMP-005',
          image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=60&h=60&fit=crop',
          quantity: 1,
          price: 799,
          color: 'Purple',
          rating: 5,
          review: 'Perfect yoga mat! Great quality and thickness.'
        }
      ],
      shipping: {
        carrier: 'bluedart',
        carrierName: 'Blue Dart',
        trackingNumber: 'BD987654321',
        method: 'Standard Delivery',
        cost: 149,
        estimatedDelivery: '2024-01-20',
        actualDelivery: '2024-01-19T16:45:00'
      },
      orderDate: '2024-01-14T15:20:00',
      shippedDate: '2024-01-15T09:15:00',
      deliveredDate: '2024-01-19T16:45:00',
      totalAmount: 3447,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      deliveryTime: {
        expectedDays: 6,
        actualDays: 5,
        isEarly: true
      },
      feedback: {
        overallRating: 4,
        deliveryRating: 5,
        productRating: 4,
        serviceRating: 4,
        comment: 'Good products overall. Fitness watch is nice but battery could be improved.',
        hasPhotos: false,
        isRecommended: true,
        submittedAt: '2024-01-20T11:30:00'
      },
      deliveryProof: {
        type: 'signature',
        signedBy: 'Priya Sharma',
        timestamp: '2024-01-19T16:45:00'
      },
      returnEligible: true,
      returnWindow: 30,
      tags: ['new_customer', 'early_delivery', 'mixed_review'],
      notes: 'First time customer with mixed feedback'
    },
    {
      id: 'ORD-2024-003',
      orderNumber: 'UMI001236',
      customer: {
        name: 'Amit Patel',
        email: 'amit.patel@email.com',
        phone: '+91 76543 21098',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
        isReturning: true,
        totalOrders: 8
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
          color: 'Black',
          rating: null,
          review: null
        }
      ],
      shipping: {
        carrier: 'fedex',
        carrierName: 'FedEx',
        trackingNumber: 'FX456789123',
        method: 'Overnight Delivery',
        cost: 199,
        estimatedDelivery: '2024-01-17',
        actualDelivery: '2024-01-18T11:20:00'
      },
      orderDate: '2024-01-14T11:45:00',
      shippedDate: '2024-01-14T18:30:00',
      deliveredDate: '2024-01-18T11:20:00',
      totalAmount: 1198,
      paymentMethod: 'Net Banking',
      paymentStatus: 'paid',
      deliveryTime: {
        expectedDays: 3,
        actualDays: 4,
        isEarly: false
      },
      feedback: null,
      deliveryProof: {
        type: 'otp',
        verificationCode: '****789',
        timestamp: '2024-01-18T11:20:00'
      },
      returnEligible: true,
      returnWindow: 30,
      tags: ['late_delivery', 'no_feedback', 'premium_product'],
      notes: 'Delivery was delayed by 1 day, customer not provided feedback yet'
    },
    {
      id: 'ORD-2024-004',
      orderNumber: 'UMI001237',
      customer: {
        name: 'Sneha Gupta',
        email: 'sneha.gupta@email.com',
        phone: '+91 65432 10987',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d3ccf?w=50&h=50&fit=crop&crop=face',
        isReturning: true,
        totalOrders: 22
      },
      shippingAddress: {
        name: 'Sneha Gupta',
        line1: '321 Park Street',
        line2: 'Flat 3C',
        city: 'Kolkata',
        state: 'West Bengal',
        pincode: '700016',
        country: 'India'
      },
      items: [
        {
          id: 'ITEM005',
          name: 'Motivational Mug Set',
          sku: 'MMS-004',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=60&h=60&fit=crop',
          quantity: 3,
          price: 399,
          color: 'White',
          rating: 2,
          review: 'One mug arrived broken. Quality is not as expected for the price.'
        }
      ],
      shipping: {
        carrier: 'dtdc',
        carrierName: 'DTDC',
        trackingNumber: 'DT789123456',
        method: 'Standard Delivery',
        cost: 79,
        estimatedDelivery: '2024-01-22',
        actualDelivery: '2024-01-21T09:15:00'
      },
      orderDate: '2024-01-16T14:30:00',
      shippedDate: '2024-01-17T10:00:00',
      deliveredDate: '2024-01-21T09:15:00',
      totalAmount: 1276,
      paymentMethod: 'UPI',
      paymentStatus: 'paid',
      deliveryTime: {
        expectedDays: 6,
        actualDays: 5,
        isEarly: true
      },
      feedback: {
        overallRating: 2,
        deliveryRating: 4,
        productRating: 2,
        serviceRating: 3,
        comment: 'Delivery was good but one mug was broken. Packaging needs improvement.',
        hasPhotos: true,
        isRecommended: false,
        submittedAt: '2024-01-21T15:30:00'
      },
      deliveryProof: {
        type: 'photo',
        url: 'https://images.unsplash.com/photo-1586627384406-16f0a8e12c2d?w=400&h=300&fit=crop',
        signedBy: 'Customer',
        timestamp: '2024-01-21T09:15:00'
      },
      returnEligible: true,
      returnWindow: 30,
      returnRequested: true,
      tags: ['damaged_item', 'poor_rating', 'vip_customer', 'return_requested'],
      notes: 'VIP customer reported damaged item, return initiated'
    }
  ]
  
  $: isMobile = innerWidth < 768
  
  // Filter and sort orders
  $: filteredOrders = deliveredOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.shipping.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesRating = filterRating === 'all' || 
                         (filterRating === 'no_rating' && !order.feedback) ||
                         (order.feedback && order.feedback.overallRating >= parseInt(filterRating))
    
    const matchesCarrier = filterCarrier === 'all' || order.shipping.carrier === filterCarrier
    
    return matchesSearch && matchesRating && matchesCarrier
  })
  
  $: sortedOrders = [...filteredOrders].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'deliveredDate':
        aVal = new Date(a.deliveredDate)
        bVal = new Date(b.deliveredDate)
        break
      case 'orderNumber':
        aVal = a.orderNumber.toLowerCase()
        bVal = b.orderNumber.toLowerCase()
        break
      case 'customer':
        aVal = a.customer.name.toLowerCase()
        bVal = b.customer.name.toLowerCase()
        break
      case 'rating':
        aVal = a.feedback ? a.feedback.overallRating : 0
        bVal = b.feedback ? b.feedback.overallRating : 0
        break
      case 'amount':
        aVal = a.totalAmount
        bVal = b.totalAmount
        break
      case 'deliveryTime':
        aVal = a.deliveryTime.actualDays
        bVal = b.deliveryTime.actualDays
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
    total: deliveredOrders.length,
    onTime: deliveredOrders.filter(o => o.deliveryTime.isEarly || o.deliveryTime.actualDays <= o.deliveryTime.expectedDays).length,
    early: deliveredOrders.filter(o => o.deliveryTime.isEarly).length,
    late: deliveredOrders.filter(o => !o.deliveryTime.isEarly && o.deliveryTime.actualDays > o.deliveryTime.expectedDays).length,
    withFeedback: deliveredOrders.filter(o => o.feedback).length,
    excellentRating: deliveredOrders.filter(o => o.feedback && o.feedback.overallRating >= 4).length,
    returnRequests: deliveredOrders.filter(o => o.returnRequested).length,
    averageRating: deliveredOrders.filter(o => o.feedback).reduce((sum, o) => sum + o.feedback.overallRating, 0) / deliveredOrders.filter(o => o.feedback).length || 0
  }
  
  function loadDeliveredOrders() {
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
  
  function openDeliveryModal(order) {
    selectedOrder = order
    showDeliveryModal = true
  }
  
  function openFeedbackModal(order) {
    selectedOrder = order
    showFeedbackModal = true
  }
  
  function openReturnModal(order) {
    selectedOrder = order
    showReturnModal = true
  }
  
  function closeModals() {
    showDeliveryModal = false
    showFeedbackModal = false
    showReturnModal = false
    selectedOrder = null
  }
  
  function requestFeedback(orderId) {
    if (confirm('Send feedback request email to customer?')) {
      alert(`Feedback request sent for order ${orderId}!`)
    }
  }
  
  function processReturn(orderId) {
    if (confirm('Process return request for this order?')) {
      alert(`Return request processed for order ${orderId}!`)
      loadDeliveredOrders()
    }
  }
  
  function bulkRequestFeedback() {
    if (confirm(`Send feedback requests for ${selectedOrders.length} selected orders?`)) {
      alert(`Feedback requests sent for ${selectedOrders.length} orders!`)
      selectedOrders = []
    }
  }
  
  function reorderItems(orderId) {
    if (confirm('Create reorder for this customer?')) {
      alert(`Reorder created for order ${orderId}!`)
    }
  }
  
  function exportOrders() {
    alert('Exporting delivered orders to CSV...')
  }
  
  function generateDeliveryReport() {
    alert('Generating delivery performance report...')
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
  
  function formatDateShort(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short'
    })
  }
  
  function getRatingStars(rating) {
    if (!rating) return '⭐⭐⭐⭐⭐'.split('').map(() => '☆').join('')
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating)
  }
  
  function getRatingColor(rating) {
    if (!rating) return 'text-gray-400'
    if (rating >= 4) return 'text-green-600 dark:text-green-400'
    if (rating >= 3) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }
  
  function getDeliveryStatusColor(deliveryTime) {
    if (deliveryTime.isEarly) return 'text-green-600 dark:text-green-400'
    if (deliveryTime.actualDays <= deliveryTime.expectedDays) return 'text-blue-600 dark:text-blue-400'
    return 'text-red-600 dark:text-red-400'
  }
  
  function getDeliveryStatusLabel(deliveryTime) {
    if (deliveryTime.isEarly) return '🚀 Early Delivery'
    if (deliveryTime.actualDays <= deliveryTime.expectedDays) return '✅ On Time'
    return '⏰ Late Delivery'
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
  
  function getDaysFromDelivery(deliveredDate) {
    const today = new Date()
    const delivered = new Date(deliveredDate)
    const diffTime = today - delivered
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Yesterday'
    return `${diffDays} days ago`
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Delivered Orders - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Delivered Orders</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">✅</span>
        Delivered Orders
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {filteredOrders.length} orders • {orderStats.withFeedback} with feedback • {orderStats.averageRating.toFixed(1)}⭐ avg rating
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      <button 
        on:click={generateDeliveryReport}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        Delivery Report
      </button>
      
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
        on:click={() => loadDeliveredOrders()}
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
  
  <!-- DELIVERY STATISTICS -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {#each [
      { title: 'Total Delivered', value: orderStats.total, subtitle: `${orderStats.onTime} on time`, icon: '✅', color: 'from-green-500 to-emerald-600' },
      { title: 'Early Deliveries', value: orderStats.early, subtitle: `${((orderStats.early / orderStats.total) * 100).toFixed(1)}%`, icon: '🚀', color: 'from-blue-500 to-cyan-600' },
      { title: 'Customer Reviews', value: orderStats.withFeedback, subtitle: `${orderStats.averageRating.toFixed(1)}⭐ average`, icon: '⭐', color: 'from-yellow-500 to-orange-600' },
      { title: 'Return Requests', value: orderStats.returnRequests, subtitle: `${((orderStats.returnRequests / orderStats.total) * 100).toFixed(1)}%`, icon: '🔄', color: 'from-red-500 to-pink-600' }
    ] as stat, i}
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-all" style="animation-delay: {i * 100}ms">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{stat.title}</h3>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{formatNumber(stat.value)}</p>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">{stat.subtitle}</p>
          </div>
          <div class="p-3 bg-gradient-to-r {stat.color} rounded-xl shadow-lg">
            <span class="text-3xl">{stat.icon}</span>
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
        <select bind:value={filterRating} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          {#each ratingOptions as rating}
            <option value={rating.value}>{rating.label}</option>
          {/each}
        </select>
        
        <select bind:value={filterCarrier} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          {#each carrierOptions as carrier}
            <option value={carrier.value}>{carrier.label}</option>
          {/each}
        </select>
        
        <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          <option value="deliveredDate">Sort by Delivery Date</option>
          <option value="orderNumber">Sort by Order Number</option>
          <option value="customer">Sort by Customer</option>
          <option value="rating">Sort by Rating</option>
          <option value="amount">Sort by Amount</option>
          <option value="deliveryTime">Sort by Delivery Time</option>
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
            on:click={bulkRequestFeedback}
            class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            Request Feedback
          </button>
          <button 
            class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
          >
            Send Thank You Email
          </button>
          <button 
            class="px-3 py-1 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition-colors"
          >
            Offer Reorder Discount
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
        <span class="ml-3 text-gray-600 dark:text-gray-400">Loading delivered orders...</span>
      </div>
    {:else if paginatedOrders.length === 0}
      <!-- Empty State -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-12">
        <div class="flex flex-col items-center justify-center">
          <div class="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <span class="text-4xl">✅</span>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Delivered Orders Found</h3>
          <p class="text-gray-600 dark:text-gray-400 text-center">
            {searchQuery ? 'No orders match your search criteria.' : 'No delivered orders available.'}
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
                  <span class="inline-flex px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                    ✅ Delivered
                  </span>
                  {#if order.returnRequested}
                    <span class="inline-flex px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">
                      🔄 Return Requested
                    </span>
                  {/if}
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  Delivered {getDaysFromDelivery(order.deliveredDate)} • {formatDateShort(order.deliveredDate)}
                </p>
              </div>
            </div>
            
            <div class="text-right">
              <p class="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(order.totalAmount)}</p>
              <div class="flex items-center space-x-2 mt-1">
                {#if order.feedback}
                  <div class="flex items-center space-x-1">
                    <span class="{getRatingColor(order.feedback.overallRating)}">{getRatingStars(order.feedback.overallRating)}</span>
                    <span class="text-sm text-gray-600 dark:text-gray-400">({order.feedback.overallRating})</span>
                  </div>
                {:else}
                  <span class="text-sm text-gray-500 dark:text-gray-400">No rating</span>
                {/if}
              </div>
            </div>
          </div>
          
          <!-- Customer and Delivery Info -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            <!-- Customer Info -->
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white mb-3">Customer Details</h4>
              <div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <img src={order.customer.avatar} alt={order.customer.name} class="w-12 h-12 rounded-full" />
                <div>
                  <div class="flex items-center space-x-2">
                    <p class="font-medium text-gray-900 dark:text-white">{order.customer.name}</p>
                    {#if order.customer.isReturning}
                      <span class="inline-flex px-2 py-1 text-xs bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 rounded-full">
                        VIP
                      </span>
                    {/if}
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{order.customer.email}</p>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{order.customer.totalOrders} total orders</p>
                </div>
              </div>
            </div>
            
            <!-- Delivery Performance -->
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white mb-3">Delivery Performance</h4>
              <div class="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Delivery Status</span>
                  <span class="text-sm font-semibold {getDeliveryStatusColor(order.deliveryTime)}">
                    {getDeliveryStatusLabel(order.deliveryTime)}
                  </span>
                </div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Expected</span>
                  <span class="text-sm text-gray-900 dark:text-white">{order.deliveryTime.expectedDays} days</span>
                </div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Actual</span>
                  <span class="text-sm text-gray-900 dark:text-white">{order.deliveryTime.actualDays} days</span>
                </div>
                <div class="flex items-center space-x-2">
                  <span class="text-xl">{getCarrierLogo(order.shipping.carrier)}</span>
                  <span class="text-sm font-medium text-gray-900 dark:text-white">{order.shipping.carrierName}</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Items with Reviews -->
          <div class="mb-4">
            <h4 class="font-medium text-gray-900 dark:text-white mb-3">Order Items & Reviews</h4>
            <div class="space-y-3">
              {#each order.items as item}
                <div class="flex items-start space-x-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <img src={item.image} alt={item.name} class="w-16 h-16 rounded-lg object-cover" />
                  <div class="flex-1">
                    <div class="flex items-start justify-between">
                      <div>
                        <p class="font-medium text-gray-900 dark:text-white">{item.name}</p>
                        <p class="text-sm text-gray-600 dark:text-gray-400">SKU: {item.sku} • Qty: {item.quantity}</p>
                        {#if item.size || item.color}
                          <p class="text-sm text-gray-600 dark:text-gray-400">
                            {#if item.size}Size: {item.size}{/if}
                            {#if item.size && item.color} • {/if}
                            {#if item.color}Color: {item.color}{/if}
                          </p>
                        {/if}
                      </div>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatCurrency(item.price)}</span>
                    </div>
                    
                    {#if item.rating || item.review}
                      <div class="mt-2 p-2 bg-white dark:bg-gray-600 rounded">
                        {#if item.rating}
                          <div class="flex items-center space-x-2 mb-1">
                            <span class="{getRatingColor(item.rating)}">{getRatingStars(item.rating)}</span>
                            <span class="text-sm text-gray-600 dark:text-gray-400">({item.rating}/5)</span>
                          </div>
                        {/if}
                        {#if item.review}
                          <p class="text-sm text-gray-700 dark:text-gray-300 italic">"{item.review}"</p>
                        {/if}
                      </div>
                    {:else}
                      <div class="mt-2">
                        <button 
                          on:click={() => requestFeedback(order.id)}
                          class="text-sm text-purple-600 hover:text-purple-800 font-medium"
                        >
                          Request Review
                        </button>
                      </div>
                    {/if}
                  </div>
                </div>
              {/each}
            </div>
          </div>
          
          <!-- Overall Feedback -->
          {#if order.feedback}
            <div class="mb-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-3">Customer Feedback</h4>
              <div class="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                  <div class="text-center">
                    <p class="text-sm text-blue-600 dark:text-blue-400">Overall Rating</p>
                    <div class="flex items-center justify-center space-x-1 mt-1">
                      <span class="{getRatingColor(order.feedback.overallRating)}">{getRatingStars(order.feedback.overallRating)}</span>
                      <span class="font-bold text-blue-800 dark:text-blue-300">({order.feedback.overallRating})</span>
                    </div>
                  </div>
                  <div class="text-center">
                    <p class="text-sm text-blue-600 dark:text-blue-400">Delivery Rating</p>
                    <div class="flex items-center justify-center space-x-1 mt-1">
                      <span class="{getRatingColor(order.feedback.deliveryRating)}">{getRatingStars(order.feedback.deliveryRating)}</span>
                      <span class="font-bold text-blue-800 dark:text-blue-300">({order.feedback.deliveryRating})</span>
                    </div>
                  </div>
                  <div class="text-center">
                    <p class="text-sm text-blue-600 dark:text-blue-400">Recommendation</p>
                    <span class="text-lg mt-1 block">{order.feedback.isRecommended ? '👍 Yes' : '👎 No'}</span>
                  </div>
                </div>
                {#if order.feedback.comment}
                  <div class="border-t border-blue-200 dark:border-blue-700 pt-3">
                    <p class="text-sm text-blue-800 dark:text-blue-300 italic">"{order.feedback.comment}"</p>
                    <p class="text-xs text-blue-600 dark:text-blue-400 mt-1">
                      Submitted on {formatDate(order.feedback.submittedAt)}
                      {#if order.feedback.hasPhotos}• 📷 Includes photos{/if}
                    </p>
                  </div>
                {/if}
              </div>
            </div>
          {/if}
          
          <!-- Delivery Proof -->
          {#if order.deliveryProof}
            <div class="mb-4">
              <h4 class="font-medium text-gray-900 dark:text-white mb-3">Delivery Proof</h4>
              <div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div class="text-2xl">
                  {#if order.deliveryProof.type === 'photo'}📷
                  {:else if order.deliveryProof.type === 'signature'}✍️
                  {:else}🔐{/if}
                </div>
                <div>
                  <p class="font-medium text-gray-900 dark:text-white">
                    {#if order.deliveryProof.type === 'photo'}Photo Proof
                    {:else if order.deliveryProof.type === 'signature'}Digital Signature
                    {:else}OTP Verification{/if}
                  </p>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    {#if order.deliveryProof.signedBy}Signed by: {order.deliveryProof.signedBy} • {/if}
                    {formatDate(order.deliveryProof.timestamp)}
                  </p>
                </div>
                {#if order.deliveryProof.url}
                  <button class="text-sm text-purple-600 hover:text-purple-800 font-medium">View Proof</button>
                {/if}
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
                on:click={() => openDeliveryModal(order)}
                class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                View Delivery Details
              </button>
              
              {#if order.feedback}
                <button 
                  on:click={() => openFeedbackModal(order)}
                  class="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                >
                  View Full Feedback
                </button>
              {:else}
                <button 
                  on:click={() => requestFeedback(order.id)}
                  class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  Request Feedback
                </button>
              {/if}
              
              <button 
                on:click={() => reorderItems(order.id)}
                class="px-3 py-1 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Create Reorder
              </button>
            </div>
            
            <div class="flex gap-2">
              {#if order.returnEligible && !order.returnRequested}
                <button 
                  on:click={() => openReturnModal(order)}
                  class="px-3 py-1 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition-colors"
                >
                  Process Return
                </button>
              {/if}
              
              {#if order.returnRequested}
                <button 
                  on:click={() => processReturn(order.id)}
                  class="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
                >
                  Handle Return Request
                </button>
              {/if}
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

<!-- DELIVERY DETAILS MODAL -->
{#if showDeliveryModal && selectedOrder}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Delivery Details</h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Delivery Summary -->
        <div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-6">
          <div class="flex items-center space-x-3 mb-3">
            <div class="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h4 class="font-semibold text-green-800 dark:text-green-300">Successfully Delivered</h4>
              <p class="text-sm text-green-600 dark:text-green-400">
                {formatDate(selectedOrder.deliveredDate)}
              </p>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-green-600 dark:text-green-400">Delivery Performance</p>
              <p class="font-semibold text-green-800 dark:text-green-300">
                {getDeliveryStatusLabel(selectedOrder.deliveryTime)}
              </p>
            </div>
            <div>
              <p class="text-sm text-green-600 dark:text-green-400">Carrier</p>
              <div class="flex items-center space-x-2">
                <span class="text-lg">{getCarrierLogo(selectedOrder.shipping.carrier)}</span>
                <span class="font-semibold text-green-800 dark:text-green-300">{selectedOrder.shipping.carrierName}</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Delivery Address -->
        <div class="mb-6">
          <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Delivery Address</h4>
          <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p class="text-gray-900 dark:text-white">
              {selectedOrder.shippingAddress.name}<br/>
              {selectedOrder.shippingAddress.line1}<br/>
              {#if selectedOrder.shippingAddress.line2}{selectedOrder.shippingAddress.line2}<br/>{/if}
              {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.pincode}<br/>
              {selectedOrder.shippingAddress.country}
            </p>
          </div>
        </div>
        
        <!-- Delivery Proof -->
        {#if selectedOrder.deliveryProof}
          <div class="mb-6">
            <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Delivery Verification</h4>
            <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="flex items-center space-x-3">
                <div class="text-3xl">
                  {#if selectedOrder.deliveryProof.type === 'photo'}📷
                  {:else if selectedOrder.deliveryProof.type === 'signature'}✍️
                  {:else}🔐{/if}
                </div>
                <div>
                  <p class="font-medium text-gray-900 dark:text-white">
                    {#if selectedOrder.deliveryProof.type === 'photo'}Photo Verification
                    {:else if selectedOrder.deliveryProof.type === 'signature'}Digital Signature
                    {:else}OTP Verification{/if}
                  </p>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    Verified at {formatDate(selectedOrder.deliveryProof.timestamp)}
                  </p>
                  {#if selectedOrder.deliveryProof.signedBy}
                    <p class="text-sm text-gray-600 dark:text-gray-400">Received by: {selectedOrder.deliveryProof.signedBy}</p>
                  {/if}
                </div>
              </div>
            </div>
          </div>
        {/if}
        
        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600">
          <button 
            on:click={closeModals}
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}

<!-- FEEDBACK MODAL -->
{#if showFeedbackModal && selectedOrder && selectedOrder.feedback}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Customer Feedback</h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Rating Breakdown -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {#each [
            { label: 'Overall Rating', value: selectedOrder.feedback.overallRating },
            { label: 'Product Quality', value: selectedOrder.feedback.productRating },
            { label: 'Delivery Service', value: selectedOrder.feedback.deliveryRating },
            { label: 'Customer Service', value: selectedOrder.feedback.serviceRating }
          ] as rating}
            <div class="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">{rating.label}</p>
              <div class="flex items-center justify-center space-x-1 mb-1">
                <span class="{getRatingColor(rating.value)}">{getRatingStars(rating.value)}</span>
              </div>
              <p class="font-bold text-gray-900 dark:text-white">{rating.value}/5</p>
            </div>
          {/each}
        </div>
        
        <!-- Comment -->
        {#if selectedOrder.feedback.comment}
          <div class="mb-6">
            <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Customer Comment</h4>
            <div class="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p class="text-gray-800 dark:text-gray-200 italic">"{selectedOrder.feedback.comment}"</p>
              <div class="flex items-center justify-between mt-3 pt-3 border-t border-blue-200 dark:border-blue-700">
                <p class="text-sm text-blue-600 dark:text-blue-400">
                  Submitted on {formatDate(selectedOrder.feedback.submittedAt)}
                </p>
                <div class="flex items-center space-x-4">
                  {#if selectedOrder.feedback.hasPhotos}
                    <span class="text-sm text-blue-600 dark:text-blue-400">📷 Includes photos</span>
                  {/if}
                  <span class="text-sm {selectedOrder.feedback.isRecommended ? 'text-green-600' : 'text-red-600'}">
                    {selectedOrder.feedback.isRecommended ? '👍 Recommends' : '👎 Does not recommend'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        {/if}
        
        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600">
          <button 
            on:click={closeModals}
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
          <button 
            class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Respond to Customer
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}

<!-- RETURN MODAL -->
{#if showReturnModal && selectedOrder}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Process Return</h3>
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
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Return window: {selectedOrder.returnWindow} days
              ({selectedOrder.returnWindow - Math.floor((new Date() - new Date(selectedOrder.deliveredDate)) / (1000 * 60 * 60 * 24))} days remaining)
            </p>
          </div>
          
          <div class="space-y-3">
            <button 
              on:click={() => {processReturn(selectedOrder.id); closeModals()}}
              class="w-full p-3 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <span class="font-medium text-gray-900 dark:text-white">Process Full Return</span>
              <p class="text-sm text-gray-600 dark:text-gray-400">Return all items in this order</p>
            </button>
            
            <button 
              class="w-full p-3 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <span class="font-medium text-gray-900 dark:text-white">Process Partial Return</span>
              <p class="text-sm text-gray-600 dark:text-gray-400">Return specific items only</p>
            </button>
            
            <button 
              class="w-full p-3 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <span class="font-medium text-gray-900 dark:text-white">Issue Refund</span>
              <p class="text-sm text-gray-600 dark:text-gray-400">Direct refund without return</p>
            </button>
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

