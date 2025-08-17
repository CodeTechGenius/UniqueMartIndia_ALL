<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let selectedPeriod = '30d'
  let selectedMetric = 'revenue'
  let compareMode = false
  let selectedCategory = 'all'
  let activeTab = 'overview'
  
  onMount(() => {
    mounted = true
    loadAnalytics()
  })
  
  // Time periods
  const periods = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '12m', label: 'Last 12 Months' },
    { value: 'ytd', label: 'Year to Date' },
    { value: 'custom', label: 'Custom Range' }
  ]
  
  // Categories for filtering
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'home', label: 'Home & Living' },
    { value: 'sports', label: 'Sports & Fitness' }
  ]
  
  // Sample analytics data
  let analyticsData = {
    summary: {
      totalRevenue: 2456800,
      totalOrders: 1247,
      averageOrderValue: 1970,
      conversionRate: 3.2,
      growth: {
        revenue: 12.5,
        orders: 8.2,
        aov: 4.1,
        conversion: -0.3
      }
    },
    dailyData: [
      { date: '2024-01-01', revenue: 45680, orders: 23, aov: 1986 },
      { date: '2024-01-02', revenue: 52340, orders: 28, aov: 1869 },
      { date: '2024-01-03', revenue: 38920, orders: 19, aov: 2048 },
      { date: '2024-01-04', revenue: 61280, orders: 32, aov: 1915 },
      { date: '2024-01-05', revenue: 47560, orders: 25, aov: 1902 },
      { date: '2024-01-06', revenue: 55890, orders: 29, aov: 1927 },
      { date: '2024-01-07', revenue: 49320, orders: 26, aov: 1897 },
      { date: '2024-01-08', revenue: 58470, orders: 31, aov: 1886 },
      { date: '2024-01-09', revenue: 42150, orders: 22, aov: 1916 },
      { date: '2024-01-10', revenue: 63920, orders: 34, aov: 1880 },
      { date: '2024-01-11', revenue: 51260, orders: 27, aov: 1898 },
      { date: '2024-01-12', revenue: 48730, orders: 25, aov: 1949 },
      { date: '2024-01-13', revenue: 56840, orders: 30, aov: 1895 },
      { date: '2024-01-14', revenue: 44590, orders: 24, aov: 1858 },
      { date: '2024-01-15', revenue: 59280, orders: 31, aov: 1912 }
    ],
    topProducts: [
      { 
        name: 'Custom Galaxy T-Shirt',
        revenue: 172055,
        units: 245,
        growth: 18.5,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=60&h=60&fit=crop'
      },
      {
        name: 'Smart Fitness Watch',
        revenue: 222411,
        units: 89,
        growth: 12.3,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&h=60&fit=crop'
      },
      {
        name: 'Camping LED Lantern',
        revenue: 140244,
        units: 156,
        growth: 8.7,
        image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=60&h=60&fit=crop'
      },
      {
        name: 'Motivational Mug Set',
        revenue: 93366,
        units: 234,
        growth: 15.2,
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=60&h=60&fit=crop'
      },
      {
        name: 'Yoga Mat Premium',
        revenue: 87920,
        units: 110,
        growth: -2.1,
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=60&h=60&fit=crop'
      }
    ],
    categoryBreakdown: [
      { category: 'Clothing', revenue: 896400, percentage: 36.5, growth: 14.2 },
      { category: 'Electronics', revenue: 687320, percentage: 28.0, growth: 9.8 },
      { category: 'Accessories', revenue: 491360, percentage: 20.0, growth: 18.7 },
      { category: 'Home & Living', revenue: 245680, percentage: 10.0, growth: 6.3 },
      { category: 'Sports & Fitness', revenue: 135040, percentage: 5.5, growth: 22.1 }
    ],
    hourlyData: [
      { hour: '00', orders: 12, revenue: 23640 },
      { hour: '01', orders: 8, revenue: 15280 },
      { hour: '02', orders: 5, revenue: 9850 },
      { hour: '03', orders: 3, revenue: 5920 },
      { hour: '04', orders: 4, revenue: 7880 },
      { hour: '05', orders: 6, revenue: 11760 },
      { hour: '06', orders: 15, revenue: 29400 },
      { hour: '07', orders: 22, revenue: 43120 },
      { hour: '08', orders: 28, revenue: 55160 },
      { hour: '09', orders: 35, revenue: 68950 },
      { hour: '10', orders: 45, revenue: 88650 },
      { hour: '11', orders: 52, revenue: 102440 },
      { hour: '12', orders: 48, revenue: 94560 },
      { hour: '13', orders: 42, revenue: 82740 },
      { hour: '14', orders: 39, revenue: 76830 },
      { hour: '15', orders: 41, revenue: 80770 },
      { hour: '16', orders: 44, revenue: 86680 },
      { hour: '17', orders: 38, revenue: 74860 },
      { hour: '18', orders: 33, revenue: 65010 },
      { hour: '19', orders: 31, revenue: 61070 },
      { hour: '20', orders: 27, revenue: 53190 },
      { hour: '21', orders: 24, revenue: 47280 },
      { hour: '22', orders: 19, revenue: 37430 },
      { hour: '23', orders: 16, revenue: 31520 }
    ],
    customerSegments: [
      { segment: 'New Customers', revenue: 736040, percentage: 30.0, count: 374 },
      { segment: 'Returning Customers', revenue: 1228400, percentage: 50.0, count: 498 },
      { segment: 'VIP Customers', revenue: 492360, percentage: 20.0, count: 125 }
    ],
    geographicData: [
      { state: 'Maharashtra', revenue: 564280, orders: 287, percentage: 23.0 },
      { state: 'Karnataka', revenue: 442640, orders: 225, percentage: 18.0 },
      { state: 'Delhi', revenue: 368040, orders: 187, percentage: 15.0 },
      { state: 'Tamil Nadu', revenue: 294560, orders: 150, percentage: 12.0 },
      { state: 'Gujarat', revenue: 245680, orders: 125, percentage: 10.0 },
      { state: 'Others', revenue: 541600, orders: 273, percentage: 22.0 }
    ]
  }
  
  $: isMobile = innerWidth < 768
  
  function loadAnalytics() {
    isLoading = true
    // Simulate API call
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
  
  function exportData() {
    alert('Exporting sales analytics data...')
  }
  
  function generateReport() {
    alert('Generating comprehensive sales report...')
  }
  
  // Simple chart rendering functions
  function renderLineChart(data, metric) {
    const maxValue = Math.max(...data.map(d => d[metric]))
    const minValue = Math.min(...data.map(d => d[metric]))
    const range = maxValue - minValue
    
    return data.map((point, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 100 - ((point[metric] - minValue) / range) * 100
      return `${x},${y}`
    }).join(' ')
  }
  
  function renderBarChart(data, maxValue) {
    return data.map(item => ({
      ...item,
      height: (item.revenue / maxValue) * 100
    }))
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Sales Analytics - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Sales Analytics</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">📈</span>
        Sales Analytics
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Comprehensive sales performance insights and trends
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      <select 
        bind:value={selectedPeriod} 
        on:change={loadAnalytics}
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
        on:click={generateReport}
        class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all shadow-lg"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Generate Report
      </button>
    </div>
  </div>
  
  {#if isLoading}
    <!-- Loading State -->
    <div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      <span class="ml-3 text-gray-600 dark:text-gray-400">Loading analytics...</span>
    </div>
  {:else}
    
    <!-- KEY METRICS -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {#each [
        { 
          title: 'Total Revenue',
          value: formatCurrency(analyticsData.summary.totalRevenue),
          growth: analyticsData.summary.growth.revenue,
          icon: '💰',
          color: 'from-green-500 to-emerald-600',
          bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
        },
        {
          title: 'Total Orders', 
          value: formatNumber(analyticsData.summary.totalOrders),
          growth: analyticsData.summary.growth.orders,
          icon: '🛍️',
          color: 'from-blue-500 to-cyan-600',
          bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20'
        },
        {
          title: 'Average Order Value',
          value: formatCurrency(analyticsData.summary.averageOrderValue),
          growth: analyticsData.summary.growth.aov,
          icon: '💳',
          color: 'from-purple-500 to-pink-600',
          bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
        },
        {
          title: 'Conversion Rate',
          value: `${analyticsData.summary.conversionRate}%`,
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
            { id: 'trends', label: 'Trends', icon: '📈' },
            { id: 'products', label: 'Products', icon: '📦' },
            { id: 'customers', label: 'Customers', icon: '👥' },
            { id: 'geography', label: 'Geography', icon: '🌍' }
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
            
            <!-- Revenue Chart -->
            <div class="xl:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Revenue Trend</h3>
                <div class="flex items-center space-x-2">
                  <select bind:value={selectedMetric} class="text-sm border border-gray-300 dark:border-gray-600 rounded px-3 py-1 bg-white dark:bg-gray-700">
                    <option value="revenue">Revenue</option>
                    <option value="orders">Orders</option>
                    <option value="aov">Average Order Value</option>
                  </select>
                </div>
              </div>
              
              <!-- Simple SVG Chart -->
              <div class="h-64 relative">
                <svg viewBox="0 0 100 100" class="w-full h-full">
                  <defs>
                    <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:0.8" />
                      <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:0.1" />
                    </linearGradient>
                  </defs>
                  
                  <!-- Chart area -->
                  <polyline
                    fill="none"
                    stroke="#8B5CF6"
                    stroke-width="0.5"
                    points={renderLineChart(analyticsData.dailyData, selectedMetric)}
                  />
                  
                  <!-- Fill area -->
                  <polygon
                    fill="url(#chartGradient)"
                    points="{renderLineChart(analyticsData.dailyData, selectedMetric)} 100,100 0,100"
                  />
                </svg>
                
                <!-- Data points overlay -->
                <div class="absolute inset-0 flex items-end justify-between px-2 pb-2">
                  {#each analyticsData.dailyData.slice(0, 7) as point, i}
                    <div class="text-center">
                      <div class="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(point.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                      </div>
                    </div>
                  {/each}
                </div>
              </div>
            </div>
            
            <!-- Category Breakdown -->
            <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Category Breakdown</h3>
              <div class="space-y-4">
                {#each analyticsData.categoryBreakdown as category}
                  <div>
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{category.category}</span>
                      <div class="text-right">
                        <span class="text-sm font-semibold text-gray-900 dark:text-white">{category.percentage}%</span>
                        <span class="text-xs {getGrowthColor(category.growth)} ml-1">{formatPercentage(category.growth)}</span>
                      </div>
                    </div>
                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        class="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                        style="width: {category.percentage}%"
                      ></div>
                    </div>
                    <div class="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      {formatCurrency(category.revenue)}
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        {/if}
        
        <!-- TRENDS TAB -->
        {#if activeTab === 'trends'}
          <div class="space-y-6">
            
            <!-- Hourly Performance -->
            <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Hourly Sales Performance</h3>
              
              <div class="h-64 flex items-end justify-between space-x-1">
                {#each analyticsData.hourlyData as hourData}
                  {@const maxRevenue = Math.max(...analyticsData.hourlyData.map(h => h.revenue))}
                  <div class="flex-1 flex flex-col items-center">
                    <div 
                      class="w-full bg-gradient-to-t from-purple-500 to-blue-500 rounded-t transition-all duration-1000 hover:opacity-80 cursor-pointer relative group"
                      style="height: {(hourData.revenue / maxRevenue) * 100}%"
                      title="Hour {hourData.hour}: {formatCurrency(hourData.revenue)}, {hourData.orders} orders"
                    >
                      <!-- Tooltip -->
                      <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        {formatCurrency(hourData.revenue)}<br/>
                        {hourData.orders} orders
                      </div>
                    </div>
                    <span class="text-xs text-gray-500 dark:text-gray-400 mt-1">{hourData.hour}h</span>
                  </div>
                {/each}
              </div>
            </div>
            
            <!-- Peak Hours Analysis -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800 p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-lg font-semibold text-green-800 dark:text-green-300">Peak Hour</h4>
                    <p class="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">11:00 AM</p>
                    <p class="text-sm text-green-700 dark:text-green-300">
                      {formatCurrency(102440)} revenue
                    </p>
                  </div>
                  <div class="text-4xl">🏆</div>
                </div>
              </div>
              
              <div class="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-800 p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-lg font-semibold text-blue-800 dark:text-blue-300">Low Hour</h4>
                    <p class="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">3:00 AM</p>
                    <p class="text-sm text-blue-700 dark:text-blue-300">
                      {formatCurrency(5920)} revenue
                    </p>
                  </div>
                  <div class="text-4xl">📉</div>
                </div>
              </div>
              
              <div class="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800 p-6">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="text-lg font-semibold text-purple-800 dark:text-purple-300">Prime Time</h4>
                    <p class="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-2">9AM-2PM</p>
                    <p class="text-sm text-purple-700 dark:text-purple-300">
                      65% of daily sales
                    </p>
                  </div>
                  <div class="text-4xl">⏰</div>
                </div>
              </div>
            </div>
          </div>
        {/if}
        
        <!-- PRODUCTS TAB -->
        {#if activeTab === 'products'}
          <div class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Top Performing Products</h3>
            
            <div class="grid grid-cols-1 gap-4">
              {#each analyticsData.topProducts as product, i}
                <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 hover:shadow-md transition-all" style="animation-delay: {i * 100}ms">
                  <div class="flex items-center space-x-4">
                    <div class="relative">
                      <img src={product.image} alt={product.name} class="w-16 h-16 rounded-lg object-cover" />
                      <div class="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                        {i + 1}
                      </div>
                    </div>
                    
                    <div class="flex-1 min-w-0">
                      <h4 class="font-semibold text-gray-900 dark:text-white truncate">{product.name}</h4>
                      <div class="flex items-center space-x-4 mt-2">
                        <div>
                          <span class="text-xs text-gray-500 dark:text-gray-400">Revenue</span>
                          <p class="font-semibold text-gray-900 dark:text-white">{formatCurrency(product.revenue)}</p>
                        </div>
                        <div>
                          <span class="text-xs text-gray-500 dark:text-gray-400">Units Sold</span>
                          <p class="font-semibold text-gray-900 dark:text-white">{formatNumber(product.units)}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div class="text-right">
                      <div class="flex items-center space-x-1 text-sm font-semibold {getGrowthColor(product.growth)}">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getGrowthIcon(product.growth)}" />
                        </svg>
                        <span>{formatPercentage(product.growth)}</span>
                      </div>
                      <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">vs last period</p>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
        
        <!-- CUSTOMERS TAB -->
        {#if activeTab === 'customers'}
          <div class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Customer Segments</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              {#each analyticsData.customerSegments as segment, i}
                <div class="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6 border border-gray-200 dark:border-gray-600" style="animation-delay: {i * 100}ms">
                  <div class="text-center">
                    <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">{segment.segment}</h4>
                    <p class="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                      {formatCurrency(segment.revenue)}
                    </p>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {segment.percentage}% of total revenue
                    </p>
                    <div class="bg-white dark:bg-gray-800 rounded-lg p-3">
                      <p class="text-sm text-gray-500 dark:text-gray-400">Customers</p>
                      <p class="text-xl font-bold text-gray-900 dark:text-white">{formatNumber(segment.count)}</p>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
        
        <!-- GEOGRAPHY TAB -->
        {#if activeTab === 'geography'}
          <div class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Sales by State</h3>
            
            <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div class="p-6">
                <div class="space-y-4">
                  {#each analyticsData.geographicData as location, i}
                    <div class="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-b-0" style="animation-delay: {i * 100}ms">
                      <div class="flex items-center space-x-4">
                        <div class="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {i + 1}
                        </div>
                        <div>
                          <h4 class="font-semibold text-gray-900 dark:text-white">{location.state}</h4>
                          <p class="text-sm text-gray-600 dark:text-gray-400">
                            {formatNumber(location.orders)} orders • {location.percentage}% of total
                          </p>
                        </div>
                      </div>
                      
                      <div class="text-right">
                        <p class="font-bold text-gray-900 dark:text-white">{formatCurrency(location.revenue)}</p>
                        <div class="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                          <div 
                            class="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                            style="width: {location.percentage}%"
                          ></div>
                        </div>
                      </div>
                    </div>
                  {/each}
                </div>
              </div>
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
