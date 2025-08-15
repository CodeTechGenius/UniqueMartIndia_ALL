<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let mounted = false
  
  onMount(() => {
    mounted = true
  })
  
  // Dashboard statistics
  const stats = [
    {
      title: 'Total Revenue',
      value: '₹2,45,680',
      change: '+12.5%',
      changeType: 'increase',
      icon: '💰',
      color: 'from-emerald-500 to-green-600',
      bgColor: 'from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20'
    },
    {
      title: 'Total Orders',
      value: '1,247',
      change: '+8.2%',
      changeType: 'increase',
      icon: '🛍️',
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20'
    },
    {
      title: 'Active Products',
      value: '456',
      change: '+5.4%',
      changeType: 'increase',
      icon: '📦',
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
    },
    {
      title: 'Customer Growth',
      value: '23.4K',
      change: '+15.3%',
      changeType: 'increase',
      icon: '👥',
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20'
    }
  ]
  
  // Recent orders
  const recentOrders = [
    {
      id: 'UM2024001',
      customer: 'Rajesh Kumar',
      product: 'Custom Galaxy T-Shirt',
      amount: 699,
      status: 'pending',
      date: '2024-01-15'
    },
    {
      id: 'UM2024002',
      customer: 'Priya Sharma',
      product: 'Smart Fitness Watch',
      amount: 2499,
      status: 'processing',
      date: '2024-01-15'
    },
    {
      id: 'UM2024003',
      customer: 'Amit Patel',
      product: 'Camping LED Lantern',
      amount: 899,
      status: 'shipped',
      date: '2024-01-14'
    },
    {
      id: 'UM2024004',
      customer: 'Sneha Gupta',
      product: 'Motivational Mug Set',
      amount: 399,
      status: 'delivered',
      date: '2024-01-14'
    }
  ]
  
  // Top products
  const topProducts = [
    { name: 'Custom Galaxy T-Shirt', sales: 245, revenue: '₹1,72,055' },
    { name: 'Smart Fitness Watch', sales: 89, revenue: '₹2,22,411' },
    { name: 'Camping LED Lantern', sales: 156, revenue: '₹1,40,244' },
    { name: 'Motivational Mug Set', sales: 234, revenue: '₹93,366' }
  ]
  
  // Recent activities
  const activities = [
    { message: 'New order received from Rajesh Kumar', time: '2 min ago', icon: '🛍️' },
    { message: 'Stock updated for Galaxy T-Shirt', time: '5 min ago', icon: '📦' },
    { message: 'New customer registration', time: '10 min ago', icon: '👤' },
    { message: 'Payment received ₹2,499', time: '15 min ago', icon: '💳' }
  ]
  
  $: isMobile = innerWidth < 768
  
  function getStatusColor(status) {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
      case 'processing': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      case 'shipped': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    }
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Dashboard - Unique Mart India Admin</title>
</svelte:head>

