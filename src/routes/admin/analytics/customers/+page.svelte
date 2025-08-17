<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let selectedPeriod = '30d'
  let selectedSegment = 'all'
  let activeTab = 'overview'
  let sortBy = 'value'
  let sortDirection = 'desc'
  let searchQuery = ''
  
  onMount(() => {
    mounted = true
    loadCustomerAnalytics()
  })
  
  // Time periods
  const periods = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '12m', label: 'Last 12 Months' },
    { value: 'ytd', label: 'Year to Date' }
  ]
  
  // Customer segments
  const segments = [
    { value: 'all', label: 'All Customers' },
    { value: 'new', label: 'New Customers' },
    { value: 'returning', label: 'Returning Customers' },
    { value: 'vip', label: 'VIP Customers' },
    { value: 'at_risk', label: 'At Risk' },
    { value: 'inactive', label: 'Inactive' }
  ]
  
  // Sample customer analytics data
  let analyticsData = {
    summary: {
      totalCustomers: 15684,
      newCustomers: 2847,
      activeCustomers: 8942,
      customerLifetimeValue: 1875,
      averageOrderValue: 1670,
      retentionRate: 68.3,
      churnRate: 4.2,
      growth: {
        customers: 18.4,
        newCustomers: 22.1,
        clv: 12.8,
        retention: -2.1
      }
    },
    customerSegments: [
      {
        segment: 'VIP Customers',
        count: 1568,
        percentage: 10.0,
        revenue: 2456800,
        avgOrderValue: 3250,
        frequency: 8.2,
        retention: 95.2,
        growth: 15.4,
        color: 'from-purple-500 to-pink-600',
        bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20',
        icon: '👑'
      },
      {
        segment: 'Returning Customers',
        count: 7842,
        percentage: 50.0,
        revenue: 4913600,
        avgOrderValue: 1890,
        frequency: 4.6,
        retention: 78.4,
        growth: 12.3,
        color: 'from-green-500 to-emerald-600',
        bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
        icon: '🔄'
      },
      {
        segment: 'New Customers',
        count: 4704,
        percentage: 30.0,
        revenue: 1964800,
        avgOrderValue: 1240,
        frequency: 1.8,
        retention: 35.6,
        growth: 28.7,
        color: 'from-blue-500 to-cyan-600',
        bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20',
        icon: '🆕'
      },
      {
        segment: 'At Risk',
        count: 1256,
        percentage: 8.0,
        revenue: 245680,
        avgOrderValue: 980,
        frequency: 1.2,
        retention: 22.1,
        growth: -15.6,
        color: 'from-yellow-500 to-orange-600',
        bgColor: 'from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20',
        icon: '⚠️'
      },
      {
        segment: 'Inactive',
        count: 314,
        percentage: 2.0,
        revenue: 49136,
        avgOrderValue: 450,
        frequency: 0.8,
        retention: 8.7,
        growth: -8.9,
        color: 'from-gray-500 to-gray-600',
        bgColor: 'from-gray-50 to-gray-100 dark:from-gray-700/50 dark:to-gray-600/50',
        icon: '💤'
      }
    ],
    topCustomers: [
      {
        id: 'CUST001',
        name: 'Rajesh Kumar Enterprises',
        email: 'rajesh.kumar@enterprise.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face',
        totalOrders: 45,
        totalSpent: 125680,
        lastOrderDate: '2024-01-15',
        segment: 'VIP',
        joinDate: '2022-03-15',
        location: 'Mumbai, Maharashtra',
        loyaltyPoints: 12568
      },
      {
        id: 'CUST002',
        name: 'Priya Sharma Solutions',
        email: 'priya@solutions.in',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face',
        totalOrders: 38,
        totalSpent: 98450,
        lastOrderDate: '2024-01-14',
        segment: 'VIP',
        joinDate: '2021-11-08',
        location: 'Delhi, New Delhi',
        loyaltyPoints: 9845
      },
      {
        id: 'CUST003',
        name: 'Amit Patel Industries',
        email: 'amit.patel@industries.co.in',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
        totalOrders: 32,
        totalSpent: 87230,
        lastOrderDate: '2024-01-13',
        segment: 'VIP',
        joinDate: '2022-07-22',
        location: 'Ahmedabad, Gujarat',
        loyaltyPoints: 8723
      },
      {
        id: 'CUST004',
        name: 'Sneha Gupta Trading',
        email: 'sneha@trading.net',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face',
        totalOrders: 28,
        totalSpent: 76540,
        lastOrderDate: '2024-01-12',
        segment: 'Returning',
        joinDate: '2021-09-14',
        location: 'Bangalore, Karnataka',
        loyaltyPoints: 7654
      },
      {
        id: 'CUST005',
        name: 'Rohit Singh Retail',
        email: 'rohit@retail.org',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face',
        totalOrders: 24,
        totalSpent: 65890,
        lastOrderDate: '2024-01-11',
        segment: 'Returning',
        joinDate: '2022-01-30',
        location: 'Pune, Maharashtra',
        loyaltyPoints: 6589
      }
    ],
    acquisitionChannels: [
      { channel: 'Organic Search', customers: 4704, percentage: 30.0, cost: 125000, cac: 26.6, growth: 22.1 },
      { channel: 'Social Media', customers: 3920, percentage: 25.0, cost: 189000, cac: 48.2, growth: 35.4 },
      { channel: 'Direct Traffic', customers: 3137, percentage: 20.0, cost: 0, cac: 0, growth: 15.8 },
      { channel: 'Email Marketing', customers: 1569, percentage: 10.0, cost: 45000, cac: 28.7, growth: 18.9 },
      { channel: 'Paid Advertising', customers: 1255, percentage: 8.0, cost: 234000, cac: 186.5, growth: 12.3 },
      { channel: 'Referrals', customers: 1099, percentage: 7.0, cost: 67000, cac: 61.0, growth: 28.4 }
    ],
    geographicData: [
      { state: 'Maharashtra', customers: 3921, percentage: 25.0, revenue: 1225600, avgOrderValue: 1850 },
      { state: 'Karnataka', customers: 2825, percentage: 18.0, revenue: 892400, avgOrderValue: 1920 },
      { state: 'Delhi', customers: 2197, percentage: 14.0, revenue: 756800, avgOrderValue: 2100 },
      { state: 'Gujarat', customers: 1882, percentage: 12.0, revenue: 612300, avgOrderValue: 1680 },
      { state: 'Tamil Nadu', customers: 1725, percentage: 11.0, revenue: 534200, avgOrderValue: 1590 },
      { state: 'Others', customers: 3134, percentage: 20.0, revenue: 895700, avgOrderValue: 1720 }
    ],
    cohortData: [
      { month: 'Jan 2024', newCustomers: 423, month1: 85.3, month2: 72.1, month3: 64.8, month4: 58.2, month5: 53.1 },
      { month: 'Feb 2024', newCustomers: 389, month1: 82.7, month2: 69.4, month3: 61.2, month4: 55.8, month5: null },
      { month: 'Mar 2024', newCustomers: 456, month1: 87.9, month2: 74.6, month3: 66.3, month4: null, month5: null },
      { month: 'Apr 2024', newCustomers: 512, month1: 89.2, month2: 76.8, month3: null, month4: null, month5: null },
      { month: 'May 2024', newCustomers: 478, month1: 86.5, month2: null, month3: null, month4: null, month5: null },
      { month: 'Jun 2024', newCustomers: 534, month1: null, month2: null, month3: null, month4: null, month5: null }
    ],
    customerJourneyData: [
      { stage: 'Awareness', customers: 25000, percentage: 100, dropOffRate: 0 },
      { stage: 'Interest', customers: 18750, percentage: 75, dropOffRate: 25 },
      { stage: 'Consideration', customers: 12500, percentage: 50, dropOffRate: 33.3 },
      { stage: 'Purchase', customers: 6250, percentage: 25, dropOffRate: 50 },
      { stage: 'Retention', customers: 4375, percentage: 17.5, dropOffRate: 30 },
      { stage: 'Advocacy', customers: 1875, percentage: 7.5, dropOffRate: 57.1 }
    ],
    behaviorMetrics: {
      avgSessionDuration: 285, // seconds
      pagesPerSession: 4.2,
      bounceRate: 34.7,
      returnVisitorRate: 58.3,
      mobileUsage: 67.8,
      avgTimeBetweenPurchases: 45, // days
      peakActivityHour: '2:00 PM'
    }
  }
  
  $: isMobile = innerWidth < 768
  $: filteredTopCustomers = analyticsData.topCustomers.filter(customer => 
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.location.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  $: sortedTopCustomers = [...filteredTopCustomers].sort((a, b) => {
    let aVal, bVal
    
    switch (sortBy) {
      case 'value':
        aVal = a.totalSpent
        bVal = b.totalSpent
        break
      case 'orders':
        aVal = a.totalOrders
        bVal = b.totalOrders
        break
      case 'date':
        aVal = new Date(a.lastOrderDate)
        bVal = new Date(b.lastOrderDate)
        break
      case 'name':
        aVal = a.name.toLowerCase()
        bVal = b.name.toLowerCase()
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
  
  function loadCustomerAnalytics() {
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
  
  function getSegmentColor(segment) {
    const colors = {
      'VIP': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
      'Returning': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      'New': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      'At Risk': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      'Inactive': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
    return colors[segment] || colors['New']
  }
  
  function exportData() {
    alert('Exporting customer analytics data...')
  }
  
  function generateSegmentReport() {
    alert('Generating customer segmentation report...')
  }
  
  function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }
  
  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }
  
  function getCohortColor(retention) {
    if (!retention) return 'bg-gray-100 dark:bg-gray-700'
    if (retention >= 80) return 'bg-green-500'
    if (retention >= 60) return 'bg-green-400'
    if (retention >= 40) return 'bg-yellow-400'
    if (retention >= 20) return 'bg-orange-400'
    return 'bg-red-400'
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Customer Analytics - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Customer Analytics</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">👥</span>
        Customer Analytics
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Deep insights into customer behavior, segments, and lifetime value
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      <select 
        bind:value={selectedPeriod} 
        on:change={loadCustomerAnalytics}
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
        on:click={generateSegmentReport}
        class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all shadow-lg"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        Segment Report
      </button>
    </div>
  </div>
  
  {#if isLoading}
    <!-- Loading State -->
    <div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      <span class="ml-3 text-gray-600 dark:text-gray-400">Loading customer analytics...</span>
    </div>
  {:else}
    
    <!-- KEY METRICS -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {#each [
        { 
          title: 'Total Customers',
          value: formatNumber(analyticsData.summary.totalCustomers),
          subtitle: `${formatNumber(analyticsData.summary.newCustomers)} new this month`,
          growth: analyticsData.summary.growth.customers,
          icon: '👥',
          color: 'from-blue-500 to-cyan-600',
          bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20'
        },
        {
          title: 'Customer LTV', 
          value: formatCurrency(analyticsData.summary.customerLifetimeValue),
          subtitle: 'Average lifetime value',
          growth: analyticsData.summary.growth.clv,
          icon: '💎',
          color: 'from-purple-500 to-pink-600',
          bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
        },
        {
          title: 'Retention Rate',
          value: `${analyticsData.summary.retentionRate}%`,
          subtitle: `${analyticsData.summary.churnRate}% churn rate`,
          growth: analyticsData.summary.growth.retention,
          icon: '🔄',
          color: 'from-green-500 to-emerald-600',
          bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
        },
        {
          title: 'Active Customers',
          value: formatNumber(analyticsData.summary.activeCustomers),
          subtitle: `${formatCurrency(analyticsData.summary.averageOrderValue)} avg order`,
          growth: analyticsData.summary.growth.newCustomers,
          icon: '⚡',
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
            { id: 'segments', label: 'Segments', icon: '🎯' },
            { id: 'top_customers', label: 'Top Customers', icon: '⭐' },
            { id: 'acquisition', label: 'Acquisition', icon: '🚀' },
            { id: 'behavior', label: 'Behavior', icon: '🧠' },
            { id: 'cohort', label: 'Cohort Analysis', icon: '📈' }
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
            
            <!-- Customer Journey Funnel -->
            <div class="xl:col-span-2 bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Customer Journey Funnel</h3>
              
              <div class="space-y-4">
                {#each analyticsData.customerJourneyData as stage, i}
                  <div class="relative">
                    <div class="flex items-center justify-between mb-2">
                      <span class="font-medium text-gray-900 dark:text-white">{stage.stage}</span>
                      <div class="flex items-center space-x-4">
                        <span class="text-sm text-gray-600 dark:text-gray-400">{formatNumber(stage.customers)} customers</span>
                        <span class="text-sm font-semibold text-gray-900 dark:text-white">{stage.percentage}%</span>
                        {#if stage.dropOffRate > 0}
                          <span class="text-xs text-red-600 dark:text-red-400">-{stage.dropOffRate.toFixed(1)}%</span>
                        {/if}
                      </div>
                    </div>
                    <div class="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4 relative">
                      <div 
                        class="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full transition-all duration-1000 relative"
                        style="width: {stage.percentage}%"
                      >
                        <div class="absolute inset-0 bg-white/20 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
            
            <!-- Geographic Distribution -->
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Geographic Distribution</h3>
              
              <div class="space-y-4">
                {#each analyticsData.geographicData as location, i}
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <div class="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {i + 1}
                      </div>
                      <div>
                        <h4 class="font-medium text-gray-900 dark:text-white">{location.state}</h4>
                        <p class="text-xs text-gray-600 dark:text-gray-400">{location.percentage}% • {formatCurrency(location.avgOrderValue)} AOV</p>
                      </div>
                    </div>
                    <div class="text-right">
                      <p class="font-semibold text-gray-900 dark:text-white">{formatNumber(location.customers)}</p>
                      <p class="text-xs text-gray-600 dark:text-gray-400">{formatCurrency(location.revenue)}</p>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        {/if}
        
        <!-- SEGMENTS TAB -->
        {#if activeTab === 'segments'}
          <div class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Customer Segmentation Analysis</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {#each analyticsData.customerSegments as segment, i}
                <div class="bg-gradient-to-br {segment.bgColor} rounded-2xl p-6 border border-white/20 hover:shadow-lg transition-all" style="animation-delay: {i * 100}ms">
                  <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-3">
                      <div class="p-3 bg-gradient-to-r {segment.color} rounded-xl shadow-lg">
                        <span class="text-2xl">{segment.icon}</span>
                      </div>
                      <div>
                        <h4 class="text-lg font-semibold text-gray-900 dark:text-white">{segment.segment}</h4>
                        <p class="text-sm text-gray-600 dark:text-gray-400">{segment.percentage}% of customers</p>
                      </div>
                    </div>
                    <div class="flex items-center space-x-1 text-sm font-semibold {getGrowthColor(segment.growth)}">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getGrowthIcon(segment.growth)}" />
                      </svg>
                      <span>{formatPercentage(segment.growth)}</span>
                    </div>
                  </div>
                  
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Customers</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatNumber(segment.count)}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Revenue</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatCurrency(segment.revenue)}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Avg Order Value</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{formatCurrency(segment.avgOrderValue)}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Purchase Frequency</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{segment.frequency}x/year</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm text-gray-600 dark:text-gray-400">Retention Rate</span>
                      <span class="font-semibold text-gray-900 dark:text-white">{segment.retention}%</span>
                    </div>
                  </div>
                  
                  <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                    <div class="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        class="bg-gradient-to-r {segment.color} h-2 rounded-full transition-all duration-1000"
                        style="width: {segment.percentage}%"
                      ></div>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
        
        <!-- TOP CUSTOMERS TAB -->
        {#if activeTab === 'top_customers'}
          <div class="space-y-6">
            
            <!-- Filters -->
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div class="flex items-center space-x-4">
                <div class="relative">
                  <input
                    type="search"
                    placeholder="Search customers..."
                    bind:value={searchQuery}
                    class="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  <svg class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                
                <select bind:value={selectedSegment} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  {#each segments as segment}
                    <option value={segment.value}>{segment.label}</option>
                  {/each}
                </select>
              </div>
              
              <div class="flex items-center space-x-2">
                <select bind:value={sortBy} class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <option value="value">Sort by Total Spent</option>
                  <option value="orders">Sort by Orders</option>
                  <option value="date">Sort by Last Order</option>
                  <option value="name">Sort by Name</option>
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
            
            <!-- Top Customers List -->
            <div class="grid grid-cols-1 gap-4">
              {#each sortedTopCustomers as customer, i}
                <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-all" style="animation-delay: {i * 100}ms">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-4">
                      <div class="relative">
                        <img src={customer.avatar} alt={customer.name} class="w-16 h-16 rounded-full ring-4 ring-white shadow-lg" />
                        <div class="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                          {i + 1}
                        </div>
                      </div>
                      
                      <div class="flex-1 min-w-0">
                        <h4 class="font-semibold text-lg text-gray-900 dark:text-white">{customer.name}</h4>
                        <p class="text-sm text-gray-600 dark:text-gray-400">{customer.email}</p>
                        <div class="flex items-center space-x-4 mt-2">
                          <span class="text-xs text-gray-500 dark:text-gray-400">📍 {customer.location}</span>
                          <span class="text-xs text-gray-500 dark:text-gray-400">🗓️ Joined {formatDate(customer.joinDate)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div class="text-right">
                      <span class="inline-flex px-3 py-1 text-sm font-medium rounded-full {getSegmentColor(customer.segment)}">
                        {customer.segment}
                      </span>
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                    <div class="text-center">
                      <p class="text-sm text-gray-600 dark:text-gray-400">Total Spent</p>
                      <p class="text-xl font-bold text-gray-900 dark:text-white">{formatCurrency(customer.totalSpent)}</p>
                    </div>
                    <div class="text-center">
                      <p class="text-sm text-gray-600 dark:text-gray-400">Total Orders</p>
                      <p class="text-xl font-bold text-blue-600 dark:text-blue-400">{customer.totalOrders}</p>
                    </div>
                    <div class="text-center">
                      <p class="text-sm text-gray-600 dark:text-gray-400">Loyalty Points</p>
                      <p class="text-xl font-bold text-purple-600 dark:text-purple-400">{formatNumber(customer.loyaltyPoints)}</p>
                    </div>
                    <div class="text-center">
                      <p class="text-sm text-gray-600 dark:text-gray-400">Last Order</p>
                      <p class="text-xl font-bold text-gray-900 dark:text-white">{formatDate(customer.lastOrderDate)}</p>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
        
        <!-- ACQUISITION TAB -->
        {#if activeTab === 'acquisition'}
          <div class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Customer Acquisition Channels</h3>
            
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden">
              <table class="min-w-full">
                <thead class="bg-gray-100 dark:bg-gray-600">
                  <tr>
                    <th class="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Channel</th>
                    <th class="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Customers</th>
                    <th class="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Percentage</th>
                    <th class="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">CAC</th>
                    <th class="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Growth</th>
                    <th class="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Performance</th>
                  </tr>
                </thead>
                <tbody class="bg-white dark:bg-gray-800">
                  {#each analyticsData.acquisitionChannels as channel, i}
                    <tr class="border-b border-gray-100 dark:border-gray-700" style="animation-delay: {i * 100}ms">
                      <td class="py-4 px-6">
                        <div class="flex items-center space-x-3">
                          <div class="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                            {i + 1}
                          </div>
                          <span class="font-medium text-gray-900 dark:text-white">{channel.channel}</span>
                        </div>
                      </td>
                      <td class="py-4 px-6">
                        <span class="font-semibold text-gray-900 dark:text-white">{formatNumber(channel.customers)}</span>
                      </td>
                      <td class="py-4 px-6">
                        <span class="text-gray-900 dark:text-white">{channel.percentage}%</span>
                      </td>
                      <td class="py-4 px-6">
                        <span class="text-gray-900 dark:text-white">
                          {channel.cac > 0 ? formatCurrency(channel.cac) : 'Free'}
                        </span>
                      </td>
                      <td class="py-4 px-6">
                        <div class="flex items-center space-x-1 font-semibold {getGrowthColor(channel.growth)}">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{getGrowthIcon(channel.growth)}" />
                          </svg>
                          <span>{formatPercentage(channel.growth)}</span>
                        </div>
                      </td>
                      <td class="py-4 px-6">
                        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                          <div 
                            class="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-1000"
                            style="width: {channel.percentage}%"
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
        
        <!-- BEHAVIOR TAB -->
        {#if activeTab === 'behavior'}
          <div class="space-y-6">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Customer Behavior Analysis</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {#each [
                {
                  title: 'Avg Session Duration',
                  value: formatDuration(analyticsData.behaviorMetrics.avgSessionDuration),
                  subtitle: 'Time per visit',
                  icon: '⏱️',
                  color: 'from-blue-500 to-cyan-600',
                  bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20'
                },
                {
                  title: 'Pages per Session',
                  value: analyticsData.behaviorMetrics.pagesPerSession.toFixed(1),
                  subtitle: 'Page views per visit',
                  icon: '📄',
                  color: 'from-green-500 to-emerald-600',
                  bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
                },
                {
                  title: 'Bounce Rate',
                  value: `${analyticsData.behaviorMetrics.bounceRate}%`,
                  subtitle: 'Single page visits',
                  icon: '↩️',
                  color: 'from-yellow-500 to-orange-600',
                  bgColor: 'from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20'
                },
                {
                  title: 'Return Visitors',
                  value: `${analyticsData.behaviorMetrics.returnVisitorRate}%`,
                  subtitle: 'Repeat visitors',
                  icon: '🔄',
                  color: 'from-purple-500 to-pink-600',
                  bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
                },
                {
                  title: 'Mobile Usage',
                  value: `${analyticsData.behaviorMetrics.mobileUsage}%`,
                  subtitle: 'Mobile device usage',
                  icon: '📱',
                  color: 'from-indigo-500 to-purple-600',
                  bgColor: 'from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20'
                },
                {
                  title: 'Purchase Frequency',
                  value: `${analyticsData.behaviorMetrics.avgTimeBetweenPurchases} days`,
                  subtitle: `Peak at ${analyticsData.behaviorMetrics.peakActivityHour}`,
                  icon: '🛒',
                  color: 'from-red-500 to-pink-600',
                  bgColor: 'from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20'
                }
              ] as metric, i}
                <div class="bg-gradient-to-br {metric.bgColor} rounded-xl p-6 border border-white/20 hover:shadow-lg transition-all" style="animation-delay: {i * 100}ms">
                  <div class="flex items-center justify-between mb-4">
                    <div class="p-3 bg-gradient-to-r {metric.color} rounded-lg shadow-lg">
                      <span class="text-2xl">{metric.icon}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 class="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric.value}</h4>
                    <p class="text-sm font-medium text-gray-700 dark:text-gray-300">{metric.title}</p>
                    <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">{metric.subtitle}</p>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
        
        <!-- COHORT ANALYSIS TAB -->
        {#if activeTab === 'cohort'}
          <div class="space-y-6">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Customer Cohort Analysis</h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">Retention rates by acquisition month</p>
            </div>
            
            <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 overflow-x-auto">
              <table class="min-w-full">
                <thead>
                  <tr>
                    <th class="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Cohort</th>
                    <th class="text-center py-3 px-4 font-semibold text-gray-900 dark:text-white">Customers</th>
                    <th class="text-center py-3 px-4 font-semibold text-gray-900 dark:text-white">Month 1</th>
                    <th class="text-center py-3 px-4 font-semibold text-gray-900 dark:text-white">Month 2</th>
                    <th class="text-center py-3 px-4 font-semibold text-gray-900 dark:text-white">Month 3</th>
                    <th class="text-center py-3 px-4 font-semibold text-gray-900 dark:text-white">Month 4</th>
                    <th class="text-center py-3 px-4 font-semibold text-gray-900 dark:text-white">Month 5</th>
                  </tr>
                </thead>
                <tbody>
                  {#each analyticsData.cohortData as cohort, i}
                    <tr style="animation-delay: {i * 100}ms">
                      <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">{cohort.month}</td>
                      <td class="py-3 px-4 text-center text-gray-900 dark:text-white">{cohort.newCustomers}</td>
                      <td class="py-3 px-4 text-center">
                        <div class="flex items-center justify-center">
                          <div class="w-16 h-8 rounded text-white text-sm font-medium flex items-center justify-center {getCohortColor(cohort.month1)}">
                            {cohort.month1 ? `${cohort.month1.toFixed(1)}%` : '-'}
                          </div>
                        </div>
                      </td>
                      <td class="py-3 px-4 text-center">
                        <div class="flex items-center justify-center">
                          <div class="w-16 h-8 rounded text-white text-sm font-medium flex items-center justify-center {getCohortColor(cohort.month2)}">
                            {cohort.month2 ? `${cohort.month2.toFixed(1)}%` : '-'}
                          </div>
                        </div>
                      </td>
                      <td class="py-3 px-4 text-center">
                        <div class="flex items-center justify-center">
                          <div class="w-16 h-8 rounded text-white text-sm font-medium flex items-center justify-center {getCohortColor(cohort.month3)}">
                            {cohort.month3 ? `${cohort.month3.toFixed(1)}%` : '-'}
                          </div>
                        </div>
                      </td>
                      <td class="py-3 px-4 text-center">
                        <div class="flex items-center justify-center">
                          <div class="w-16 h-8 rounded text-white text-sm font-medium flex items-center justify-center {getCohortColor(cohort.month4)}">
                            {cohort.month4 ? `${cohort.month4.toFixed(1)}%` : '-'}
                          </div>
                        </div>
                      </td>
                      <td class="py-3 px-4 text-center">
                        <div class="flex items-center justify-center">
                          <div class="w-16 h-8 rounded text-white text-sm font-medium flex items-center justify-center {getCohortColor(cohort.month5)}">
                            {cohort.month5 ? `${cohort.month5.toFixed(1)}%` : '-'}
                          </div>
                        </div>
                      </td>
                    </tr>
                  {/each}
                </tbody>
              </table>
              
              <div class="mt-6 flex items-center justify-center space-x-6 text-sm">
                <div class="flex items-center space-x-2">
                  <div class="w-4 h-4 bg-green-500 rounded"></div>
                  <span class="text-gray-600 dark:text-gray-400">80%+ retention</span>
                </div>
                <div class="flex items-center space-x-2">
                  <div class="w-4 h-4 bg-green-400 rounded"></div>
                  <span class="text-gray-600 dark:text-gray-400">60-80% retention</span>
                </div>
                <div class="flex items-center space-x-2">
                  <div class="w-4 h-4 bg-yellow-400 rounded"></div>
                  <span class="text-gray-600 dark:text-gray-400">40-60% retention</span>
                </div>
                <div class="flex items-center space-x-2">
                  <div class="w-4 h-4 bg-orange-400 rounded"></div>
                  <span class="text-gray-600 dark:text-gray-400">20-40% retention</span>
                </div>
                <div class="flex items-center space-x-2">
                  <div class="w-4 h-4 bg-red-400 rounded"></div>
                  <span class="text-gray-600 dark:text-gray-400">&lt;20% retention</span>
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
