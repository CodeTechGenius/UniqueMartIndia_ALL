<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let activeTab = 'overview'
  let editMode = false
  let showChangePassword = false
  
  // User profile data
  let userProfile = {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@gmail.com',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    dateJoined: '2022-03-15',
    location: 'Mumbai, Maharashtra',
    bio: 'Tech enthusiast who loves unique and personalized products.',
    verified: true,
    membershipTier: 'Gold'
  }
  
  // User statistics
  const userStats = [
    { label: 'Total Orders', value: '47', icon: '📦', color: 'from-blue-500 to-cyan-500' },
    { label: 'Wishlist Items', value: '23', icon: '❤️', color: 'from-red-500 to-pink-500' },
    { label: 'Custom Designs', value: '12', icon: '🎨', color: 'from-purple-500 to-indigo-500' },
    { label: 'Saved Amount', value: '₹8,450', icon: '💰', color: 'from-green-500 to-teal-500' }
  ]
  
  // Recent orders
  const recentOrders = [
    {
      id: 'UM2024001',
      date: '2024-01-15',
      status: 'delivered',
      total: 1299,
      items: [
        {
          name: 'Custom Galaxy T-Shirt',
          image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop',
          quantity: 2,
          price: 599
        },
        {
          name: 'Personalized Mug',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=100&h=100&fit=crop',
          quantity: 1,
          price: 299
        }
      ]
    },
    {
      id: 'UM2024002',
      date: '2024-01-10',
      status: 'shipped',
      total: 899,
      items: [
        {
          name: 'Camping LED Lantern',
          image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=100&h=100&fit=crop',
          quantity: 1,
          price: 899
        }
      ]
    },
    {
      id: 'UM2024003',
      date: '2024-01-05',
      status: 'processing',
      total: 1599,
      items: [
        {
          name: 'Smart Fitness Watch',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop',
          quantity: 1,
          price: 1599
        }
      ]
    }
  ]
  
  // Wishlist items
  const wishlistItems = [
    {
      id: 1,
      name: 'Vintage Map Journal',
      image: 'https://images.unsplash.com/photo-1516569422415-cb802348bb43?w=200&h=200&fit=crop',
      price: 499,
      originalPrice: 799,
      inStock: true
    },
    {
      id: 2,
      name: 'Gaming Mouse RGB',
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop',
      price: 999,
      originalPrice: 1999,
      inStock: true
    },
    {
      id: 3,
      name: 'Bluetooth Speaker',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop',
      price: 899,
      originalPrice: 1999,
      inStock: false
    }
  ]
  
  // Addresses
  const addresses = [
    {
      id: 1,
      type: 'Home',
      name: 'Rajesh Kumar',
      address: '123 Marine Drive, Nariman Point',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      phone: '+91 98765 43210',
      isDefault: true
    },
    {
      id: 2,
      type: 'Office',
      name: 'Rajesh Kumar',
      address: '456 BKC, Bandra East',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400051',
      phone: '+91 98765 43210',
      isDefault: false
    }
  ]
  
  $: isMobile = innerWidth < 768
  
  // Navigation tabs
  const tabs = [
    { id: 'overview', name: 'Overview', icon: '🏠' },
    { id: 'orders', name: 'Orders', icon: '📦' },
    { id: 'wishlist', name: 'Wishlist', icon: '❤️' },
    { id: 'addresses', name: 'Addresses', icon: '📍' },
    { id: 'settings', name: 'Settings', icon: '⚙️' }
  ]
  
  function getStatusColor(status) {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800'
      case 'shipped': return 'bg-blue-100 text-blue-800'
      case 'processing': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }
  
  function saveProfile() {
    editMode = false
    // Save profile logic here
    alert('Profile updated successfully!')
  }
  
  function removeFromWishlist(itemId) {
    // Remove wishlist item logic
    alert(`Removed item ${itemId} from wishlist`)
  }
  
  function addToCart(item) {
    alert(`Added ${item.name} to cart!`)
  }
  
  onMount(() => {
    // Initialize profile data
  })
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>My Profile - Unique Mart India</title>
  <meta name="description" content="Manage your Unique Mart India account, view orders, update profile, and track your shopping history." />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
  
  <!-- PROFILE HEADER -->
  <section class="relative bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white py-12 overflow-hidden">
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
      <div class="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
    </div>
    
    <div class="relative z-10 max-w-7xl mx-auto px-4">
      <div class="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
        
        <!-- Avatar -->
        <div class="relative">
          <div class="w-32 h-32 rounded-full overflow-hidden ring-4 ring-white/30 shadow-2xl">
            <img 
              src={userProfile.avatar} 
              alt={userProfile.name}
              class="w-full h-full object-cover"
            />
          </div>
          {#if userProfile.verified}
            <div class="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
              <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
            </div>
          {/if}
        </div>
        
        <!-- Profile Info -->
        <div class="flex-1 text-center md:text-left">
          <div class="flex flex-col md:flex-row md:items-center md:space-x-4 mb-4">
            <h1 class="text-3xl md:text-4xl font-bold">{userProfile.name}</h1>
            <span class="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold mt-2 md:mt-0">
              ✨ {userProfile.membershipTier} Member
            </span>
          </div>
          <div class="space-y-2 text-lg opacity-90">
            <p class="flex items-center justify-center md:justify-start">
              <span class="mr-2">📧</span>
              {userProfile.email}
            </p>
            <p class="flex items-center justify-center md:justify-start">
              <span class="mr-2">📍</span>
              {userProfile.location}
            </p>
            <p class="flex items-center justify-center md:justify-start">
              <span class="mr-2">📅</span>
              Member since {new Date(userProfile.dateJoined).getFullYear()}
            </p>
          </div>
        </div>
        
        <!-- Quick Actions -->
        <div class="flex flex-col space-y-3">
          <button 
            on:click={() => editMode = true}
            class="bg-white/20 backdrop-blur text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-all flex items-center space-x-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Edit Profile</span>
          </button>
          <a 
            href="/customize"
            class="bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all flex items-center space-x-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <span>Create Design</span>
          </a>
        </div>
      </div>
    </div>
  </section>
  
  <!-- USER STATS -->
  <section class="py-8 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        {#each userStats as stat, i}
          <div class="text-center group cursor-pointer" style="animation-delay: {i * 150}ms">
            <div class="relative mb-4 inline-block">
              <div class="w-16 h-16 mx-auto bg-gradient-to-r {stat.color} rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
                <span class="text-2xl">{stat.icon}</span>
              </div>
            </div>
            <div class="text-2xl md:text-3xl font-bold bg-gradient-to-r {stat.color} bg-clip-text text-transparent mb-1">
              {stat.value}
            </div>
            <div class="text-sm text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- MAIN CONTENT -->
  <section class="py-8">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid lg:grid-cols-4 gap-8">
        
        <!-- SIDEBAR NAVIGATION -->
        <div class="lg:col-span-1">
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden sticky top-6">
            <div class="p-6">
              <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Account Menu</h3>
              <nav class="space-y-2">
                {#each tabs as tab}
                  <button
                    on:click={() => activeTab = tab.id}
                    class="w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all {activeTab === tab.id ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}"
                  >
                    <span class="text-lg">{tab.icon}</span>
                    <span>{tab.name}</span>
                  </button>
                {/each}
              </nav>
            </div>
            
            <!-- Quick Links -->
            <div class="border-t border-gray-200 dark:border-gray-700 p-6">
              <h4 class="font-semibold text-gray-900 dark:text-white mb-3">Quick Links</h4>
              <div class="space-y-2">
                <a href="/help" class="block text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">Help Center</a>
                <a href="/contact" class="block text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">Contact Support</a>
                <a href="/terms" class="block text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">Terms & Conditions</a>
              </div>
            </div>
          </div>
        </div>
        
        <!-- MAIN CONTENT AREA -->
        <div class="lg:col-span-3">
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
            
            {#if activeTab === 'overview'}
              <!-- OVERVIEW TAB -->
              <div class="p-6">
                <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Account Overview</h2>
                
                <!-- Recent Activity -->
                <div class="mb-8">
                  <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Orders</h3>
                  <div class="space-y-4">
                    {#each recentOrders.slice(0, 3) as order}
                      <div class="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div class="flex items-center justify-between mb-3">
                          <div>
                            <div class="font-semibold text-gray-900 dark:text-white">Order #{order.id}</div>
                            <div class="text-sm text-gray-600 dark:text-gray-400">{new Date(order.date).toLocaleDateString()}</div>
                          </div>
                          <div class="text-right">
                            <div class="font-bold text-gray-900 dark:text-white">₹{order.total}</div>
                            <span class="inline-block px-3 py-1 rounded-full text-xs font-medium {getStatusColor(order.status)} capitalize">
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div class="flex items-center space-x-3">
                          {#each order.items.slice(0, 3) as item}
                            <img src={item.image} alt={item.name} class="w-12 h-12 rounded-lg object-cover" />
                          {/each}
                          {#if order.items.length > 3}
                            <div class="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-400">
                              +{order.items.length - 3}
                            </div>
                          {/if}
                        </div>
                      </div>
                    {/each}
                  </div>
                  <div class="mt-4">
                    <button 
                      on:click={() => activeTab = 'orders'}
                      class="text-purple-600 dark:text-purple-400 hover:text-purple-800 font-medium"
                    >
                      View All Orders →
                    </button>
                  </div>
                </div>
                
                <!-- Account Security -->
                <div class="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6">
                  <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" />
                      </svg>
                    </div>
                    <div class="flex-1">
                      <h4 class="font-semibold text-gray-900 dark:text-white mb-2">Account Security</h4>
                      <p class="text-gray-600 dark:text-gray-400 mb-4">Your account is secure with email verification and strong password protection.</p>
                      <button 
                        on:click={() => activeTab = 'settings'}
                        class="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                      >
                        Security Settings
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
            {:else if activeTab === 'orders'}
              <!-- ORDERS TAB -->
              <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                  <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Order History</h2>
                  <div class="flex items-center space-x-3">
                    <select class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                      <option>All Orders</option>
                      <option>Delivered</option>
                      <option>Shipped</option>
                      <option>Processing</option>
                    </select>
                  </div>
                </div>
                
                <div class="space-y-6">
                  {#each recentOrders as order}
                    <div class="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                      <div class="bg-gray-50 dark:bg-gray-700 px-6 py-4 flex items-center justify-between">
                        <div class="flex items-center space-x-4">
                          <div>
                            <div class="font-bold text-gray-900 dark:text-white">Order #{order.id}</div>
                            <div class="text-sm text-gray-600 dark:text-gray-400">Placed on {new Date(order.date).toLocaleDateString()}</div>
                          </div>
                          <span class="inline-block px-3 py-1 rounded-full text-sm font-medium {getStatusColor(order.status)} capitalize">
                            {order.status}
                          </span>
                        </div>
                        <div class="text-right">
                          <div class="font-bold text-xl text-gray-900 dark:text-white">₹{order.total}</div>
                          <div class="text-sm text-gray-600 dark:text-gray-400">{order.items.length} item{order.items.length > 1 ? 's' : ''}</div>
                        </div>
                      </div>
                      
                      <div class="p-6">
                        <div class="space-y-4">
                          {#each order.items as item}
                            <div class="flex items-center space-x-4">
                              <img src={item.image} alt={item.name} class="w-16 h-16 rounded-lg object-cover" />
                              <div class="flex-1">
                                <h4 class="font-semibold text-gray-900 dark:text-white">{item.name}</h4>
                                <div class="text-sm text-gray-600 dark:text-gray-400">Quantity: {item.quantity}</div>
                              </div>
                              <div class="text-right">
                                <div class="font-semibold text-gray-900 dark:text-white">₹{item.price}</div>
                              </div>
                            </div>
                          {/each}
                        </div>
                        
                        <div class="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <button class="text-purple-600 dark:text-purple-400 hover:text-purple-800 font-medium">
                            Track Order
                          </button>
                          <div class="flex space-x-3">
                            <button class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                              View Details
                            </button>
                            {#if order.status === 'delivered'}
                              <button class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                                Reorder
                              </button>
                            {/if}
                          </div>
                        </div>
                      </div>
                    </div>
                  {/each}
                </div>
              </div>
              
            {:else if activeTab === 'wishlist'}
              <!-- WISHLIST TAB -->
              <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                  <h2 class="text-2xl font-bold text-gray-900 dark:text-white">My Wishlist</h2>
                  <div class="text-gray-600 dark:text-gray-400">{wishlistItems.length} items</div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {#each wishlistItems as item}
                    <div class="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group">
                      <div class="relative aspect-square overflow-hidden">
                        <img src={item.image} alt={item.name} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <button 
                          on:click={() => removeFromWishlist(item.id)}
                          class="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                        >
                          <svg class="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                          </svg>
                        </button>
                        {#if !item.inStock}
                          <div class="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span class="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">Out of Stock</span>
                          </div>
                        {/if}
                      </div>
                      
                      <div class="p-4">
                        <h3 class="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{item.name}</h3>
                        <div class="flex items-center space-x-2 mb-4">
                          <span class="text-lg font-bold text-gray-900 dark:text-white">₹{item.price}</span>
                          <span class="text-sm text-gray-500 line-through">₹{item.originalPrice}</span>
                          <span class="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full font-semibold">
                            {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                          </span>
                        </div>
                        <button 
                          on:click={() => addToCart(item)}
                          disabled={!item.inStock}
                          class="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                        >
                          {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                      </div>
                    </div>
                  {/each}
                </div>
                
                {#if wishlistItems.length === 0}
                  <div class="text-center py-16">
                    <div class="text-6xl mb-4">💝</div>
                    <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h3>
                    <p class="text-gray-600 dark:text-gray-400 mb-6">Save items you love by clicking the heart icon</p>
                    <a href="/categories" class="inline-block bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700">
                      Start Shopping
                    </a>
                  </div>
                {/if}
              </div>
              
            {:else if activeTab === 'addresses'}
              <!-- ADDRESSES TAB -->
              <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                  <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Saved Addresses</h2>
                  <button class="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 flex items-center space-x-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>Add Address</span>
                  </button>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {#each addresses as address}
                    <div class="border border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:shadow-lg transition-shadow {address.isDefault ? 'ring-2 ring-purple-500' : ''}">
                      <div class="flex items-start justify-between mb-4">
                        <div class="flex items-center space-x-3">
                          <div class="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                            <span class="text-purple-600 dark:text-purple-400 font-bold">{address.type === 'Home' ? '🏠' : '🏢'}</span>
                          </div>
                          <div>
                            <h3 class="font-semibold text-gray-900 dark:text-white">{address.type}</h3>
                            {#if address.isDefault}
                              <span class="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Default</span>
                            {/if}
                          </div>
                        </div>
                        <button class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </button>
                      </div>
                      
                      <div class="space-y-2 text-gray-600 dark:text-gray-400">
                        <p class="font-medium text-gray-900 dark:text-white">{address.name}</p>
                        <p>{address.address}</p>
                        <p>{address.city}, {address.state} {address.pincode}</p>
                        <p>{address.phone}</p>
                      </div>
                      
                      <div class="flex space-x-3 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <button class="flex-1 text-purple-600 dark:text-purple-400 hover:text-purple-800 font-medium">
                          Edit
                        </button>
                        <button class="flex-1 text-red-600 hover:text-red-800 font-medium">
                          Delete
                        </button>
                      </div>
                    </div>
                  {/each}
                </div>
              </div>
              
            {:else if activeTab === 'settings'}
              <!-- SETTINGS TAB -->
              <div class="p-6">
                <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Account Settings</h2>
                
                <!-- Profile Settings -->
                <div class="space-y-8">
                  <div class="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <div class="flex items-center justify-between mb-6">
                      <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Profile Information</h3>
                      <button 
                        on:click={() => editMode = !editMode}
                        class="text-purple-600 dark:text-purple-400 hover:text-purple-800 font-medium"
                      >
                        {editMode ? 'Cancel' : 'Edit'}
                      </button>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                        {#if editMode}
                          <input 
                            type="text" 
                            bind:value={userProfile.name}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                          />
                        {:else}
                          <p class="py-3 text-gray-900 dark:text-white">{userProfile.name}</p>
                        {/if}
                      </div>
                      
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                        {#if editMode}
                          <input 
                            type="email" 
                            bind:value={userProfile.email}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                          />
                        {:else}
                          <p class="py-3 text-gray-900 dark:text-white">{userProfile.email}</p>
                        {/if}
                      </div>
                      
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                        {#if editMode}
                          <input 
                            type="tel" 
                            bind:value={userProfile.phone}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                          />
                        {:else}
                          <p class="py-3 text-gray-900 dark:text-white">{userProfile.phone}</p>
                        {/if}
                      </div>
                      
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Location</label>
                        {#if editMode}
                          <input 
                            type="text" 
                            bind:value={userProfile.location}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                          />
                        {:else}
                          <p class="py-3 text-gray-900 dark:text-white">{userProfile.location}</p>
                        {/if}
                      </div>
                    </div>
                    
                    <div class="mt-6">
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
                      {#if editMode}
                        <textarea 
                          bind:value={userProfile.bio}
                          rows="3"
                          class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                        ></textarea>
                      {:else}
                        <p class="py-3 text-gray-900 dark:text-white">{userProfile.bio}</p>
                      {/if}
                    </div>
                    
                    {#if editMode}
                      <div class="flex space-x-4 mt-6">
                        <button 
                          on:click={saveProfile}
                          class="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700"
                        >
                          Save Changes
                        </button>
                        <button 
                          on:click={() => editMode = false}
                          class="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          Cancel
                        </button>
                      </div>
                    {/if}
                  </div>
                  
                  <!-- Security Settings -->
                  <div class="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6">
                    <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Security Settings</h3>
                    
                    <div class="space-y-4">
                      <div class="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg">
                        <div>
                          <h4 class="font-medium text-gray-900 dark:text-white">Password</h4>
                          <p class="text-sm text-gray-600 dark:text-gray-400">Last changed 3 months ago</p>
                        </div>
                        <button 
                          on:click={() => showChangePassword = true}
                          class="text-purple-600 dark:text-purple-400 hover:text-purple-800 font-medium"
                        >
                          Change
                        </button>
                      </div>
                      
                      <div class="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg">
                        <div>
                          <h4 class="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h4>
                          <p class="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</p>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" class="sr-only peer" />
                          <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                        </label>
                      </div>
                      
                      <div class="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg">
                        <div>
                          <h4 class="font-medium text-gray-900 dark:text-white">Email Notifications</h4>
                          <p class="text-sm text-gray-600 dark:text-gray-400">Receive order updates via email</p>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" checked class="sr-only peer" />
                          <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <!-- Danger Zone -->
                  <div class="bg-red-50 dark:bg-red-900/20 rounded-2xl p-6 border border-red-200 dark:border-red-800">
                    <h3 class="text-lg font-semibold text-red-800 dark:text-red-400 mb-4">Danger Zone</h3>
                    <div class="flex items-center justify-between">
                      <div>
                        <h4 class="font-medium text-red-800 dark:text-red-400">Delete Account</h4>
                        <p class="text-sm text-red-600 dark:text-red-400">Permanently delete your account and all data</p>
                      </div>
                      <button class="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </section>
</div>

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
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
  
  [style*="animation-delay"] {
    animation: fadeInUp 0.6s cubic-bezier(0.25, 1.1, 0.51, 1.18) forwards;
    opacity: 0;
  }
</style>