<!-- DASHBOARD CONTENT WITHOUT OVERLAPPING -->
<div class="space-y-6 w-full">
  
  <!-- PAGE HEADER -->
  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <h1 class="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
        Dashboard Overview
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Welcome back! Here's what's happening with your business today.
      </p>
    </div>
    
    <div class="flex gap-3">
      <button class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm">
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export Report
      </button>
      <a href="/admin/products/add" class="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg inline-flex items-center">
        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Add Product
      </a>
    </div>
  </div>
  
  <!-- STATS CARDS -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
    {#each stats as stat, i}
      <div class="bg-gradient-to-br {stat.bgColor} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden p-4 lg:p-6 border border-white/20 group" style="animation-delay: {i * 100}ms">
        <div class="flex items-center justify-between mb-3">
          <div class="p-3 bg-gradient-to-r {stat.color} rounded-xl shadow-lg transform group-hover:scale-110 transition-transform">
            <span class="text-xl lg:text-2xl">{stat.icon}</span>
          </div>
          <div class="flex items-center space-x-1 text-xs lg:text-sm font-semibold {stat.changeType === 'increase' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{stat.changeType === 'increase' ? 'M7 14l5-5 5 5' : 'M7 10l5 5 5-5'}" />
            </svg>
            <span>{stat.change}</span>
          </div>
        </div>
        
        <div>
          <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</h3>
          <p class="text-gray-700 dark:text-gray-300 text-sm lg:text-base font-medium">{stat.title}</p>
        </div>
      </div>
    {/each}
  </div>
  
  <!-- MAIN DASHBOARD GRID -->
  <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
    
    <!-- RECENT ORDERS -->
    <div class="xl:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
      <div class="p-6 border-b border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
            <span class="mr-3 text-2xl">📋</span>
            Recent Orders
          </h2>
          <a href="/admin/orders" class="text-purple-600 hover:text-purple-800 dark:text-purple-400 font-medium inline-flex items-center">
            View All
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
      
      <div class="p-6">
        <div class="space-y-4">
          {#each recentOrders as order}
            <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-all cursor-pointer">
              <div class="flex items-center space-x-4 flex-1">
                <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {order.id.slice(-2)}
                </div>
                <div class="flex-1 min-w-0">
                  <h3 class="font-semibold text-gray-900 dark:text-white">{order.customer}</h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400 truncate">{order.product}</p>
                  <p class="text-xs text-gray-500 mt-1">#{order.id} • {order.date}</p>
                </div>
              </div>
              
              <div class="text-right">
                <div class="font-bold text-gray-900 dark:text-white mb-1">₹{order.amount.toLocaleString()}</div>
                <span class="inline-flex px-2 py-1 text-xs font-medium rounded-full {getStatusColor(order.status)}">
                  {order.status}
                </span>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
    
    <!-- SIDEBAR WIDGETS -->
    <div class="space-y-6">
      
      <!-- TOP PRODUCTS -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div class="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <span class="mr-3 text-2xl">🏆</span>
            Top Products
          </h3>
        </div>
        
        <div class="p-6">
          <div class="space-y-4">
            {#each topProducts as product, i}
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h4 class="font-medium text-gray-900 dark:text-white text-sm">{product.name}</h4>
                    <p class="text-xs text-gray-500">{product.sales} sales</p>
                  </div>
                </div>
                <div class="text-sm font-semibold text-gray-900 dark:text-white">{product.revenue}</div>
              </div>
            {/each}
          </div>
        </div>
      </div>
      
      <!-- RECENT ACTIVITY -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div class="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <span class="mr-3 text-2xl">📊</span>
            Activity Feed
          </h3>
        </div>
        
        <div class="p-6">
          <div class="space-y-4">
            {#each activities as activity}
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                  <span class="text-sm">{activity.icon}</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-gray-900 dark:text-white">{activity.message}</p>
                  <p class="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <!-- QUICK ACTIONS -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
    <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
      <span class="mr-3 text-2xl">⚡</span>
      Quick Actions
    </h2>
    
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {#each [
        { title: 'Add Product', icon: '➕', href: '/admin/products/add', color: 'from-purple-500 to-pink-500' },
        { title: 'View Orders', icon: '📋', href: '/admin/orders', color: 'from-blue-500 to-cyan-500' },
        { title: 'Inventory', icon: '📦', href: '/admin/inventory', color: 'from-green-500 to-teal-500' },
        { title: 'Analytics', icon: '📊', href: '/admin/analytics', color: 'from-indigo-500 to-purple-500' },
        { title: 'Customers', icon: '👥', href: '/admin/customers', color: 'from-orange-500 to-red-500' },
        { title: 'Settings', icon: '⚙️', href: '/admin/settings', color: 'from-gray-500 to-gray-600' }
      ] as action}
        <a href={action.href} class="group flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <div class="w-12 h-12 bg-gradient-to-r {action.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
            <span class="text-xl text-white">{action.icon}</span>
          </div>
          <span class="text-sm font-medium text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors text-center">
            {action.title}
          </span>
        </a>
      {/each}
    </div>
  </div>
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
</style>
