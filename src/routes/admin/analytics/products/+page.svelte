<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let selectedPeriod = '30d'
  let selectedCategory = 'all'
  let selectedMetric = 'views'
  let activeTab = 'overview'
  let sortBy = 'revenue'
  let sortDirection = 'desc'
  let searchQuery = ''
  
  onMount(() => {
    mounted = true
    loadProductAnalytics()
  })
  
  // Time periods
  const periods = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '12m', label: 'Last 12 Months' },
    { value: 'ytd', label: 'Year to Date' }
  ]
  
  // Categories for filtering
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'home', label: 'Home & Living' },
    { value: 'sports', label: 'Sports & Fitness' },
    { value: 'books', label: 'Books & Media' }
  ]
  
  // Sample product analytics data
  let analyticsData = {
    summary: {
      totalProducts: 456,
      activeProducts: 423,
      totalViews: 125670,
      totalRevenue: 2456800,
      conversionRate: 2.8,
      averageRating: 4.3,
      growth: {
        views: 15.3,
        revenue: 12.5,
        conversion: -0.2,
        products: 8.7
      }
    },
    productPerformance: [
      {
        id: 'PROD001',
        name: 'Custom Galaxy T-Shirt',
        category: 'Clothing',
        sku: 'CGT-001',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=80&h=80&fit=crop',
        views: 15670,
        sales: 245,
        revenue: 172055,
        conversionRate: 1.56,
        rating: 4.8,
        reviews: 89,
        stock: 150,
        price: 699,
        growth: {
          views: 18.5,
          sales: 22.3,
          revenue: 25.1
        },
        trending: true,
        lowStock: false
      },
      {
        id: 'PROD002',
        name: 'Smart Fitness Watch Pro',
        category: 'Electronics',
        sku: 'SFW-002',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop',
        views: 12890,
        sales: 89,
        revenue: 222411,
        conversionRate: 0.69,
        rating: 4.5,
        reviews: 67,
        stock: 75,
        price: 2499,
        growth: {
          views: 12.3,
          sales: 15.7,
          revenue: 18.9
        },
        trending: false,
        lowStock: false
      },
      {
        id: 'PROD003',
        name: 'Camping LED Lantern',
        category: 'Sports & Fitness',
        sku: 'CLL-003',
        image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=80&h=80&fit=crop',
        views: 8945,
        sales: 156,
        revenue: 140244,
        conversionRate: 1.74,
        rating: 4.2,
        reviews: 43,
        stock: 8,
        price: 899,
        growth: {
          views: 8.7,
          sales: 12.1,
          revenue: 10.5
        },
        trending: false,
        lowStock: true
      },
      {
        id: 'PROD004',
        name: 'Motivational Mug Set',
        category: 'Home & Living',
        sku: 'MMS-004',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=80&h=80&fit=crop',
        views: 7120,
        sales: 234,
        revenue: 93366,
        conversionRate: 3.29,
        rating: 4.6,
        reviews: 156,
        stock: 120,
        price: 399,
        growth: {
          views: 15.2,
          sales: 28.4,
          revenue: 31.7
        },
        trending: true,
        lowStock: false
      },
      {
        id: 'PROD005',
        name: 'Yoga Mat Premium',
        category: 'Sports & Fitness',
        sku: 'YMP-005',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=80&h=80&fit=crop',
        views: 6785,
        sales: 110,
        revenue: 87920,
        conversionRate: 1.62,
        rating: 4.1,
        reviews: 78,
        stock: 45,
        price: 799,
        growth: {
          views: -2.1,
          sales: -5.3,
          revenue: -3.8
        },
        trending: false,
        lowStock: false
      },
      {
        id: 'PROD006',
        name: 'Gaming Mouse RGB',
        category: 'Electronics',
        sku: 'GMR-006',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=80&h=80&fit=crop',
        views: 5432,
        sales: 67,
        revenue: 66933,
        conversionRate: 1.23,
        rating: 3.9,
        reviews: 34,
        stock: 85,
        price: 999,
        growth: {
          views: 7.8,
          sales: 9.2,
          revenue: 11.4
        },
        trending: false,
        lowStock: false
      }
    ],
    categoryInsights: [
      {
        category: 'Clothing',
        products: 125,
        views: 45680,
        sales: 567,
        revenue: 892340,
        conversionRate: 1.24,
        averageRating: 4.5,
        growth: 14.2,
        topProduct: 'Custom Galaxy T-Shirt'
      },
      {
        category: 'Electronics',
        products: 89,
        views: 38920,
        sales: 234,
        revenue: 756890,
        conversionRate: 0.60,
        averageRating: 4.2,
        growth: 9.8,
        topProduct: 'Smart Fitness Watch Pro'
      },
      {
        category: 'Accessories',
        products: 78,
        views: 22340,
        sales: 445,
        revenue: 445670,
        conversionRate: 1.99,
        averageRating: 4.3,
        growth: 18.7,
        topProduct: 'Designer Sunglasses'
      },
      {
        category: 'Home & Living',
        products: 67,
        views: 15670,
        sales: 334,
        revenue: 234560,
        conversionRate: 2.13,
        averageRating: 4.4,
        growth: 6.3,
        topProduct: 'Motivational Mug Set'
      },
      {
        category: 'Sports & Fitness',
        products: 45,
        views: 12890,
        sales: 178,
        revenue: 189430,
        conversionRate: 1.38,
        averageRating: 4.1,
        growth: 22.1,
        topProduct: 'Yoga Mat Premium'
      }
    ],
    viewsData: [
      { date: '2024-01-01', views: 4567, uniqueViews: 3890 },
      { date: '2024-01-02', views: 5234, uniqueViews: 4123 },
      { date: '2024-01-03', views: 4892, uniqueViews: 3976 },
      { date: '2024-01-04', views: 6128, uniqueViews: 4567 },
      { date: '2024-01-05', views: 5756, uniqueViews: 4234 },
      { date: '2024-01-06', views: 5989, uniqueViews: 4456 },
      { date: '2024-01-07', views: 6334, uniqueViews: 4789 },
      { date: '2024-01-08', views: 5847, uniqueViews: 4321 },
      { date: '2024-01-09', views: 6215, uniqueViews: 4567 },
      { date: '2024-01-10', views: 6392, uniqueViews: 4890 },
      { date: '2024-01-11', views: 5126, uniqueViews: 4123 },
      { date: '2024-01-12', views: 5873, uniqueViews: 4456 },
      { date: '2024-01-13', views: 6584, uniqueViews: 4789 },
      { date: '2024-01-14', views: 5459, uniqueViews: 4234 },
      { date: '2024-01-15', views: 6928, uniqueViews: 5123 }
    ],
    searchTerms: [
      { term: 'galaxy t-shirt', searches: 1567, conversions: 89, conversionRate: 5.68 },
      { term: 'fitness watch', searches: 1234, conversions: 45, conversionRate: 3.65 },
      { term: 'led lantern', searches: 987, conversions: 67, conversionRate: 6.79 },
      { term: 'yoga mat', searches: 876, conversions: 34, conversionRate: 3.88 },
      { term: 'gaming mouse', searches: 654, conversions: 23, conversionRate: 3.52 }
    ],
    abandonedProducts: [
      {
        product: 'Smart Fitness Watch Pro',
        views: 2567,
        addToCarts: 234,
        abandonments: 189,
        abandonmentRate: 80.7,
        potentialRevenue: 472311
      },
      {
        product: 'Gaming Keyboard RGB',
        views: 1890,
        addToCarts: 156,
        abandonments: 134,
        abandonmentRate: 85.9,
        potentialRevenue: 401466
      },
      {
        product: 'Wireless Headphones',
        views: 1567,
        addToCarts: 123,
        abandonments: 98,
        abandonmentRate: 79.7,
        potentialRevenue: 196020
      }
    ]
  }
  
  $: isMobile = innerWidth < 768
  $: filteredProducts = analyticsData.productPerformance.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })
  
  $: sortedProducts = [...filteredProducts].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'revenue':
        aVal = a.revenue
        bVal = b.revenue
        break
      case 'views':
        aVal = a.views
        bVal = b.views
        break
      case 'sales':
        aVal = a.sales
        bVal = b.sales
        break
      case 'conversion':
        aVal = a.conversionRate
        bVal = b.conversionRate
        break
      case 'rating':
        aVal = a.rating
        bVal = b.rating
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
  
  function loadProductAnalytics() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
    }, 1000)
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
  
  function formatPercentage(num) {
    return `${num > 0 ? '+' : ''}${num.toFixed(1)}%`
  }
  
  function getGrowthColor(growth) {
    return growth >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
  }
  
  function getGrowthIcon(growth) {
    return growth >= 0 ? 'M7 14l5-5 5 5' : 'M7 10l5 5 5-5'
  }
  
  function getRatingStars(rating) {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    let stars = '⭐'.repeat(fullStars)
    if (hasHalfStar) stars += '⭐'
    return stars + '☆'.repeat(5 - Math.ceil(rating))
  }
  
  function exportData() {
    alert('Exporting product analytics data...')
  }
  
  function generateInsights() {
    alert('Generating AI-powered product insights...')
  }
  
  // Simple chart rendering functions
  function renderLineChart(data, metric) {
    const maxValue = Math.max(...data.map(d => d[metric]))
    const minValue = Math.min(...data.map(d => d[metric]))
    const range = maxValue - minValue || 1
    
    return data.map((point, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 100 - ((point[metric] - minValue) / range) * 100
      return `${x},${y}`
    }).join(' ')
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Product Analytics - Unique Mart India Admin</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- PAGE HEADER -->
  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <div class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
        <a href="/admin" class="hover:text-purple-600">Dashboard</a>
        <span>→</span>
        <a href="/admin/analytics" class="hover:text-purple-600">Analytics</a>
        <span>→</span>
        <span class="text-gray-900 dark:text-white font-medium">Product Analytics</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">📦</span>
        Product Analytics
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Comprehensive product performance insights and optimization
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      <select 
        bind:value={selectedPeriod} 
        on:change={loadProductAnalytics}
        class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
      >
        {#each periods as period}
          <option value={period.value}>{period.label}</option>
        {/each}
      </select>
      
      <button 
        on:click={exportData}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      
      <button 
        on:click={generateInsights}
        class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all shadow-lg"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        AI Insights
      </button>
    </div>
  </div>
  
  {#if isLoading}
    <!-- Loading State -->
    <div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      <span class="ml-3 text-gray-600 dark:text-gray-400">Loading product analytics...</span>
    </div>
  {:else}
    
    <!-- KEY METRICS -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {#each [
        { 
          title: 'Total Products',
          value: formatNumber(analyticsData.summary.totalProducts),
          subtitle: `${analyticsData.summary.activeProducts} active`,
          growth: analyticsData.summary.growth.products,
          icon: '📦',
          color: 'from-blue-500 to-cyan-600',
          bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20'
        },
        {
          title: 'Total Views', 
          value: formatNumber(analyticsData.summary.totalViews),
          subtitle: 'Product page views',
          growth: analyticsData.summary.growth.views,
          icon: '👁️',
          color: 'from-green-500 to-emerald-600',
          bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
        },
        {
          title: 'Product Revenue',
          value: formatCurrency(analyticsData.summary.totalRevenue),
          subtitle: 'Total sales revenue',
          growth: analyticsData.summary.growth.revenue,
          icon: '💰',
          color: 'from-purple-500 to-pink-600',
          bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
        },
        {
          title: 'Avg. Conversion',
          value: `${analyticsData.summary.conversionRate}%`,
          subtitle: `${analyticsData.summary.averageRating}★ avg rating`,
          growth: analyticsData.summary.growth.conversion,
          icon: '📊',
          color: 'from-indigo-500 to-purple-600',
          bgColor: 'from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20'
        }
      ] as metric, i}
        <div class="bg-gradient-to-br {metric.bgColor} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden p-4 lg:p-6 border border-white/20 group" style="animation-delay: {i * 100}ms">
          <div class="flex items-center justify-between mb-3">
            <div class="p-3 bg-gradient-to-r {metric.color} rounded-xl shadow-lg transform group-hover:scale-110 transition-transform">
              <span class="text-2xl">{metric.icon}</span>
            </div>
            <div class="flex items-center space-x-1 text-sm font-semibold {getGrowthColor(metric.growth)}">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getGrowthIcon(metric.growth)}" />
              </svg>
              <span>{formatPercentage(metric.growth)}</span>
            </div>
          </div>
          
          <div>
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h3>
            <p class="text-gray-700 dark:text-gray-300 text-sm font-medium">{metric.title}</p>
            <p class="text-gray-600 dark:text-gray-400 text-xs mt-1">{metric.subtitle}</p>
          </div>
        </div>
      {/each}
    </div>
    
    <!-- TABS -->
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div class="border-b border-gray-200 dark:border-gray-700">
        <nav class="flex overflow-x-auto">
          {#each [
            { id: 'overview', label: 'Overview', icon: '📊' },
            { id: 'performance', label: 'Performance', icon: '🚀' },
            { id: 'categories', label: 'Categories', icon: '🏷️' },
            { id: 'search', label: 'Search Terms', icon: '🔍' },
            { id: 'abandoned', label: 'Cart Abandonment', icon: '🛒' }
          ] as tab}
            <button
              on:click={() => activeTab = tab.id}
              class="flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors whitespace-nowrap {activeTab === tab.id ? 'border-purple-500 text-purple-600 dark:text-purple-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}"
            >
              <span class="text-lg">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          {/each}
        </nav>
      </div>
      
      <div class="p-6">
        
        <!-- OVERVIEW TAB -->
        {#if activeTab === 'overview'}
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            <!-- Product Views Chart -->
            <div class="xl:col-span-2 bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Product Views Trend</h3>
                <div class="flex items-center space-x-2">
                  <select bind:value={selectedMetric} class="text-sm border border-gray-300 dark:border-gray-600 rounded px-3 py-1 bg-white dark:bg-gray-700">
                    <option value="views">Total Views</option>
                    <option value="uniqueViews">Unique Views</option>
                  </select>
                </div>
              </div>
              
              <!-- Simple SVG Chart -->
              <div class="h-64 relative">
                <svg viewBox="0 0 100 100" class="w-full h-full">
                  <defs>
                    <linearGradient id="viewsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:0.8" />
                      <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:0.1" />
                    </linearGradient>
                  </defs>
                  
                  <!-- Chart lines -->
                  <polyline
                    fill="none"
                    stroke="#8B5CF6"
                    stroke-width="0.5"
                    points={renderLineChart(analyticsData.viewsData, selectedMetric)}
                  />
                  
                  <!-- Fill area -->
                  <polygon
                    fill="url(#viewsGradient)"
                    points="{renderLineChart(analyticsData.viewsData, selectedMetric)} 100,100 0,100"
                  />
                </svg>
                
                <!-- Data points overlay -->
                <div class="absolute inset-0 flex items-end justify-between px-2 pb-2">
                  {#each analyticsData.viewsData.slice(0, 7) as point, i}
                    <div class="text-center">
                      <div class="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(point.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                      </div>
                    </div>
                  {/each}
                </div>
              </div>
            </div>
            
            <!-- Top Trending Products -->
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">🔥 Trending Products</h3>
              <div class="space-y-4">
                {#each analyticsData.productPerformance.filter(p => p.trending).slice(0, 3) as product, i}
                  <div class="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <img src={product.image} alt={product.name} class="w-12 h-12 rounded-lg object-cover" />
                    <div class="flex-1 min-w-0">
                      <h4 class="font-medium text-gray-900 dark:text-white truncate">{product.name}</h4>
                      <div class="flex items-center space-x-2 mt-1">
                        <span class="text-xs text-green-600 dark:text-green-400 font-medium">
                          {formatPercentage(product.growth.views)} views
                        </span>
                        <span class="text-xs text-gray-500">•</span>
                        <span class="text-xs text-gray-600 dark:text-gray-400">
                          {formatNumber(product.views)} views
                        </span>
                      </div>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        {/if}
        
        <!-- PERFORMANCE TAB -->
        {#if activeTab === 'performance'}
          <div class="space-y-6">
            
            <!-- Filters -->
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div class="flex items-center space-x-4">
                <div class="relative">
                  <input
                    type="search"
                    placeholder="Search products..."
                    bind:value={searchQuery}
                    class="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  <svg class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                
                <select bind:value={selectedCategory} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  {#each categories as category}
                    <option value={category.value}>{category.label}</option>
                  {/each}
                </select>
              </div>
              
              <div class="flex items-center space-x-2">
                <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <option value="revenue">Sort by Revenue</option>
                  <option value="views">Sort by Views</option>
                  <option value="sales">Sort by Sales</option>
                  <option value="conversion">Sort by Conversion</option>
                  <option value="rating">Sort by Rating</option>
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
            
            <!-- Product Performance Table -->
            <div class="overflow-x-auto">
              <table class="min-w-full">
                <thead>
                  <tr class="border-b border-gray-200 dark:border-gray-700">
                    <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Product</th>
                    <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Views</th>
                    <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Sales</th>
                    <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Revenue</th>
                    <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Conversion</th>
                    <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Rating</th>
                    <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {#each sortedProducts as product, i}
                    <tr class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors" style="animation-delay: {i * 50}ms">
                      <td class="py-4 px-4">
                        <div class="flex items-center space-x-3">
                          <div class="relative">
                            <img src={product.image} alt={product.name} class="w-12 h-12 rounded-lg object-cover" />
                            {#if product.trending}
                              <div class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">🔥</div>
                            {/if}
                            {#if product.lowStock}
                              <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-yellow-500 text-white text-xs rounded-full flex items-center justify-center">⚠️</div>
                            {/if}
                          </div>
                          <div class="min-w-0">
                            <h4 class="font-medium text-gray-900 dark:text-white truncate">{product.name}</h4>
                            <p class="text-sm text-gray-600 dark:text-gray-400">{product.sku} • {product.category}</p>
                          </div>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <div>
                          <span class="font-semibold text-gray-900 dark:text-white">{formatNumber(product.views)}</span>
                          <div class="flex items-center space-x-1 text-xs {getGrowthColor(product.growth.views)}">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getGrowthIcon(product.growth.views)}" />
                            </svg>
                            <span>{formatPercentage(product.growth.views)}</span>
                          </div>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <div>
                          <span class="font-semibold text-gray-900 dark:text-white">{formatNumber(product.sales)}</span>
                          <div class="flex items-center space-x-1 text-xs {getGrowthColor(product.growth.sales)}">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getGrowthIcon(product.growth.sales)}" />
                            </svg>
                            <span>{formatPercentage(product.growth.sales)}</span>
                          </div>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <div>
                          <span class="font-semibold text-gray-900 dark:text-white">{formatCurrency(product.revenue)}</span>
                          <div class="flex items-center space-x-1 text-xs {getGrowthColor(product.growth.revenue)}">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getGrowthIcon(product.growth.revenue)}" />
                            </svg>
                            <span>{formatPercentage(product.growth.revenue)}</span>
                          </div>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <span class="font-semibold text-gray-900 dark:text-white">{product.conversionRate.toFixed(2)}%</span>
                      </td>
                      <td class="py-4 px-4">
                        <div>
                          <div class="flex items-center space-x-1">
                            <span class="text-yellow-500">{getRatingStars(product.rating).slice(0, 5)}</span>
                            <span class="text-sm font-medium text-gray-900 dark:text-white">{product.rating}</span>
                          </div>
                          <p class="text-xs text-gray-500 dark:text-gray-400">{product.reviews} reviews</p>
                        </div>
                      </td>
                      <td class="py-4 px-4">
                        <div class="flex flex-col space-y-1">
                          {#if product.trending}
                            <span class="inline-flex px-2 py-1 text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full">Trending</span>
                          {/if}
                          {#if product.lowStock}
                            <span class="inline-flex px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full">Low Stock</span>
                          {/if}
                          <span class="text-xs text-gray-500 dark:text-gray-400">{product.stock} in stock</span>
                        </div>
                      </td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          </div>
        {/if}
        
        <!-- CATEGORIES TAB -->
        {#if activeTab === 'categories'}
          <div class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Category Performance Analysis</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {#each analyticsData.categoryInsights as category, i}
                <div class="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all" style="animation-delay: {i * 100}ms">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{category.category}</h4>
                    <div class="flex items-center space-x-1 text-sm font-semibold {getGrowthColor(category.growth)}">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getGrowthIcon(category.growth)}" />
                      </svg>
                      <span>{formatPercentage(category.growth)}</span>
                    </div>
                  </div>
                  
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Products</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatNumber(category.products)}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Views</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatNumber(category.views)}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Sales</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatNumber(category.sales)}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Revenue</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatCurrency(category.revenue)}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Conversion</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{category.conversionRate.toFixed(2)}%</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Avg Rating</span>
                      <div class="flex items-center space-x-1">
                        <span class="text-yellow-500">⭐</span>
                        <span class="font-semibold text-gray-900 dark:text-white">{category.averageRating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                    <p class="text-xs text-gray-600 dark:text-gray-400">Top Product:</p>
                    <p class="font-medium text-gray-900 dark:text-white">{category.topProduct}</p>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
        
        <!-- SEARCH TERMS TAB -->
        {#if activeTab === 'search'}
          <div class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Popular Search Terms</h3>
            
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden">
              <table class="min-w-full">
                <thead class="bg-gray-100 dark:bg-gray-600">
                  <tr>
                    <th class="text-left py-3 px-6 font-semibold text-gray-900 dark:text-white">Search Term</th>
                    <th class="text-left py-3 px-6 font-semibold text-gray-900 dark:text-white">Searches</th>
                    <th class="text-left py-3 px-6 font-semibold text-gray-900 dark:text-white">Conversions</th>
                    <th class="text-left py-3 px-6 font-semibold text-gray-900 dark:text-white">Conversion Rate</th>
                    <th class="text-left py-3 px-6 font-semibold text-gray-900 dark:text-white">Performance</th>
                  </tr>
                </thead>
                <tbody class="bg-white dark:bg-gray-800">
                  {#each analyticsData.searchTerms as term, i}
                    <tr class="border-b border-gray-100 dark:border-gray-700" style="animation-delay: {i * 100}ms">
                      <td class="py-4 px-6">
                        <span class="font-medium text-gray-900 dark:text-white">{term.term}</span>
                      </td>
                      <td class="py-4 px-6">
                        <span class="text-gray-900 dark:text-white">{formatNumber(term.searches)}</span>
                      </td>
                      <td class="py-4 px-6">
                        <span class="text-gray-900 dark:text-white">{formatNumber(term.conversions)}</span>
                      </td>
                      <td class="py-4 px-6">
                        <span class="font-semibold text-gray-900 dark:text-white">{term.conversionRate.toFixed(2)}%</span>
                      </td>
                      <td class="py-4 px-6">
                        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div 
                            class="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                            style="width: {(term.conversionRate / 10) * 100}%"
                          ></div>
                        </div>
                      </td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          </div>
        {/if}
        
        <!-- CART ABANDONMENT TAB -->
        {#if activeTab === 'abandoned'}
          <div class="space-y-6">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Cart Abandonment Analysis</h3>
              <div class="text-sm text-gray-600 dark:text-gray-400">
                Total potential revenue: <span class="font-semibold text-red-600">{formatCurrency(analyticsData.abandonedProducts.reduce((sum, p) => sum + p.potentialRevenue, 0))}</span>
              </div>
            </div>
            
            <div class="grid grid-cols-1 gap-6">
              {#each analyticsData.abandonedProducts as product, i}
                <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6" style="animation-delay: {i * 100}ms">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{product.product}</h4>
                    <span class="px-3 py-1 bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 rounded-full text-sm font-medium">
                      {product.abandonmentRate.toFixed(1)}% abandoned
                    </span>
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="text-center">
                      <p class="text-sm text-gray-600 dark:text-gray-400">Product Views</p>
                      <p class="text-xl font-bold text-gray-900 dark:text-white">{formatNumber(product.views)}</p>
                    </div>
                    <div class="text-center">
                      <p class="text-sm text-gray-600 dark:text-gray-400">Add to Cart</p>
                      <p class="text-xl font-bold text-yellow-600 dark:text-yellow-400">{formatNumber(product.addToCarts)}</p>
                    </div>
                    <div class="text-center">
                      <p class="text-sm text-gray-600 dark:text-gray-400">Abandonments</p>
                      <p class="text-xl font-bold text-red-600 dark:text-red-400">{formatNumber(product.abandonments)}</p>
                    </div>
                    <div class="text-center">
                      <p class="text-sm text-gray-600 dark:text-gray-400">Lost Revenue</p>
                      <p class="text-xl font-bold text-red-600 dark:text-red-400">{formatCurrency(product.potentialRevenue)}</p>
                    </div>
                  </div>
                  
                  <div class="mt-4 bg-white dark:bg-gray-800 rounded-lg p-4">
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Conversion Funnel</span>
                      <span class="text-sm text-gray-900 dark:text-white">{((product.addToCarts - product.abandonments) / product.addToCarts * 100).toFixed(1)}% completion</span>
                    </div>
                    <div class="flex space-x-2">
                      <div class="flex-1 bg-green-200 dark:bg-green-700 h-2 rounded"></div>
                      <div class="flex-1 bg-yellow-200 dark:bg-yellow-700 h-2 rounded"></div>
                      <div class="flex-1 bg-red-200 dark:bg-red-700 h-2 rounded"></div>
                    </div>
                    <div class="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                      <span>Views</span>
                      <span>Add to Cart</span>
                      <span>Purchase</span>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>
  {/if}
</div>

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
