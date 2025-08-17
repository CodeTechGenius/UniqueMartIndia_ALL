<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let searchQuery = ''
  let selectedAlerts = []
  let currentPage = 1
  let itemsPerPage = 10
  let sortBy = 'urgency'
  let sortDirection = 'desc'
  let filterType = 'all'
  let filterStatus = 'all'
  let showBulkActions = false
  let showAlertModal = false
  let showSettingsModal = false
  let selectedAlert = null
  let autoRefresh = true
  let refreshInterval
  
  onMount(() => {
    mounted = true
    loadAlerts()
    
    // Auto-refresh every 30 seconds if enabled
    if (autoRefresh) {
      refreshInterval = setInterval(loadAlerts, 30000)
    }
    
    return () => {
      if (refreshInterval) clearInterval(refreshInterval)
    }
  })
  
  // Alert types
  const alertTypes = [
    { value: 'all', label: 'All Alerts' },
    { value: 'low_stock', label: 'Low Stock' },
    { value: 'out_of_stock', label: 'Out of Stock' },
    { value: 'overstock', label: 'Overstock' },
    { value: 'expiring', label: 'Expiring Soon' },
    { value: 'reorder', label: 'Reorder Point' },
    { value: 'price_change', label: 'Price Changes' }
  ]
  
  // Alert status options
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'acknowledged', label: 'Acknowledged' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'dismissed', label: 'Dismissed' }
  ]
  
  // Sample alerts data
  let alerts = [
    {
      id: 'ALT001',
      type: 'out_of_stock',
      urgency: 'critical',
      title: 'Product Out of Stock',
      message: 'Custom Galaxy T-Shirt is completely out of stock',
      product: {
        id: 'PROD001',
        name: 'Custom Galaxy T-Shirt',
        sku: 'CGT-001',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=60&h=60&fit=crop',
        currentStock: 0,
        reorderPoint: 10,
        category: 'Clothing'
      },
      status: 'active',
      createdAt: '2024-01-15T09:30:00',
      lastUpdated: '2024-01-15T09:30:00',
      affectedOrders: 5,
      estimatedLoss: 3495,
      autoActions: ['pause_advertising', 'notify_suppliers'],
      actions: []
    },
    {
      id: 'ALT002',
      type: 'low_stock',
      urgency: 'high',
      title: 'Low Stock Warning',
      message: 'Smart Fitness Watch stock is running low',
      product: {
        id: 'PROD002',
        name: 'Smart Fitness Watch Pro',
        sku: 'SFW-002',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&h=60&fit=crop',
        currentStock: 5,
        reorderPoint: 15,
        category: 'Electronics'
      },
      status: 'active',
      createdAt: '2024-01-15T08:15:00',
      lastUpdated: '2024-01-15T08:15:00',
      affectedOrders: 2,
      estimatedLoss: 4998,
      autoActions: ['create_purchase_order'],
      actions: []
    },
    {
      id: 'ALT003',
      type: 'reorder',
      urgency: 'medium',
      title: 'Reorder Point Reached',
      message: 'Camping LED Lantern has reached reorder point',
      product: {
        id: 'PROD003',
        name: 'Camping LED Lantern',
        sku: 'CLL-003',
        image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=60&h=60&fit=crop',
        currentStock: 8,
        reorderPoint: 8,
        category: 'Sports & Fitness'
      },
      status: 'acknowledged',
      createdAt: '2024-01-14T16:45:00',
      lastUpdated: '2024-01-15T10:20:00',
      affectedOrders: 0,
      estimatedLoss: 0,
      autoActions: ['notify_procurement'],
      actions: [
        { type: 'purchase_order_created', timestamp: '2024-01-15T10:20:00', user: 'Admin' }
      ]
    },
    {
      id: 'ALT004',
      type: 'overstock',
      urgency: 'low',
      title: 'Overstock Alert',
      message: 'Yoga Mat Premium has excess inventory',
      product: {
        id: 'PROD004',
        name: 'Yoga Mat Premium',
        sku: 'YMP-004',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=60&h=60&fit=crop',
        currentStock: 150,
        reorderPoint: 20,
        category: 'Sports & Fitness'
      },
      status: 'active',
      createdAt: '2024-01-14T11:30:00',
      lastUpdated: '2024-01-14T11:30:00',
      affectedOrders: 0,
      estimatedLoss: 0,
      autoActions: ['create_promotion'],
      actions: []
    },
    {
      id: 'ALT005',
      type: 'expiring',
      urgency: 'medium',
      title: 'Batch Expiring Soon',
      message: 'Organic Energy Bars batch expires in 7 days',
      product: {
        id: 'PROD005',
        name: 'Organic Energy Bars',
        sku: 'OEB-005',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=60&h=60&fit=crop',
        currentStock: 45,
        reorderPoint: 15,
        category: 'Food & Beverages',
        expiryDate: '2024-01-22'
      },
      status: 'active',
      createdAt: '2024-01-13T14:20:00',
      lastUpdated: '2024-01-13T14:20:00',
      affectedOrders: 0,
      estimatedLoss: 2250,
      autoActions: ['create_clearance_sale'],
      actions: []
    },
    {
      id: 'ALT006',
      type: 'price_change',
      urgency: 'low',
      title: 'Supplier Price Increase',
      message: 'Gaming Mouse RGB supplier increased price by 15%',
      product: {
        id: 'PROD006',
        name: 'Gaming Mouse RGB',
        sku: 'GMR-006',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=60&h=60&fit=crop',
        currentStock: 25,
        reorderPoint: 10,
        category: 'Electronics'
      },
      status: 'acknowledged',
      createdAt: '2024-01-12T09:45:00',
      lastUpdated: '2024-01-14T15:30:00',
      affectedOrders: 0,
      estimatedLoss: 0,
      autoActions: ['update_pricing'],
      actions: [
        { type: 'price_updated', timestamp: '2024-01-14T15:30:00', user: 'Admin' },
        { type: 'margin_recalculated', timestamp: '2024-01-14T15:35:00', user: 'System' }
      ]
    }
  ]
  
  // Alert settings
  let alertSettings = {
    lowStockThreshold: 10,
    criticalStockThreshold: 5,
    overstockMultiplier: 5,
    expiryWarningDays: 7,
    autoReorderEnabled: true,
    emailNotifications: true,
    smsNotifications: false,
    slackNotifications: true,
    checkInterval: 30, // minutes
    workingHoursOnly: false
  }
  
  $: isMobile = innerWidth < 768
  
  // Filter and sort alerts
  $: filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesType = filterType === 'all' || alert.type === filterType
    const matchesStatus = filterStatus === 'all' || alert.status === filterStatus
    
    return matchesSearch && matchesType && matchesStatus
  })
  
  $: sortedAlerts = [...filteredAlerts].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'urgency':
        const urgencyOrder = { critical: 3, high: 2, medium: 1, low: 0 }
        aVal = urgencyOrder[a.urgency]
        bVal = urgencyOrder[b.urgency]
        break
      case 'date':
        aVal = new Date(a.createdAt)
        bVal = new Date(b.createdAt)
        break
      case 'product':
        aVal = a.product.name.toLowerCase()
        bVal = b.product.name.toLowerCase()
        break
      case 'type':
        aVal = a.type
        bVal = b.type
        break
      case 'stock':
        aVal = a.product.currentStock
        bVal = b.product.currentStock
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
  
  $: paginatedAlerts = sortedAlerts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  
  $: totalPages = Math.ceil(sortedAlerts.length / itemsPerPage)
  $: showBulkActions = selectedAlerts.length > 0
  
  // Alert statistics
  $: alertStats = {
    total: alerts.length,
    critical: alerts.filter(a => a.urgency === 'critical').length,
    high: alerts.filter(a => a.urgency === 'high').length,
    active: alerts.filter(a => a.status === 'active').length,
    outOfStock: alerts.filter(a => a.type === 'out_of_stock').length,
    lowStock: alerts.filter(a => a.type === 'low_stock').length,
    totalLoss: alerts.reduce((sum, a) => sum + a.estimatedLoss, 0)
  }
  
  function loadAlerts() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
    }, 1000)
  }
  
  function toggleAutoRefresh() {
    autoRefresh = !autoRefresh
    
    if (autoRefresh) {
      refreshInterval = setInterval(loadAlerts, 30000)
    } else {
      if (refreshInterval) {
        clearInterval(refreshInterval)
        refreshInterval = null
      }
    }
  }
  
  function toggleAlertSelection(alertId) {
    if (selectedAlerts.includes(alertId)) {
      selectedAlerts = selectedAlerts.filter(id => id !== alertId)
    } else {
      selectedAlerts = [...selectedAlerts, alertId]
    }
  }
  
  function selectAllAlerts() {
    if (selectedAlerts.length === paginatedAlerts.length) {
      selectedAlerts = []
    } else {
      selectedAlerts = paginatedAlerts.map(alert => alert.id)
    }
  }
  
  function clearSelection() {
    selectedAlerts = []
  }
  
  function openAlertModal(alert) {
    selectedAlert = alert
    showAlertModal = true
  }
  
  function openSettingsModal() {
    showSettingsModal = true
  }
  
  function closeModals() {
    showAlertModal = false
    showSettingsModal = false
    selectedAlert = null
  }
  
  function acknowledgeAlert(alertId) {
    if (confirm('Mark this alert as acknowledged?')) {
      isLoading = true
      setTimeout(() => {
        alert(`Alert ${alertId} acknowledged!`)
        isLoading = false
        loadAlerts()
      }, 1000)
    }
  }
  
  function resolveAlert(alertId) {
    if (confirm('Mark this alert as resolved?')) {
      isLoading = true
      setTimeout(() => {
        alert(`Alert ${alertId} resolved!`)
        isLoading = false
        loadAlerts()
      }, 1000)
    }
  }
  
  function dismissAlert(alertId) {
    if (confirm('Dismiss this alert? It will be hidden from the active list.')) {
      isLoading = true
      setTimeout(() => {
        alert(`Alert ${alertId} dismissed!`)
        isLoading = false
        loadAlerts()
      }, 1000)
    }
  }
  
  function bulkAcknowledge() {
    if (confirm(`Acknowledge ${selectedAlerts.length} selected alerts?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedAlerts.length} alerts acknowledged!`)
        selectedAlerts = []
        isLoading = false
        loadAlerts()
      }, 1500)
    }
  }
  
  function bulkResolve() {
    if (confirm(`Resolve ${selectedAlerts.length} selected alerts?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedAlerts.length} alerts resolved!`)
        selectedAlerts = []
        isLoading = false
        loadAlerts()
      }, 1500)
    }
  }
  
  function createPurchaseOrder(productId) {
    if (confirm('Create purchase order for this product?')) {
      alert(`Purchase order created for product ${productId}!`)
      loadAlerts()
    }
  }
  
  function adjustStock(productId) {
    const newStock = prompt('Enter new stock quantity:')
    if (newStock && !isNaN(newStock)) {
      alert(`Stock adjusted to ${newStock} for product ${productId}!`)
      loadAlerts()
    }
  }
  
  function createPromotion(productId) {
    if (confirm('Create promotion for this product?')) {
      alert(`Promotion created for product ${productId}!`)
      loadAlerts()
    }
  }
  
  function saveSettings() {
    isLoading = true
    setTimeout(() => {
      alert('Alert settings saved successfully!')
      closeModals()
      isLoading = false
    }, 1000)
  }
  
  function exportAlerts() {
    alert('Exporting alerts to CSV...')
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
  
  function getUrgencyColor(urgency) {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'low': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getStatusColor(status) {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'acknowledged': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'resolved': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'dismissed': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getTypeIcon(type) {
    switch (type) {
      case 'out_of_stock': return '🚫'
      case 'low_stock': return '⚠️'
      case 'overstock': return '📈'
      case 'expiring': return '⏰'
      case 'reorder': return '🔄'
      case 'price_change': return '💰'
      default: return '📋'
    }
  }
  
  function getTypeLabel(type) {
    switch (type) {
      case 'out_of_stock': return 'Out of Stock'
      case 'low_stock': return 'Low Stock'
      case 'overstock': return 'Overstock'
      case 'expiring': return 'Expiring Soon'
      case 'reorder': return 'Reorder Point'
      case 'price_change': return 'Price Change'
      default: return type
    }
  }
  
  function getStockStatus(product) {
    if (product.currentStock === 0) return 'Out of Stock'
    if (product.currentStock <= product.reorderPoint) return 'Low Stock'
    if (product.currentStock > product.reorderPoint * 3) return 'Overstock'
    return 'Normal'
  }
  
  function getStockStatusColor(product) {
    const status = getStockStatus(product)
    switch (status) {
      case 'Out of Stock': return 'text-red-600 dark:text-red-400'
      case 'Low Stock': return 'text-orange-600 dark:text-orange-400'
      case 'Overstock': return 'text-blue-600 dark:text-blue-400'
      default: return 'text-green-600 dark:text-green-400'
    }
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Inventory Alerts - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Alerts</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">🚨</span>
        Inventory Alerts
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {filteredAlerts.length} alerts • {alertStats.active} active • {alertStats.critical} critical
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      <button 
        on:click={toggleAutoRefresh}
        class="px-4 py-2 {autoRefresh ? 'bg-green-600 text-white' : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'} rounded-lg hover:shadow-lg transition-all"
      >
        <div class="flex items-center space-x-2">
          <div class="w-2 h-2 rounded-full {autoRefresh ? 'bg-white animate-pulse' : 'bg-green-500'}"></div>
          <span>{autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}</span>
        </div>
      </button>
      
      <button 
        on:click={openSettingsModal}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Settings
      </button>
      
      <button 
        on:click={exportAlerts}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      
      <button 
        on:click={() => loadAlerts()}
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
  
  <!-- ALERT STATISTICS -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    {#each [
      { 
        title: 'Total Alerts',
        value: alertStats.total,
        subtitle: `${alertStats.active} active`,
        icon: '🚨',
        color: 'from-purple-500 to-pink-600',
        bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
      },
      {
        title: 'Critical Alerts', 
        value: alertStats.critical,
        subtitle: `${alertStats.high} high priority`,
        icon: '🔴',
        color: 'from-red-500 to-pink-600',
        bgColor: 'from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20'
      },
      {
        title: 'Stock Issues',
        value: alertStats.outOfStock + alertStats.lowStock,
        subtitle: `${alertStats.outOfStock} out of stock`,
        icon: '📦',
        color: 'from-orange-500 to-red-600',
        bgColor: 'from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20'
      },
      {
        title: 'Potential Loss',
        value: formatCurrency(alertStats.totalLoss),
        subtitle: 'Estimated revenue loss',
        icon: '💸',
        color: 'from-yellow-500 to-orange-600',
        bgColor: 'from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20'
      }
    ] as stat, i}
      <div class="bg-gradient-to-br {stat.bgColor} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden p-4 lg:p-6 border border-white/20 group" style="animation-delay: {i * 100}ms">
        <div class="flex items-center justify-between mb-3">
          <div class="p-3 bg-gradient-to-r {stat.color} rounded-xl shadow-lg transform group-hover:scale-110 transition-transform">
            <span class="text-2xl">{stat.icon}</span>
          </div>
        </div>
        
        <div>
          <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1">{typeof stat.value === 'number' ? formatNumber(stat.value) : stat.value}</h3>
          <p class="text-gray-700 dark:text-gray-300 text-sm font-medium">{stat.title}</p>
          <p class="text-gray-600 dark:text-gray-400 text-xs mt-1">{stat.subtitle}</p>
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
          placeholder="Search alerts by product, SKU, or message..."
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
            <span class="text-gray-600 dark:text-gray-400">{selectedAlerts.length} selected</span>
            <button on:click={clearSelection} class="text-purple-600 hover:text-purple-800 font-medium">Clear</button>
          </div>
        {:else}
          <button on:click={selectAllAlerts} class="text-sm text-purple-600 hover:text-purple-800 font-medium">
            Select All ({paginatedAlerts.length})
          </button>
        {/if}
      </div>
      
      <div class="flex items-center space-x-4">
        <select bind:value={filterType} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          {#each alertTypes as type}
            <option value={type.value}>{type.label}</option>
          {/each}
        </select>
        
        <select bind:value={filterStatus} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          {#each statusOptions as status}
            <option value={status.value}>{status.label}</option>
          {/each}
        </select>
        
        <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          <option value="urgency">Sort by Urgency</option>
          <option value="date">Sort by Date</option>
          <option value="product">Sort by Product</option>
          <option value="type">Sort by Type</option>
          <option value="stock">Sort by Stock Level</option>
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
            on:click={bulkAcknowledge}
            class="px-3 py-1 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition-colors"
          >
            Acknowledge Selected
          </button>
          <button 
            on:click={bulkResolve}
            class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
          >
            Resolve Selected
          </button>
        </div>
      </div>
    {/if}
  </div>
  
  <!-- ALERTS LIST -->
  <div class="space-y-4">
    {#if isLoading}
      <!-- Loading State -->
      <div class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span class="ml-3 text-gray-600 dark:text-gray-400">Loading alerts...</span>
      </div>
    {:else if paginatedAlerts.length === 0}
      <!-- Empty State -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-12">
        <div class="flex flex-col items-center justify-center">
          <div class="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <span class="text-4xl">🚨</span>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Alerts Found</h3>
          <p class="text-gray-600 dark:text-gray-400 text-center">
            {searchQuery ? 'No alerts match your search criteria.' : 'All inventory levels are healthy!'}
          </p>
        </div>
      </div>
    {:else}
      {#each paginatedAlerts as alert, i}
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 {alert.urgency === 'critical' ? 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/10' : ''}" style="animation-delay: {i * 100}ms">
          
          <!-- Alert Header -->
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center space-x-3">
              <input 
                type="checkbox" 
                checked={selectedAlerts.includes(alert.id)}
                on:change={() => toggleAlertSelection(alert.id)}
                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" 
              />
              
              <div class="flex items-center space-x-2">
                <span class="text-2xl">{getTypeIcon(alert.type)}</span>
                <div>
                  <h3 class="font-semibold text-gray-900 dark:text-white">{alert.title}</h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{alert.message}</p>
                </div>
              </div>
            </div>
            
            <div class="flex items-center space-x-2">
              <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getUrgencyColor(alert.urgency)}">
                {alert.urgency}
              </span>
              <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(alert.status)}">
                {alert.status}
              </span>
            </div>
          </div>
          
          <!-- Product Info -->
          <div class="flex items-center space-x-4 mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <img src={alert.product.image} alt={alert.product.name} class="w-12 h-12 rounded-lg object-cover" />
            <div class="flex-1">
              <h4 class="font-medium text-gray-900 dark:text-white">{alert.product.name}</h4>
              <p class="text-sm text-gray-600 dark:text-gray-400">SKU: {alert.product.sku} • {alert.product.category}</p>
            </div>
            <div class="text-right">
              <p class="text-sm font-semibold {getStockStatusColor(alert.product)}">
                {getStockStatus(alert.product)}
              </p>
              <p class="text-xs text-gray-500 dark:text-gray-400">
                Stock: {alert.product.currentStock} / Reorder: {alert.product.reorderPoint}
              </p>
            </div>
          </div>
          
          <!-- Alert Details -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <span class="text-xs text-gray-500 dark:text-gray-400">Created</span>
              <p class="font-semibold text-gray-900 dark:text-white">{formatDate(alert.createdAt)}</p>
            </div>
            <div>
              <span class="text-xs text-gray-500 dark:text-gray-400">Affected Orders</span>
              <p class="font-semibold text-gray-900 dark:text-white">{alert.affectedOrders}</p>
            </div>
            <div>
              <span class="text-xs text-gray-500 dark:text-gray-400">Potential Loss</span>
              <p class="font-semibold text-gray-900 dark:text-white">{formatCurrency(alert.estimatedLoss)}</p>
            </div>
          </div>
          
          <!-- Auto Actions -->
          {#if alert.autoActions.length > 0}
            <div class="mb-4">
              <h5 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Automated Actions:</h5>
              <div class="flex flex-wrap gap-2">
                {#each alert.autoActions as action}
                  <span class="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">
                    {action.replace('_', ' ')}
                  </span>
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- Action History -->
          {#if alert.actions.length > 0}
            <div class="mb-4">
              <h5 class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Action History:</h5>
              <div class="space-y-1">
                {#each alert.actions as action}
                  <div class="text-xs text-gray-600 dark:text-gray-400">
                    {action.type.replace('_', ' ')} by {action.user} - {formatDate(action.timestamp)}
                  </div>
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- Actions -->
          <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200 dark:border-gray-600">
            <div class="flex flex-wrap gap-2">
              <button 
                on:click={() => openAlertModal(alert)}
                class="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
              >
                View Details
              </button>
              
              {#if alert.type === 'low_stock' || alert.type === 'out_of_stock'}
                <button 
                  on:click={() => createPurchaseOrder(alert.product.id)}
                  class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create PO
                </button>
                <button 
                  on:click={() => adjustStock(alert.product.id)}
                  class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  Adjust Stock
                </button>
              {/if}
              
              {#if alert.type === 'overstock' || alert.type === 'expiring'}
                <button 
                  on:click={() => createPromotion(alert.product.id)}
                  class="px-3 py-1 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition-colors"
                >
                  Create Promotion
                </button>
              {/if}
            </div>
            
            <div class="flex gap-2">
              {#if alert.status === 'active'}
                <button 
                  on:click={() => acknowledgeAlert(alert.id)}
                  class="px-3 py-1 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Acknowledge
                </button>
              {/if}
              
              {#if alert.status !== 'resolved'}
                <button 
                  on:click={() => resolveAlert(alert.id)}
                  class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  Resolve
                </button>
              {/if}
              
              <button 
                on:click={() => dismissAlert(alert.id)}
                class="px-3 py-1 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
              >
                Dismiss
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
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedAlerts.length)} of {sortedAlerts.length} alerts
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

<!-- ALERT DETAIL MODAL -->
{#if showAlertModal && selectedAlert}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Alert Details</h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div class="space-y-6">
          <!-- Alert Info -->
          <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div class="flex items-center space-x-3 mb-3">
              <span class="text-3xl">{getTypeIcon(selectedAlert.type)}</span>
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-white">{selectedAlert.title}</h4>
                <p class="text-sm text-gray-600 dark:text-gray-400">{getTypeLabel(selectedAlert.type)}</p>
              </div>
            </div>
            <p class="text-gray-700 dark:text-gray-300">{selectedAlert.message}</p>
          </div>
          
          <!-- Product Details -->
          <div>
            <h5 class="font-medium text-gray-900 dark:text-white mb-3">Product Information</h5>
            <div class="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <img src={selectedAlert.product.image} alt={selectedAlert.product.name} class="w-16 h-16 rounded-lg object-cover" />
              <div class="flex-1">
                <h6 class="font-medium text-gray-900 dark:text-white">{selectedAlert.product.name}</h6>
                <p class="text-sm text-gray-600 dark:text-gray-400">SKU: {selectedAlert.product.sku}</p>
                <p class="text-sm text-gray-600 dark:text-gray-400">Category: {selectedAlert.product.category}</p>
              </div>
              <div class="text-right">
                <p class="text-sm font-semibold {getStockStatusColor(selectedAlert.product)}">
                  {getStockStatus(selectedAlert.product)}
                </p>
                <p class="text-xs text-gray-500">Current: {selectedAlert.product.currentStock}</p>
                <p class="text-xs text-gray-500">Reorder: {selectedAlert.product.reorderPoint}</p>
              </div>
            </div>
          </div>
          
          <!-- Alert Status and Timeline -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <h5 class="font-medium text-gray-900 dark:text-white mb-2">Status</h5>
              <div class="space-y-2">
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Urgency:</span>
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getUrgencyColor(selectedAlert.urgency)}">
                    {selectedAlert.urgency}
                  </span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Status:</span>
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(selectedAlert.status)}">
                    {selectedAlert.status}
                  </span>
                </div>
              </div>
            </div>
            
            <div>
              <h5 class="font-medium text-gray-900 dark:text-white mb-2">Impact</h5>
              <div class="space-y-2">
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Affected Orders:</span>
                  <span class="font-semibold text-gray-900 dark:text-white">{selectedAlert.affectedOrders}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600 dark:text-gray-400">Potential Loss:</span>
                  <span class="font-semibold text-gray-900 dark:text-white">{formatCurrency(selectedAlert.estimatedLoss)}</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Action History -->
          {#if selectedAlert.actions.length > 0}
            <div>
              <h5 class="font-medium text-gray-900 dark:text-white mb-3">Action History</h5>
              <div class="space-y-2">
                {#each selectedAlert.actions as action}
                  <div class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <p class="font-medium text-gray-900 dark:text-white">{action.type.replace('_', ' ')}</p>
                      <p class="text-sm text-gray-600 dark:text-gray-400">by {action.user}</p>
                    </div>
                    <span class="text-sm text-gray-500">{formatDate(action.timestamp)}</span>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
        </div>
        
        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600 mt-6">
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

<!-- SETTINGS MODAL -->
{#if showSettingsModal}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Alert Settings</h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form on:submit|preventDefault={saveSettings} class="space-y-6">
          <!-- Stock Thresholds -->
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-4">Stock Thresholds</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Low Stock Threshold
                </label>
                <input
                  type="number"
                  bind:value={alertSettings.lowStockThreshold}
                  min="1"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Critical Stock Threshold
                </label>
                <input
                  type="number"
                  bind:value={alertSettings.criticalStockThreshold}
                  min="0"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Overstock Multiplier
                </label>
                <input
                  type="number"
                  bind:value={alertSettings.overstockMultiplier}
                  min="2"
                  step="0.1"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
          
          <!-- Expiry Settings -->
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-4">Expiry Settings</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Expiry Warning (Days)
                </label>
                <input
                  type="number"
                  bind:value={alertSettings.expiryWarningDays}
                  min="1"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Check Interval (Minutes)
                </label>
                <input
                  type="number"
                  bind:value={alertSettings.checkInterval}
                  min="5"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
          
          <!-- Automation Settings -->
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-4">Automation</h4>
            <div class="space-y-4">
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={alertSettings.autoReorderEnabled}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Enable automatic reorder suggestions</span>
              </label>
              
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={alertSettings.workingHoursOnly}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Send alerts only during working hours</span>
              </label>
            </div>
          </div>
          
          <!-- Notification Settings -->
          <div>
            <h4 class="font-medium text-gray-900 dark:text-white mb-4">Notifications</h4>
            <div class="space-y-4">
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={alertSettings.emailNotifications}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Email notifications</span>
              </label>
              
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={alertSettings.smsNotifications}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">SMS notifications</span>
              </label>
              
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={alertSettings.slackNotifications}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Slack notifications</span>
              </label>
            </div>
          </div>
          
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
              {isLoading ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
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
