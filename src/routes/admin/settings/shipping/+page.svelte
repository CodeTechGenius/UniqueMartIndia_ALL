<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let isSaving = false
  let mounted = false
  let activeSection = 'zones'
  let hasUnsavedChanges = false
  let showZoneModal = false
  let showMethodModal = false
  let showCarrierModal = false
  let selectedZone = null
  let selectedMethod = null
  let selectedCarrier = null
  let editingZone = false
  
  onMount(() => {
    mounted = true
    loadShippingSettings()
  })
  
  // Shipping Zones Configuration
  let shippingZones = [
    {
      id: 'zone-1',
      name: 'Metro Cities',
      description: 'Major metropolitan cities',
      enabled: true,
      priority: 1,
      regions: [
        { type: 'city', name: 'Mumbai', state: 'Maharashtra', pincode: '400001-400104' },
        { type: 'city', name: 'Delhi', state: 'Delhi', pincode: '110001-110096' },
        { type: 'city', name: 'Bangalore', state: 'Karnataka', pincode: '560001-560103' },
        { type: 'city', name: 'Chennai', state: 'Tamil Nadu', pincode: '600001-600123' },
        { type: 'city', name: 'Kolkata', state: 'West Bengal', pincode: '700001-700156' }
      ],
      methods: ['standard', 'express', 'sameday']
    },
    {
      id: 'zone-2',
      name: 'Tier-1 Cities',
      description: 'Major cities excluding metros',
      enabled: true,
      priority: 2,
      regions: [
        { type: 'city', name: 'Pune', state: 'Maharashtra', pincode: '411001-411057' },
        { type: 'city', name: 'Hyderabad', state: 'Telangana', pincode: '500001-500081' },
        { type: 'city', name: 'Ahmedabad', state: 'Gujarat', pincode: '380001-380061' },
        { type: 'city', name: 'Surat', state: 'Gujarat', pincode: '394001-395010' }
      ],
      methods: ['standard', 'express']
    },
    {
      id: 'zone-3',
      name: 'Rest of India',
      description: 'All other locations in India',
      enabled: true,
      priority: 3,
      regions: [
        { type: 'country', name: 'India', excludeZones: ['zone-1', 'zone-2'] }
      ],
      methods: ['standard']
    },
    {
      id: 'zone-4',
      name: 'Remote Areas',
      description: 'Hard to reach locations',
      enabled: true,
      priority: 4,
      regions: [
        { type: 'state', name: 'Jammu and Kashmir' },
        { type: 'state', name: 'Himachal Pradesh' },
        { type: 'state', name: 'Uttarakhand' },
        { type: 'region', name: 'Northeast States' }
      ],
      methods: ['standard']
    }
  ]
  
  // Shipping Methods Configuration
  let shippingMethods = [
    {
      id: 'standard',
      name: 'Standard Delivery',
      description: 'Regular delivery service',
      enabled: true,
      deliveryTime: '3-5 business days',
      icon: '📦',
      rateType: 'weight', // weight, flat, percentage
      rates: [
        { condition: '0-500g', price: 49 },
        { condition: '501g-1kg', price: 79 },
        { condition: '1.1kg-2kg', price: 99 },
        { condition: '2.1kg-5kg', price: 149 },
        { condition: '5kg+', price: 199 }
      ],
      freeShippingThreshold: 999,
      maxWeight: 30, // kg
      maxDimensions: { length: 100, width: 100, height: 100 }, // cm
      restrictions: []
    },
    {
      id: 'express',
      name: 'Express Delivery',
      description: 'Faster delivery service',
      enabled: true,
      deliveryTime: '1-2 business days',
      icon: '🚀',
      rateType: 'weight',
      rates: [
        { condition: '0-500g', price: 99 },
        { condition: '501g-1kg', price: 149 },
        { condition: '1.1kg-2kg', price: 199 },
        { condition: '2.1kg-5kg', price: 299 },
        { condition: '5kg+', price: 399 }
      ],
      freeShippingThreshold: 1999,
      maxWeight: 20,
      maxDimensions: { length: 80, width: 80, height: 80 },
      restrictions: ['metro_only']
    },
    {
      id: 'sameday',
      name: 'Same Day Delivery',
      description: 'Delivery within 24 hours',
      enabled: false,
      deliveryTime: 'Same day',
      icon: '⚡',
      rateType: 'flat',
      rates: [
        { condition: 'all', price: 299 }
      ],
      freeShippingThreshold: null,
      maxWeight: 5,
      maxDimensions: { length: 50, width: 50, height: 50 },
      restrictions: ['metro_only', 'cutoff_time']
    },
    {
      id: 'overnight',
      name: 'Overnight Delivery',
      description: 'Next day delivery',
      enabled: false,
      deliveryTime: 'Next business day',
      icon: '🌙',
      rateType: 'weight',
      rates: [
        { condition: '0-1kg', price: 199 },
        { condition: '1.1kg-3kg', price: 349 },
        { condition: '3kg+', price: 499 }
      ],
      freeShippingThreshold: null,
      maxWeight: 10,
      maxDimensions: { length: 60, width: 60, height: 60 },
      restrictions: ['metro_only']
    }
  ]
  
  // Shipping Carriers Configuration
  let shippingCarriers = [
    {
      id: 'delhivery',
      name: 'Delhivery',
      logo: '🚛',
      description: 'Pan-India logistics and supply chain services',
      enabled: true,
      isDefault: true,
      config: {
        token: '••••••••••••••••',
        clientId: 'test_client',
        baseUrl: 'https://track.delhivery.com/api',
        testMode: true
      },
      services: ['Standard', 'Express', 'Surface', 'Air'],
      coverage: 'Pan India',
      trackingUrl: 'https://www.delhivery.com/track/package/',
      features: ['Real-time tracking', 'COD', 'Return pickup', 'Insurance'],
      pricingModel: 'weight_distance',
      minWeight: 0.1,
      maxWeight: 50,
      supportsCOD: true,
      supportsReturn: true
    },
    {
      id: 'bluedart',
      name: 'Blue Dart',
      logo: '✈️',
      description: 'Express air and integrated transportation',
      enabled: true,
      isDefault: false,
      config: {
        loginId: 'test_login',
        licenseKey: '••••••••••••••••',
        baseUrl: 'https://api.bluedart.com',
        testMode: true
      },
      services: ['Domestic', 'International', 'Time Definite'],
      coverage: 'Pan India + International',
      trackingUrl: 'https://www.bluedart.com/web/guest/trackdart',
      features: ['Express delivery', 'International shipping', 'Insurance'],
      pricingModel: 'weight_distance',
      minWeight: 0.1,
      maxWeight: 100,
      supportsCOD: false,
      supportsReturn: true
    },
    {
      id: 'fedex',
      name: 'FedEx',
      logo: '📦',
      description: 'International express transportation',
      enabled: false,
      isDefault: false,
      config: {
        accountNumber: 'test_account',
        meterNumber: 'test_meter',
        key: '••••••••••••••••',
        password: '••••••••••••••••',
        testMode: true
      },
      services: ['International Priority', 'International Economy'],
      coverage: 'International',
      trackingUrl: 'https://www.fedex.com/fedextrack/',
      features: ['International shipping', 'Express delivery', 'Insurance'],
      pricingModel: 'weight_distance',
      minWeight: 0.1,
      maxWeight: 68,
      supportsCOD: false,
      supportsReturn: true
    },
    {
      id: 'dtdc',
      name: 'DTDC',
      logo: '🚚',
      description: 'Domestic and international courier services',
      enabled: true,
      isDefault: false,
      config: {
        customerId: 'test_customer',
        apiKey: '••••••••••••••••',
        baseUrl: 'https://blktracksvc.dtdc.com/dtdc-api',
        testMode: true
      },
      services: ['Express', 'Economy', 'Bulk'],
      coverage: 'Pan India + International',
      trackingUrl: 'https://www.dtdc.in/tracking.asp',
      features: ['COD', 'Return pickup', 'Bulk shipping'],
      pricingModel: 'weight_distance',
      minWeight: 0.1,
      maxWeight: 50,
      supportsCOD: true,
      supportsReturn: true
    }
  ]
  
  // General Shipping Settings
  let generalSettings = {
    defaultWeightUnit: 'kg',
    defaultDimensionUnit: 'cm',
    maxPackageWeight: 30,
    maxPackageDimensions: { length: 100, width: 100, height: 100 },
    calculateTax: true,
    originAddress: {
      name: 'Unique Mart India Warehouse',
      line1: '123 Industrial Area',
      line2: 'Sector 45',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India',
      phone: '+91 98765 43210',
      email: 'warehouse@uniquemartindia.com'
    },
    returnAddress: {
      name: 'Unique Mart India Returns',
      line1: '123 Industrial Area',
      line2: 'Sector 45',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India',
      phone: '+91 98765 43210',
      email: 'returns@uniquemartindia.com'
    }
  }
  
  // Rate Calculation Settings
  let rateSettings = {
    calculationMethod: 'carrier_rates', // carrier_rates, table_rates, flat_rate
    fallbackMethod: 'table_rates',
    enableRealTimeRates: true,
    cacheRates: true,
    rateCacheDuration: 60, // minutes
    roundingRules: 'round_up', // round_up, round_down, round_nearest
    handlingFee: 0,
    handlingFeeType: 'fixed', // fixed, percentage
    insuranceRate: 0.5, // percentage
    maxInsuranceValue: 50000,
    fuelSurchargeEnabled: false,
    fuelSurchargeRate: 12.5 // percentage
  }
  
  // Delivery Options
  let deliveryOptions = {
    enableScheduledDelivery: false,
    scheduledDeliveryDays: 7,
    enableTimeSlots: false,
    timeSlots: [
      { id: 'morning', label: 'Morning (9 AM - 12 PM)', enabled: true },
      { id: 'afternoon', label: 'Afternoon (12 PM - 4 PM)', enabled: true },
      { id: 'evening', label: 'Evening (4 PM - 8 PM)', enabled: true }
    ],
    enableDeliveryInstructions: true,
    enableContactlessDelivery: true,
    enableSignatureRequired: false,
    enableDeliveryNotifications: true,
    notificationMethods: ['email', 'sms'],
    trackingPageEnabled: true,
    customTrackingPage: false
  }
  
  // Restrictions and Rules
  let restrictionSettings = {
    enableLocationRestrictions: true,
    blockedPincodes: [],
    blockedStates: [],
    enableProductRestrictions: false,
    restrictedCategories: [],
    enableWeightRestrictions: true,
    enableDimensionRestrictions: true,
    enableValueRestrictions: false,
    minOrderValue: 0,
    maxOrderValue: 100000,
    holidayShipping: false,
    weekendShipping: true,
    cutoffTime: '16:00'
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
      id: 'zones', 
      title: 'Shipping Zones', 
      icon: '🗺️',
      description: 'Configure delivery regions and areas'
    },
    { 
      id: 'methods', 
      title: 'Shipping Methods', 
      icon: '📦',
      description: 'Set up delivery options and rates'
    },
    { 
      id: 'carriers', 
      title: 'Shipping Carriers', 
      icon: '🚛',
      description: 'Integrate with logistics providers'
    },
    { 
      id: 'rates', 
      title: 'Rate Calculation', 
      icon: '💰',
      description: 'Configure shipping rate calculation'
    },
    { 
      id: 'delivery', 
      title: 'Delivery Options', 
      icon: '🚚',
      description: 'Configure delivery preferences'
    },
    { 
      id: 'restrictions', 
      title: 'Restrictions & Rules', 
      icon: '⚠️',
      description: 'Set shipping limitations and rules'
    }
  ]
  
  const weightUnits = [
    { value: 'kg', label: 'Kilogram (kg)' },
    { value: 'g', label: 'Gram (g)' },
    { value: 'lb', label: 'Pound (lb)' },
    { value: 'oz', label: 'Ounce (oz)' }
  ]
  
  const dimensionUnits = [
    { value: 'cm', label: 'Centimeter (cm)' },
    { value: 'm', label: 'Meter (m)' },
    { value: 'in', label: 'Inch (in)' },
    { value: 'ft', label: 'Feet (ft)' }
  ]
  
  const calculationMethods = [
    { value: 'carrier_rates', label: 'Carrier API Rates' },
    { value: 'table_rates', label: 'Table Rates' },
    { value: 'flat_rate', label: 'Flat Rate' },
    { value: 'free_shipping', label: 'Free Shipping' }
  ]
  
  function loadShippingSettings() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
      hasUnsavedChanges = false
    }, 1000)
  }
  
  function saveShippingSettings() {
    isSaving = true
    setTimeout(() => {
      isSaving = false
      hasUnsavedChanges = false
      alert('Shipping settings saved successfully!')
    }, 2000)
  }
  
  function openZoneModal(zone = null) {
    selectedZone = zone ? { ...zone } : {
      id: `zone-${Date.now()}`,
      name: '',
      description: '',
      enabled: true,
      priority: shippingZones.length + 1,
      regions: [],
      methods: []
    }
    editingZone = !!zone
    showZoneModal = true
  }
  
  function closeZoneModal() {
    showZoneModal = false
    selectedZone = null
    editingZone = false
  }
  
  function saveZone() {
    if (editingZone) {
      const index = shippingZones.findIndex(z => z.id === selectedZone.id)
      if (index !== -1) {
        shippingZones[index] = selectedZone
      }
    } else {
      shippingZones = [...shippingZones, selectedZone]
    }
    hasUnsavedChanges = true
    closeZoneModal()
  }
  
  function deleteZone(zoneId) {
    if (confirm('Are you sure you want to delete this shipping zone?')) {
      shippingZones = shippingZones.filter(z => z.id !== zoneId)
      hasUnsavedChanges = true
    }
  }
  
  function toggleZone(zoneId) {
    const zone = shippingZones.find(z => z.id === zoneId)
    if (zone) {
      zone.enabled = !zone.enabled
      hasUnsavedChanges = true
    }
  }
  
  function openMethodModal(method = null) {
    selectedMethod = method ? { ...method } : {
      id: `method-${Date.now()}`,
      name: '',
      description: '',
      enabled: true,
      deliveryTime: '',
      icon: '📦',
      rateType: 'weight',
      rates: [],
      freeShippingThreshold: null,
      maxWeight: 30,
      maxDimensions: { length: 100, width: 100, height: 100 },
      restrictions: []
    }
    showMethodModal = true
  }
  
  function closeMethodModal() {
    showMethodModal = false
    selectedMethod = null
  }
  
  function saveMethod() {
    const index = shippingMethods.findIndex(m => m.id === selectedMethod.id)
    if (index !== -1) {
      shippingMethods[index] = selectedMethod
    } else {
      shippingMethods = [...shippingMethods, selectedMethod]
    }
    hasUnsavedChanges = true
    closeMethodModal()
  }
  
  function toggleMethod(methodId) {
    const method = shippingMethods.find(m => m.id === methodId)
    if (method) {
      method.enabled = !method.enabled
      hasUnsavedChanges = true
    }
  }
  
  function openCarrierModal(carrier) {
    selectedCarrier = { ...carrier }
    showCarrierModal = true
  }
  
  function closeCarrierModal() {
    showCarrierModal = false
    selectedCarrier = null
  }
  
  function saveCarrier() {
    const index = shippingCarriers.findIndex(c => c.id === selectedCarrier.id)
    if (index !== -1) {
      shippingCarriers[index] = selectedCarrier
      hasUnsavedChanges = true
    }
    closeCarrierModal()
  }
  
  function toggleCarrier(carrierId) {
    const carrier = shippingCarriers.find(c => c.id === carrierId)
    if (carrier) {
      carrier.enabled = !carrier.enabled
      hasUnsavedChanges = true
    }
  }
  
  function setDefaultCarrier(carrierId) {
    shippingCarriers.forEach(c => c.isDefault = c.id === carrierId)
    hasUnsavedChanges = true
  }
  
  function testCarrierConnection(carrierId) {
    alert(`Testing connection for ${shippingCarriers.find(c => c.id === carrierId).name}...`)
    setTimeout(() => {
      alert('Connection test successful!')
    }, 2000)
  }
  
  function addRate(method) {
    if (!method.rates) method.rates = []
    method.rates = [...method.rates, { condition: '', price: 0 }]
    hasUnsavedChanges = true
  }
  
  function removeRate(method, index) {
    method.rates = method.rates.filter((_, i) => i !== index)
    hasUnsavedChanges = true
  }
  
  function exportShippingConfig() {
    const config = {
      zones: shippingZones,
      methods: shippingMethods,
      carriers: shippingCarriers,
      general: generalSettings,
      rates: rateSettings,
      delivery: deliveryOptions,
      restrictions: restrictionSettings
    }
    
    const dataStr = JSON.stringify(config, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = 'shipping-configuration.json'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }
  
  function importShippingConfig() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = e.target.files && e.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const config = JSON.parse(e.target.result)
            if (confirm('Import shipping configuration? This will overwrite current settings.')) {
              if (config.zones) shippingZones = config.zones
              if (config.methods) shippingMethods = config.methods
              if (config.carriers) shippingCarriers = config.carriers
              if (config.general) generalSettings = config.general
              if (config.rates) rateSettings = config.rates
              if (config.delivery) deliveryOptions = config.delivery
              if (config.restrictions) restrictionSettings = config.restrictions
              hasUnsavedChanges = true
              alert('Shipping configuration imported successfully!')
            }
          } catch (error) {
            alert('Invalid configuration file.')
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }
  
  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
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
  <title>Shipping Settings - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Shipping Settings</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">🚚</span>
        Shipping Settings
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Configure shipping zones, methods, rates, and delivery options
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
        on:click={importShippingConfig}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
        Import
      </button>
      
      <button 
        on:click={exportShippingConfig}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      
      <button 
        on:click={saveShippingSettings}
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
        <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Shipping Settings</h3>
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
            <span class="ml-3 text-gray-600 dark:text-gray-400">Loading shipping settings...</span>
          </div>
        {:else}
          
          <!-- SHIPPING ZONES -->
          {#if activeSection === 'zones'}
            <div class="p-6">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Shipping Zones</h3>
                  <p class="text-gray-600 dark:text-gray-400">Define geographical areas for shipping rates and methods</p>
                </div>
                <button
                  on:click={() => openZoneModal()}
                  class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Add Zone
                </button>
              </div>
              
              <div class="space-y-4">
                {#each shippingZones as zone}
                  <div class="border border-gray-200 dark:border-gray-600 rounded-xl p-6 {zone.enabled ? 'bg-green-50 dark:bg-green-900/20' : 'bg-gray-50 dark:bg-gray-700'}">
                    
                    <!-- Zone Header -->
                    <div class="flex items-center justify-between mb-4">
                      <div class="flex items-center space-x-3">
                        <div>
                          <h4 class="font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
                            <span>{zone.name}</span>
                            <span class="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">
                              Priority {zone.priority}
                            </span>
                          </h4>
                          <p class="text-sm text-gray-600 dark:text-gray-400">{zone.description}</p>
                        </div>
                      </div>
                      
                      <div class="flex items-center space-x-2">
                        <label class="flex items-center">
                          <input
                            type="checkbox"
                            checked={zone.enabled}
                            on:change={() => toggleZone(zone.id)}
                            class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                          />
                        </label>
                        
                        <button
                          on:click={() => openZoneModal(zone)}
                          class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Edit
                        </button>
                        
                        <button
                          on:click={() => deleteZone(zone.id)}
                          class="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    
                    <!-- Zone Details -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 class="font-medium text-gray-900 dark:text-white mb-2">Coverage Areas</h5>
                        <div class="space-y-1">
                          {#each zone.regions.slice(0, 3) as region}
                            <div class="text-sm text-gray-600 dark:text-gray-400">
                              {#if region.type === 'city'}
                                📍 {region.name}, {region.state}
                              {:else if region.type === 'state'}
                                🏛️ {region.name} (State)
                              {:else if region.type === 'country'}
                                🌍 {region.name}
                              {:else}
                                🗺️ {region.name}
                              {/if}
                            </div>
                          {/each}
                          {#if zone.regions.length > 3}
                            <div class="text-sm text-gray-500 dark:text-gray-400">
                              +{zone.regions.length - 3} more areas
                            </div>
                          {/if}
                        </div>
                      </div>
                      
                      <div>
                        <h5 class="font-medium text-gray-900 dark:text-white mb-2">Available Methods</h5>
                        <div class="flex flex-wrap gap-2">
                          {#each zone.methods as methodId}
                            {@const method = shippingMethods.find(m => m.id === methodId)}
                            {#if method}
                              <span class="inline-flex px-2 py-1 text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded">
                                {method.icon} {method.name}
                              </span>
                            {/if}
                          {/each}
                        </div>
                      </div>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- SHIPPING METHODS -->
          {#if activeSection === 'methods'}
            <div class="p-6">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Shipping Methods</h3>
                  <p class="text-gray-600 dark:text-gray-400">Configure delivery options and their rates</p>
                </div>
                <button
                  on:click={() => openMethodModal()}
                  class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Add Method
                </button>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                {#each shippingMethods as method}
                  <div class="border border-gray-200 dark:border-gray-600 rounded-xl p-6 {method.enabled ? 'bg-green-50 dark:bg-green-900/20' : 'bg-gray-50 dark:bg-gray-700'}">
                    
                    <!-- Method Header -->
                    <div class="flex items-center justify-between mb-4">
                      <div class="flex items-center space-x-3">
                        <span class="text-2xl">{method.icon}</span>
                        <div>
                          <h4 class="font-semibold text-gray-900 dark:text-white">{method.name}</h4>
                          <p class="text-sm text-gray-600 dark:text-gray-400">{method.description}</p>
                        </div>
                      </div>
                      
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          checked={method.enabled}
                          on:change={() => toggleMethod(method.id)}
                          class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                        />
                      </label>
                    </div>
                    
                    <!-- Method Details -->
                    <div class="space-y-3 mb-4">
                      <div class="flex justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Delivery Time:</span>
                        <span class="font-medium text-gray-900 dark:text-white">{method.deliveryTime}</span>
                      </div>
                      
                      <div class="flex justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Rate Type:</span>
                        <span class="font-medium text-gray-900 dark:text-white capitalize">{method.rateType}</span>
                      </div>
                      
                      {#if method.freeShippingThreshold}
                        <div class="flex justify-between text-sm">
                          <span class="text-gray-600 dark:text-gray-400">Free Shipping Above:</span>
                          <span class="font-medium text-green-600 dark:text-green-400">{formatCurrency(method.freeShippingThreshold)}</span>
                        </div>
                      {/if}
                      
                      <div class="flex justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Max Weight:</span>
                        <span class="font-medium text-gray-900 dark:text-white">{method.maxWeight} kg</span>
                      </div>
                    </div>
                    
                    <!-- Sample Rates -->
                    <div class="mb-4">
                      <h5 class="font-medium text-gray-900 dark:text-white mb-2">Rates</h5>
                      <div class="space-y-1">
                        {#each method.rates.slice(0, 3) as rate}
                          <div class="flex justify-between text-sm">
                            <span class="text-gray-600 dark:text-gray-400">{rate.condition}:</span>
                            <span class="font-medium text-gray-900 dark:text-white">{formatCurrency(rate.price)}</span>
                          </div>
                        {/each}
                        {#if method.rates.length > 3}
                          <div class="text-sm text-gray-500 dark:text-gray-400">
                            +{method.rates.length - 3} more rates
                          </div>
                        {/if}
                      </div>
                    </div>
                    
                    <!-- Actions -->
                    <button
                      on:click={() => openMethodModal(method)}
                      class="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Configure
                    </button>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- SHIPPING CARRIERS -->
          {#if activeSection === 'carriers'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Shipping Carriers</h3>
                <p class="text-gray-600 dark:text-gray-400">Integrate with logistics providers for shipping services</p>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                {#each shippingCarriers as carrier}
                  <div class="border border-gray-200 dark:border-gray-600 rounded-xl p-6 {carrier.enabled ? 'bg-green-50 dark:bg-green-900/20' : 'bg-gray-50 dark:bg-gray-700'}">
                    
                    <!-- Carrier Header -->
                    <div class="flex items-center justify-between mb-4">
                      <div class="flex items-center space-x-3">
                        <span class="text-2xl">{carrier.logo}</span>
                        <div>
                          <div class="flex items-center space-x-2">
                            <h4 class="font-semibold text-gray-900 dark:text-white">{carrier.name}</h4>
                            {#if carrier.isDefault}
                              <span class="inline-flex px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 rounded-full">
                                Default
                              </span>
                            {/if}
                          </div>
                          <p class="text-sm text-gray-600 dark:text-gray-400">{carrier.description}</p>
                        </div>
                      </div>
                      
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          checked={carrier.enabled}
                          on:change={() => toggleCarrier(carrier.id)}
                          class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                        />
                      </label>
                    </div>
                    
                    <!-- Carrier Details -->
                    <div class="space-y-3 mb-4">
                      <div class="flex justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Coverage:</span>
                        <span class="font-medium text-gray-900 dark:text-white">{carrier.coverage}</span>
                      </div>
                      
                      <div class="flex justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Max Weight:</span>
                        <span class="font-medium text-gray-900 dark:text-white">{carrier.maxWeight} kg</span>
                      </div>
                      
                      <div class="flex justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">COD Support:</span>
                        <span class="font-medium {carrier.supportsCOD ? 'text-green-600' : 'text-red-600'}">{carrier.supportsCOD ? 'Yes' : 'No'}</span>
                      </div>
                    </div>
                    
                    <!-- Services -->
                    <div class="mb-4">
                      <h5 class="font-medium text-gray-900 dark:text-white mb-2">Services</h5>
                      <div class="flex flex-wrap gap-1">
                        {#each carrier.services as service}
                          <span class="inline-flex px-2 py-1 text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded">
                            {service}
                          </span>
                        {/each}
                      </div>
                    </div>
                    
                    <!-- Features -->
                    <div class="mb-4">
                      <h5 class="font-medium text-gray-900 dark:text-white mb-2">Features</h5>
                      <div class="text-sm text-gray-600 dark:text-gray-400">
                        {carrier.features.slice(0, 2).join(', ')}
                        {#if carrier.features.length > 2}
                          <span class="text-gray-500">+{carrier.features.length - 2} more</span>
                        {/if}
                      </div>
                    </div>
                    
                    <!-- Actions -->
                    <div class="flex space-x-2">
                      <button
                        on:click={() => openCarrierModal(carrier)}
                        disabled={!carrier.enabled}
                        class="flex-1 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                      >
                        Configure
                      </button>
                      
                      <button
                        on:click={() => testCarrierConnection(carrier.id)}
                        disabled={!carrier.enabled}
                        class="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                      >
                        Test
                      </button>
                      
                      {#if !carrier.isDefault}
                        <button
                          on:click={() => setDefaultCarrier(carrier.id)}
                          disabled={!carrier.enabled}
                          class="px-3 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
                        >
                          Set Default
                        </button>
                      {/if}
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- RATE CALCULATION -->
          {#if activeSection === 'rates'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Rate Calculation</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure how shipping rates are calculated</p>
              </div>
              
              <form class="space-y-6">
                <!-- Calculation Method -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Calculation Method</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Primary Method</label>
                      <select
                        bind:value={rateSettings.calculationMethod}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        {#each calculationMethods as method}
                          <option value={method.value}>{method.label}</option>
                        {/each}
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Fallback Method</label>
                      <select
                        bind:value={rateSettings.fallbackMethod}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        {#each calculationMethods as method}
                          <option value={method.value}>{method.label}</option>
                        {/each}
                      </select>
                    </div>
                  </div>
                </div>
                
                <!-- Real-time Rates -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Real-time Rates</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Real-time Rates</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Fetch live rates from carrier APIs</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={rateSettings.enableRealTimeRates}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Cache Rates</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Cache rates to improve performance</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={rateSettings.cacheRates}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if rateSettings.cacheRates}
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Cache Duration (minutes)</label>
                        <input
                          type="number"
                          bind:value={rateSettings.rateCacheDuration}
                          min="1"
                          max="1440"
                          class="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Additional Fees -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Additional Fees</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Handling Fee</label>
                      <div class="flex space-x-2">
                        <input
                          type="number"
                          bind:value={rateSettings.handlingFee}
                          min="0"
                          step="0.01"
                          class="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                        <select
                          bind:value={rateSettings.handlingFeeType}
                          class="px-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                          <option value="fixed">₹</option>
                          <option value="percentage">%</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Insurance Rate (%)</label>
                      <input
                        type="number"
                        bind:value={rateSettings.insuranceRate}
                        min="0"
                        max="10"
                        step="0.1"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Fuel Surcharge -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Fuel Surcharge</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Fuel Surcharge</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Apply fuel surcharge to shipping rates</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={rateSettings.fuelSurchargeEnabled}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if rateSettings.fuelSurchargeEnabled}
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Surcharge Rate (%)</label>
                        <input
                          type="number"
                          bind:value={rateSettings.fuelSurchargeRate}
                          min="0"
                          max="50"
                          step="0.1"
                          class="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    {/if}
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- DELIVERY OPTIONS -->
          {#if activeSection === 'delivery'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Delivery Options</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure delivery preferences and customer options</p>
              </div>
              
              <form class="space-y-6">
                <!-- Scheduled Delivery -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Scheduled Delivery</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Scheduled Delivery</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow customers to choose delivery date</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliveryOptions.enableScheduledDelivery}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if deliveryOptions.enableScheduledDelivery}
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Maximum Days in Advance</label>
                        <input
                          type="number"
                          bind:value={deliveryOptions.scheduledDeliveryDays}
                          min="1"
                          max="30"
                          class="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Time Slots -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Delivery Time Slots</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Time Slots</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow customers to choose delivery time</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliveryOptions.enableTimeSlots}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if deliveryOptions.enableTimeSlots}
                      <div class="space-y-3">
                        {#each deliveryOptions.timeSlots as slot}
                          <label class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <span class="font-medium text-gray-900 dark:text-white">{slot.label}</span>
                            <input
                              type="checkbox"
                              bind:checked={slot.enabled}
                              class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                            />
                          </label>
                        {/each}
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Delivery Features -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Delivery Features</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Delivery Instructions</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow customers to add delivery notes</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliveryOptions.enableDeliveryInstructions}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Contactless Delivery</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable contactless delivery option</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliveryOptions.enableContactlessDelivery}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Signature Required</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Require signature for delivery</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliveryOptions.enableSignatureRequired}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Delivery Notifications</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Send delivery status notifications</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliveryOptions.enableDeliveryNotifications}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
                
                <!-- Tracking -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Order Tracking</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Tracking Page</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Provide order tracking for customers</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliveryOptions.trackingPageEnabled}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Custom Tracking Page</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Use custom tracking page instead of carrier's</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliveryOptions.customTrackingPage}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- RESTRICTIONS & RULES -->
          {#if activeSection === 'restrictions'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Restrictions & Rules</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure shipping limitations and business rules</p>
              </div>
              
              <form class="space-y-6">
                <!-- Location Restrictions -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Location Restrictions</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Location Restrictions</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Block shipping to specific areas</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={restrictionSettings.enableLocationRestrictions}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if restrictionSettings.enableLocationRestrictions}
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Blocked Pincodes</label>
                          <textarea
                            bind:value={restrictionSettings.blockedPincodes}
                            rows="4"
                            placeholder="400001&#10;110001&#10;560001"
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                          ></textarea>
                          <p class="text-xs text-gray-500 mt-1">One pincode per line</p>
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Blocked States</label>
                          <textarea
                            bind:value={restrictionSettings.blockedStates}
                            rows="4"
                            placeholder="Jammu and Kashmir&#10;Ladakh"
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                          ></textarea>
                          <p class="text-xs text-gray-500 mt-1">One state per line</p>
                        </div>
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Order Value Restrictions -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Order Value Restrictions</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Value Restrictions</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Set minimum/maximum order values</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={restrictionSettings.enableValueRestrictions}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if restrictionSettings.enableValueRestrictions}
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Minimum Order Value</label>
                          <div class="relative">
                            <span class="absolute left-3 top-3 text-gray-500">₹</span>
                            <input
                              type="number"
                              bind:value={restrictionSettings.minOrderValue}
                              min="0"
                              class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Maximum Order Value</label>
                          <div class="relative">
                            <span class="absolute left-3 top-3 text-gray-500">₹</span>
                            <input
                              type="number"
                              bind:value={restrictionSettings.maxOrderValue}
                              min="0"
                              class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                        </div>
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Shipping Schedule -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Shipping Schedule</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Holiday Shipping</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow shipping during holidays</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={restrictionSettings.holidayShipping}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Weekend Shipping</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow shipping during weekends</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={restrictionSettings.weekendShipping}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                  
                  <div class="mt-4">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Daily Cutoff Time</label>
                    <input
                      type="time"
                      bind:value={restrictionSettings.cutoffTime}
                      class="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <p class="text-xs text-gray-500 mt-1">Orders placed after this time will be processed next business day</p>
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

<!-- ZONE MODAL -->
{#if showZoneModal && selectedZone}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
            {editingZone ? 'Edit' : 'Add'} Shipping Zone
          </h3>
          <button 
            on:click={closeZoneModal}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Zone Name</label>
              <input
                type="text"
                bind:value={selectedZone.name}
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
              <input
                type="number"
                bind:value={selectedZone.priority}
                min="1"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
            <textarea
              bind:value={selectedZone.description}
              rows="2"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
            ></textarea>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Available Shipping Methods</label>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
              {#each shippingMethods as method}
                <label class="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedZone.methods.includes(method.id)}
                    on:change={(e) => {
                      if (e.target.checked) {
                        selectedZone.methods = [...selectedZone.methods, method.id]
                      } else {
                        selectedZone.methods = selectedZone.methods.filter(m => m !== method.id)
                      }
                    }}
                    class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">{method.icon} {method.name}</span>
                </label>
              {/each}
            </div>
          </div>
          
          <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600">
            <button 
              type="button"
              on:click={closeZoneModal}
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="button"
              on:click={saveZone}
              class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              {editingZone ? 'Update' : 'Create'} Zone
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
{/if}

<style>
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
</style>
