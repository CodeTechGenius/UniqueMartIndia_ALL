<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let isLoading = false
  let mounted = false
  let currentStep = 1
  let selectedFile = null
  let fileData = []
  let mappedData = []
  let importResults = null
  let fieldMappings = {}
  let importSettings = {
    updateExisting: true,
    createCategories: false,
    validateOnly: false,
    batchSize: 100,
    skipErrors: true,
    sendNotifications: true
  }
  
  onMount(() => {
    mounted = true
  })
  
  // Available field mappings
  const availableFields = [
    { key: 'name', label: 'Product Name', required: true, type: 'text' },
    { key: 'sku', label: 'SKU', required: true, type: 'text' },
    { key: 'description', label: 'Description', required: false, type: 'text' },
    { key: 'price', label: 'Price', required: true, type: 'currency' },
    { key: 'comparePrice', label: 'Compare Price', required: false, type: 'currency' },
    { key: 'costPrice', label: 'Cost Price', required: false, type: 'currency' },
    { key: 'quantity', label: 'Quantity', required: true, type: 'number' },
    { key: 'category', label: 'Category', required: false, type: 'text' },
    { key: 'brand', label: 'Brand', required: false, type: 'text' },
    { key: 'weight', label: 'Weight (kg)', required: false, type: 'number' },
    { key: 'dimensions', label: 'Dimensions (LxWxH)', required: false, type: 'text' },
    { key: 'tags', label: 'Tags', required: false, type: 'text' },
    { key: 'status', label: 'Status', required: false, type: 'select' },
    { key: 'featured', label: 'Featured', required: false, type: 'boolean' },
    { key: 'metaTitle', label: 'Meta Title', required: false, type: 'text' },
    { key: 'metaDescription', label: 'Meta Description', required: false, type: 'text' },
    { key: 'images', label: 'Image URLs', required: false, type: 'text' },
    { key: 'lowStockThreshold', label: 'Low Stock Alert', required: false, type: 'number' }
  ]
  
  // Sample import templates
  const templates = [
    {
      id: 'basic',
      name: 'Basic Product Import',
      description: 'Essential product fields for quick import',
      fields: ['name', 'sku', 'price', 'quantity', 'category'],
      sampleData: [
        ['Product Name', 'SKU', 'Price', 'Quantity', 'Category'],
        ['Custom Galaxy T-Shirt', 'CGT-001', '699', '150', 'Clothing'],
        ['Smart Fitness Watch', 'SFW-002', '2499', '75', 'Electronics'],
        ['Camping LED Lantern', 'CLL-003', '899', '85', 'Sports & Fitness']
      ]
    },
    {
      id: 'detailed',
      name: 'Detailed Product Import',
      description: 'Complete product information with all fields',
      fields: ['name', 'sku', 'description', 'price', 'comparePrice', 'costPrice', 'quantity', 'category', 'brand', 'weight', 'tags', 'status'],
      sampleData: [
        ['Product Name', 'SKU', 'Description', 'Price', 'Compare Price', 'Cost Price', 'Quantity', 'Category', 'Brand', 'Weight', 'Tags', 'Status'],
        ['Custom Galaxy T-Shirt', 'CGT-001', 'Premium cotton t-shirt with galaxy print', '699', '999', '350', '150', 'Clothing', 'Unique Mart', '0.2', 'tshirt,galaxy,cotton', 'active'],
        ['Smart Fitness Watch', 'SFW-002', 'Advanced fitness tracking watch', '2499', '2999', '1200', '75', 'Electronics', 'TechBrand', '0.15', 'watch,fitness,smart', 'active']
      ]
    },
    {
      id: 'inventory',
      name: 'Inventory Update',
      description: 'Update existing product quantities and prices',
      fields: ['sku', 'quantity', 'price', 'lowStockThreshold'],
      sampleData: [
        ['SKU', 'Quantity', 'Price', 'Low Stock Alert'],
        ['CGT-001', '200', '699', '10'],
        ['SFW-002', '50', '2399', '5'],
        ['CLL-003', '120', '849', '15']
      ]
    }
  ]
  
  // Sample validation errors
  const validationErrors = [
    { row: 2, field: 'price', value: 'invalid', message: 'Price must be a valid number' },
    { row: 3, field: 'sku', value: 'CGT-001', message: 'SKU already exists in database' },
    { row: 5, field: 'quantity', value: '-10', message: 'Quantity cannot be negative' }
  ]
  
  // Sample import results
  const sampleResults = {
    total: 150,
    successful: 142,
    failed: 8,
    updated: 67,
    created: 75,
    skipped: 8,
    processingTime: '2.3 seconds',
    errors: [
      { row: 12, sku: 'INVALID-SKU', error: 'Invalid SKU format' },
      { row: 25, sku: 'DUP-001', error: 'Duplicate SKU in file' },
      { row: 38, sku: 'MISSING-PRICE', error: 'Price field is required' }
    ],
    warnings: [
      { row: 5, sku: 'LOW-STOCK', message: 'Quantity below recommended threshold' },
      { row: 18, sku: 'NO-CATEGORY', message: 'Category not found, using default' }
    ]
  }
  
  $: isMobile = innerWidth < 768
  $: csvHeaders = fileData.length > 0 ? fileData[0] : []
  $: csvRows = fileData.length > 1 ? fileData.slice(1) : []
  $: requiredFields = availableFields.filter(field => field.required)
  $: mappingComplete = requiredFields.every(field => fieldMappings[field.key])
  
  function handleFileSelect(event) {
    const file = event.target.files && event.target.files[0]
    if (file) {
      selectedFile = file
      parseFile(file)
    }
  }
  
  function handleDrop(event) {
    event.preventDefault()
    const file = event.dataTransfer.files && event.dataTransfer.files[0]
    if (file) {
      selectedFile = file
      parseFile(file)
    }
  }
  
  function handleDragOver(event) {
    event.preventDefault()
  }
  
  function parseFile(file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target.result
      const rows = text.split('\n').map(row => {
        // Simple CSV parsing - in production, use a proper CSV parser
        return row.split(',').map(cell => cell.trim().replace(/"/g, ''))
      }).filter(row => row.some(cell => cell.length > 0))
      
      fileData = rows
      if (rows.length > 0) {
        currentStep = 2
        initializeFieldMappings()
      }
    }
    reader.readAsText(file)
  }
  
  function initializeFieldMappings() {
    // Auto-detect common field mappings
    const headers = fileData[0].map(h => h.toLowerCase())
    
    const commonMappings = {
      'product name': 'name',
      'name': 'name',
      'title': 'name',
      'sku': 'sku',
      'product code': 'sku',
      'code': 'sku',
      'description': 'description',
      'desc': 'description',
      'price': 'price',
      'selling price': 'price',
      'cost': 'costPrice',
      'cost price': 'costPrice',
      'quantity': 'quantity',
      'qty': 'quantity',
      'stock': 'quantity',
      'category': 'category',
      'brand': 'brand',
      'weight': 'weight',
      'tags': 'tags',
      'status': 'status'
    }
    
    headers.forEach((header, index) => {
      const mappedField = commonMappings[header]
      if (mappedField) {
        fieldMappings[mappedField] = index
      }
    })
    
    // Force trigger reactivity
    fieldMappings = { ...fieldMappings }
  }
  
  function downloadTemplate(templateId) {
    const template = templates.find(t => t.id === templateId)
    if (!template) return
    
    const csvContent = template.sampleData.map(row => row.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    
    const a = document.createElement('a')
    a.href = url
    a.download = `${template.name.toLowerCase().replace(/\s+/g, '_')}_template.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    
    window.URL.revokeObjectURL(url)
  }
  
  function validateData() {
    isLoading = true
    
    // Simulate validation
    setTimeout(() => {
      processedData()
      currentStep = 3
      isLoading = false
    }, 2000)
  }
  
  function processedData() {
    mappedData = csvRows.map((row, index) => {
      const mappedRow = { _rowIndex: index + 2 } // +2 for header and 0-based index
      
      Object.entries(fieldMappings).forEach(([field, columnIndex]) => {
        if (columnIndex !== null && columnIndex !== undefined) {
          mappedRow[field] = row[columnIndex] || ''
        }
      })
      
      return mappedRow
    })
  }
  
  function startImport() {
    isLoading = true
    
    // Simulate import process
    setTimeout(() => {
      importResults = { ...sampleResults }
      currentStep = 4
      isLoading = false
    }, 3000)
  }
  
  function resetImport() {
    currentStep = 1
    selectedFile = null
    fileData = []
    mappedData = []
    importResults = null
    fieldMappings = {}
    
    // Reset file input
    const fileInput = document.querySelector('input[type="file"]')
    if (fileInput) fileInput.value = ''
  }
  
  function goToStep(step) {
    if (step <= currentStep || (step === 2 && fileData.length > 0)) {
      currentStep = step
    }
  }
  
  function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }
  
  function formatNumber(num) {
    return new Intl.NumberFormat('en-IN').format(num)
  }
  
  function getFieldTypeIcon(type) {
    switch (type) {
      case 'text': return '📝'
      case 'number': return '🔢'
      case 'currency': return '💰'
      case 'boolean': return '☑️'
      case 'select': return '📋'
      default: return '📄'
    }
  }
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Import Inventory - Unique Mart India Admin</title>
</svelte:head>

<div class="space-y-6">
  
  <!-- PAGE HEADER -->
  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <div class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
        <a href="/admin" class="hover:text-purple-600">Dashboard</a>
        <span>→</span>
        <a href="/admin/inventory" class="hover:text-purple-600">Inventory</a>
        <span>→</span>
        <span class="text-gray-900 dark:text-white font-medium">Import</span>
      </div>
      <h1 class="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
        <span class="mr-3 text-3xl">📥</span>
        Import Inventory
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        Upload and import your product data from CSV or Excel files
      </p>
    </div>
    
    <div class="flex gap-3">
      {#if currentStep > 1}
        <button 
          on:click={resetImport}
          class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
        >
          <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Start Over
        </button>
      {/if}
    </div>
  </div>
  
  <!-- PROGRESS STEPS -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Import Progress</h2>
      <span class="text-sm text-gray-600 dark:text-gray-400">Step {currentStep} of 4</span>
    </div>
    
    <div class="flex items-center space-x-4">
      {#each [
        { step: 1, title: 'Upload File', icon: '📁' },
        { step: 2, title: 'Map Fields', icon: '🔗' },
        { step: 3, title: 'Validate Data', icon: '✅' },
        { step: 4, title: 'Import Results', icon: '📊' }
      ] as stepInfo, i}
        <div class="flex items-center">
          <button 
            on:click={() => goToStep(stepInfo.step)}
            class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors {
              stepInfo.step === currentStep 
                ? 'bg-purple-600 text-white' 
                : stepInfo.step < currentStep 
                  ? 'bg-green-600 text-white hover:bg-green-700' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
            }"
            disabled={stepInfo.step > currentStep && !(stepInfo.step === 2 && fileData.length > 0)}
          >
            <span class="text-lg">{stepInfo.icon}</span>
          </button>
          <div class="ml-3 {isMobile ? 'hidden' : 'block'}">
            <p class="text-sm font-medium text-gray-900 dark:text-white">{stepInfo.title}</p>
          </div>
          {#if i < 3}
            <div class="flex-1 mx-4 h-0.5 {stepInfo.step < currentStep ? 'bg-green-600' : 'bg-gray-300 dark:bg-gray-600'}"></div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
  
  <!-- STEP CONTENT -->
  <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
    
    <!-- STEP 1: UPLOAD FILE -->
    {#if currentStep === 1}
      <div class="p-6">
        <div class="text-center mb-8">
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Upload Your File</h3>
          <p class="text-gray-600 dark:text-gray-400">Choose a CSV or Excel file containing your product data</p>
        </div>
        
        <!-- File Upload Area -->
        <div 
          class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-12 text-center hover:border-purple-500 dark:hover:border-purple-400 transition-colors"
          on:drop={handleDrop}
          on:dragover={handleDragOver}
        >
          <div class="mb-4">
            <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Drop your file here</p>
            <p class="text-gray-600 dark:text-gray-400">or click to browse</p>
          </div>
          
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            on:change={handleFileSelect}
            class="hidden"
            id="fileInput"
          />
          <label 
            for="fileInput" 
            class="cursor-pointer inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Choose File
          </label>
          
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Supported formats: CSV, Excel (.xlsx, .xls) • Max size: 10MB
          </p>
        </div>
        
        <!-- File Info -->
        {#if selectedFile}
          <div class="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="flex-1">
                <p class="font-semibold text-green-800 dark:text-green-300">{selectedFile.name}</p>
                <p class="text-sm text-green-600 dark:text-green-400">
                  {formatFileSize(selectedFile.size)} • {fileData.length - 1} products • {csvHeaders.length} columns
                </p>
              </div>
            </div>
          </div>
        {/if}
        
        <!-- Templates -->
        <div class="mt-8">
          <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Download Templates</h4>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            {#each templates as template}
              <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div class="flex items-start justify-between mb-3">
                  <div>
                    <h5 class="font-semibold text-gray-900 dark:text-white">{template.name}</h5>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">{template.description}</p>
                  </div>
                </div>
                <div class="mb-3">
                  <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">Fields: {template.fields.length}</div>
                  <div class="flex flex-wrap gap-1">
                    {#each template.fields.slice(0, 3) as field}
                      <span class="inline-flex px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                        {field}
                      </span>
                    {/each}
                    {#if template.fields.length > 3}
                      <span class="text-xs text-gray-500">+{template.fields.length - 3} more</span>
                    {/if}
                  </div>
                </div>
                <button 
                  on:click={() => downloadTemplate(template.id)}
                  class="w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Download CSV
                </button>
              </div>
            {/each}
          </div>
        </div>
      </div>
    {/if}
    
    <!-- STEP 2: MAP FIELDS -->
    {#if currentStep === 2}
      <div class="p-6">
        <div class="text-center mb-8">
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Map Your Fields</h3>
          <p class="text-gray-600 dark:text-gray-400">Match your file columns to our product fields</p>
        </div>
        
        <!-- Field Mapping -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Available Fields -->
          <div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Product Fields</h4>
            <div class="space-y-3 max-h-96 overflow-y-auto">
              {#each availableFields as field}
                <div class="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg {field.required ? 'bg-purple-50 dark:bg-purple-900/20' : 'bg-gray-50 dark:bg-gray-700'}">
                  <span class="text-2xl">{getFieldTypeIcon(field.type)}</span>
                  <div class="flex-1">
                    <div class="flex items-center space-x-2">
                      <span class="font-medium text-gray-900 dark:text-white">{field.label}</span>
                      {#if field.required}
                        <span class="text-xs bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 px-2 py-1 rounded-full">Required</span>
                      {/if}
                    </div>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{field.type}</p>
                  </div>
                  <select 
                    bind:value={fieldMappings[field.key]}
                    class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value={null}>Not Mapped</option>
                    {#each csvHeaders as header, index}
                      <option value={index}>{header}</option>
                    {/each}
                  </select>
                </div>
              {/each}
            </div>
          </div>
          
          <!-- Preview -->
          <div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Preview</h4>
            <div class="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <div class="bg-gray-50 dark:bg-gray-700 p-3 border-b border-gray-200 dark:border-gray-600">
                <p class="text-sm font-medium text-gray-900 dark:text-white">First 3 rows from your file</p>
              </div>
              <div class="p-4 max-h-80 overflow-auto">
                <table class="min-w-full text-sm">
                  <thead>
                    <tr>
                      {#each csvHeaders as header}
                        <th class="text-left p-2 font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600">
                          {header}
                        </th>
                      {/each}
                    </tr>
                  </thead>
                  <tbody>
                    {#each csvRows.slice(0, 3) as row}
                      <tr>
                        {#each row as cell}
                          <td class="p-2 border-b border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300">
                            {cell}
                          </td>
                        {/each}
                      </tr>
                    {/each}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Mapping Status -->
        <div class="mt-8 p-4 {mappingComplete ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'} border rounded-lg">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 rounded-full flex items-center justify-center {mappingComplete ? 'bg-green-600 text-white' : 'bg-yellow-600 text-white'}">
              {#if mappingComplete}
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
              {:else}
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
              {/if}
            </div>
            <div>
              <p class="font-semibold {mappingComplete ? 'text-green-800 dark:text-green-300' : 'text-yellow-800 dark:text-yellow-300'}">
                {mappingComplete ? 'Mapping Complete!' : 'Mapping Required'}
              </p>
              <p class="text-sm {mappingComplete ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}">
                {mappingComplete 
                  ? 'All required fields are mapped. You can proceed to validation.'
                  : `Please map all required fields: ${requiredFields.filter(f => !fieldMappings[f.key]).map(f => f.label).join(', ')}`
                }
              </p>
            </div>
          </div>
        </div>
        
        <!-- Import Settings -->
        <div class="mt-8">
          <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Import Settings</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={importSettings.updateExisting}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Update existing products</span>
              </label>
              
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={importSettings.createCategories}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Create missing categories</span>
              </label>
              
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={importSettings.validateOnly}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Validate only (don't import)</span>
              </label>
            </div>
            
            <div class="space-y-4">
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={importSettings.skipErrors}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Skip rows with errors</span>
              </label>
              
              <label class="flex items-center">
                <input
                  type="checkbox"
                  bind:checked={importSettings.sendNotifications}
                  class="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                />
                <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Send completion notifications</span>
              </label>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Batch Size
                </label>
                <select 
                  bind:value={importSettings.batchSize}
                  class="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value={50}>50 products per batch</option>
                  <option value={100}>100 products per batch</option>
                  <option value={200}>200 products per batch</option>
                  <option value={500}>500 products per batch</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Next Button -->
        <div class="flex justify-end mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
          <button 
            on:click={validateData}
            disabled={!mappingComplete || isLoading}
            class="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Validating...' : 'Validate Data'}
          </button>
        </div>
      </div>
    {/if}
    
    <!-- STEP 3: VALIDATE DATA -->
    {#if currentStep === 3}
      <div class="p-6">
        <div class="text-center mb-8">
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Data Validation</h3>
          <p class="text-gray-600 dark:text-gray-400">Review your data before importing</p>
        </div>
        
        <!-- Validation Summary -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                <span class="text-lg">📊</span>
              </div>
              <div>
                <p class="text-2xl font-bold text-blue-600 dark:text-blue-400">{formatNumber(mappedData.length)}</p>
                <p class="text-sm text-blue-800 dark:text-blue-300">Total Records</p>
              </div>
            </div>
          </div>
          
          <div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center">
                <span class="text-lg">✅</span>
              </div>
              <div>
                <p class="text-2xl font-bold text-green-600 dark:text-green-400">{formatNumber(mappedData.length - validationErrors.length)}</p>
                <p class="text-sm text-green-800 dark:text-green-300">Valid Records</p>
              </div>
            </div>
          </div>
          
          <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center">
                <span class="text-lg">❌</span>
              </div>
              <div>
                <p class="text-2xl font-bold text-red-600 dark:text-red-400">{formatNumber(validationErrors.length)}</p>
                <p class="text-sm text-red-800 dark:text-red-300">Errors Found</p>
              </div>
            </div>
          </div>
          
          <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 bg-yellow-600 text-white rounded-full flex items-center justify-center">
                <span class="text-lg">⚠️</span>
              </div>
              <div>
                <p class="text-2xl font-bold text-yellow-600 dark:text-yellow-400">5</p>
                <p class="text-sm text-yellow-800 dark:text-yellow-300">Warnings</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Validation Errors -->
        {#if validationErrors.length > 0}
          <div class="mb-8">
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Validation Errors</h4>
            <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg overflow-hidden">
              <div class="overflow-x-auto">
                <table class="min-w-full">
                  <thead class="bg-red-100 dark:bg-red-900/40">
                    <tr>
                      <th class="px-4 py-3 text-left text-sm font-medium text-red-800 dark:text-red-300">Row</th>
                      <th class="px-4 py-3 text-left text-sm font-medium text-red-800 dark:text-red-300">Field</th>
                      <th class="px-4 py-3 text-left text-sm font-medium text-red-800 dark:text-red-300">Value</th>
                      <th class="px-4 py-3 text-left text-sm font-medium text-red-800 dark:text-red-300">Error</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-red-200 dark:divide-red-800">
                    {#each validationErrors as error}
                      <tr>
                        <td class="px-4 py-3 text-sm text-red-800 dark:text-red-300">{error.row}</td>
                        <td class="px-4 py-3 text-sm text-red-800 dark:text-red-300">{error.field}</td>
                        <td class="px-4 py-3 text-sm text-red-800 dark:text-red-300">{error.value}</td>
                        <td class="px-4 py-3 text-sm text-red-800 dark:text-red-300">{error.message}</td>
                      </tr>
                    {/each}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        {/if}
        
        <!-- Data Preview -->
        <div class="mb-8">
          <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Preview</h4>
          <div class="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <div class="overflow-x-auto max-h-96">
              <table class="min-w-full">
                <thead class="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th class="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">Row</th>
                    {#each Object.keys(fieldMappings).filter(key => fieldMappings[key] !== null) as field}
                      <th class="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">
                        {availableFields.find(f => f.key === field)?.label || field}
                      </th>
                    {/each}
                  </tr>
                </thead>
                <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {#each mappedData.slice(0, 10) as row}
                    <tr class="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{row._rowIndex}</td>
                      {#each Object.keys(fieldMappings).filter(key => fieldMappings[key] !== null) as field}
                        <td class="px-4 py-3 text-sm text-gray-900 dark:text-white">
                          {row[field] || ''}
                        </td>
                      {/each}
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <!-- Action Buttons -->
        <div class="flex justify-between pt-6 border-t border-gray-200 dark:border-gray-600">
          <button 
            on:click={() => currentStep = 2}
            class="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Back to Mapping
          </button>
          
          <div class="space-x-4">
            {#if validationErrors.length > 0}
              <button 
                class="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Download Error Report
              </button>
            {/if}
            
            <button 
              on:click={startImport}
              disabled={isLoading}
              class="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : importSettings.validateOnly ? 'Validation Complete' : 'Start Import'}
            </button>
          </div>
        </div>
      </div>
    {/if}
    
    <!-- STEP 4: IMPORT RESULTS -->
    {#if currentStep === 4 && importResults}
      <div class="p-6">
        <div class="text-center mb-8">
          <div class="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Import Complete!</h3>
          <p class="text-gray-600 dark:text-gray-400">Your product data has been successfully processed</p>
        </div>
        
        <!-- Import Statistics -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {#each [
            { title: 'Total Processed', value: importResults.total, color: 'blue', icon: '📊' },
            { title: 'Successful', value: importResults.successful, color: 'green', icon: '✅' },
            { title: 'Failed', value: importResults.failed, color: 'red', icon: '❌' },
            { title: 'Processing Time', value: importResults.processingTime, color: 'purple', icon: '⏱️' }
          ] as stat}
            <div class="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-{stat.color === 'blue' ? 'blue-600' : stat.color === 'green' ? 'green-600' : stat.color === 'red' ? 'red-600' : 'purple-600'} text-white rounded-full flex items-center justify-center">
                  <span class="text-lg">{stat.icon}</span>
                </div>
                <div>
                  <p class="text-2xl font-bold text-{stat.color === 'blue' ? 'blue-600 dark:text-blue-400' : stat.color === 'green' ? 'green-600 dark:text-green-400' : stat.color === 'red' ? 'red-600 dark:text-red-400' : 'purple-600 dark:text-purple-400'}">
                    {typeof stat.value === 'number' ? formatNumber(stat.value) : stat.value}
                  </p>
                  <p class="text-sm text-gray-800 dark:text-gray-300">{stat.title}</p>
                </div>
              </div>
            </div>
          {/each}
        </div>
        
        <!-- Detailed Results -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Summary</h4>
            <div class="space-y-3">
              <div class="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span class="text-green-800 dark:text-green-300">Products Created</span>
                <span class="font-semibold text-green-600 dark:text-green-400">{formatNumber(importResults.created)}</span>
              </div>
              <div class="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <span class="text-blue-800 dark:text-blue-300">Products Updated</span>
                <span class="font-semibold text-blue-600 dark:text-blue-400">{formatNumber(importResults.updated)}</span>
              </div>
              <div class="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span class="text-gray-800 dark:text-gray-300">Products Skipped</span>
                <span class="font-semibold text-gray-600 dark:text-gray-400">{formatNumber(importResults.skipped)}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h4>
            <div class="space-y-3">
              <button class="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-left">
                <div class="flex items-center space-x-3">
                  <span class="text-lg">📦</span>
                  <div>
                    <p class="font-medium">View Imported Products</p>
                    <p class="text-sm text-purple-200">See all {formatNumber(importResults.successful)} imported products</p>
                  </div>
                </div>
              </button>
              
              <button class="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-left">
                <div class="flex items-center space-x-3">
                  <span class="text-lg">📊</span>
                  <div>
                    <p class="font-medium">View Analytics</p>
                    <p class="text-sm text-blue-200">Check inventory analytics and insights</p>
                  </div>
                </div>
              </button>
              
              <button class="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-left">
                <div class="flex items-center space-x-3">
                  <span class="text-lg">📝</span>
                  <div>
                    <p class="font-medium">Download Report</p>
                    <p class="text-sm text-green-200">Get detailed import report</p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
        
        <!-- Errors and Warnings -->
        {#if importResults.errors.length > 0 || importResults.warnings.length > 0}
          <div class="space-y-6">
            {#if importResults.errors.length > 0}
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Errors ({importResults.errors.length})</h4>
                <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg overflow-hidden">
                  <div class="max-h-48 overflow-y-auto">
                    <table class="min-w-full">
                      <thead class="bg-red-100 dark:bg-red-900/40">
                        <tr>
                          <th class="px-4 py-3 text-left text-sm font-medium text-red-800 dark:text-red-300">Row</th>
                          <th class="px-4 py-3 text-left text-sm font-medium text-red-800 dark:text-red-300">SKU</th>
                          <th class="px-4 py-3 text-left text-sm font-medium text-red-800 dark:text-red-300">Error</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-red-200 dark:divide-red-800">
                        {#each importResults.errors as error}
                          <tr>
                            <td class="px-4 py-3 text-sm text-red-800 dark:text-red-300">{error.row}</td>
                            <td class="px-4 py-3 text-sm text-red-800 dark:text-red-300">{error.sku}</td>
                            <td class="px-4 py-3 text-sm text-red-800 dark:text-red-300">{error.error}</td>
                          </tr>
                        {/each}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            {/if}
            
            {#if importResults.warnings.length > 0}
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Warnings ({importResults.warnings.length})</h4>
                <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg overflow-hidden">
                  <div class="max-h-48 overflow-y-auto">
                    <table class="min-w-full">
                      <thead class="bg-yellow-100 dark:bg-yellow-900/40">
                        <tr>
                          <th class="px-4 py-3 text-left text-sm font-medium text-yellow-800 dark:text-yellow-300">Row</th>
                          <th class="px-4 py-3 text-left text-sm font-medium text-yellow-800 dark:text-yellow-300">SKU</th>
                          <th class="px-4 py-3 text-left text-sm font-medium text-yellow-800 dark:text-yellow-300">Warning</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-yellow-200 dark:divide-yellow-800">
                        {#each importResults.warnings as warning}
                          <tr>
                            <td class="px-4 py-3 text-sm text-yellow-800 dark:text-yellow-300">{warning.row}</td>
                            <td class="px-4 py-3 text-sm text-yellow-800 dark:text-yellow-300">{warning.sku}</td>
                            <td class="px-4 py-3 text-sm text-yellow-800 dark:text-yellow-300">{warning.message}</td>
                          </tr>
                        {/each}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            {/if}
          </div>
        {/if}
        
        <!-- Final Actions -->
        <div class="flex justify-center space-x-4 pt-8 border-t border-gray-200 dark:border-gray-600">
          <button 
            on:click={resetImport}
            class="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Import Another File
          </button>
          
          <a 
            href="/admin/inventory"
            class="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors inline-flex items-center"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
            View Inventory
          </a>
        </div>
      </div>
    {/if}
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
