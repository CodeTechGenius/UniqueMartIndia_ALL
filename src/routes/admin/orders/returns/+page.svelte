<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let searchQuery = ''
  let selectedReturns = []
  let currentPage = 1
  let itemsPerPage = 10
  let sortBy = 'requestDate'
  let sortDirection = 'desc'
  let filterStatus = 'all'
  let filterReason = 'all'
  let filterDateRange = '30d'
  let showBulkActions = false
  let showReturnModal = false
  let showApprovalModal = false
  let showRefundModal = false
  let selectedReturn = null
  let activeTab = 'pending'
  
  onMount(() => {
    mounted = true
    loadReturns()
  })
  
  // Filter options
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending Review' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'in_transit', label: 'In Transit' },
    { value: 'received', label: 'Received' },
    { value: 'refunded', label: 'Refunded' },
    { value: 'completed', label: 'Completed' }
  ]
  
  const reasonOptions = [
    { value: 'all', label: 'All Reasons' },
    { value: 'damaged', label: 'Damaged/Defective' },
    { value: 'wrong_item', label: 'Wrong Item' },
    { value: 'not_as_described', label: 'Not as Described' },
    { value: 'size_issue', label: 'Size Issue' },
    { value: 'quality_issue', label: 'Quality Issue' },
    { value: 'changed_mind', label: 'Changed Mind' },
    { value: 'duplicate_order', label: 'Duplicate Order' },
    { value: 'other', label: 'Other' }
  ]
  
  // Sample return requests data
  let returns = [
    {
      id: 'RET-2024-001',
      orderNumber: 'UMI001234',
      returnNumber: 'RET001234',
      customer: {
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 98765 43210',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
        isVip: true,
        totalOrders: 12,
        previousReturns: 1
      },
      items: [
        {
          id: 'ITEM001',
          name: 'Custom Galaxy T-Shirt',
          sku: 'CGT-001',
          image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=60&h=60&fit=crop',
          quantity: 1,
          quantityToReturn: 1,
          price: 699,
          size: 'L',
          color: 'Navy Blue',
          condition: 'Used - Good'
        }
      ],
      returnReason: 'size_issue',
      returnReasonText: 'Size too small, need XL instead',
      customerComments: 'Product quality is good but size runs small. Would like to exchange for XL size.',
      status: 'pending',
      priority: 'normal',
      requestDate: '2024-01-20T14:30:00',
      deliveredDate: '2024-01-17T16:45:00',
      returnType: 'exchange',
      refundAmount: 0,
      refundMethod: null,
      originalOrderAmount: 1497,
      shipping: {
        returnLabel: 'generated',
        returnTrackingNumber: 'RET123456789',
        returnCarrier: 'delhivery',
        returnShippingCost: 0,
        prepaidReturn: true
      },
      timeline: [
        {
          status: 'requested',
          timestamp: '2024-01-20T14:30:00',
          description: 'Return request submitted by customer',
          user: 'Customer',
          automated: false
        }
      ],
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=300&h=300&fit=crop'
      ],
      tags: ['size_issue', 'exchange_request', 'vip_customer'],
      assignedTo: null,
      internalNotes: [],
      estimatedProcessingTime: '3-5 days',
      returnWindow: '30 days',
      isWithinWindow: true
    },
    {
      id: 'RET-2024-002',
      orderNumber: 'UMI001235',
      returnNumber: 'RET001235',
      customer: {
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 87654 32109',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face',
        isVip: false,
        totalOrders: 3,
        previousReturns: 0
      },
      items: [
        {
          id: 'ITEM002',
          name: 'Smart Fitness Watch Pro',
          sku: 'SFW-002',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&h=60&fit=crop',
          quantity: 1,
          quantityToReturn: 1,
          price: 2499,
          color: 'Black',
          condition: 'Defective'
        }
      ],
      returnReason: 'damaged',
      returnReasonText: 'Watch screen is cracked and not working properly',
      customerComments: 'The watch arrived with a cracked screen. Screen is not responding to touch.',
      status: 'approved',
      priority: 'high',
      requestDate: '2024-01-19T10:15:00',
      deliveredDate: '2024-01-15T14:30:00',
      returnType: 'refund',
      refundAmount: 2499,
      refundMethod: 'original_payment',
      originalOrderAmount: 3447,
      shipping: {
        returnLabel: 'generated',
        returnTrackingNumber: 'RET987654321',
        returnCarrier: 'bluedart',
        returnShippingCost: 0,
        prepaidReturn: true
      },
      timeline: [
        {
          status: 'requested',
          timestamp: '2024-01-19T10:15:00',
          description: 'Return request submitted by customer',
          user: 'Customer',
          automated: false
        },
        {
          status: 'approved',
          timestamp: '2024-01-19T15:30:00',
          description: 'Return approved due to product defect',
          user: 'Admin',
          automated: false
        },
        {
          status: 'label_generated',
          timestamp: '2024-01-19T15:45:00',
          description: 'Return shipping label generated and sent to customer',
          user: 'System',
          automated: true
        }
      ],
      images: [
        'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=300&h=300&fit=crop',
        'https://images.unsplash.com/photo-1609592044072-f0c4b11b9846?w=300&h=300&fit=crop'
      ],
      tags: ['damaged_product', 'refund_approved', 'high_priority'],
      assignedTo: 'Support Team',
      internalNotes: [
        {
          note: 'Customer provided clear photos of damage. Approved for full refund.',
          timestamp: '2024-01-19T15:30:00',
          user: 'Admin'
        }
      ],
      estimatedProcessingTime: '2-3 days',
      returnWindow: '30 days',
      isWithinWindow: true
    },
    {
      id: 'RET-2024-003',
      orderNumber: 'UMI001236',
      returnNumber: 'RET001236',
      customer: {
        name: 'Amit Patel',
        email: 'amit.patel@email.com',
        phone: '+91 76543 21098',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
        isVip: true,
        totalOrders: 25,
        previousReturns: 3
      },
      items: [
        {
          id: 'ITEM003',
          name: 'Gaming Mouse RGB',
          sku: 'GMR-006',
          image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=60&h=60&fit=crop',
          quantity: 1,
          quantityToReturn: 1,
          price: 999,
          color: 'Black',
          condition: 'New - Unopened'
        }
      ],
      returnReason: 'changed_mind',
      returnReasonText: 'No longer needed, found better alternative',
      customerComments: 'Purchased impulsively, found a better gaming mouse elsewhere.',
      status: 'in_transit',
      priority: 'normal',
      requestDate: '2024-01-18T09:20:00',
      deliveredDate: '2024-01-16T11:20:00',
      returnType: 'refund',
      refundAmount: 949, // After return fee
      refundMethod: 'original_payment',
      originalOrderAmount: 1198,
      shipping: {
        returnLabel: 'generated',
        returnTrackingNumber: 'RET456789123',
        returnCarrier: 'fedex',
        returnShippingCost: 50,
        prepaidReturn: false
      },
      timeline: [
        {
          status: 'requested',
          timestamp: '2024-01-18T09:20:00',
          description: 'Return request submitted by customer',
          user: 'Customer',
          automated: false
        },
        {
          status: 'approved',
          timestamp: '2024-01-18T14:15:00',
          description: 'Return approved with return fee applied',
          user: 'Admin',
          automated: false
        },
        {
          status: 'in_transit',
          timestamp: '2024-01-19T16:30:00',
          description: 'Package picked up by courier',
          user: 'System',
          automated: true
        }
      ],
      images: [],
      tags: ['changed_mind', 'return_fee_applied', 'in_transit'],
      assignedTo: 'Warehouse Team',
      internalNotes: [
        {
          note: 'Applied ₹50 return fee as per policy for "changed mind" returns.',
          timestamp: '2024-01-18T14:15:00',
          user: 'Admin'
        }
      ],
      estimatedProcessingTime: '5-7 days',
      returnWindow: '30 days',
      isWithinWindow: true
    },
    {
      id: 'RET-2024-004',
      orderNumber: 'UMI001237',
      returnNumber: 'RET001237',
      customer: {
        name: 'Sneha Gupta',
        email: 'sneha.gupta@email.com',
        phone: '+91 65432 10987',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d3ccf?w=50&h=50&fit=crop&crop=face',
        isVip: false,
        totalOrders: 1,
        previousReturns: 0
      },
      items: [
        {
          id: 'ITEM004',
          name: 'Motivational Mug Set',
          sku: 'MMS-004',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=60&h=60&fit=crop',
          quantity: 2,
          quantityToReturn: 1,
          price: 399,
          color: 'White',
          condition: 'Damaged'
        }
      ],
      returnReason: 'damaged',
      returnReasonText: 'One mug arrived broken',
      customerComments: 'One of the mugs in the set was completely shattered. Packaging was poor.',
      status: 'completed',
      priority: 'high',
      requestDate: '2024-01-15T08:45:00',
      deliveredDate: '2024-01-12T13:15:00',
      returnType: 'partial_refund',
      refundAmount: 399,
      refundMethod: 'original_payment',
      originalOrderAmount: 877,
      shipping: {
        returnLabel: 'generated',
        returnTrackingNumber: 'RET789012345',
        returnCarrier: 'dtdc',
        returnShippingCost: 0,
        prepaidReturn: true
      },
      timeline: [
        {
          status: 'requested',
          timestamp: '2024-01-15T08:45:00',
          description: 'Return request submitted by customer',
          user: 'Customer',
          automated: false
        },
        {
          status: 'approved',
          timestamp: '2024-01-15T11:30:00',
          description: 'Return approved - damaged product',
          user: 'Admin',
          automated: false
        },
        {
          status: 'received',
          timestamp: '2024-01-17T14:20:00',
          description: 'Returned item received at warehouse',
          user: 'Warehouse',
          automated: false
        },
        {
          status: 'refunded',
          timestamp: '2024-01-17T16:45:00',
          description: 'Refund processed to original payment method',
          user: 'Finance',
          automated: false
        },
        {
          status: 'completed',
          timestamp: '2024-01-17T16:45:00',
          description: 'Return process completed',
          user: 'System',
          automated: true
        }
      ],
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop'
      ],
      tags: ['damaged_product', 'partial_refund', 'completed'],
      assignedTo: 'Quality Team',
      internalNotes: [
        {
          note: 'Damage confirmed. Partial refund processed for one damaged mug.',
          timestamp: '2024-01-17T14:20:00',
          user: 'Warehouse'
        }
      ],
      estimatedProcessingTime: 'Completed',
      returnWindow: '30 days',
      isWithinWindow: true,
      refundedDate: '2024-01-17T16:45:00'
    }
  ]
  
  $: isMobile = innerWidth < 768
  
  // Filter and sort returns
  $: filteredReturns = returns.filter(returnItem => {
    const matchesSearch = returnItem.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         returnItem.returnNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         returnItem.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         returnItem.customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || returnItem.status === filterStatus
    const matchesReason = filterReason === 'all' || returnItem.returnReason === filterReason
    const matchesTab = activeTab === 'all' || 
                      (activeTab === 'pending' && ['pending', 'approved'].includes(returnItem.status)) ||
                      (activeTab === 'in_progress' && ['in_transit', 'received'].includes(returnItem.status)) ||
                      (activeTab === 'completed' && ['refunded', 'completed'].includes(returnItem.status)) ||
                      (activeTab === 'rejected' && returnItem.status === 'rejected')
    
    return matchesSearch && matchesStatus && matchesReason && matchesTab
  })
  
  $: sortedReturns = [...filteredReturns].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'requestDate':
        aVal = new Date(a.requestDate)
        bVal = new Date(b.requestDate)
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
      case 'refundAmount':
        aVal = a.refundAmount || 0
        bVal = b.refundAmount || 0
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
  
  $: paginatedReturns = sortedReturns.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  
  $: totalPages = Math.ceil(sortedReturns.length / itemsPerPage)
  $: showBulkActions = selectedReturns.length > 0
  
  // Statistics
  $: returnStats = {
    total: returns.length,
    pending: returns.filter(r => r.status === 'pending').length,
    approved: returns.filter(r => r.status === 'approved').length,
    inProgress: returns.filter(r => ['in_transit', 'received'].includes(r.status)).length,
    completed: returns.filter(r => ['refunded', 'completed'].includes(r.status)).length,
    rejected: returns.filter(r => r.status === 'rejected').length,
    totalRefundAmount: returns.filter(r => r.refundAmount).reduce((sum, r) => sum + r.refundAmount, 0)
  }
  
  function loadReturns() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
    }, 1000)
  }
  
  function toggleReturnSelection(returnId) {
    if (selectedReturns.includes(returnId)) {
      selectedReturns = selectedReturns.filter(id => id !== returnId)
    } else {
      selectedReturns = [...selectedReturns, returnId]
    }
  }
  
  function selectAllReturns() {
    if (selectedReturns.length === paginatedReturns.length) {
      selectedReturns = []
    } else {
      selectedReturns = paginatedReturns.map(returnItem => returnItem.id)
    }
  }
  
  function clearSelection() {
    selectedReturns = []
  }
  
  function openReturnModal(returnItem) {
    selectedReturn = returnItem
    showReturnModal = true
  }
  
  function openApprovalModal(returnItem) {
    selectedReturn = returnItem
    showApprovalModal = true
  }
  
  function openRefundModal(returnItem) {
    selectedReturn = returnItem
    showRefundModal = true
  }
  
  function closeModals() {
    showReturnModal = false
    showApprovalModal = false
    showRefundModal = false
    selectedReturn = null
  }
  
  function approveReturn(returnId) {
    if (confirm('Approve this return request?')) {
      isLoading = true
      setTimeout(() => {
        alert(`Return ${returnId} approved! Return label will be sent to customer.`)
        isLoading = false
        loadReturns()
      }, 1000)
    }
  }
  
  function rejectReturn(returnId) {
    const reason = prompt('Reason for rejection:')
    if (reason) {
      isLoading = true
      setTimeout(() => {
        alert(`Return ${returnId} rejected. Customer will be notified.`)
        isLoading = false
        loadReturns()
      }, 1000)
    }
  }
  
  function processRefund(returnId) {
    if (confirm('Process refund for this return?')) {
      isLoading = true
      setTimeout(() => {
        alert(`Refund processed for return ${returnId}!`)
        isLoading = false
        loadReturns()
      }, 1500)
    }
  }
  
  function generateReturnLabel(returnId) {
    alert(`Generating return shipping label for ${returnId}...`)
  }
  
  function bulkApprove() {
    if (confirm(`Approve ${selectedReturns.length} selected returns?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedReturns.length} returns approved!`)
        selectedReturns = []
        isLoading = false
        loadReturns()
      }, 1500)
    }
  }
  
  function bulkReject() {
    const reason = prompt('Reason for bulk rejection:')
    if (reason && confirm(`Reject ${selectedReturns.length} selected returns?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedReturns.length} returns rejected!`)
        selectedReturns = []
        isLoading = false
        loadReturns()
      }, 1500)
    }
  }
  
  function exportReturns() {
    alert('Exporting return data to CSV...')
  }
  
  function downloadReturnReport() {
    alert('Downloading return analytics report...')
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
      month: 'short',
      year: 'numeric'
    })
  }
  
  function getStatusColor(status) {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'approved': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'in_transit': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      case 'received': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400'
      case 'refunded': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'completed': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getStatusLabel(status) {
    switch (status) {
      case 'pending': return 'Pending Review'
      case 'approved': return 'Approved'
      case 'rejected': return 'Rejected'
      case 'in_transit': return 'In Transit'
      case 'received': return 'Received'
      case 'refunded': return 'Refunded'
      case 'completed': return 'Completed'
      default: return status
    }
  }
  
  function getPriorityColor(priority) {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'normal': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
  
  function getReasonLabel(reason) {
    switch (reason) {
      case 'damaged': return 'Damaged/Defective'
      case 'wrong_item': return 'Wrong Item'
      case 'not_as_described': return 'Not as Described'
      case 'size_issue': return 'Size Issue'
      case 'quality_issue': return 'Quality Issue'
      case 'changed_mind': return 'Changed Mind'
      case 'duplicate_order': return 'Duplicate Order'
      case 'other': return 'Other'
      default: return reason
    }
  }
  
  function getReturnTypeLabel(type) {
    switch (type) {
      case 'refund': return 'Full Refund'
      case 'exchange': return 'Exchange'
      case 'partial_refund': return 'Partial Refund'
      case 'store_credit': return 'Store Credit'
      default: return type
    }
  }
  
  function getDaysSinceRequest(requestDate) {
    const now = new Date()
    const request = new Date(requestDate)
    const diffTime = now - request
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return '1 day ago'
    return `${diffDays} days ago`
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Order Returns - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Returns</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">↩️</span>
        Order Returns
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {filteredReturns.length} returns • {returnStats.pending} pending • {formatCurrency(returnStats.totalRefundAmount)} total refunds
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      <button 
        on:click={downloadReturnReport}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        Analytics Report
      </button>
      
      <button 
        on:click={exportReturns}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      
      <button 
        on:click={() => loadReturns()}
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
  
  <!-- RETURN STATISTICS -->
  <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
    {#each [
      { title: 'Total Returns', value: returnStats.total, icon: '↩️', color: 'from-blue-500 to-cyan-600' },
      { title: 'Pending', value: returnStats.pending, icon: '⏳', color: 'from-yellow-500 to-orange-600' },
      { title: 'In Progress', value: returnStats.inProgress, icon: '🚚', color: 'from-purple-500 to-indigo-600' },
      { title: 'Completed', value: returnStats.completed, icon: '✅', color: 'from-green-500 to-emerald-600' },
      { title: 'Rejected', value: returnStats.rejected, icon: '❌', color: 'from-red-500 to-pink-600' },
      { title: 'Total Refunds', value: formatCurrency(returnStats.totalRefundAmount), icon: '💰', color: 'from-emerald-500 to-teal-600' }
    ] as stat, i}
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all" style="animation-delay: {i * 100}ms">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {typeof stat.value === 'number' ? formatNumber(stat.value) : stat.value}
            </p>
          </div>
          <div class="p-3 bg-gradient-to-r {stat.color} rounded-lg shadow-lg">
            <span class="text-2xl">{stat.icon}</span>
          </div>
        </div>
      </div>
    {/each}
  </div>
  
  <!-- TABS -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
    <div class="border-b border-gray-200 dark:border-gray-700">
      <nav class="flex overflow-x-auto">
        {#each [
          { id: 'pending', label: 'Pending Review', count: returnStats.pending, icon: '⏳' },
          { id: 'in_progress', label: 'In Progress', count: returnStats.inProgress, icon: '🚚' },
          { id: 'completed', label: 'Completed', count: returnStats.completed, icon: '✅' },
          { id: 'rejected', label: 'Rejected', count: returnStats.rejected, icon: '❌' }
        ] as tab}
          <button
            on:click={() => activeTab = tab.id}
            class="flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors whitespace-nowrap {activeTab === tab.id ? 'border-purple-500 text-purple-600 dark:text-purple-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}"
          >
            <span class="text-lg">{tab.icon}</span>
            <span>{tab.label}</span>
            {#if tab.count > 0}
              <span class="inline-flex items-center px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 rounded-full">
                {tab.count}
              </span>
            {/if}
          </button>
        {/each}
      </nav>
    </div>
    
    <div class="p-6">
      <!-- FILTERS AND SEARCH -->
      <div class="mb-6">
        <!-- Search Bar -->
        <div class="mb-4">
          <div class="relative max-w-md">
            <input
              type="search"
              placeholder="Search by order number, return ID, or customer..."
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
                <span class="text-gray-600 dark:text-gray-400">{selectedReturns.length} selected</span>
                <button on:click={clearSelection} class="text-purple-600 hover:text-purple-800 font-medium">Clear</button>
              </div>
            {:else}
              <button on:click={selectAllReturns} class="text-sm text-purple-600 hover:text-purple-800 font-medium">
                Select All ({paginatedReturns.length})
              </button>
            {/if}
          </div>
          
          <div class="flex items-center space-x-4">
            <select bind:value={filterStatus} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              {#each statusOptions as status}
                <option value={status.value}>{status.label}</option>
              {/each}
            </select>
            
            <select bind:value={filterReason} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              {#each reasonOptions as reason}
                <option value={reason.value}>{reason.label}</option>
              {/each}
            </select>
            
            <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              <option value="requestDate">Sort by Request Date</option>
              <option value="orderNumber">Sort by Order Number</option>
              <option value="customer">Sort by Customer</option>
              <option value="status">Sort by Status</option>
              <option value="refundAmount">Sort by Refund Amount</option>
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
                on:click={bulkApprove}
                class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
              >
                Approve Selected
              </button>
              <button 
                on:click={bulkReject}
                class="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
              >
                Reject Selected
              </button>
              <button 
                class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                Generate Labels
              </button>
            </div>
          </div>
        {/if}
      </div>
      
      <!-- RETURNS LIST -->
      <div class="space-y-4">
        {#if isLoading}
          <!-- Loading State -->
          <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            <span class="ml-3 text-gray-600 dark:text-gray-400">Loading returns...</span>
          </div>
        {:else if paginatedReturns.length === 0}
          <!-- Empty State -->
          <div class="flex flex-col items-center justify-center py-12">
            <div class="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
              <span class="text-4xl">↩️</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Returns Found</h3>
            <p class="text-gray-600 dark:text-gray-400 text-center">
              {searchQuery ? 'No returns match your search criteria.' : `No ${activeTab} returns at the moment.`}
            </p>
          </div>
        {:else}
          {#each paginatedReturns as returnItem, i}
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600" style="animation-delay: {i * 100}ms">
              
              <!-- Return Header -->
              <div class="flex items-start justify-between mb-4">
                <div class="flex items-center space-x-3">
                  <input 
                    type="checkbox" 
                    checked={selectedReturns.includes(returnItem.id)}
                    on:change={() => toggleReturnSelection(returnItem.id)}
                    class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" 
                  />
                  
                  <div>
                    <div class="flex items-center space-x-2 mb-1">
                      <h3 class="font-semibold text-lg text-gray-900 dark:text-white">{returnItem.returnNumber}</h3>
                      <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(returnItem.status)}">
                        {getStatusLabel(returnItem.status)}
                      </span>
                      {#if returnItem.priority === 'high'}
                        <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getPriorityColor(returnItem.priority)}">
                          High Priority
                        </span>
                      {/if}
                      {#if returnItem.customer.isVip}
                        <span class="inline-flex px-2 py-1 text-xs font-semibold bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 rounded-full">
                          👑 VIP
                        </span>
                      {/if}
                    </div>
                    <p class="text-sm text-gray-600 dark:text-gray-400">
                      Order: {returnItem.orderNumber} • Requested {getDaysSinceRequest(returnItem.requestDate)}
                    </p>
                  </div>
                </div>
                
                <div class="text-right">
                  {#if returnItem.refundAmount > 0}
                    <p class="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(returnItem.refundAmount)}</p>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{getReturnTypeLabel(returnItem.returnType)}</p>
                  {:else}
                    <p class="text-lg font-bold text-purple-600 dark:text-purple-400">{getReturnTypeLabel(returnItem.returnType)}</p>
                    <p class="text-sm text-gray-600 dark:text-gray-400">No refund</p>
                  {/if}
                </div>
              </div>
              
              <!-- Customer and Return Info -->
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
                <!-- Customer Info -->
                <div>
                  <h4 class="font-medium text-gray-900 dark:text-white mb-3">Customer Details</h4>
                  <div class="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <img src={returnItem.customer.avatar} alt={returnItem.customer.name} class="w-12 h-12 rounded-full" />
                    <div>
                      <p class="font-medium text-gray-900 dark:text-white">{returnItem.customer.name}</p>
                      <p class="text-sm text-gray-600 dark:text-gray-400">{returnItem.customer.email}</p>
                      <p class="text-xs text-gray-500 dark:text-gray-400">
                        {returnItem.customer.totalOrders} orders • {returnItem.customer.previousReturns} previous returns
                      </p>
                    </div>
                  </div>
                </div>
                
                <!-- Return Reason -->
                <div>
                  <h4 class="font-medium text-gray-900 dark:text-white mb-3">Return Reason</h4>
                  <div class="p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <div class="flex items-center space-x-2 mb-2">
                      <span class="inline-flex px-2 py-1 text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400 rounded-full">
                        {getReasonLabel(returnItem.returnReason)}
                      </span>
                    </div>
                    <p class="text-sm text-gray-700 dark:text-gray-300 mb-2">{returnItem.returnReasonText}</p>
                    {#if returnItem.customerComments}
                      <p class="text-xs text-gray-600 dark:text-gray-400 italic">{returnItem.customerComments}</p>
                    {/if}
                  </div>
                </div>
              </div>
              
              <!-- Items to Return -->
              <div class="mb-4">
                <h4 class="font-medium text-gray-900 dark:text-white mb-3">Items to Return ({returnItem.items.length})</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {#each returnItem.items as item}
                    <div class="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
                      <img src={item.image} alt={item.name} class="w-12 h-12 rounded-lg object-cover" />
                      <div class="flex-1 min-w-0">
                        <p class="font-medium text-gray-900 dark:text-white truncate">{item.name}</p>
                        <p class="text-sm text-gray-600 dark:text-gray-400">SKU: {item.sku}</p>
                        <div class="flex items-center justify-between mt-1">
                          <span class="text-sm text-gray-600 dark:text-gray-400">Qty: {item.quantityToReturn}</span>
                          <span class="font-semibold text-gray-900 dark:text-white">{formatCurrency(item.price)}</span>
                        </div>
                        <p class="text-xs text-gray-500 dark:text-gray-400">Condition: {item.condition}</p>
                      </div>
                    </div>
                  {/each}
                </div>
              </div>
              
              <!-- Return Images -->
              {#if returnItem.images.length > 0}
                <div class="mb-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">Customer Photos</h4>
                  <div class="flex space-x-3 overflow-x-auto">
                    {#each returnItem.images as image}
                      <img src={image} alt="Return evidence" class="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                    {/each}
                  </div>
                </div>
              {/if}
              
              <!-- Timeline -->
              {#if returnItem.timeline.length > 1}
                <div class="mb-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">Return Timeline</h4>
                  <div class="space-y-2">
                    {#each returnItem.timeline.slice(0, 3) as event}
                      <div class="flex items-center space-x-3 text-sm">
                        <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span class="text-gray-900 dark:text-white">{event.description}</span>
                        <span class="text-gray-500 dark:text-gray-400">{formatDateShort(event.timestamp)}</span>
                      </div>
                    {/each}
                    {#if returnItem.timeline.length > 3}
                      <button 
                        on:click={() => openReturnModal(returnItem)}
                        class="text-sm text-purple-600 hover:text-purple-800 font-medium ml-5"
                      >
                        View full timeline
                      </button>
                    {/if}
                  </div>
                </div>
              {/if}
              
              <!-- Tags and Notes -->
              {#if returnItem.tags.length > 0 || returnItem.assignedTo}
                <div class="mb-4">
                  {#if returnItem.tags.length > 0}
                    <div class="flex flex-wrap gap-2 mb-2">
                      {#each returnItem.tags as tag}
                        <span class="inline-flex px-2 py-1 text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-full">
                          #{tag}
                        </span>
                      {/each}
                    </div>
                  {/if}
                  {#if returnItem.assignedTo}
                    <p class="text-sm text-gray-600 dark:text-gray-400">
                      Assigned to: <span class="font-medium text-gray-900 dark:text-white">{returnItem.assignedTo}</span>
                    </p>
                  {/if}
                </div>
              {/if}
              
              <!-- Actions -->
              <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                <div class="flex flex-wrap gap-2">
                  <button 
                    on:click={() => openReturnModal(returnItem)}
                    class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </button>
                  
                  {#if returnItem.status === 'pending'}
                    <button 
                      on:click={() => openApprovalModal(returnItem)}
                      class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Review
                    </button>
                  {/if}
                  
                  {#if returnItem.status === 'approved'}
                    <button 
                      on:click={() => generateReturnLabel(returnItem.id)}
                      class="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      Generate Label
                    </button>
                  {/if}
                  
                  {#if returnItem.status === 'received' && returnItem.refundAmount > 0}
                    <button 
                      on:click={() => openRefundModal(returnItem)}
                      class="px-3 py-1 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors"
                    >
                      Process Refund
                    </button>
                  {/if}
                </div>
                
                <div class="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <span>Processing: {returnItem.estimatedProcessingTime}</span>
                  {#if returnItem.isWithinWindow}
                    <span class="text-green-600 dark:text-green-400">✓ Within window</span>
                  {:else}
                    <span class="text-red-600 dark:text-red-400">⚠️ Outside window</span>
                  {/if}
                </div>
              </div>
            </div>
          {/each}
        {/if}
        
        <!-- PAGINATION -->
        {#if totalPages > 1}
          <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-6">
            <div class="text-sm text-gray-700 dark:text-gray-300">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedReturns.length)} of {sortedReturns.length} returns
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
        {/if}
      </div>
    </div>
  </div>
</div>

<!-- RETURN DETAILS MODAL -->
{#if showReturnModal && selectedReturn}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Return Details</h3>
          <button 
            on:click={closeModals}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Return Summary -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Return Information</h4>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400">Return ID:</span>
                <span class="font-medium text-gray-900 dark:text-white">{selectedReturn.returnNumber}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400">Order Number:</span>
                <span class="text-gray-900 dark:text-white">{selectedReturn.orderNumber}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400">Request Date:</span>
                <span class="text-gray-900 dark:text-white">{formatDate(selectedReturn.requestDate)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400">Delivered Date:</span>
                <span class="text-gray-900 dark:text-white">{formatDate(selectedReturn.deliveredDate)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400">Status:</span>
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(selectedReturn.status)}">
                  {getStatusLabel(selectedReturn.status)}
                </span>
              </div>
            </div>
          </div>
          
          <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Refund Information</h4>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400">Return Type:</span>
                <span class="text-gray-900 dark:text-white">{getReturnTypeLabel(selectedReturn.returnType)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400">Refund Amount:</span>
                <span class="font-bold text-gray-900 dark:text-white">
                  {selectedReturn.refundAmount ? formatCurrency(selectedReturn.refundAmount) : 'N/A'}
                </span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600 dark:text-gray-400">Original Amount:</span>
                <span class="text-gray-900 dark:text-white">{formatCurrency(selectedReturn.originalOrderAmount)}</span>
              </div>
              {#if selectedReturn.refundMethod}
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">Refund Method:</span>
                  <span class="text-gray-900 dark:text-white">{selectedReturn.refundMethod}</span>
                </div>
              {/if}
              {#if selectedReturn.refundedDate}
                <div class="flex justify-between">
                  <span class="text-gray-600 dark:text-gray-400">Refunded Date:</span>
                  <span class="text-gray-900 dark:text-white">{formatDate(selectedReturn.refundedDate)}</span>
                </div>
              {/if}
            </div>
          </div>
        </div>
        
        <!-- Full Timeline -->
        <div class="mb-6">
          <h4 class="font-semibold text-gray-900 dark:text-white mb-4">Complete Timeline</h4>
          <div class="space-y-4">
            {#each selectedReturn.timeline as event, index}
              <div class="flex items-start space-x-4">
                <div class="flex flex-col items-center">
                  <div class="w-4 h-4 rounded-full {index === selectedReturn.timeline.length - 1 ? 'bg-purple-500' : 'bg-gray-300'} {index === selectedReturn.timeline.length - 1 ? 'ring-4 ring-purple-100' : ''}"></div>
                  {#if index < selectedReturn.timeline.length - 1}
                    <div class="w-0.5 h-8 bg-gray-300 dark:bg-gray-600 mt-2"></div>
                  {/if}
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <p class="font-medium text-gray-900 dark:text-white">{event.description}</p>
                    <span class="text-sm text-gray-600 dark:text-gray-400">{formatDate(event.timestamp)}</span>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">by {event.user}</p>
                </div>
              </div>
            {/each}
          </div>
        </div>
        
        <!-- Internal Notes -->
        {#if selectedReturn.internalNotes.length > 0}
          <div class="mb-6">
            <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Internal Notes</h4>
            <div class="space-y-3">
              {#each selectedReturn.internalNotes as note}
                <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
                  <p class="text-sm text-gray-700 dark:text-gray-300">{note.note}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {note.user} • {formatDate(note.timestamp)}
                  </p>
                </div>
              {/each}
            </div>
          </div>
        {/if}
        
        <!-- Return Images -->
        {#if selectedReturn.images.length > 0}
          <div class="mb-6">
            <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Evidence Photos</h4>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              {#each selectedReturn.images as image}
                <img src={image} alt="Return evidence" class="w-full h-32 object-cover rounded-lg" />
              {/each}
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

<!-- APPROVAL MODAL -->
{#if showApprovalModal && selectedReturn}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Review Return Request</h3>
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
          <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <h4 class="font-medium text-gray-900 dark:text-white mb-2">Return Request Summary</h4>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span class="text-gray-600 dark:text-gray-400">Return ID:</span>
                <span class="text-gray-900 dark:text-white ml-2">{selectedReturn.returnNumber}</span>
              </div>
              <div>
                <span class="text-gray-600 dark:text-gray-400">Customer:</span>
                <span class="text-gray-900 dark:text-white ml-2">{selectedReturn.customer.name}</span>
              </div>
              <div>
                <span class="text-gray-600 dark:text-gray-400">Reason:</span>
                <span class="text-gray-900 dark:text-white ml-2">{getReasonLabel(selectedReturn.returnReason)}</span>
              </div>
              <div>
                <span class="text-gray-600 dark:text-gray-400">Return Type:</span>
                <span class="text-gray-900 dark:text-white ml-2">{getReturnTypeLabel(selectedReturn.returnType)}</span>
              </div>
            </div>
          </div>
          
          <div class="space-y-4">
            <button 
              on:click={() => {approveReturn(selectedReturn.id); closeModals()}}
              class="w-full p-4 text-left border-2 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
            >
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p class="font-semibold text-green-800 dark:text-green-300">Approve Return</p>
                  <p class="text-sm text-green-600 dark:text-green-400">Generate return label and notify customer</p>
                </div>
              </div>
            </button>
            
            <button 
              on:click={() => {rejectReturn(selectedReturn.id); closeModals()}}
              class="w-full p-4 text-left border-2 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
            >
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p class="font-semibold text-red-800 dark:text-red-300">Reject Return</p>
                  <p class="text-sm text-red-600 dark:text-red-400">Decline the return request with reason</p>
                </div>
              </div>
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

<!-- REFUND MODAL -->
{#if showRefundModal && selectedReturn}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Process Refund</h3>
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
          <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div class="text-center">
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">Refund Amount</p>
              <p class="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(selectedReturn.refundAmount)}</p>
            </div>
          </div>
          
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-600 dark:text-gray-400">Return ID:</span>
              <span class="text-gray-900 dark:text-white">{selectedReturn.returnNumber}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600 dark:text-gray-400">Customer:</span>
              <span class="text-gray-900 dark:text-white">{selectedReturn.customer.name}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600 dark:text-gray-400">Refund Method:</span>
              <span class="text-gray-900 dark:text-white">{selectedReturn.refundMethod || 'Original Payment'}</span>
            </div>
          </div>
          
          <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
            <p class="text-sm text-yellow-800 dark:text-yellow-300">
              ⚠️ This action cannot be undone. The refund will be processed immediately.
            </p>
          </div>
        </div>
        
        <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600 mt-6">
          <button 
            on:click={closeModals}
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button 
            on:click={() => {processRefund(selectedReturn.id); closeModals()}}
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Process Refund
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
