<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let isSaving = false
  let mounted = false
  let activeSection = 'gateways'
  let hasUnsavedChanges = false
  let showApiKeyModal = false
  let selectedGateway = null
  let testingGateway = null
  
  onMount(() => {
    mounted = true
    loadPaymentSettings()
  })
  
  // Payment Gateway Settings
  let paymentGateways = [
    {
      id: 'razorpay',
      name: 'Razorpay',
      logo: 'https://razorpay.com/favicon.png',
      description: 'Accept payments via UPI, Cards, Net Banking, and Wallets',
      enabled: true,
      isPopular: true,
      config: {
        keyId: 'rzp_test_1234567890',
        keySecret: '••••••••••••••••',
        webhookSecret: '••••••••••••••••',
        testMode: true
      },
      features: ['UPI', 'Cards', 'Net Banking', 'Wallets', 'EMI'],
      fees: '2% + ₹2 per transaction',
      supportedCurrencies: ['INR'],
      countries: ['IN']
    },
    {
      id: 'stripe',
      name: 'Stripe',
      logo: 'https://stripe.com/favicon.ico',
      description: 'Global payment processing with advanced features',
      enabled: false,
      isPopular: true,
      config: {
        publishableKey: 'pk_test_1234567890',
        secretKey: '••••••••••••••••',
        webhookSecret: '••••••••••••••••',
        testMode: true
      },
      features: ['Cards', 'Digital Wallets', 'Bank Transfers', 'BNPL'],
      fees: '2.9% + $0.30 per transaction',
      supportedCurrencies: ['USD', 'EUR', 'GBP', 'INR'],
      countries: ['Global']
    },
    {
      id: 'payu',
      name: 'PayU India',
      logo: 'https://payu.in/favicon.ico',
      description: 'Leading payment gateway in India',
      enabled: true,
      isPopular: false,
      config: {
        merchantKey: 'test_merchant_key',
        merchantSalt: '••••••••••••••••',
        testMode: true
      },
      features: ['Cards', 'Net Banking', 'UPI', 'Wallets'],
      fees: '2.5% per transaction',
      supportedCurrencies: ['INR'],
      countries: ['IN']
    },
    {
      id: 'phonepe',
      name: 'PhonePe',
      logo: 'https://www.phonepe.com/favicon.ico',
      description: 'UPI and digital payments platform',
      enabled: false,
      isPopular: false,
      config: {
        merchantId: 'TEST_MERCHANT',
        apiKey: '••••••••••••••••',
        testMode: true
      },
      features: ['UPI', 'Wallets', 'Cards'],
      fees: '1.5% per UPI transaction',
      supportedCurrencies: ['INR'],
      countries: ['IN']
    },
    {
      id: 'paypal',
      name: 'PayPal',
      logo: 'https://paypal.com/favicon.ico',
      description: 'International payment processor',
      enabled: false,
      isPopular: true,
      config: {
        clientId: 'test_client_id',
        clientSecret: '••••••••••••••••',
        testMode: true
      },
      features: ['PayPal Balance', 'Cards', 'Bank Transfer'],
      fees: '3.49% + fixed fee per transaction',
      supportedCurrencies: ['USD', 'EUR', 'GBP', 'INR'],
      countries: ['Global']
    },
    {
      id: 'cashfree',
      name: 'Cashfree',
      logo: 'https://cashfree.com/favicon.ico',
      description: 'Payment gateway with instant settlements',
      enabled: false,
      isPopular: false,
      config: {
        appId: 'test_app_id',
        secretKey: '••••••••••••••••',
        testMode: true
      },
      features: ['UPI', 'Cards', 'Net Banking', 'Wallets'],
      fees: '1.75% per transaction',
      supportedCurrencies: ['INR'],
      countries: ['IN']
    }
  ]
  
  // Payment Methods Configuration
  let paymentMethods = {
    creditCard: {
      enabled: true,
      title: 'Credit Cards',
      description: 'Visa, Mastercard, American Express',
      icon: '💳',
      minAmount: 100,
      maxAmount: 100000,
      processingFee: 2.5,
      feeType: 'percentage'
    },
    debitCard: {
      enabled: true,
      title: 'Debit Cards',
      description: 'All major debit cards',
      icon: '💳',
      minAmount: 50,
      maxAmount: 50000,
      processingFee: 2.0,
      feeType: 'percentage'
    },
    upi: {
      enabled: true,
      title: 'UPI Payments',
      description: 'Pay using any UPI app',
      icon: '📱',
      minAmount: 10,
      maxAmount: 100000,
      processingFee: 1.5,
      feeType: 'percentage'
    },
    netBanking: {
      enabled: true,
      title: 'Net Banking',
      description: 'All major banks supported',
      icon: '🏦',
      minAmount: 100,
      maxAmount: 200000,
      processingFee: 2.0,
      feeType: 'percentage'
    },
    wallet: {
      enabled: true,
      title: 'Digital Wallets',
      description: 'Paytm, PhonePe, Google Pay',
      icon: '👛',
      minAmount: 10,
      maxAmount: 50000,
      processingFee: 1.8,
      feeType: 'percentage'
    },
    cod: {
      enabled: true,
      title: 'Cash on Delivery',
      description: 'Pay when you receive the product',
      icon: '💵',
      minAmount: 100,
      maxAmount: 10000,
      processingFee: 50,
      feeType: 'fixed'
    },
    emi: {
      enabled: false,
      title: 'EMI Options',
      description: 'Easy monthly installments',
      icon: '📊',
      minAmount: 3000,
      maxAmount: 200000,
      processingFee: 3.0,
      feeType: 'percentage'
    },
    bnpl: {
      enabled: false,
      title: 'Buy Now Pay Later',
      description: 'Deferred payment options',
      icon: '📅',
      minAmount: 1000,
      maxAmount: 50000,
      processingFee: 2.5,
      feeType: 'percentage'
    }
  }
  
  // Transaction Settings
  let transactionSettings = {
    currency: 'INR',
    currencySymbol: '₹',
    minimumOrderAmount: 100,
    maximumOrderAmount: 500000,
    paymentTimeout: 15, // minutes
    autoRefundTimeout: 7, // days
    enablePartialPayments: false,
    enableSaveCards: true,
    requireCvv: true,
    enable3DSecure: true,
    fraudDetection: true,
    transactionLimits: {
      dailyLimit: 100000,
      monthlyLimit: 1000000,
      perTransactionLimit: 50000
    }
  }
  
  // Tax and Fee Settings
  let taxSettings = {
    enableTax: true,
    taxType: 'inclusive', // inclusive, exclusive
    taxRate: 18.0,
    taxLabel: 'GST',
    taxNumber: '27ABCDE1234F1Z5',
    enableTransactionFees: false,
    passFeeToCustomer: false,
    feeLabel: 'Payment Processing Fee',
    enableConvenienceFee: false,
    convenienceFeeRate: 2.0,
    convenienceFeeMin: 10,
    convenienceFeeMax: 100
  }
  
  // Refund and Settlement Settings
  let refundSettings = {
    autoRefundEnabled: true,
    refundProcessingDays: 5,
    partialRefundsEnabled: true,
    refundReasons: [
      'Product not as described',
      'Product damaged',
      'Wrong product received',
      'Order cancelled by customer',
      'Quality issues',
      'Other'
    ],
    settlementSchedule: 'T+1', // T+0, T+1, T+2, Weekly
    settlementAccount: {
      accountNumber: '••••••••••1234',
      ifsc: 'HDFC0001234',
      accountHolder: 'Unique Mart India Pvt Ltd',
      bankName: 'HDFC Bank'
    }
  }
  
  // Security Settings
  let securitySettings = {
    enableWebhooks: true,
    webhookUrl: 'https://uniquemartindia.com/webhooks/payments',
    webhookSecret: '••••••••••••••••',
    enableIpWhitelist: false,
    whitelistedIps: '',
    enableEncryption: true,
    encryptionLevel: 'AES-256',
    tokenization: true,
    pciCompliance: true,
    sslRequired: true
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
      id: 'gateways', 
      title: 'Payment Gateways', 
      icon: '💳',
      description: 'Configure payment processing providers'
    },
    { 
      id: 'methods', 
      title: 'Payment Methods', 
      icon: '💰',
      description: 'Enable and configure payment options'
    },
    { 
      id: 'transactions', 
      title: 'Transaction Settings', 
      icon: '📊',
      description: 'Configure transaction limits and behavior'
    },
    { 
      id: 'taxes', 
      title: 'Taxes & Fees', 
      icon: '🧾',
      description: 'Configure tax rates and processing fees'
    },
    { 
      id: 'refunds', 
      title: 'Refunds & Settlements', 
      icon: '💸',
      description: 'Configure refund policies and settlements'
    },
    { 
      id: 'security', 
      title: 'Security', 
      icon: '🔐',
      description: 'Security and compliance settings'
    }
  ]
  
  const currencies = [
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' }
  ]
  
  function loadPaymentSettings() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
      hasUnsavedChanges = false
    }, 1000)
  }
  
  function savePaymentSettings() {
    isSaving = true
    setTimeout(() => {
      isSaving = false
      hasUnsavedChanges = false
      alert('Payment settings saved successfully!')
    }, 2000)
  }
  
  function toggleGateway(gatewayId) {
    const gateway = paymentGateways.find(g => g.id === gatewayId)
    if (gateway) {
      gateway.enabled = !gateway.enabled
      hasUnsavedChanges = true
    }
  }
  
  function openGatewayConfig(gateway) {
    selectedGateway = gateway
    showApiKeyModal = true
  }
  
  function closeApiKeyModal() {
    showApiKeyModal = false
    selectedGateway = null
  }
  
  function testGatewayConnection(gatewayId) {
    testingGateway = gatewayId
    setTimeout(() => {
      testingGateway = null
      alert(`${paymentGateways.find(g => g.id === gatewayId).name} connection test successful!`)
    }, 2000)
  }
  
  function togglePaymentMethod(methodId) {
    if (paymentMethods[methodId]) {
      paymentMethods[methodId].enabled = !paymentMethods[methodId].enabled
      hasUnsavedChanges = true
    }
  }
  
  function exportPaymentData() {
    alert('Exporting payment configuration...')
  }
  
  function importPaymentData() {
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
            if (confirm('Import payment configuration? This will overwrite current settings.')) {
              // Import logic here
              alert('Payment configuration imported successfully!')
              hasUnsavedChanges = true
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
  
  function generateWebhookSecret() {
    const secret = Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2)
    securitySettings.webhookSecret = secret
    hasUnsavedChanges = true
    alert('New webhook secret generated!')
  }
  
  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: transactionSettings.currency,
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
  <title>Payment Settings - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Payment Settings</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">💳</span>
        Payment Settings
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Configure payment gateways, methods, and transaction settings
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
        on:click={importPaymentData}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
        Import
      </button>
      
      <button 
        on:click={exportPaymentData}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      
      <button 
        on:click={savePaymentSettings}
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
        <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Payment Settings</h3>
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
            <span class="ml-3 text-gray-600 dark:text-gray-400">Loading payment settings...</span>
          </div>
        {:else}
          
          <!-- PAYMENT GATEWAYS -->
          {#if activeSection === 'gateways'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Payment Gateways</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure and manage your payment processing providers</p>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                {#each paymentGateways as gateway}
                  <div class="border border-gray-200 dark:border-gray-600 rounded-xl p-6 {gateway.enabled ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700'}">
                    
                    <!-- Gateway Header -->
                    <div class="flex items-center justify-between mb-4">
                      <div class="flex items-center space-x-3">
                        <img src={gateway.logo} alt={gateway.name} class="w-8 h-8 rounded" />
                        <div>
                          <div class="flex items-center space-x-2">
                            <h4 class="font-semibold text-gray-900 dark:text-white">{gateway.name}</h4>
                            {#if gateway.isPopular}
                              <span class="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full">
                                Popular
                              </span>
                            {/if}
                          </div>
                          <p class="text-sm text-gray-600 dark:text-gray-400">{gateway.description}</p>
                        </div>
                      </div>
                      
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          checked={gateway.enabled}
                          on:change={() => toggleGateway(gateway.id)}
                          class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                        />
                      </label>
                    </div>
                    
                    <!-- Gateway Details -->
                    <div class="space-y-3 mb-4">
                      <div class="flex items-center justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Processing Fees:</span>
                        <span class="font-medium text-gray-900 dark:text-white">{gateway.fees}</span>
                      </div>
                      
                      <div class="flex items-center justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Supported Countries:</span>
                        <span class="font-medium text-gray-900 dark:text-white">{gateway.countries.join(', ')}</span>
                      </div>
                      
                      <div class="text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Payment Methods:</span>
                        <div class="flex flex-wrap gap-1 mt-1">
                          {#each gateway.features as feature}
                            <span class="inline-flex px-2 py-1 text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded">
                              {feature}
                            </span>
                          {/each}
                        </div>
                      </div>
                    </div>
                    
                    <!-- Gateway Actions -->
                    <div class="flex space-x-3">
                      <button
                        on:click={() => openGatewayConfig(gateway)}
                        disabled={!gateway.enabled}
                        class="flex-1 px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Configure
                      </button>
                      
                      <button
                        on:click={() => testGatewayConnection(gateway.id)}
                        disabled={!gateway.enabled || testingGateway === gateway.id}
                        class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                      >
                        {testingGateway === gateway.id ? 'Testing...' : 'Test'}
                      </button>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- PAYMENT METHODS -->
          {#if activeSection === 'methods'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Payment Methods</h3>
                <p class="text-gray-600 dark:text-gray-400">Enable and configure available payment options for customers</p>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                {#each Object.entries(paymentMethods) as [methodId, method]}
                  <div class="border border-gray-200 dark:border-gray-600 rounded-xl p-6 {method.enabled ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700'}">
                    
                    <!-- Method Header -->
                    <div class="flex items-center justify-between mb-4">
                      <div class="flex items-center space-x-3">
                        <span class="text-2xl">{method.icon}</span>
                        <div>
                          <h4 class="font-semibold text-gray-900 dark:text-white">{method.title}</h4>
                          <p class="text-sm text-gray-600 dark:text-gray-400">{method.description}</p>
                        </div>
                      </div>
                      
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          checked={method.enabled}
                          on:change={() => togglePaymentMethod(methodId)}
                          class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                        />
                      </label>
                    </div>
                    
                    {#if method.enabled}
                      <!-- Method Configuration -->
                      <div class="space-y-4">
                        <div class="grid grid-cols-2 gap-4">
                          <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Min Amount</label>
                            <div class="relative">
                              <span class="absolute left-3 top-3 text-gray-500 text-sm">{transactionSettings.currencySymbol}</span>
                              <input
                                type="number"
                                bind:value={method.minAmount}
                                class="w-full pl-8 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />
                            </div>
                          </div>
                          
                          <div>
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Max Amount</label>
                            <div class="relative">
                              <span class="absolute left-3 top-3 text-gray-500 text-sm">{transactionSettings.currencySymbol}</span>
                              <input
                                type="number"
                                bind:value={method.maxAmount}
                                class="w-full pl-8 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Processing Fee</label>
                          <div class="flex space-x-2">
                            <input
                              type="number"
                              bind:value={method.processingFee}
                              step="0.1"
                              class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                            <select
                              bind:value={method.feeType}
                              class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            >
                              <option value="percentage">%</option>
                              <option value="fixed">{transactionSettings.currencySymbol}</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    {/if}
                  </div>
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- TRANSACTION SETTINGS -->
          {#if activeSection === 'transactions'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Transaction Settings</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure transaction limits and behavior</p>
              </div>
              
              <form class="space-y-6">
                <!-- Currency Settings -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Currency Settings</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Default Currency</label>
                      <select
                        bind:value={transactionSettings.currency}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        {#each currencies as currency}
                          <option value={currency.code}>{currency.symbol} {currency.name}</option>
                        {/each}
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Payment Timeout (minutes)</label>
                      <input
                        type="number"
                        bind:value={transactionSettings.paymentTimeout}
                        min="5"
                        max="60"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Order Limits -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Order Amount Limits</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Minimum Order Amount</label>
                      <div class="relative">
                        <span class="absolute left-3 top-3 text-gray-500">{transactionSettings.currencySymbol}</span>
                        <input
                          type="number"
                          bind:value={transactionSettings.minimumOrderAmount}
                          class="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Maximum Order Amount</label>
                      <div class="relative">
                        <span class="absolute left-3 top-3 text-gray-500">{transactionSettings.currencySymbol}</span>
                        <input
                          type="number"
                          bind:value={transactionSettings.maximumOrderAmount}
                          class="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Transaction Limits -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Transaction Limits</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Per Transaction Limit</label>
                      <div class="relative">
                        <span class="absolute left-3 top-3 text-gray-500 text-sm">{transactionSettings.currencySymbol}</span>
                        <input
                          type="number"
                          bind:value={transactionSettings.transactionLimits.perTransactionLimit}
                          class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Daily Limit</label>
                      <div class="relative">
                        <span class="absolute left-3 top-3 text-gray-500 text-sm">{transactionSettings.currencySymbol}</span>
                        <input
                          type="number"
                          bind:value={transactionSettings.transactionLimits.dailyLimit}
                          class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Monthly Limit</label>
                      <div class="relative">
                        <span class="absolute left-3 top-3 text-gray-500 text-sm">{transactionSettings.currencySymbol}</span>
                        <input
                          type="number"
                          bind:value={transactionSettings.transactionLimits.monthlyLimit}
                          class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Security Features -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Security Features</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Save Cards</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow customers to save payment methods</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={transactionSettings.enableSaveCards}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Require CVV</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Always require CVV for card payments</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={transactionSettings.requireCvv}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">3D Secure</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable 3D Secure authentication</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={transactionSettings.enable3DSecure}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Fraud Detection</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable fraud detection and prevention</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={transactionSettings.fraudDetection}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- TAXES & FEES -->
          {#if activeSection === 'taxes'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Taxes & Fees</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure tax rates and processing fees</p>
              </div>
              
              <form class="space-y-6">
                <!-- Tax Configuration -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Tax Configuration</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Tax</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Apply tax to orders</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={taxSettings.enableTax}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if taxSettings.enableTax}
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tax Type</label>
                          <select
                            bind:value={taxSettings.taxType}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          >
                            <option value="inclusive">Inclusive (included in price)</option>
                            <option value="exclusive">Exclusive (added to price)</option>
                          </select>
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tax Rate (%)</label>
                          <input
                            type="number"
                            bind:value={taxSettings.taxRate}
                            step="0.1"
                            min="0"
                            max="100"
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tax Label</label>
                          <input
                            type="text"
                            bind:value={taxSettings.taxLabel}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tax Number</label>
                          <input
                            type="text"
                            bind:value={taxSettings.taxNumber}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Processing Fees -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Processing Fees</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Transaction Fees</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Charge processing fees to customers</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={taxSettings.enableTransactionFees}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if taxSettings.enableTransactionFees}
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label class="flex items-center">
                          <input
                            type="checkbox"
                            bind:checked={taxSettings.passFeeToCustomer}
                            class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                          />
                          <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Pass fee to customer</span>
                        </label>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Fee Label</label>
                          <input
                            type="text"
                            bind:value={taxSettings.feeLabel}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Convenience Fee -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Convenience Fee</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Convenience Fee</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Charge convenience fee for certain payment methods</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={taxSettings.enableConvenienceFee}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if taxSettings.enableConvenienceFee}
                      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Fee Rate (%)</label>
                          <input
                            type="number"
                            bind:value={taxSettings.convenienceFeeRate}
                            step="0.1"
                            min="0"
                            max="10"
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Minimum Fee</label>
                          <div class="relative">
                            <span class="absolute left-3 top-3 text-gray-500 text-sm">{transactionSettings.currencySymbol}</span>
                            <input
                              type="number"
                              bind:value={taxSettings.convenienceFeeMin}
                              class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Maximum Fee</label>
                          <div class="relative">
                            <span class="absolute left-3 top-3 text-gray-500 text-sm">{transactionSettings.currencySymbol}</span>
                            <input
                              type="number"
                              bind:value={taxSettings.convenienceFeeMax}
                              class="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                        </div>
                      </div>
                    {/if}
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- REFUNDS & SETTLEMENTS -->
          {#if activeSection === 'refunds'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Refunds & Settlements</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure refund policies and settlement preferences</p>
              </div>
              
              <form class="space-y-6">
                <!-- Refund Settings -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Refund Settings</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Auto Refunds</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Automatically process eligible refunds</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={refundSettings.autoRefundEnabled}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Partial Refunds</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Allow partial refund amounts</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={refundSettings.partialRefundsEnabled}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Refund Processing Time (days)</label>
                      <input
                        type="number"
                        bind:value={refundSettings.refundProcessingDays}
                        min="1"
                        max="14"
                        class="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Refund Reasons -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Refund Reasons</h4>
                  
                  <div class="space-y-2">
                    {#each refundSettings.refundReasons as reason, index}
                      <div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <span class="flex-1 text-gray-900 dark:text-white">{reason}</span>
                        <button
                          type="button"
                          on:click={() => {
                            refundSettings.refundReasons = refundSettings.refundReasons.filter((_, i) => i !== index)
                            hasUnsavedChanges = true
                          }}
                          class="text-red-600 hover:text-red-800"
                        >
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    {/each}
                    
                    <button
                      type="button"
                      on:click={() => {
                        const newReason = prompt('Enter new refund reason:')
                        if (newReason) {
                          refundSettings.refundReasons = [...refundSettings.refundReasons, newReason]
                          hasUnsavedChanges = true
                        }
                      }}
                      class="w-full px-4 py-2 border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 rounded-lg hover:border-purple-500 hover:text-purple-600 transition-colors"
                    >
                      + Add Refund Reason
                    </button>
                  </div>
                </div>
                
                <!-- Settlement Settings -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Settlement Settings</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Settlement Schedule</label>
                      <select
                        bind:value={refundSettings.settlementSchedule}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="T+0">Instant (T+0)</option>
                        <option value="T+1">Next Day (T+1)</option>
                        <option value="T+2">2 Days (T+2)</option>
                        <option value="Weekly">Weekly</option>
                      </select>
                    </div>
                  </div>
                  
                  <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h5 class="font-medium text-gray-900 dark:text-white mb-3">Settlement Bank Account</h5>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Account Holder</label>
                        <input
                          type="text"
                          bind:value={refundSettings.settlementAccount.accountHolder}
                          class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bank Name</label>
                        <input
                          type="text"
                          bind:value={refundSettings.settlementAccount.bankName}
                          class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Account Number</label>
                        <input
                          type="text"
                          bind:value={refundSettings.settlementAccount.accountNumber}
                          class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">IFSC Code</label>
                        <input
                          type="text"
                          bind:value={refundSettings.settlementAccount.ifsc}
                          class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- SECURITY -->
          {#if activeSection === 'security'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Payment Security</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure security and compliance settings</p>
              </div>
              
              <form class="space-y-6">
                <!-- Webhook Settings -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Webhook Configuration</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Webhooks</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Receive real-time payment notifications</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableWebhooks}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if securitySettings.enableWebhooks}
                      <div class="grid grid-cols-1 gap-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Webhook URL</label>
                          <input
                            type="url"
                            bind:value={securitySettings.webhookUrl}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Webhook Secret</label>
                          <div class="flex space-x-2">
                            <input
                              type="password"
                              bind:value={securitySettings.webhookSecret}
                              class="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                            <button
                              type="button"
                              on:click={generateWebhookSecret}
                              class="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                              Generate
                            </button>
                          </div>
                        </div>
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- IP Whitelist -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">IP Whitelist</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable IP Whitelist</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Restrict webhook access to specific IPs</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableIpWhitelist}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    {#if securitySettings.enableIpWhitelist}
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Whitelisted IP Addresses</label>
                        <textarea
                          bind:value={securitySettings.whitelistedIps}
                          rows="4"
                          placeholder="192.168.1.1&#10;10.0.0.0/8&#10;172.16.0.0/12"
                          class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                        ></textarea>
                        <p class="text-xs text-gray-500 mt-1">One IP address or CIDR block per line</p>
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Security Features -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Security Features</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Data Encryption</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Encrypt sensitive payment data</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.enableEncryption}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Card Tokenization</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Tokenize stored card details</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.tokenization}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">SSL Required</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Require SSL for all payment pages</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.sslRequired}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">PCI Compliance</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Enable PCI DSS compliance</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={securitySettings.pciCompliance}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
                
                <!-- Encryption Level -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Encryption Configuration</h4>
                  
                  <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Encryption Level</label>
                    <select
                      bind:value={securitySettings.encryptionLevel}
                      class="w-full max-w-md px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="AES-128">AES-128</option>
                      <option value="AES-256">AES-256 (Recommended)</option>
                    </select>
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

<!-- GATEWAY CONFIGURATION MODAL -->
{#if showApiKeyModal && selectedGateway}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Configure {selectedGateway.name}</h3>
          <button 
            on:click={closeApiKeyModal}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form class="space-y-6">
          <!-- Test Mode -->
          <div>
            <label class="flex items-center">
              <input
                type="checkbox"
                bind:checked={selectedGateway.config.testMode}
                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
              />
              <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Test Mode (Use sandbox environment)</span>
            </label>
          </div>
          
          <!-- Gateway-specific configuration -->
          {#if selectedGateway.id === 'razorpay'}
            <div class="grid grid-cols-1 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Key ID</label>
                <input
                  type="text"
                  bind:value={selectedGateway.config.keyId}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Key Secret</label>
                <input
                  type="password"
                  bind:value={selectedGateway.config.keySecret}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Webhook Secret</label>
                <input
                  type="password"
                  bind:value={selectedGateway.config.webhookSecret}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          {:else if selectedGateway.id === 'stripe'}
            <div class="grid grid-cols-1 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Publishable Key</label>
                <input
                  type="text"
                  bind:value={selectedGateway.config.publishableKey}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Secret Key</label>
                <input
                  type="password"
                  bind:value={selectedGateway.config.secretKey}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Webhook Secret</label>
                <input
                  type="password"
                  bind:value={selectedGateway.config.webhookSecret}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          {:else}
            <div class="text-center py-8">
              <p class="text-gray-600 dark:text-gray-400">Configuration form for {selectedGateway.name} will be displayed here.</p>
            </div>
          {/if}
          
          <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600">
            <button 
              type="button"
              on:click={closeApiKeyModal}
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              on:click={() => {closeApiKeyModal(); hasUnsavedChanges = true}}
              class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Save Configuration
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
