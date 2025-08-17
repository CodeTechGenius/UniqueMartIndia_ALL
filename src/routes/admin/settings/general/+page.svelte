<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let isSaving = false
  let mounted = false
  let activeSection = 'store_info'
  let hasUnsavedChanges = false
  
  onMount(() => {
    mounted = true
    loadSettings()
  })
  
  // Store Information Settings
  let storeSettings = {
    storeName: 'Unique Mart India',
    storeDescription: 'Your one-stop destination for unique products in India',
    storeTagline: 'Discover. Shop. Enjoy.',
    contactEmail: 'info@uniquemartindia.com',
    supportEmail: 'support@uniquemartindia.com',
    phone: '+91 98765 43210',
    address: {
      line1: '123 MG Road',
      line2: 'Commercial Complex',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India'
    },
    website: 'https://uniquemartindia.com',
    socialMedia: {
      facebook: 'https://facebook.com/uniquemartindia',
      twitter: 'https://twitter.com/uniquemartindia',
      instagram: 'https://instagram.com/uniquemartindia',
      youtube: 'https://youtube.com/@uniquemartindia',
      linkedin: 'https://linkedin.com/company/uniquemartindia'
    },
    logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=200&fit=crop',
    favicon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=32&h=32&fit=crop'
  }
  
  // Business Settings
  let businessSettings = {
    businessType: 'retail',
    gstNumber: '27ABCDE1234F1Z5',
    panNumber: 'ABCDE1234F',
    businessHours: {
      monday: { open: '09:00', close: '18:00', closed: false },
      tuesday: { open: '09:00', close: '18:00', closed: false },
      wednesday: { open: '09:00', close: '18:00', closed: false },
      thursday: { open: '09:00', close: '18:00', closed: false },
      friday: { open: '09:00', close: '18:00', closed: false },
      saturday: { open: '10:00', close: '16:00', closed: false },
      sunday: { open: '10:00', close: '16:00', closed: true }
    },
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    currencySymbol: '₹',
    currencyPosition: 'before',
    decimalPlaces: 0,
    thousandSeparator: ',',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h'
  }
  
  // Regional Settings
  let regionalSettings = {
    defaultLanguage: 'en',
    supportedLanguages: ['en', 'hi', 'mr', 'gu', 'ta', 'te'],
    defaultCountry: 'IN',
    allowedCountries: ['IN'],
    weightUnit: 'kg',
    dimensionUnit: 'cm',
    temperatureUnit: 'celsius',
    numberFormat: 'indian'
  }
  
  // System Preferences
  let systemSettings = {
    maintenanceMode: false,
    maintenanceMessage: 'We are currently updating our website. Please check back soon!',
    allowGuestCheckout: true,
    requireAccountVerification: true,
    enableReviews: true,
    enableWishlist: true,
    enableCompareProducts: false,
    enableRewardPoints: true,
    enableNewsletterSignup: true,
    enableCookieConsent: true,
    autoLogoutMinutes: 30,
    sessionTimeout: 60,
    passwordMinLength: 8,
    requireStrongPassword: true
  }
  
  // SEO Settings
  let seoSettings = {
    metaTitle: 'Unique Mart India - Discover Unique Products',
    metaDescription: 'Shop unique and quality products at Unique Mart India. Fast delivery, great prices, and excellent customer service.',
    metaKeywords: 'unique products, online shopping, india, ecommerce, gifts',
    ogTitle: 'Unique Mart India - Your Shopping Destination',
    ogDescription: 'Discover amazing products at unbeatable prices. Shop now at Unique Mart India!',
    ogImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=630&fit=crop',
    twitterCard: 'summary_large_image',
    twitterHandle: '@uniquemartindia',
    robotsTxt: 'User-agent: *\nAllow: /',
    enableSitemap: true,
    enableRichSnippets: true,
    googleAnalyticsId: 'GA_MEASUREMENT_ID',
    googleTagManagerId: 'GTM-XXXXXXX',
    facebookPixelId: '',
    enableSearchConsole: true
  }
  
  // Notification Settings
  let notificationSettings = {
    enableEmailNotifications: true,
    enableSmsNotifications: false,
    enablePushNotifications: true,
    enableDesktopNotifications: false,
    notifyOnNewOrder: true,
    notifyOnLowStock: true,
    notifyOnNewReview: true,
    notifyOnNewCustomer: false,
    notifyOnReturn: true,
    notifyOnRefund: true,
    adminNotificationEmail: 'admin@uniquemartindia.com',
    dailyReportEmail: 'reports@uniquemartindia.com',
    weeklyReportEmail: 'weekly@uniquemartindia.com'
  }
  
  // Security Settings
  let securitySettings = {
    enableTwoFactorAuth: false,
    enableCaptcha: true,
    maxLoginAttempts: 5,
    lockoutDuration: 30,
    enableIpWhitelist: false,
    ipWhitelist: '',
    enableActivityLog: true,
    logRetentionDays: 90,
    enableFirewall: true,
    enableSslRedirect: true,
    enableHsts: true,
    enableContentSecurityPolicy: false,
    allowedIframeHosts: '',
    blockSuspiciousIps: true
  }
  
  $: isMobile = innerWidth < 768
  
  // Watch for changes to set unsaved flag
  $: {
    if (mounted) {
      hasUnsavedChanges = true
    }
  }
  
  const settingSections = [
    { 
      id: 'store_info', 
      title: 'Store Information', 
      icon: '🏪',
      description: 'Basic store details and contact information'
    },
    { 
      id: 'business', 
      title: 'Business Settings', 
      icon: '💼',
      description: 'Business hours, currency, and regional preferences'
    },
    { 
      id: 'regional', 
      title: 'Regional Settings', 
      icon: '🌍',
      description: 'Language, country, and units configuration'
    },
    { 
      id: 'system', 
      title: 'System Preferences', 
      icon: '⚙️',
      description: 'System behavior and feature toggles'
    },
    { 
      id: 'seo', 
      title: 'SEO & Analytics', 
      icon: '📊',
      description: 'Search engine optimization and tracking'
    },
    { 
      id: 'notifications', 
      title: 'Notifications', 
      icon: '🔔',
      description: 'Email, SMS, and push notification settings'
    },
    { 
      id: 'security', 
      title: 'Security', 
      icon: '🔐',
      description: 'Security policies and access controls'
    }
  ]
  
  const businessTypes = [
    { value: 'retail', label: 'Retail Store' },
    { value: 'wholesale', label: 'Wholesale' },
    { value: 'marketplace', label: 'Marketplace' },
    { value: 'dropshipping', label: 'Dropshipping' }
  ]
  
  const timezones = [
    { value: 'Asia/Kolkata', label: 'India Standard Time (IST)' },
    { value: 'Asia/Dubai', label: 'UAE Standard Time (GST)' },
    { value: 'Asia/Singapore', label: 'Singapore Time (SGT)' },
    { value: 'UTC', label: 'Coordinated Universal Time (UTC)' }
  ]
  
  const currencies = [
    { value: 'INR', label: 'Indian Rupee (₹)', symbol: '₹' },
    { value: 'USD', label: 'US Dollar ($)', symbol: '$' },
    { value: 'EUR', label: 'Euro (€)', symbol: '€' },
    { value: 'GBP', label: 'British Pound (£)', symbol: '£' }
  ]
  
  const languages = [
    { value: 'en', label: 'English', flag: '🇺🇸' },
    { value: 'hi', label: 'हिन्दी (Hindi)', flag: '🇮🇳' },
    { value: 'mr', label: 'मराठी (Marathi)', flag: '🇮🇳' },
    { value: 'gu', label: 'ગુજરાતી (Gujarati)', flag: '🇮🇳' },
    { value: 'ta', label: 'தமிழ் (Tamil)', flag: '🇮🇳' },
    { value: 'te', label: 'తెలుగు (Telugu)', flag: '🇮🇳' }
  ]
  
  function loadSettings() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
      hasUnsavedChanges = false
    }, 1000)
  }
  
  function saveSettings() {
    isSaving = true
    setTimeout(() => {
      isSaving = false
      hasUnsavedChanges = false
      alert('Settings saved successfully!')
    }, 2000)
  }
  
  function resetSettings() {
    if (confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
      loadSettings()
    }
  }
  
  function exportSettings() {
    const allSettings = {
      store: storeSettings,
      business: businessSettings,
      regional: regionalSettings,
      system: systemSettings,
      seo: seoSettings,
      notifications: notificationSettings,
      security: securitySettings
    }
    
    const dataStr = JSON.stringify(allSettings, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = 'unique-mart-settings.json'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }
  
  function importSettings() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = e.target.files && e.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const settings = JSON.parse(e.target.result)
            if (confirm('Import these settings? This will overwrite current settings.')) {
              if (settings.store) storeSettings = settings.store
              if (settings.business) businessSettings = settings.business
              if (settings.regional) regionalSettings = settings.regional
              if (settings.system) systemSettings = settings.system
              if (settings.seo) seoSettings = settings.seo
              if (settings.notifications) notificationSettings = settings.notifications
              if (settings.security) securitySettings = settings.security
              hasUnsavedChanges = true
              alert('Settings imported successfully!')
            }
          } catch (error) {
            alert('Invalid settings file. Please check the file format.')
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }
  
  function uploadImage(type) {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e) => {
      const file = e.target.files && e.target.files[0]
      if (file) {
        // In a real app, you would upload to your server
        const reader = new FileReader()
        reader.onload = (e) => {
          if (type === 'logo') {
            storeSettings.logo = e.target.result
          } else if (type === 'favicon') {
            storeSettings.favicon = e.target.result
          } else if (type === 'ogImage') {
            seoSettings.ogImage = e.target.result
          }
          hasUnsavedChanges = true
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }
  
  function testNotification() {
    alert('Test notification sent! Check your configured notification channels.')
  }
  
  function clearCache() {
    if (confirm('Clear system cache? This may temporarily slow down the website.')) {
      isLoading = true
      setTimeout(() => {
        isLoading = false
        alert('Cache cleared successfully!')
      }, 2000)
    }
  }
  
  function toggleBusinessHours(day) {
    businessSettings.businessHours[day].closed = !businessSettings.businessHours[day].closed
    hasUnsavedChanges = true
  }
  
  function updateLanguageSupport(langValue, isSupported) {
    if (isSupported) {
      if (!regionalSettings.supportedLanguages.includes(langValue)) {
        regionalSettings.supportedLanguages = [...regionalSettings.supportedLanguages, langValue]
      }
    } else {
      regionalSettings.supportedLanguages = regionalSettings.supportedLanguages.filter(l => l !== langValue)
    }
    hasUnsavedChanges = true
  }
  
  // Prevent navigation with unsaved changes
  function handleBeforeUnload(event) {
    if (hasUnsavedChanges) {
      event.preventDefault()
      event.returnValue = ''
    }
  }
</script>

<svelte:window bind:innerWidth on:beforeunload={handleBeforeUnload} />

<svelte:head>
  <title>General Settings - Unique Mart India Admin</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- PAGE HEADER -->
  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <div class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
        <a href="/admin" class="hover:text-purple-600">Dashboard</a>
        <span>→</span>
        <a href="/admin/settings" class="hover:text-purple-600">Settings</a>
        <span>→</span>
        <span class="text-gray-900 dark:text-white font-medium">General Settings</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">⚙️</span>
        General Settings
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Configure your store's basic information and system preferences
      </p>
    </div>
    
    <div class="flex flex-wrap gap-3">
      {#if hasUnsavedChanges}
        <div class="flex items-center px-3 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-lg text-sm">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          Unsaved Changes
        </div>
      {/if}
      
      <button 
        on:click={importSettings}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
        Import
      </button>
      
      <button 
        on:click={exportSettings}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      
      <button 
        on:click={resetSettings}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Reset
      </button>
      
      <button 
        on:click={saveSettings}
        disabled={isSaving || !hasUnsavedChanges}
        class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg class="w-4 h-4 inline mr-2 {isSaving ? 'animate-spin' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        {isSaving ? 'Saving...' : 'Save Changes'}
      </button>
    </div>
  </div>
  
  <!-- MAIN CONTENT -->
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
    
    <!-- SETTINGS NAVIGATION -->
    <div class="lg:col-span-1">
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-4">
        <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Settings Categories</h3>
        <nav class="space-y-2">
          {#each settingSections as section}
            <button
              on:click={() => activeSection = section.id}
              class="w-full text-left px-4 py-3 rounded-lg transition-colors {
                activeSection === section.id
                  ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-700'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }"
            >
              <div class="flex items-center space-x-3">
                <span class="text-lg">{section.icon}</span>
                <div>
                  <p class="font-medium">{section.title}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{section.description}</p>
                </div>
              </div>
            </button>
          {/each}
        </nav>
      </div>
    </div>
    
    <!-- SETTINGS CONTENT -->
    <div class="lg:col-span-3">
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
        
        {#if isLoading}
          <!-- Loading State -->
          <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            <span class="ml-3 text-gray-600 dark:text-gray-400">Loading settings...</span>
          </div>
        {:else}
          
          <!-- STORE INFORMATION -->
          {#if activeSection === 'store_info'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Store Information</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure your store's basic details and branding</p>
              </div>
              
              <form class="space-y-6">
                <!-- Store Logo and Branding -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Store Logo</label>
                    <div class="flex items-center space-x-4">
                      <img src={storeSettings.logo} alt="Store Logo" class="w-16 h-16 rounded-lg object-cover border border-gray-300 dark:border-gray-600" />
                      <button
                        type="button"
                        on:click={() => uploadImage('logo')}
                        class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Change Logo
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Favicon</label>
                    <div class="flex items-center space-x-4">
                      <img src={storeSettings.favicon} alt="Favicon" class="w-8 h-8 rounded object-cover border border-gray-300 dark:border-gray-600" />
                      <button
                        type="button"
                        on:click={() => uploadImage('favicon')}
                        class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Change Favicon
                      </button>
                    </div>
                  </div>
                </div>
                
                <!-- Basic Store Info -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Store Name *</label>
                    <input
                      type="text"
                      bind:value={storeSettings.storeName}
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Store Tagline</label>
                    <input
                      type="text"
                      bind:value={storeSettings.storeTagline}
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Store Description</label>
                  <textarea
                    bind:value={storeSettings.storeDescription}
                    rows="3"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                  ></textarea>
                </div>
                
                <!-- Contact Information -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Contact Information</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Contact Email *</label>
                      <input
                        type="email"
                        bind:value={storeSettings.contactEmail}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Support Email</label>
                      <input
                        type="email"
                        bind:value={storeSettings.supportEmail}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        bind:value={storeSettings.phone}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Website URL</label>
                      <input
                        type="url"
                        bind:value={storeSettings.website}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Address -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Store Address</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Address Line 1</label>
                      <input
                        type="text"
                        bind:value={storeSettings.address.line1}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Address Line 2</label>
                      <input
                        type="text"
                        bind:value={storeSettings.address.line2}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">City</label>
                      <input
                        type="text"
                        bind:value={storeSettings.address.city}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">State</label>
                      <input
                        type="text"
                        bind:value={storeSettings.address.state}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">PIN Code</label>
                      <input
                        type="text"
                        bind:value={storeSettings.address.pincode}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Country</label>
                      <input
                        type="text"
                        bind:value={storeSettings.address.country}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Social Media -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Social Media Links</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Facebook</label>
                      <input
                        type="url"
                        bind:value={storeSettings.socialMedia.facebook}
                        placeholder="https://facebook.com/your-page"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Twitter</label>
                      <input
                        type="url"
                        bind:value={storeSettings.socialMedia.twitter}
                        placeholder="https://twitter.com/your-handle"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Instagram</label>
                      <input
                        type="url"
                        bind:value={storeSettings.socialMedia.instagram}
                        placeholder="https://instagram.com/your-profile"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">YouTube</label>
                      <input
                        type="url"
                        bind:value={storeSettings.socialMedia.youtube}
                        placeholder="https://youtube.com/@your-channel"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">LinkedIn</label>
                      <input
                        type="url"
                        bind:value={storeSettings.socialMedia.linkedin}
                        placeholder="https://linkedin.com/company/your-company"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- BUSINESS SETTINGS -->
          {#if activeSection === 'business'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Business Settings</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure business operations and regional preferences</p>
              </div>
              
              <form class="space-y-6">
                <!-- Business Type and Details -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Business Type</label>
                    <select
                      bind:value={businessSettings.businessType}
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      {#each businessTypes as type}
                        <option value={type.value}>{type.label}</option>
                      {/each}
                    </select>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Timezone</label>
                    <select
                      bind:value={businessSettings.timezone}
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      {#each timezones as timezone}
                        <option value={timezone.value}>{timezone.label}</option>
                      {/each}
                    </select>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">GST Number</label>
                    <input
                      type="text"
                      bind:value={businessSettings.gstNumber}
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">PAN Number</label>
                    <input
                      type="text"
                      bind:value={businessSettings.panNumber}
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                
                <!-- Currency Settings -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Currency Settings</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</label>
                      <select
                        bind:value={businessSettings.currency}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        {#each currencies as currency}
                          <option value={currency.value}>{currency.label}</option>
                        {/each}
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Symbol Position</label>
                      <select
                        bind:value={businessSettings.currencyPosition}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="before">Before amount (₹1000)</option>
                        <option value="after">After amount (1000₹)</option>
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Decimal Places</label>
                      <select
                        bind:value={businessSettings.decimalPlaces}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value={0}>0 (1000)</option>
                        <option value={2}>2 (1000.00)</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <!-- Business Hours -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Business Hours</h4>
                  
                  <div class="space-y-4">
                    {#each Object.entries(businessSettings.businessHours) as [day, hours]}
                      <div class="flex items-center space-x-4">
                        <div class="w-20">
                          <span class="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">{day}</span>
                        </div>
                        
                        <label class="flex items-center">
                          <input
                            type="checkbox"
                            checked={!hours.closed}
                            on:change={() => toggleBusinessHours(day)}
                            class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                          />
                          <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Open</span>
                        </label>
                        
                        {#if !hours.closed}
                          <div class="flex items-center space-x-2">
                            <input
                              type="time"
                              bind:value={hours.open}
                              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                            <span class="text-gray-500">to</span>
                            <input
                              type="time"
                              bind:value={hours.close}
                              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                        {:else}
                          <span class="text-sm text-gray-500 dark:text-gray-400">Closed</span>
                        {/if}
                      </div>
                    {/each}
                  </div>
                </div>
                
                <!-- Format Settings -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Format Settings</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date Format</label>
                      <select
                        bind:value={businessSettings.dateFormat}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                        <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Time Format</label>
                      <select
                        bind:value={businessSettings.timeFormat}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="24h">24 Hour (14:30)</option>
                        <option value="12h">12 Hour (2:30 PM)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- REGIONAL SETTINGS -->
          {#if activeSection === 'regional'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Regional Settings</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure language, country, and measurement units</p>
              </div>
              
              <form class="space-y-6">
                <!-- Language Settings -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Default Language</label>
                    <select
                      bind:value={regionalSettings.defaultLanguage}
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      {#each languages as language}
                        <option value={language.value}>{language.flag} {language.label}</option>
                      {/each}
                    </select>
                  </div>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Default Country</label>
                    <select
                      bind:value={regionalSettings.defaultCountry}
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="IN">🇮🇳 India</option>
                      <option value="US">🇺🇸 United States</option>
                      <option value="GB">🇬🇧 United Kingdom</option>
                      <option value="CA">🇨🇦 Canada</option>
                      <option value="AU">🇦🇺 Australia</option>
                    </select>
                  </div>
                </div>
                
                <!-- Supported Languages -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Supported Languages</label>
                  <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {#each languages as language}
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          checked={regionalSettings.supportedLanguages.includes(language.value)}
                          on:change={(e) => updateLanguageSupport(language.value, e.target.checked)}
                          class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                        />
                        <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">{language.flag} {language.label}</span>
                      </label>
                    {/each}
                  </div>
                </div>
                
                <!-- Measurement Units -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Measurement Units</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Weight Unit</label>
                      <select
                        bind:value={regionalSettings.weightUnit}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="kg">Kilogram (kg)</option>
                        <option value="g">Gram (g)</option>
                        <option value="lb">Pound (lb)</option>
                        <option value="oz">Ounce (oz)</option>
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Dimension Unit</label>
                      <select
                        bind:value={regionalSettings.dimensionUnit}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="cm">Centimeter (cm)</option>
                        <option value="m">Meter (m)</option>
                        <option value="in">Inch (in)</option>
                        <option value="ft">Feet (ft)</option>
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Temperature Unit</label>
                      <select
                        bind:value={regionalSettings.temperatureUnit}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="celsius">Celsius (°C)</option>
                        <option value="fahrenheit">Fahrenheit (°F)</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <!-- Number Format -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Number Format</h4>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Number Format Style</label>
                    <select
                      bind:value={regionalSettings.numberFormat}
                      class="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="indian">Indian (1,23,456)</option>
                      <option value="international">International (123,456)</option>
                      <option value="european">European (123.456)</option>
                    </select>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- SYSTEM PREFERENCES -->
          {#if activeSection === 'system'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">System Preferences</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure system behavior and feature toggles</p>
              </div>
              
              <form class="space-y-6">
                <!-- Maintenance Mode -->
                <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div class="flex items-center justify-between mb-3">
                    <div>
                      <h4 class="font-medium text-yellow-800 dark:text-yellow-300">Maintenance Mode</h4>
                      <p class="text-sm text-yellow-600 dark:text-yellow-400">Temporarily disable public access to your store</p>
                    </div>
                    <label class="flex items-center">
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.maintenanceMode}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                  
                  {#if systemSettings.maintenanceMode}
                    <div>
                      <label class="block text-sm font-medium text-yellow-700 dark:text-yellow-300 mb-2">Maintenance Message</label>
                      <textarea
                        bind:value={systemSettings.maintenanceMessage}
                        rows="3"
                        class="w-full px-4 py-3 border border-yellow-300 dark:border-yellow-600 rounded-lg focus:ring-2 focus:ring-yellow-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                      ></textarea>
                    </div>
                  {/if}
                </div>
                
                <!-- Customer Features -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Customer Features</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Guest Checkout</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow customers to checkout without creating account</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.allowGuestCheckout}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Account Verification</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Require email verification for new accounts</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.requireAccountVerification}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Product Reviews</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable customer product reviews</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.enableReviews}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Wishlist</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable customer wishlists</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.enableWishlist}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Product Comparison</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow product comparison feature</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.enableCompareProducts}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Reward Points</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable loyalty reward points system</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.enableRewardPoints}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
                
                <!-- Session and Security -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Session & Security</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Auto Logout (minutes)</label>
                      <input
                        type="number"
                        bind:value={systemSettings.autoLogoutMinutes}
                        min="5"
                        max="120"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Session Timeout (minutes)</label>
                      <input
                        type="number"
                        bind:value={systemSettings.sessionTimeout}
                        min="15"
                        max="180"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Min Password Length</label>
                      <input
                        type="number"
                        bind:value={systemSettings.passwordMinLength}
                        min="4"
                        max="20"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div class="flex items-center">
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          bind:checked={systemSettings.requireStrongPassword}
                          class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                        />
                        <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Require strong passwords</span>
                      </label>
                    </div>
                  </div>
                </div>
                
                <!-- Privacy and Compliance -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Privacy & Compliance</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Newsletter Signup</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable newsletter subscription</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.enableNewsletterSignup}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Cookie Consent</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Show cookie consent banner</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={systemSettings.enableCookieConsent}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- SEO & ANALYTICS -->
          {#if activeSection === 'seo'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">SEO & Analytics</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure search engine optimization and tracking</p>
              </div>
              
              <form class="space-y-6">
                <!-- Meta Tags -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Meta Tags</h4>
                  
                  <div class="space-y-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Meta Title</label>
                      <input
                        type="text"
                        bind:value={seoSettings.metaTitle}
                        maxlength="60"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                      <p class="text-xs text-gray-500 mt-1">{seoSettings.metaTitle.length}/60 characters</p>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Meta Description</label>
                      <textarea
                        bind:value={seoSettings.metaDescription}
                        maxlength="160"
                        rows="3"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                      ></textarea>
                      <p class="text-xs text-gray-500 mt-1">{seoSettings.metaDescription.length}/160 characters</p>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Meta Keywords</label>
                      <input
                        type="text"
                        bind:value={seoSettings.metaKeywords}
                        placeholder="keyword1, keyword2, keyword3"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Open Graph -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Open Graph (Social Media)</h4>
                  
                  <div class="space-y-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">OG Title</label>
                      <input
                        type="text"
                        bind:value={seoSettings.ogTitle}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">OG Description</label>
                      <textarea
                        bind:value={seoSettings.ogDescription}
                        rows="3"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                      ></textarea>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">OG Image</label>
                      <div class="flex items-center space-x-4">
                        <img src={seoSettings.ogImage} alt="OG Image" class="w-20 h-12 object-cover rounded border border-gray-300 dark:border-gray-600" />
                        <button
                          type="button"
                          on:click={() => uploadImage('ogImage')}
                          class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Change Image
                        </button>
                      </div>
                      <p class="text-xs text-gray-500 mt-1">Recommended: 1200x630 pixels</p>
                    </div>
                  </div>
                </div>
                
                <!-- Twitter Settings -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Twitter Settings</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Twitter Card Type</label>
                      <select
                        bind:value={seoSettings.twitterCard}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="summary">Summary</option>
                        <option value="summary_large_image">Summary Large Image</option>
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Twitter Handle</label>
                      <input
                        type="text"
                        bind:value={seoSettings.twitterHandle}
                        placeholder="@yourhandle"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Analytics Tracking -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Analytics & Tracking</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Google Analytics ID</label>
                      <input
                        type="text"
                        bind:value={seoSettings.googleAnalyticsId}
                        placeholder="GA_MEASUREMENT_ID"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Google Tag Manager ID</label>
                      <input
                        type="text"
                        bind:value={seoSettings.googleTagManagerId}
                        placeholder="GTM-XXXXXXX"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Facebook Pixel ID</label>
                      <input
                        type="text"
                        bind:value={seoSettings.facebookPixelId}
                        placeholder="1234567890123456"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- SEO Features -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">SEO Features</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">XML Sitemap</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Automatically generate XML sitemap</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={seoSettings.enableSitemap}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Rich Snippets</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable structured data markup</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={seoSettings.enableRichSnippets}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Search Console</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable Google Search Console integration</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={seoSettings.enableSearchConsole}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- NOTIFICATIONS -->
          {#if activeSection === 'notifications'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Notification Settings</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure email, SMS, and push notifications</p>
              </div>
              
              <form class="space-y-6">
                <!-- Notification Channels -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Notification Channels</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Email Notifications</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Send notifications via email</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.enableEmailNotifications}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">SMS Notifications</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Send notifications via SMS</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.enableSmsNotifications}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Push Notifications</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Browser push notifications</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.enablePushNotifications}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Desktop Notifications</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Desktop notifications for admin</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.enableDesktopNotifications}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
                
                <!-- Event Notifications -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Notifications</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">New Orders</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Notify when new orders are placed</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.notifyOnNewOrder}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Low Stock Alerts</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Notify when products are low in stock</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.notifyOnLowStock}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">New Reviews</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Notify when customers leave reviews</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.notifyOnNewReview}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">New Customers</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Notify when new customers register</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.notifyOnNewCustomer}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Returns & Refunds</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Notify about returns and refund requests</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={notificationSettings.notifyOnReturn}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
                
                <!-- Email Addresses -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Notification Email Addresses</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Admin Notifications</label>
                      <input
                        type="email"
                        bind:value={notificationSettings.adminNotificationEmail}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Daily Reports</label>
                      <input
                        type="email"
                        bind:value={notificationSettings.dailyReportEmail}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Weekly Reports</label>
                      <input
                        type="email"
                        bind:value={notificationSettings.weeklyReportEmail}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Test Notifications -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Test Notifications</h4>
                  
                  <button
                    type="button"
                    on:click={testNotification}
                    class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Send Test Notification
                  </button>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- SECURITY -->
          {#if activeSection === 'security'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Security Settings</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure security policies and access controls</p>
              </div>
              
              <form class="space-y-6">
                <!-- Authentication Security -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Authentication Security</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Require 2FA for admin accounts</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableTwoFactorAuth}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">CAPTCHA Verification</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable CAPTCHA on login forms</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableCaptcha}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Max Login Attempts</label>
                      <input
                        type="number"
                        bind:value={securitySettings.maxLoginAttempts}
                        min="3"
                        max="10"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Lockout Duration (minutes)</label>
                      <input
                        type="number"
                        bind:value={securitySettings.lockoutDuration}
                        min="5"
                        max="120"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Access Control -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Access Control</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">IP Whitelist</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Restrict admin access to specific IP addresses</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableIpWhitelist}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if securitySettings.enableIpWhitelist}
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Allowed IP Addresses</label>
                        <textarea
                          bind:value={securitySettings.ipWhitelist}
                          placeholder="192.168.1.1&#10;10.0.0.0/8&#10;172.16.0.0/12"
                          rows="4"
                          class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                        ></textarea>
                        <p class="text-xs text-gray-500 mt-1">One IP address or CIDR block per line</p>
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Activity Logging -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Activity Logging</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Activity Logging</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Log user activities and system events</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableActivityLog}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Log Retention Period (days)</label>
                      <input
                        type="number"
                        bind:value={securitySettings.logRetentionDays}
                        min="30"
                        max="365"
                        class="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Web Security -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Web Security</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">SSL/HTTPS Redirect</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Force redirect HTTP to HTTPS</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableSslRedirect}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">HSTS (HTTP Strict Transport Security)</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enforce HTTPS connections</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableHsts}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Web Application Firewall</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable basic firewall protection</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableFirewall}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Block Suspicious IPs</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Automatically block suspicious IP addresses</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.blockSuspiciousIps}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
                
                <!-- System Maintenance -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">System Maintenance</h4>
                  
                  <div class="flex space-x-4">
                    <button
                      type="button"
                      on:click={clearCache}
                      class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Clear System Cache
                    </button>
                  </div>
                </div>
              </form>
            </div>
          {/if}
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
</style>
