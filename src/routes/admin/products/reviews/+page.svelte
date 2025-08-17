<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let searchQuery = ''
  let selectedReviews = []
  let currentPage = 1
  let itemsPerPage = 10
  let sortBy = 'date'
  let sortDirection = 'desc'
  let filterRating = 'all'
  let filterStatus = 'all'
  let showBulkActions = false
  let isLoading = false
  let mounted = false
  let showReviewModal = false
  let selectedReview = null
  let replyText = ''
  
  onMount(() => {
    mounted = true
    loadReviews()
  })
  
  // Sample reviews data
  const reviews = [
    {
      id: 'REV001',
      customer: {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
        verified: true,
        totalReviews: 15
      },
      product: {
        id: 'PROD001',
        name: 'Custom Galaxy T-Shirt',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=80&h=80&fit=crop',
        sku: 'CGT-001',
        category: 'T-Shirts'
      },
      rating: 5,
      title: 'Excellent Quality and Design!',
      content: 'I absolutely love this t-shirt! The quality of the fabric is outstanding and the galaxy design is exactly as shown in the pictures. The fit is perfect and it\'s very comfortable to wear. Highly recommended!',
      reviewDate: '2024-01-15T14:30:00',
      status: 'approved',
      helpful: 12,
      notHelpful: 1,
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop',
        'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=200&h=200&fit=crop'
      ],
      adminReply: null,
      reported: false,
      verified: true
    },
    {
      id: 'REV002',
      customer: {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face',
        verified: true,
        totalReviews: 8
      },
      product: {
        id: 'PROD002',
        name: 'Smart Fitness Watch',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop',
        sku: 'SFW-002',
        category: 'Electronics'
      },
      rating: 4,
      title: 'Great features but battery could be better',
      content: 'The watch has amazing features and the display is crystal clear. Love the fitness tracking capabilities. However, the battery life could be improved. Overall, it\'s a good purchase for the price.',
      reviewDate: '2024-01-14T16:45:00',
      status: 'approved',
      helpful: 8,
      notHelpful: 2,
      images: [],
      adminReply: {
        content: 'Thank you for your feedback! We\'re working on improving battery life in our next update.',
        date: '2024-01-15T09:30:00',
        author: 'Unique Mart Team'
      },
      reported: false,
      verified: true
    },
    {
      id: 'REV003',
      customer: {
        name: 'Anonymous User',
        email: 'user123@temp.com',
        avatar: null,
        verified: false,
        totalReviews: 1
      },
      product: {
        id: 'PROD003',
        name: 'Camping LED Lantern',
        image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=80&h=80&fit=crop',
        sku: 'CLL-003',
        category: 'Camping'
      },
      rating: 1,
      title: 'Poor quality, broke after 2 days',
      content: 'This lantern stopped working after just 2 days of use. Very disappointing quality for the price. Would not recommend to anyone. Waste of money!!!',
      reviewDate: '2024-01-13T11:20:00',
      status: 'pending',
      helpful: 0,
      notHelpful: 5,
      images: [],
      adminReply: null,
      reported: true,
      verified: false
    },
    {
      id: 'REV004',
      customer: {
        name: 'Amit Patel',
        email: 'amit@example.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
        verified: true,
        totalReviews: 22
      },
      product: {
        id: 'PROD004',
        name: 'Motivational Mug Set',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=80&h=80&fit=crop',
        sku: 'MMS-004',
        category: 'Mugs'
      },
      rating: 5,
      title: 'Perfect gift for my team!',
      content: 'Bought these mugs for my office team and everyone loved them! The motivational quotes are inspiring and the quality is excellent. Fast delivery too. Will definitely order more!',
      reviewDate: '2024-01-12T09:15:00',
      status: 'approved',
      helpful: 15,
      notHelpful: 0,
      images: [
        'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&h=200&fit=crop'
      ],
      adminReply: {
        content: 'Thank you so much for your kind words! We\'re thrilled that your team loved the mugs. 🙂',
        date: '2024-01-12T15:30:00',
        author: 'Unique Mart Team'
      },
      reported: false,
      verified: true
    },
    {
      id: 'REV005',
      customer: {
        name: 'Sneha Gupta',
        email: 'sneha@example.com',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
        verified: true,
        totalReviews: 5
      },
      product: {
        id: 'PROD005',
        name: 'Yoga Mat Premium',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=80&h=80&fit=crop',
        sku: 'YMP-005',
        category: 'Fitness'
      },
      rating: 3,
      title: 'Average quality, okay for the price',
      content: 'The yoga mat is decent for basic exercises but the grip could be better. It\'s okay for beginners but I\'ve used better mats before. Delivery was quick though.',
      reviewDate: '2024-01-11T18:20:00',
      status: 'approved',
      helpful: 3,
      notHelpful: 1,
      images: [],
      adminReply: null,
      reported: false,
      verified: true
    },
    {
      id: 'REV006',
      customer: {
        name: 'Rohit Kumar',
        email: 'rohit@example.com',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face',
        verified: false,
        totalReviews: 3
      },
      product: {
        id: 'PROD006',
        name: 'Gaming Mouse RGB',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=80&h=80&fit=crop',
        sku: 'GMR-006',
        category: 'Electronics'
      },
      rating: 2,
      title: 'Not working properly',
      content: 'The mouse has connectivity issues and the RGB lighting is not consistent. Expected better quality. Customer service is also slow to respond.',
      reviewDate: '2024-01-10T20:45:00',
      status: 'pending',
      helpful: 1,
      notHelpful: 3,
      images: [],
      adminReply: null,
      reported: false,
      verified: false
    }
  ]
  
  $: isMobile = innerWidth < 768
  $: filteredReviews = reviews.filter(review => {
    const matchesSearch = review.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.content.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesRating = filterRating === 'all' || review.rating.toString() === filterRating
    const matchesStatus = filterStatus === 'all' || review.status === filterStatus
    
    return matchesSearch && matchesRating && matchesStatus
  })
  
  $: sortedReviews = [...filteredReviews].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'date':
        aVal = new Date(a.reviewDate)
        bVal = new Date(b.reviewDate)
        break
      case 'rating':
        aVal = a.rating
        bVal = b.rating
        break
      case 'helpful':
        aVal = a.helpful
        bVal = b.helpful
        break
      case 'customer':
        aVal = a.customer.name.toLowerCase()
        bVal = b.customer.name.toLowerCase()
        break
      case 'product':
        aVal = a.product.name.toLowerCase()
        bVal = b.product.name.toLowerCase()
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
  
  $: paginatedReviews = sortedReviews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  
  $: totalPages = Math.ceil(sortedReviews.length / itemsPerPage)
  $: showBulkActions = selectedReviews.length > 0
  
  // Statistics
  $: avgRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : 0
  $: ratingDistribution = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length
  }
  
  function loadReviews() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
    }, 1000)
  }
  
  function toggleReviewSelection(reviewId) {
    if (selectedReviews.includes(reviewId)) {
      selectedReviews = selectedReviews.filter(id => id !== reviewId)
    } else {
      selectedReviews = [...selectedReviews, reviewId]
    }
  }
  
  function selectAllReviews() {
    if (selectedReviews.length === paginatedReviews.length) {
      selectedReviews = []
    } else {
      selectedReviews = paginatedReviews.map(review => review.id)
    }
  }
  
  function clearSelection() {
    selectedReviews = []
  }
  
  function updateReviewStatus(reviewId, newStatus) {
    if (confirm(`${newStatus === 'approved' ? 'Approve' : newStatus === 'rejected' ? 'Reject' : 'Update'} review ${reviewId}?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`Review ${reviewId} ${newStatus}!`)
        isLoading = false
        loadReviews()
      }, 1000)
    }
  }
  
  function bulkUpdateStatus(newStatus) {
    if (confirm(`${newStatus === 'approved' ? 'Approve' : 'Reject'} ${selectedReviews.length} selected reviews?`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedReviews.length} reviews ${newStatus}!`)
        selectedReviews = []
        isLoading = false
        loadReviews()
      }, 1500)
    }
  }
  
  function deleteReviews() {
    if (confirm(`Delete ${selectedReviews.length} selected reviews? This action cannot be undone.`)) {
      isLoading = true
      setTimeout(() => {
        alert(`${selectedReviews.length} reviews deleted!`)
        selectedReviews = []
        isLoading = false
        loadReviews()
      }, 1500)
    }
  }
  
  function openReviewModal(review) {
    selectedReview = review
    replyText = review.adminReply ? review.adminReply.content : ''
    showReviewModal = true
  }
  
  function closeReviewModal() {
    showReviewModal = false
    selectedReview = null
    replyText = ''
  }
  
  function saveReply() {
    if (!replyText.trim()) {
      alert('Please enter a reply message')
      return
    }
    
    isLoading = true
    setTimeout(() => {
      alert(`Reply saved for review ${selectedReview.id}!`)
      closeReviewModal()
      isLoading = false
      loadReviews()
    }, 1000)
  }
  
  function exportReviews() {
    alert('Exporting reviews to CSV...')
  }
  
  function getRatingColor(rating) {
    if (rating >= 4) return 'text-green-600 dark:text-green-400'
    if (rating >= 3) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }
  
  function getStatusColor(status) {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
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
  
  function renderStars(rating) {
    return Array(5).fill(0).map((_, i) => i < rating ? '⭐' : '☆').join('')
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Product Reviews - Unique Mart India Admin</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- PAGE HEADER -->
  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <div class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
        <a href="/admin" class="hover:text-purple-600">Dashboard</a>
        <span>→</span>
        <a href="/admin/products" class="hover:text-purple-600">Products</a>
        <span>→</span>
        <span class="text-gray-900 dark:text-white font-medium">Reviews</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">⭐</span>
        Product Reviews
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {filteredReviews.length} reviews • {avgRating}★ average rating
      </p>
    </div>
    
    <div class="flex gap-3">
      <button 
        on:click={exportReviews}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      <button 
        on:click={() => loadReviews()}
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
  
  <!-- REVIEW STATISTICS -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Average Rating</h3>
          <div class="flex items-center space-x-2 mt-2">
            <span class="text-3xl font-bold text-yellow-600">{avgRating}</span>
            <span class="text-2xl text-yellow-500">⭐</span>
          </div>
        </div>
        <div class="text-4xl">📊</div>
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Total Reviews</h3>
          <p class="text-3xl font-bold text-blue-600 mt-2">{reviews.length}</p>
        </div>
        <div class="text-4xl">💬</div>
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Pending Reviews</h3>
          <p class="text-3xl font-bold text-yellow-600 mt-2">{reviews.filter(r => r.status === 'pending').length}</p>
        </div>
        <div class="text-4xl">⏳</div>
      </div>
    </div>
    
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Reported Reviews</h3>
          <p class="text-3xl font-bold text-red-600 mt-2">{reviews.filter(r => r.reported).length}</p>
        </div>
        <div class="text-4xl">🚨</div>
      </div>
    </div>
  </div>
  
  <!-- RATING DISTRIBUTION -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
    <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Rating Distribution</h3>
    <div class="space-y-3">
      {#each [5, 4, 3, 2, 1] as rating}
        {@const count = ratingDistribution[rating]}
        {@const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0}
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-1 w-16">
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{rating}</span>
            <span class="text-yellow-500">⭐</span>
          </div>
          <div class="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div class="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full transition-all duration-300" style="width: {percentage}%"></div>
          </div>
          <span class="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">{count}</span>
        </div>
      {/each}
    </div>
  </div>
  
  <!-- FILTERS AND SEARCH -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
    
    <!-- Search Bar -->
    <div class="mb-6">
      <div class="relative max-w-md">
        <input
          type="search"
          placeholder="Search reviews by customer, product, or content..."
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
            <span class="text-gray-600 dark:text-gray-400">{selectedReviews.length} selected</span>
            <button on:click={clearSelection} class="text-purple-600 hover:text-purple-800 font-medium">Clear</button>
          </div>
        {:else}
          <button on:click={selectAllReviews} class="text-sm text-purple-600 hover:text-purple-800 font-medium">
            Select All ({paginatedReviews.length})
          </button>
        {/if}
      </div>
      
      <div class="flex items-center space-x-4">
        <select bind:value={filterRating} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          <option value="all">All Ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>
        
        <select bind:value={filterStatus} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          <option value="all">All Status</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
        
        <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
          <option value="date">Sort by Date</option>
          <option value="rating">Sort by Rating</option>
          <option value="helpful">Sort by Helpful</option>
          <option value="customer">Sort by Customer</option>
          <option value="product">Sort by Product</option>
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
            on:click={() => bulkUpdateStatus('approved')}
            class="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
          >
            Approve Selected
          </button>
          <button 
            on:click={() => bulkUpdateStatus('rejected')}
            class="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
          >
            Reject Selected
          </button>
          <button 
            on:click={deleteReviews}
            class="px-3 py-1 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
          >
            Delete Selected
          </button>
        </div>
      </div>
    {/if}
  </div>
  
  <!-- REVIEWS LIST -->
  <div class="space-y-4">
    {#if isLoading}
      <!-- Loading State -->
      <div class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span class="ml-3 text-gray-600 dark:text-gray-400">Loading reviews...</span>
      </div>
    {:else if paginatedReviews.length === 0}
      <!-- Empty State -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-12">
        <div class="flex flex-col items-center justify-center">
          <div class="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <span class="text-4xl">⭐</span>
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Reviews Found</h3>
          <p class="text-gray-600 dark:text-gray-400 text-center">
            {searchQuery ? 'No reviews match your search criteria.' : 'No reviews available at the moment.'}
          </p>
        </div>
      </div>
    {:else}
      {#each paginatedReviews as review, i}
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 {review.reported ? 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/10' : ''}" style="animation-delay: {i * 100}ms">
          
          <!-- Review Header -->
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center space-x-3">
              <input 
                type="checkbox" 
                checked={selectedReviews.includes(review.id)}
                on:change={() => toggleReviewSelection(review.id)}
                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" 
              />
              
              <!-- Customer Info -->
              <div class="flex items-center space-x-3">
                {#if review.customer.avatar}
                  <img src={review.customer.avatar} alt={review.customer.name} class="w-12 h-12 rounded-full ring-2 ring-gray-200 dark:ring-gray-600" />
                {:else}
                  <div class="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                    <span class="text-gray-600 dark:text-gray-300 font-bold">?</span>
                  </div>
                {/if}
                
                <div>
                  <div class="flex items-center space-x-2">
                    <h3 class="font-semibold text-gray-900 dark:text-white">{review.customer.name}</h3>
                    {#if review.customer.verified}
                      <span class="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">
                        <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                        </svg>
                        Verified
                      </span>
                    {/if}
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-400">{review.customer.totalReviews} reviews</p>
                </div>
              </div>
            </div>
            
            <!-- Status and Actions -->
            <div class="flex items-center space-x-3">
              {#if review.reported}
                <span class="inline-flex items-center px-2 py-1 text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">
                  🚨 Reported
                </span>
              {/if}
              
              <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(review.status)}">
                {review.status}
              </span>
              
              <div class="flex space-x-1">
                <button 
                  on:click={() => openReviewModal(review)}
                  class="p-2 text-gray-400 hover:text-purple-600 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
                  title="View Details / Reply"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </button>
                
                {#if review.status === 'pending'}
                  <button 
                    on:click={() => updateReviewStatus(review.id, 'approved')}
                    class="p-2 text-gray-400 hover:text-green-600 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
                    title="Approve"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </button>
                  
                  <button 
                    on:click={() => updateReviewStatus(review.id, 'rejected')}
                    class="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    title="Reject"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                {/if}
              </div>
            </div>
          </div>
          
          <!-- Product Info -->
          <div class="flex items-center space-x-3 mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <img src={review.product.image} alt={review.product.name} class="w-12 h-12 rounded-lg object-cover" />
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white">{review.product.name}</h4>
              <p class="text-sm text-gray-600 dark:text-gray-400">SKU: {review.product.sku} • {review.product.category}</p>
            </div>
          </div>
          
          <!-- Rating and Title -->
          <div class="mb-3">
            <div class="flex items-center space-x-3 mb-2">
              <div class="flex items-center space-x-1">
                <span class="text-2xl {getRatingColor(review.rating)}">{renderStars(review.rating)}</span>
                <span class="text-lg font-bold {getRatingColor(review.rating)}">{review.rating}/5</span>
              </div>
              <span class="text-sm text-gray-500 dark:text-gray-400">{formatDate(review.reviewDate)}</span>
            </div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{review.title}</h4>
          </div>
          
          <!-- Review Content -->
          <div class="mb-4">
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed">{review.content}</p>
          </div>
          
          <!-- Review Images -->
          {#if review.images && review.images.length > 0}
            <div class="mb-4">
              <div class="flex space-x-2 overflow-x-auto pb-2">
                {#each review.images as image}
                  <img src={image} alt="Review" class="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- Helpful Stats -->
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center space-x-4 text-sm">
              <div class="flex items-center space-x-1 text-green-600 dark:text-green-400">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                </svg>
                <span>{review.helpful} helpful</span>
              </div>
              
              <div class="flex items-center space-x-1 text-red-600 dark:text-red-400">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style="transform: rotate(180deg)">
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                </svg>
                <span>{review.notHelpful} not helpful</span>
              </div>
            </div>
          </div>
          
          <!-- Admin Reply -->
          {#if review.adminReply}
            <div class="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <div class="flex items-center space-x-2 mb-2">
                <span class="text-sm font-medium text-blue-800 dark:text-blue-300">Response from {review.adminReply.author}</span>
                <span class="text-xs text-blue-600 dark:text-blue-400">{formatDate(review.adminReply.date)}</span>
              </div>
              <p class="text-blue-700 dark:text-blue-200">{review.adminReply.content}</p>
            </div>
          {/if}
        </div>
      {/each}
    {/if}
    
    <!-- PAGINATION -->
    {#if totalPages > 1}
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 px-6 py-4">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div class="text-sm text-gray-700 dark:text-gray-300">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedReviews.length)} of {sortedReviews.length} reviews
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

<!-- REVIEW DETAIL MODAL -->
{#if showReviewModal && selectedReview}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Review Details & Reply</h3>
          <button 
            on:click={closeReviewModal}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <!-- Review Info -->
        <div class="space-y-4 mb-6">
          <div class="flex items-center space-x-3">
            {#if selectedReview.customer.avatar}
              <img src={selectedReview.customer.avatar} alt={selectedReview.customer.name} class="w-12 h-12 rounded-full" />
            {:else}
              <div class="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                <span class="text-gray-600 dark:text-gray-300 font-bold">?</span>
              </div>
            {/if}
            <div>
              <h4 class="font-semibold text-gray-900 dark:text-white">{selectedReview.customer.name}</h4>
              <p class="text-sm text-gray-600 dark:text-gray-400">{selectedReview.customer.email}</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <img src={selectedReview.product.image} alt={selectedReview.product.name} class="w-12 h-12 rounded-lg object-cover" />
            <div>
              <h4 class="font-medium text-gray-900 dark:text-white">{selectedReview.product.name}</h4>
              <p class="text-sm text-gray-600 dark:text-gray-400">SKU: {selectedReview.product.sku}</p>
            </div>
          </div>
          
          <div>
            <div class="flex items-center space-x-2 mb-2">
              <span class="text-2xl {getRatingColor(selectedReview.rating)}">{renderStars(selectedReview.rating)}</span>
              <span class="text-lg font-bold {getRatingColor(selectedReview.rating)}">{selectedReview.rating}/5</span>
            </div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">{selectedReview.title}</h4>
            <p class="text-gray-700 dark:text-gray-300">{selectedReview.content}</p>
          </div>
          
          {#if selectedReview.images && selectedReview.images.length > 0}
            <div>
              <h5 class="font-medium text-gray-900 dark:text-white mb-2">Review Images</h5>
              <div class="flex space-x-2 overflow-x-auto">
                {#each selectedReview.images as image}
                  <img src={image} alt="Review" class="w-24 h-24 rounded-lg object-cover flex-shrink-0" />
                {/each}
              </div>
            </div>
          {/if}
        </div>
        
        <!-- Reply Section -->
        <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
          <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Admin Reply</h4>
          
          {#if selectedReview.adminReply}
            <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg mb-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm font-medium text-blue-800 dark:text-blue-300">Current Reply</span>
                <span class="text-xs text-blue-600 dark:text-blue-400">{formatDate(selectedReview.adminReply.date)}</span>
              </div>
              <p class="text-blue-700 dark:text-blue-200">{selectedReview.adminReply.content}</p>
            </div>
          {/if}
          
          <div class="space-y-3">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {selectedReview.adminReply ? 'Update Reply' : 'Add Reply'}
            </label>
            <textarea
              bind:value={replyText}
              placeholder="Type your reply to this review..."
              rows="4"
              class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
            ></textarea>
          </div>
          
          <div class="flex space-x-3 pt-4">
            <button 
              on:click={closeReviewModal}
              class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              on:click={saveReply}
              class="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              disabled={!replyText.trim()}
            >
              {selectedReview.adminReply ? 'Update Reply' : 'Send Reply'}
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
