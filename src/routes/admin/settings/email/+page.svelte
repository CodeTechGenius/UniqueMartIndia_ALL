<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let isSaving = false
  let mounted = false
  let activeSection = 'smtp'
  let hasUnsavedChanges = false
  let showTemplateModal = false
  let showTestEmailModal = false
  let selectedTemplate = null
  let testingConnection = false
  let sendingTestEmail = false
  let lowStockRecipientsText = '' // Add this to handle the recipients text
  
  onMount(() => {
    mounted = true
    loadEmailSettings()
  })
  
  // SMTP Configuration
  let smtpSettings = {
    enabled: true,
    host: 'smtp.gmail.com',
    port: 587,
    security: 'tls', // none, ssl, tls, starttls
    username: 'noreply@uniquemartindia.com',
    password: '••••••••••••••••',
    fromName: 'Unique Mart India',
    fromEmail: 'noreply@uniquemartindia.com',
    replyTo: 'support@uniquemartindia.com',
    timeout: 30, // seconds
    maxRetries: 3,
    rateLimitPerHour: 1000,
    enableAuth: true,
    enableDkim: false,
    dkimSelector: '',
    dkimPrivateKey: ''
  }
  
  // Email Service Providers
  let emailProviders = [
    {
      id: 'smtp',
      name: 'Custom SMTP',
      logo: '📧',
      description: 'Use your own SMTP server',
      enabled: true,
      isDefault: true,
      config: smtpSettings
    },
    {
      id: 'gmail',
      name: 'Gmail',
      logo: '📮',
      description: 'Send emails via Gmail SMTP',
      enabled: false,
      isDefault: false,
      config: {
        host: 'smtp.gmail.com',
        port: 587,
        security: 'tls',
        username: '',
        password: '',
        appPassword: true
      }
    },
    {
      id: 'sendgrid',
      name: 'SendGrid',
      logo: '📨',
      description: 'Reliable email delivery service',
      enabled: false,
      isDefault: false,
      config: {
        apiKey: '••••••••••••••••',
        fromEmail: 'noreply@uniquemartindia.com',
        fromName: 'Unique Mart India'
      }
    },
    {
      id: 'mailgun',
      name: 'Mailgun',
      logo: '📬',
      description: 'Powerful email service by Rackspace',
      enabled: false,
      isDefault: false,
      config: {
        domain: 'uniquemartindia.com',
        apiKey: '••••••••••••••••',
        region: 'us' // us, eu
      }
    },
    {
      id: 'ses',
      name: 'Amazon SES',
      logo: '📪',
      description: 'Amazon Simple Email Service',
      enabled: false,
      isDefault: false,
      config: {
        accessKey: '••••••••••••••••',
        secretKey: '••••••••••••••••',
        region: 'us-east-1'
      }
    }
  ]
  
  // Email Templates
  let emailTemplates = [
    {
      id: 'welcome',
      name: 'Welcome Email',
      subject: 'Welcome to Unique Mart India!',
      type: 'customer',
      trigger: 'account_created',
      enabled: true,
      content: `
        <h1>Welcome to Unique Mart India!</h1>
        <p>Dear {{customer_name}},</p>
        <p>Thank you for creating an account with us. We're excited to have you as part of our community!</p>
        <p>You can now:</p>
        <ul>
          <li>Browse our unique collection of products</li>
          <li>Track your orders</li>
          <li>Save items to your wishlist</li>
          <li>Get exclusive member discounts</li>
        </ul>
        <p>Happy shopping!</p>
        <p>Best regards,<br>The Unique Mart India Team</p>
      `,
      variables: ['customer_name', 'customer_email', 'account_link']
    },
    {
      id: 'order_confirmation',
      name: 'Order Confirmation',
      subject: 'Order Confirmation - {{order_number}}',
      type: 'transactional',
      trigger: 'order_placed',
      enabled: true,
      content: `
        <h1>Order Confirmation</h1>
        <p>Dear {{customer_name}},</p>
        <p>Thank you for your order! Here are the details:</p>
        <div>
          <strong>Order Number:</strong> {{order_number}}<br>
          <strong>Order Date:</strong> {{order_date}}<br>
          <strong>Total Amount:</strong> {{order_total}}
        </div>
        <h2>Items Ordered:</h2>
        {{order_items}}
        <h2>Shipping Address:</h2>
        {{shipping_address}}
        <p>We'll send you another email when your order ships.</p>
        <p>Best regards,<br>Unique Mart India</p>
      `,
      variables: ['customer_name', 'order_number', 'order_date', 'order_total', 'order_items', 'shipping_address']
    },
    {
      id: 'order_shipped',
      name: 'Order Shipped',
      subject: 'Your order {{order_number}} has shipped!',
      type: 'transactional',
      trigger: 'order_shipped',
      enabled: true,
      content: `
        <h1>Your Order Has Shipped!</h1>
        <p>Dear {{customer_name}},</p>
        <p>Great news! Your order {{order_number}} has been shipped and is on its way to you.</p>
        <div>
          <strong>Tracking Number:</strong> {{tracking_number}}<br>
          <strong>Carrier:</strong> {{carrier_name}}<br>
          <strong>Estimated Delivery:</strong> {{estimated_delivery}}
        </div>
        <p><a href="{{tracking_link}}">Track your package</a></p>
        <p>Best regards,<br>Unique Mart India</p>
      `,
      variables: ['customer_name', 'order_number', 'tracking_number', 'carrier_name', 'estimated_delivery', 'tracking_link']
    },
    {
      id: 'order_delivered',
      name: 'Order Delivered',
      subject: 'Your order {{order_number}} has been delivered!',
      type: 'transactional',
      trigger: 'order_delivered',
      enabled: true,
      content: `
        <h1>Order Delivered!</h1>
        <p>Dear {{customer_name}},</p>
        <p>Your order {{order_number}} has been successfully delivered!</p>
        <p>We hope you love your purchase. If you have any questions or concerns, please don't hesitate to contact us.</p>
        <p>Would you like to leave a review? <a href="{{review_link}}">Share your experience</a></p>
        <p>Thank you for shopping with us!</p>
        <p>Best regards,<br>Unique Mart India</p>
      `,
      variables: ['customer_name', 'order_number', 'review_link']
    },
    {
      id: 'password_reset',
      name: 'Password Reset',
      subject: 'Reset your password',
      type: 'transactional',
      trigger: 'password_reset_requested',
      enabled: true,
      content: `
        <h1>Password Reset Request</h1>
        <p>Dear {{customer_name}},</p>
        <p>You have requested to reset your password. Click the button below to reset it:</p>
        <p><a href="{{reset_link}}" style="background: #6B46C1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">Reset Password</a></p>
        <p>This link will expire in 24 hours for security reasons.</p>
        <p>If you didn't request this password reset, please ignore this email.</p>
        <p>Best regards,<br>Unique Mart India</p>
      `,
      variables: ['customer_name', 'reset_link']
    },
    {
      id: 'abandoned_cart',
      name: 'Abandoned Cart',
      subject: 'You left something in your cart',
      type: 'marketing',
      trigger: 'cart_abandoned',
      enabled: false,
      content: `
        <h1>Don't forget your items!</h1>
        <p>Dear {{customer_name}},</p>
        <p>You left some great items in your cart. Complete your purchase before they're gone!</p>
        {{cart_items}}
        <p><a href="{{cart_link}}">Complete Your Purchase</a></p>
        <p>Need help? Contact our support team.</p>
        <p>Happy shopping!<br>Unique Mart India</p>
      `,
      variables: ['customer_name', 'cart_items', 'cart_link']
    },
    {
      id: 'newsletter',
      name: 'Newsletter',
      subject: 'Latest Updates from Unique Mart India',
      type: 'marketing',
      trigger: 'manual',
      enabled: true,
      content: `
        <h1>What's New at Unique Mart India</h1>
        <p>Dear {{customer_name}},</p>
        <p>Here are the latest updates and offers just for you!</p>
        {{newsletter_content}}
        <p>Don't want to receive these emails? <a href="{{unsubscribe_link}}">Unsubscribe</a></p>
        <p>Best regards,<br>Unique Mart India</p>
      `,
      variables: ['customer_name', 'newsletter_content', 'unsubscribe_link']
    },
    {
      id: 'low_stock_alert',
      name: 'Low Stock Alert',
      subject: 'Low Stock Alert - {{product_name}}',
      type: 'admin',
      trigger: 'low_stock',
      enabled: true,
      content: `
        <h1>Low Stock Alert</h1>
        <p>The following product is running low on stock:</p>
        <div>
          <strong>Product:</strong> {{product_name}}<br>
          <strong>SKU:</strong> {{product_sku}}<br>
          <strong>Current Stock:</strong> {{current_stock}}<br>
          <strong>Threshold:</strong> {{stock_threshold}}
        </div>
        <p>Please restock this item soon to avoid stockouts.</p>
        <p><a href="{{product_link}}">View Product</a></p>
      `,
      variables: ['product_name', 'product_sku', 'current_stock', 'stock_threshold', 'product_link']
    }
  ]
  
  // Email Automation Settings
  let automationSettings = {
    enabled: true,
    welcomeEmail: {
      enabled: true,
      delay: 0, // minutes
      template: 'welcome'
    },
    orderConfirmation: {
      enabled: true,
      delay: 5,
      template: 'order_confirmation'
    },
    orderShipped: {
      enabled: true,
      delay: 0,
      template: 'order_shipped'
    },
    orderDelivered: {
      enabled: true,
      delay: 60,
      template: 'order_delivered'
    },
    abandonedCart: {
      enabled: false,
      delay: 1440, // 24 hours
      template: 'abandoned_cart',
      followUp: {
        enabled: false,
        delay: 4320, // 72 hours
        maxEmails: 2
      }
    },
    passwordReset: {
      enabled: true,
      delay: 0,
      template: 'password_reset'
    },
    lowStockAlert: {
      enabled: true,
      delay: 0,
      template: 'low_stock_alert',
      recipients: ['admin@uniquemartindia.com', 'inventory@uniquemartindia.com']
    }
  }
  
  // Delivery Settings
  let deliverySettings = {
    batchSize: 50,
    batchDelay: 60, // seconds between batches
    maxRetries: 3,
    retryDelay: 300, // seconds
    bounceHandling: true,
    unsubscribeHandling: true,
    trackOpens: true,
    trackClicks: true,
    enableSuppressionList: true,
    respectUnsubscribes: true,
    enableListCleaning: false,
    cleaningInterval: 30 // days
  }
  
  // Email Logs and Statistics
  let emailStats = {
    totalSent: 12457,
    delivered: 12234,
    bounced: 156,
    complaints: 67,
    opens: 8456,
    clicks: 2341,
    unsubscribes: 34,
    deliveryRate: 98.2,
    openRate: 69.1,
    clickRate: 27.7,
    bounceRate: 1.3,
    complaintRate: 0.5
  }
  
  $: isMobile = innerWidth < 768
  
  // Watch for changes to set unsaved flag
  $: {
    if (mounted) {
      hasUnsavedChanges = true
    }
  }
  
  // Initialize lowStockRecipientsText from automationSettings
  $: {
    if (automationSettings.lowStockAlert.recipients) {
      lowStockRecipientsText = automationSettings.lowStockAlert.recipients.join(', ')
    }
  }
  
  // Update automationSettings when lowStockRecipientsText changes
  function updateLowStockRecipients(text) {
    if (text && text.trim()) {
      automationSettings.lowStockAlert.recipients = text.split(',').map(email => email.trim()).filter(email => email.length > 0)
    } else {
      automationSettings.lowStockAlert.recipients = []
    }
    hasUnsavedChanges = true
  }
  
  const settingSections = [
    { 
      id: 'smtp', 
      title: 'SMTP Settings', 
      icon: '📧',
      description: 'Configure email server settings'
    },
    { 
      id: 'templates', 
      title: 'Email Templates', 
      icon: '📝',
      description: 'Manage email templates and content'
    },
    { 
      id: 'automation', 
      title: 'Email Automation', 
      icon: '🤖',
      description: 'Configure automated email workflows'
    },
    { 
      id: 'delivery', 
      title: 'Delivery Settings', 
      icon: '🚀',
      description: 'Configure email delivery options'
    },
    { 
      id: 'analytics', 
      title: 'Analytics & Logs', 
      icon: '📊',
      description: 'View email performance and logs'
    }
  ]
  
  const securityOptions = [
    { value: 'none', label: 'None (Insecure)' },
    { value: 'ssl', label: 'SSL' },
    { value: 'tls', label: 'TLS' },
    { value: 'starttls', label: 'STARTTLS' }
  ]
  
  const templateTypes = [
    { value: 'all', label: 'All Templates' },
    { value: 'transactional', label: 'Transactional' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'customer', label: 'Customer' },
    { value: 'admin', label: 'Admin' }
  ]
  
  let templateFilter = 'all'
  let filteredTemplates = emailTemplates
  
  $: {
    if (templateFilter === 'all') {
      filteredTemplates = emailTemplates
    } else {
      filteredTemplates = emailTemplates.filter(t => t.type === templateFilter)
    }
  }
  
  function loadEmailSettings() {
    isLoading = true
    setTimeout(() => {
      isLoading = false
      hasUnsavedChanges = false
    }, 1000)
  }
  
  function saveEmailSettings() {
    isSaving = true
    setTimeout(() => {
      isSaving = false
      hasUnsavedChanges = false
      alert('Email settings saved successfully!')
    }, 2000)
  }
  
  function testSmtpConnection() {
    testingConnection = true
    setTimeout(() => {
      testingConnection = false
      alert('SMTP connection test successful!')
    }, 3000)
  }
  
  function openTemplateModal(template = null) {
    selectedTemplate = template ? { ...template } : {
      id: `template_${Date.now()}`,
      name: '',
      subject: '',
      type: 'transactional',
      trigger: 'manual',
      enabled: true,
      content: '',
      variables: []
    }
    showTemplateModal = true
  }
  
  function closeTemplateModal() {
    showTemplateModal = false
    selectedTemplate = null
  }
  
  function saveTemplate() {
    const index = emailTemplates.findIndex(t => t.id === selectedTemplate.id)
    if (index !== -1) {
      emailTemplates[index] = selectedTemplate
    } else {
      emailTemplates = [...emailTemplates, selectedTemplate]
    }
    hasUnsavedChanges = true
    closeTemplateModal()
  }
  
  function deleteTemplate(templateId) {
    if (confirm('Are you sure you want to delete this email template?')) {
      emailTemplates = emailTemplates.filter(t => t.id !== templateId)
      hasUnsavedChanges = true
    }
  }
  
  function duplicateTemplate(template) {
    const newTemplate = {
      ...template,
      id: `template_${Date.now()}`,
      name: `${template.name} (Copy)`
    }
    emailTemplates = [...emailTemplates, newTemplate]
    hasUnsavedChanges = true
  }
  
  function toggleTemplate(templateId) {
    const template = emailTemplates.find(t => t.id === templateId)
    if (template) {
      template.enabled = !template.enabled
      hasUnsavedChanges = true
    }
  }
  
  function openTestEmailModal() {
    showTestEmailModal = true
  }
  
  function closeTestEmailModal() {
    showTestEmailModal = false
  }
  
  function sendTestEmail(templateId, recipientEmail) {
    sendingTestEmail = true
    setTimeout(() => {
      sendingTestEmail = false
      alert(`Test email sent to ${recipientEmail}!`)
      closeTestEmailModal()
    }, 2000)
  }
  
  function setDefaultProvider(providerId) {
    emailProviders.forEach(p => p.isDefault = p.id === providerId)
    hasUnsavedChanges = true
  }
  
  function toggleProvider(providerId) {
    const provider = emailProviders.find(p => p.id === providerId)
    if (provider) {
      provider.enabled = !provider.enabled
      hasUnsavedChanges = true
    }
  }
  
  function exportEmailConfig() {
    const config = {
      smtp: smtpSettings,
      providers: emailProviders,
      templates: emailTemplates,
      automation: automationSettings,
      delivery: deliverySettings
    }
    
    const dataStr = JSON.stringify(config, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = 'email-configuration.json'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }
  
  function importEmailConfig() {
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
            if (confirm('Import email configuration? This will overwrite current settings.')) {
              if (config.smtp) smtpSettings = config.smtp
              if (config.providers) emailProviders = config.providers
              if (config.templates) emailTemplates = config.templates
              if (config.automation) automationSettings = config.automation
              if (config.delivery) deliverySettings = config.delivery
              hasUnsavedChanges = true
              alert('Email configuration imported successfully!')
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
  
  function formatNumber(num) {
    return new Intl.NumberFormat('en-IN').format(num)
  }
  
  function formatPercentage(num) {
    return `${num.toFixed(1)}%`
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
  <title>Email Settings - Unique Mart India Admin</title>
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
        <span class="text-gray-900 dark:text-white font-medium">Email Settings</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">📧</span>
        Email Settings
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Configure email servers, templates, and automation workflows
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
        on:click={openTestEmailModal}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Send Test Email
      </button>
      
      <button 
        on:click={importEmailConfig}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
        Import
      </button>
      
      <button 
        on:click={exportEmailConfig}
        class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
      >
        <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Export
      </button>
      
      <button 
        on:click={saveEmailSettings}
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
  
  <!-- EMAIL STATISTICS -->
  <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
    {#each [
      { title: 'Total Sent', value: formatNumber(emailStats.totalSent), icon: '📤', color: 'from-blue-500 to-cyan-600' },
      { title: 'Delivered', value: formatNumber(emailStats.delivered), icon: '✅', color: 'from-green-500 to-emerald-600' },
      { title: 'Opens', value: formatNumber(emailStats.opens), icon: '👁️', color: 'from-purple-500 to-indigo-600' },
      { title: 'Clicks', value: formatNumber(emailStats.clicks), icon: '🖱️', color: 'from-orange-500 to-red-600' },
      { title: 'Bounced', value: formatNumber(emailStats.bounced), icon: '⚠️', color: 'from-red-500 to-pink-600' },
      { title: 'Unsubscribed', value: formatNumber(emailStats.unsubscribes), icon: '👎', color: 'from-gray-500 to-slate-600' }
    ] as stat, i}
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all" style="animation-delay: {i * 100}ms">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
          </div>
          <div class="p-3 bg-gradient-to-r {stat.color} rounded-lg shadow-lg">
            <span class="text-2xl">{stat.icon}</span>
          </div>
        </div>
      </div>
    {/each}
  </div>
  
  <!-- MAIN CONTENT -->
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
    
    <!-- SETTINGS NAVIGATION -->
    <div class="lg:col-span-1">
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-4">
        <h3 class="font-semibold text-gray-900 dark:text-white mb-4">Email Settings</h3>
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
            <span class="ml-3 text-gray-600 dark:text-gray-400">Loading email settings...</span>
          </div>
        {:else}
          
          <!-- SMTP SETTINGS -->
          {#if activeSection === 'smtp'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">SMTP Configuration</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure your email server settings</p>
              </div>
              
              <!-- Email Providers -->
              <div class="mb-8">
                <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Email Service Provider</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {#each emailProviders as provider}
                    <div class="border border-gray-200 dark:border-gray-600 rounded-xl p-4 {provider.enabled ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700'}">
                      <div class="flex items-center justify-between mb-3">
                        <div class="flex items-center space-x-3">
                          <span class="text-2xl">{provider.logo}</span>
                          <div>
                            <div class="flex items-center space-x-2">
                              <h5 class="font-semibold text-gray-900 dark:text-white">{provider.name}</h5>
                              {#if provider.isDefault}
                                <span class="inline-flex px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 rounded-full">
                                  Default
                                </span>
                              {/if}
                            </div>
                            <p class="text-sm text-gray-600 dark:text-gray-400">{provider.description}</p>
                          </div>
                        </div>
                        
                        <label class="flex items-center">
                          <input
                            type="checkbox"
                            checked={provider.enabled}
                            on:change={() => toggleProvider(provider.id)}
                            class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                          />
                        </label>
                      </div>
                      
                      {#if provider.enabled && !provider.isDefault}
                        <button
                          on:click={() => setDefaultProvider(provider.id)}
                          class="w-full px-3 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                        >
                          Set as Default
                        </button>
                      {/if}
                    </div>
                  {/each}
                </div>
              </div>
              
              <form class="space-y-6">
                <!-- SMTP Server Settings -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">SMTP Server Settings</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">SMTP Host</label>
                      <input
                        type="text"
                        bind:value={smtpSettings.host}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Port</label>
                      <input
                        type="number"
                        bind:value={smtpSettings.port}
                        min="1"
                        max="65535"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Security</label>
                      <select
                        bind:value={smtpSettings.security}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        {#each securityOptions as option}
                          <option value={option.value}>{option.label}</option>
                        {/each}
                      </select>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Timeout (seconds)</label>
                      <input
                        type="number"
                        bind:value={smtpSettings.timeout}
                        min="10"
                        max="300"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Authentication -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Authentication</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center">
                      <input
                        type="checkbox"
                        bind:checked={smtpSettings.enableAuth}
                        class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Enable SMTP Authentication</span>
                    </label>
                    
                    {#if smtpSettings.enableAuth}
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Username</label>
                          <input
                            type="text"
                            bind:value={smtpSettings.username}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                        
                        <div>
                          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
                          <input
                            type="password"
                            bind:value={smtpSettings.password}
                            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          />
                        </div>
                      </div>
                    {/if}
                  </div>
                </div>
                
                <!-- Sender Information -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Sender Information</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">From Name</label>
                      <input
                        type="text"
                        bind:value={smtpSettings.fromName}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">From Email</label>
                      <input
                        type="email"
                        bind:value={smtpSettings.fromEmail}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div class="md:col-span-2">
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Reply-To Email</label>
                      <input
                        type="email"
                        bind:value={smtpSettings.replyTo}
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Rate Limiting -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Rate Limiting</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Max Emails per Hour</label>
                      <input
                        type="number"
                        bind:value={smtpSettings.rateLimitPerHour}
                        min="1"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Max Retries</label>
                      <input
                        type="number"
                        bind:value={smtpSettings.maxRetries}
                        min="0"
                        max="10"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Test Connection -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <button
                    type="button"
                    on:click={testSmtpConnection}
                    disabled={testingConnection}
                    class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                  >
                    {testingConnection ? 'Testing...' : 'Test SMTP Connection'}
                  </button>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- EMAIL TEMPLATES -->
          {#if activeSection === 'templates'}
            <div class="p-6">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Email Templates</h3>
                  <p class="text-gray-600 dark:text-gray-400">Manage your email templates and content</p>
                </div>
                <div class="flex space-x-3">
                  <select
                    bind:value={templateFilter}
                    class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    {#each templateTypes as type}
                      <option value={type.value}>{type.label}</option>
                    {/each}
                  </select>
                  <button
                    on:click={() => openTemplateModal()}
                    class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                    Add Template
                  </button>
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                {#each filteredTemplates as template}
                  <div class="border border-gray-200 dark:border-gray-600 rounded-xl p-6 {template.enabled ? 'bg-green-50 dark:bg-green-900/20' : 'bg-gray-50 dark:bg-gray-700'}">
                    
                    <!-- Template Header -->
                    <div class="flex items-center justify-between mb-4">
                      <div>
                        <div class="flex items-center space-x-2 mb-1">
                          <h4 class="font-semibold text-gray-900 dark:text-white">{template.name}</h4>
                          <span class="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full capitalize">
                            {template.type}
                          </span>
                        </div>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Subject: {template.subject}</p>
                      </div>
                      
                      <label class="flex items-center">
                        <input
                          type="checkbox"
                          checked={template.enabled}
                          on:change={() => toggleTemplate(template.id)}
                          class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                        />
                      </label>
                    </div>
                    
                    <!-- Template Details -->
                    <div class="space-y-2 mb-4">
                      <div class="flex justify-between text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Trigger:</span>
                        <span class="font-medium text-gray-900 dark:text-white capitalize">{template.trigger.replace('_', ' ')}</span>
                      </div>
                      
                      <div class="text-sm">
                        <span class="text-gray-600 dark:text-gray-400">Variables:</span>
                        <div class="flex flex-wrap gap-1 mt-1">
                          {#each template.variables.slice(0, 3) as variable}
                            <span class="inline-flex px-2 py-1 text-xs bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded font-mono">
                              {`{{${variable}}}`}
                            </span>
                          {/each}
                          {#if template.variables.length > 3}
                            <span class="text-xs text-gray-500">+{template.variables.length - 3} more</span>
                          {/if}
                        </div>
                      </div>
                    </div>
                    
                    <!-- Actions -->
                    <div class="flex space-x-2">
                      <button
                        on:click={() => openTemplateModal(template)}
                        class="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Edit
                      </button>
                      
                      <button
                        on:click={() => duplicateTemplate(template)}
                        class="px-3 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        Copy
                      </button>
                      
                      <button
                        on:click={() => deleteTemplate(template.id)}
                        class="px-3 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
          
          <!-- EMAIL AUTOMATION -->
          {#if activeSection === 'automation'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Email Automation</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure automated email workflows and triggers</p>
              </div>
              
              <form class="space-y-6">
                <!-- Master Toggle -->
                <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <label class="flex items-center justify-between">
                    <div>
                      <span class="font-medium text-blue-800 dark:text-blue-300">Enable Email Automation</span>
                      <p class="text-sm text-blue-600 dark:text-blue-400">Master switch for all automated emails</p>
                    </div>
                    <input
                      type="checkbox"
                      bind:checked={automationSettings.enabled}
                      class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                    />
                  </label>
                </div>
                
                {#if automationSettings.enabled}
                  <!-- Customer Emails -->
                  <div>
                    <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Customer Email Automation</h4>
                    
                    <div class="space-y-4">
                      <!-- Welcome Email -->
                      <div class="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                        <div class="flex items-center justify-between mb-3">
                          <div>
                            <h5 class="font-medium text-gray-900 dark:text-white">Welcome Email</h5>
                            <p class="text-sm text-gray-600 dark:text-gray-400">Send when new customer creates account</p>
                          </div>
                          <input
                            type="checkbox"
                            bind:checked={automationSettings.welcomeEmail.enabled}
                            class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                          />
                        </div>
                        
                        {#if automationSettings.welcomeEmail.enabled}
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Delay (minutes)</label>
                              <input
                                type="number"
                                bind:value={automationSettings.welcomeEmail.delay}
                                min="0"
                                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />
                            </div>
                            <div>
                              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Template</label>
                              <select
                                bind:value={automationSettings.welcomeEmail.template}
                                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              >
                                {#each emailTemplates.filter(t => t.type === 'customer') as template}
                                  <option value={template.id}>{template.name}</option>
                                {/each}
                              </select>
                            </div>
                          </div>
                        {/if}
                      </div>
                      
                      <!-- Order Confirmation -->
                      <div class="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                        <div class="flex items-center justify-between mb-3">
                          <div>
                            <h5 class="font-medium text-gray-900 dark:text-white">Order Confirmation</h5>
                            <p class="text-sm text-gray-600 dark:text-gray-400">Send when order is placed</p>
                          </div>
                          <input
                            type="checkbox"
                            bind:checked={automationSettings.orderConfirmation.enabled}
                            class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                          />
                        </div>
                        
                        {#if automationSettings.orderConfirmation.enabled}
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Delay (minutes)</label>
                              <input
                                type="number"
                                bind:value={automationSettings.orderConfirmation.delay}
                                min="0"
                                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />
                            </div>
                            <div>
                              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Template</label>
                              <select
                                bind:value={automationSettings.orderConfirmation.template}
                                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              >
                                {#each emailTemplates.filter(t => t.type === 'transactional') as template}
                                  <option value={template.id}>{template.name}</option>
                                {/each}
                              </select>
                            </div>
                          </div>
                        {/if}
                      </div>
                      
                      <!-- Abandoned Cart -->
                      <div class="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                        <div class="flex items-center justify-between mb-3">
                          <div>
                            <h5 class="font-medium text-gray-900 dark:text-white">Abandoned Cart Recovery</h5>
                            <p class="text-sm text-gray-600 dark:text-gray-400">Send when cart is abandoned</p>
                          </div>
                          <input
                            type="checkbox"
                            bind:checked={automationSettings.abandonedCart.enabled}
                            class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                          />
                        </div>
                        
                        {#if automationSettings.abandonedCart.enabled}
                          <div class="space-y-4">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Initial Delay (minutes)</label>
                                <input
                                  type="number"
                                  bind:value={automationSettings.abandonedCart.delay}
                                  min="0"
                                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                              </div>
                              <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Template</label>
                                <select
                                  bind:value={automationSettings.abandonedCart.template}
                                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                >
                                  {#each emailTemplates.filter(t => t.type === 'marketing') as template}
                                    <option value={template.id}>{template.name}</option>
                                  {/each}
                                </select>
                              </div>
                            </div>
                            
                            <label class="flex items-center">
                              <input
                                type="checkbox"
                                bind:checked={automationSettings.abandonedCart.followUp.enabled}
                                class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                              />
                              <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Enable follow-up emails</span>
                            </label>
                            
                            {#if automationSettings.abandonedCart.followUp.enabled}
                              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
                                <div>
                                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Follow-up Delay (minutes)</label>
                                  <input
                                    type="number"
                                    bind:value={automationSettings.abandonedCart.followUp.delay}
                                    min="0"
                                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                  />
                                </div>
                                <div>
                                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Max Follow-up Emails</label>
                                  <input
                                    type="number"
                                    bind:value={automationSettings.abandonedCart.followUp.maxEmails}
                                    min="1"
                                    max="5"
                                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                  />
                                </div>
                              </div>
                            {/if}
                          </div>
                        {/if}
                      </div>
                    </div>
                  </div>
                  
                  <!-- Admin Notifications -->
                  <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Admin Notifications</h4>
                    
                    <div class="space-y-4">
                      <div class="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                        <div class="flex items-center justify-between mb-3">
                          <div>
                            <h5 class="font-medium text-gray-900 dark:text-white">Low Stock Alerts</h5>
                            <p class="text-sm text-gray-600 dark:text-gray-400">Notify when inventory is low</p>
                          </div>
                          <input
                            type="checkbox"
                            bind:checked={automationSettings.lowStockAlert.enabled}
                            class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                          />
                        </div>
                        
                        {#if automationSettings.lowStockAlert.enabled}
                          <div class="space-y-3">
                            <div>
                              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Recipients</label>
                              <textarea
                                bind:value={lowStockRecipientsText}
                                on:input={(e) => updateLowStockRecipients(e.target.value)}
                                rows="2"
                                placeholder="admin@example.com, manager@example.com"
                                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                              ></textarea>
                              <p class="text-xs text-gray-500 mt-1">Comma-separated email addresses</p>
                            </div>
                          </div>
                        {/if}
                      </div>
                    </div>
                  </div>
                {/if}
              </form>
            </div>
          {/if}
          
          <!-- DELIVERY SETTINGS -->
          {#if activeSection === 'delivery'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Email Delivery Settings</h3>
                <p class="text-gray-600 dark:text-gray-400">Configure email delivery and performance options</p>
              </div>
              
              <form class="space-y-6">
                <!-- Batch Processing -->
                <div>
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Batch Processing</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Batch Size</label>
                      <input
                        type="number"
                        bind:value={deliverySettings.batchSize}
                        min="1"
                        max="1000"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                      <p class="text-xs text-gray-500 mt-1">Number of emails to send in each batch</p>
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Batch Delay (seconds)</label>
                      <input
                        type="number"
                        bind:value={deliverySettings.batchDelay}
                        min="0"
                        max="300"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                      <p class="text-xs text-gray-500 mt-1">Delay between batches to avoid rate limits</p>
                    </div>
                  </div>
                </div>
                
                <!-- Retry Settings -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Retry Settings</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Max Retries</label>
                      <input
                        type="number"
                        bind:value={deliverySettings.maxRetries}
                        min="0"
                        max="10"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Retry Delay (seconds)</label>
                      <input
                        type="number"
                        bind:value={deliverySettings.retryDelay}
                        min="60"
                        max="3600"
                        class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
                
                <!-- Email Features -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Email Features</h4>
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Track Opens</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Track when emails are opened</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliverySettings.trackOpens}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Track Clicks</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Track when links are clicked</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliverySettings.trackClicks}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Bounce Handling</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Handle bounced emails automatically</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliverySettings.bounceHandling}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Unsubscribe Handling</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Process unsubscribe requests</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliverySettings.unsubscribeHandling}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
                
                <!-- Suppression List -->
                <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Suppression List</h4>
                  
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Enable Suppression List</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Maintain list of emails that shouldn't receive emails</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliverySettings.enableSuppressionList}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                    
                    <label class="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div>
                        <span class="font-medium text-gray-900 dark:text-white">Respect Unsubscribes</span>
                        <p class="text-sm text-gray-600 dark:text-gray-400">Automatically respect unsubscribe requests</p>
                      </div>
                      <input
                        type="checkbox"
                        bind:checked={deliverySettings.respectUnsubscribes}
                        class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                    </label>
                  </div>
                </div>
              </form>
            </div>
          {/if}
          
          <!-- ANALYTICS & LOGS -->
          {#if activeSection === 'analytics'}
            <div class="p-6">
              <div class="mb-6">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Email Analytics & Performance</h3>
                <p class="text-gray-600 dark:text-gray-400">View email performance metrics and delivery statistics</p>
              </div>
              
              <!-- Performance Metrics -->
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {#each [
                  { title: 'Delivery Rate', value: formatPercentage(emailStats.deliveryRate), color: 'text-green-600', icon: '✅' },
                  { title: 'Open Rate', value: formatPercentage(emailStats.openRate), color: 'text-blue-600', icon: '👁️' },
                  { title: 'Click Rate', value: formatPercentage(emailStats.clickRate), color: 'text-purple-600', icon: '🖱️' },
                  { title: 'Bounce Rate', value: formatPercentage(emailStats.bounceRate), color: 'text-red-600', icon: '⚠️' }
                ] as metric}
                  <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <div class="flex items-center justify-between">
                      <div>
                        <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{metric.title}</p>
                        <p class="text-2xl font-bold {metric.color} mt-1">{metric.value}</p>
                      </div>
                      <span class="text-2xl">{metric.icon}</span>
                    </div>
                  </div>
                {/each}
              </div>
              
              <!-- Recent Email Activity -->
              <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-6">
                <h4 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Recent Email Activity</h4>
                
                <div class="space-y-3">
                  {#each [
                    { type: 'sent', template: 'Order Confirmation', recipient: 'customer@example.com', time: '2 minutes ago', status: 'delivered' },
                    { type: 'sent', template: 'Welcome Email', recipient: 'newuser@example.com', time: '5 minutes ago', status: 'opened' },
                    { type: 'sent', template: 'Password Reset', recipient: 'user@example.com', time: '12 minutes ago', status: 'clicked' },
                    { type: 'sent', template: 'Abandoned Cart', recipient: 'shopper@example.com', time: '1 hour ago', status: 'bounced' },
                    { type: 'sent', template: 'Newsletter', recipient: 'subscriber@example.com', time: '2 hours ago', status: 'delivered' }
                  ] as activity}
                    <div class="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-600">
                      <div class="flex items-center space-x-3">
                        <div class="w-2 h-2 rounded-full {
                          activity.status === 'delivered' ? 'bg-green-500' :
                          activity.status === 'opened' ? 'bg-blue-500' :
                          activity.status === 'clicked' ? 'bg-purple-500' :
                          activity.status === 'bounced' ? 'bg-red-500' : 'bg-gray-500'
                        }"></div>
                        <div>
                          <p class="font-medium text-gray-900 dark:text-white">{activity.template}</p>
                          <p class="text-sm text-gray-600 dark:text-gray-400">to {activity.recipient}</p>
                        </div>
                      </div>
                      <div class="text-right">
                        <p class="text-sm font-medium text-gray-900 dark:text-white capitalize">{activity.status}</p>
                        <p class="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  {/each}
                </div>
              </div>
              
              <!-- Actions -->
              <div class="flex space-x-4">
                <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  View Detailed Analytics
                </button>
                <button class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  Download Email Logs
                </button>
                <button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Export Performance Report
                </button>
              </div>
            </div>
          {/if}
        {/if}
      </div>
    </div>
  </div>
</div>

<!-- TEMPLATE MODAL -->
{#if showTemplateModal && selectedTemplate}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
            {selectedTemplate.name ? 'Edit' : 'Add'} Email Template
          </h3>
          <button 
            on:click={closeTemplateModal}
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
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Template Name</label>
              <input
                type="text"
                bind:value={selectedTemplate.name}
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
              <select
                bind:value={selectedTemplate.type}
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="transactional">Transactional</option>
                <option value="marketing">Marketing</option>
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject Line</label>
            <input
              type="text"
              bind:value={selectedTemplate.subject}
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              required
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Content</label>
            <textarea
              bind:value={selectedTemplate.content}
              rows="12"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none font-mono text-sm"
              placeholder="Enter your email HTML content here..."
            ></textarea>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Available Variables</label>
            <div class="flex flex-wrap gap-2">
              {#each ['customer_name', 'order_number', 'order_date', 'order_total', 'tracking_number', 'reset_link'] as variable}
                <button
                  type="button"
                  on:click={() => {
                    selectedTemplate.content += `{{${variable}}}`
                  }}
                  class="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-sm hover:bg-gray-200 dark:hover:bg-gray-600 font-mono"
                >
                  {`{{${variable}}}`}
                </button>
              {/each}
            </div>
          </div>
          
          <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-600">
            <button 
              type="button"
              on:click={closeTemplateModal}
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="button"
              on:click={saveTemplate}
              class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Save Template
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
{/if}

<!-- TEST EMAIL MODAL -->
{#if showTestEmailModal}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white">Send Test Email</h3>
          <button 
            on:click={closeTestEmailModal}
            class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Template</label>
            <select class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              {#each emailTemplates as template}
                <option value={template.id}>{template.name}</option>
              {/each}
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Recipient Email</label>
            <input
              type="email"
              placeholder="test@example.com"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              required
            />
          </div>
          
          <div class="flex justify-end space-x-4 pt-4 border-t border-gray-200 dark:border-gray-600">
            <button 
              type="button"
              on:click={closeTestEmailModal}
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="button"
              disabled={sendingTestEmail}
              class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              {sendingTestEmail ? 'Sending...' : 'Send Test Email'}
            </button>
          </div>
        </form>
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
