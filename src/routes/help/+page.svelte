<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let searchQuery = ''
  let selectedCategory = 'all'
  let expandedFAQ = null
  
  // FAQ Categories
  const faqCategories = [
    { id: 'all', name: 'All Topics', icon: '💡', count: 24 },
    { id: 'orders', name: 'Orders & Shipping', icon: '📦', count: 8 },
    { id: 'account', name: 'Account & Login', icon: '👤', count: 5 },
    { id: 'customization', name: 'Custom Products', icon: '🎨', count: 6 },
    { id: 'payment', name: 'Payment & Billing', icon: '💳', count: 4 },
    { id: 'returns', name: 'Returns & Refunds', icon: '↩️', count: 3 }
  ]
  
  // FAQ Items
  const faqItems = [
    {
      id: 1,
      category: 'orders',
      question: 'How long does shipping take?',
      answer: 'We offer multiple shipping options:\n\n• Standard Delivery: 3-5 business days\n• Express Delivery: 1-2 business days\n• Same Day Delivery: Available in Mumbai, Delhi, Bangalore\n\nCustom products may take an additional 1-2 days for processing.',
      popular: true
    },
    {
      id: 2,
      category: 'orders',
      question: 'Can I track my order?',
      answer: 'Yes! Once your order ships, you\'ll receive a tracking number via email and SMS. You can also track your order by:\n\n• Logging into your account and visiting "My Orders"\n• Using our order tracking page with your order number\n• Clicking the tracking link in your shipping confirmation email',
      popular: true
    },
    {
      id: 3,
      category: 'customization',
      question: 'What file formats do you accept for custom designs?',
      answer: 'We accept the following file formats for custom uploads:\n\n• PNG (recommended for designs with transparency)\n• JPG/JPEG (high quality, 300 DPI preferred)\n• PDF (vector files)\n• SVG (vector graphics)\n\nFile size limit: 5MB\nRecommended resolution: 300 DPI for best print quality',
      popular: true
    },
    {
      id: 4,
      category: 'customization',
      question: 'Can I see a preview before my custom product is printed?',
      answer: 'Absolutely! Our design studio shows you a real-time preview of your custom product. You can:\n\n• Preview your design on the selected product\n• Adjust size, position, and colors\n• Download a proof for approval\n• Make unlimited changes before placing your order',
      popular: false
    },
    {
      id: 5,
      category: 'returns',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for most items:\n\n• Items must be unused and in original condition\n• Custom/personalized products cannot be returned unless defective\n• Return shipping is free for defective items\n• Refunds processed within 5-7 business days\n\nTo initiate a return, contact our support team or use your account dashboard.',
      popular: true
    },
    {
      id: 6,
      category: 'payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major payment methods:\n\n• Credit/Debit Cards (Visa, Mastercard, Rupay)\n• UPI (PhonePe, GooglePay, Paytm)\n• Net Banking\n• Wallets (Paytm, PhonePe, Amazon Pay)\n• Cash on Delivery (available in select cities)\n• EMI options available for orders above ₹5,000',
      popular: false
    },
    {
      id: 7,
      category: 'account',
      question: 'How do I reset my password?',
      answer: 'To reset your password:\n\n1. Go to the login page\n2. Click "Forgot Password"\n3. Enter your registered email address\n4. Check your email for reset instructions\n5. Follow the link to create a new password\n\nIf you don\'t receive the email, check your spam folder or contact support.',
      popular: false
    },
    {
      id: 8,
      category: 'orders',
      question: 'Can I modify or cancel my order?',
      answer: 'Order modifications depend on the status:\n\n• Before processing: Full modification/cancellation allowed\n• During processing: Limited modifications possible\n• After shipping: No modifications, but you can return after delivery\n\nFor custom products, changes are only possible before production begins. Contact us immediately if you need changes.',
      popular: true
    },
    {
      id: 9,
      category: 'customization',
      question: 'Do you offer bulk discounts for custom orders?',
      answer: 'Yes! We offer attractive bulk pricing:\n\n• 10-24 items: 10% discount\n• 25-49 items: 15% discount\n• 50-99 items: 20% discount\n• 100+ items: 25% discount\n\nBulk orders may take 5-7 business days for processing. Contact our bulk order team for custom quotes.',
      popular: false
    },
    {
      id: 10,
      category: 'account',
      question: 'How do I update my shipping address?',
      answer: 'You can update your shipping address:\n\n• In your account settings under "Addresses"\n• During checkout before payment\n• By contacting support (if order not yet shipped)\n\nWe recommend keeping multiple addresses saved for faster checkout.',
      popular: false
    }
  ]
  
  // Contact options
  const contactOptions = [
    {
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      availability: 'Available 9 AM - 9 PM IST',
      icon: '💬',
      action: 'Start Chat',
      color: 'from-blue-500 to-cyan-500',
      href: '#chat'
    },
    {
      title: 'Email Support',
      description: 'Send us a detailed message',
      availability: 'Response within 24 hours',
      icon: '📧',
      action: 'Send Email',
      color: 'from-purple-500 to-pink-500',
      href: 'mailto:support@uniquemart.in'
    },
    {
      title: 'Phone Support',
      description: 'Speak directly with our team',
      availability: 'Mon-Sat, 9 AM - 6 PM IST',
      icon: '📞',
      action: 'Call Now',
      color: 'from-green-500 to-teal-500',
      href: 'tel:+918888999000'
    },
    {
      title: 'WhatsApp',
      description: 'Quick support via WhatsApp',
      availability: 'Available 24/7',
      icon: '💚',
      action: 'Message Us',
      color: 'from-green-600 to-green-400',
      href: 'https://wa.me/918888999000'
    }
  ]
  
  // Help topics/guides
  const helpTopics = [
    {
      title: 'Getting Started',
      description: 'New to Unique Mart? Learn the basics',
      icon: '🚀',
      articles: 5,
      href: '/help/getting-started'
    },
    {
      title: 'Design Studio Guide',
      description: 'Master our customization tools',
      icon: '🎨',
      articles: 8,
      href: '/help/design-studio'
    },
    {
      title: 'Order Management',
      description: 'Track, modify, and manage orders',
      icon: '📦',
      articles: 6,
      href: '/help/orders'
    },
    {
      title: 'Account Settings',
      description: 'Manage your profile and preferences',
      icon: '⚙️',
      articles: 4,
      href: '/help/account'
    },
    {
      title: 'Troubleshooting',
      description: 'Common issues and solutions',
      icon: '🔧',
      articles: 7,
      href: '/help/troubleshooting'
    },
    {
      title: 'Product Care',
      description: 'Keep your products looking great',
      icon: '✨',
      articles: 3,
      href: '/help/care'
    }
  ]
  
  $: isMobile = innerWidth < 768
  
  // Filter FAQs
  $: filteredFAQs = faqItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    const matchesSearch = searchQuery === '' || 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })
  
  $: popularFAQs = faqItems.filter(item => item.popular)
  
  function toggleFAQ(faqId) {
    expandedFAQ = expandedFAQ === faqId ? null : faqId
  }
  
  function formatAnswer(answer) {
    return answer.replace(/\n/g, '<br>')
  }
  
  onMount(() => {
    // Initialize help page
  })
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Help & Support - Unique Mart India</title>
  <meta name="description" content="Get help with your Unique Mart India account, orders, custom products, and more. Find answers to common questions or contact our support team." />
  <meta name="keywords" content="help, support, FAQ, customer service, contact, unique mart" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
  
  <!-- HERO SECTION -->
  <section class="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-16 overflow-hidden">
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
      <div class="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
    </div>
    
    <div class="relative z-10 max-w-7xl mx-auto px-4">
      <div class="text-center">
        <div class="inline-flex items-center bg-white/20 backdrop-blur px-6 py-3 rounded-full text-lg font-bold mb-6">
          <span class="mr-2 text-2xl">🆘</span>
          <span>Help Center</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-black mb-4">
          How Can We
          <span class="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
            Help You?
          </span>
        </h1>
        <p class="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">
          Find answers to your questions or get in touch with our support team
        </p>
        
        <!-- Search Bar -->
        <div class="max-w-2xl mx-auto relative">
          <input
            type="text"
            placeholder="Search for help articles, FAQs, guides..."
            bind:value={searchQuery}
            class="w-full px-6 py-4 pl-14 bg-white/10 backdrop-blur border border-white/20 rounded-2xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 text-lg"
          />
          <svg class="absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
      </div>
    </div>
  </section>
  
  <!-- QUICK CONTACT OPTIONS -->
  <section class="py-12 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">Need Immediate Help?</h2>
        <p class="text-gray-600 dark:text-gray-400">Choose the best way to reach us</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {#each contactOptions as option, i}
          <a 
            href={option.href}
            class="group bg-gradient-to-br {option.color} rounded-2xl p-6 text-white hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            style="animation-delay: {i * 150}ms"
          >
            <div class="text-4xl mb-4">{option.icon}</div>
            <h3 class="text-xl font-bold mb-2">{option.title}</h3>
            <p class="text-white/90 text-sm mb-3">{option.description}</p>
            <div class="text-xs text-white/80 mb-4">{option.availability}</div>
            <div class="bg-white/20 backdrop-blur text-center py-2 rounded-lg font-semibold group-hover:bg-white/30 transition-colors">
              {option.action}
            </div>
          </a>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- POPULAR FAQs -->
  <section class="py-12 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">Popular Questions</h2>
        <p class="text-gray-600 dark:text-gray-400">Most frequently asked questions by our customers</p>
      </div>
      
      <div class="space-y-6">
        {#each popularFAQs.slice(0, 5) as faq, i}
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden" style="animation-delay: {i * 100}ms">
            <button
              on:click={() => toggleFAQ(faq.id)}
              class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div class="flex items-center space-x-4">
                <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span class="text-white font-bold text-sm">{i + 1}</span>
                </div>
                <h3 class="font-semibold text-gray-900 dark:text-white text-lg">{faq.question}</h3>
              </div>
              <svg 
                class="w-6 h-6 text-gray-500 transform transition-transform {expandedFAQ === faq.id ? 'rotate-180' : ''}" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {#if expandedFAQ === faq.id}
              <div class="px-6 pb-6 border-t border-gray-200 dark:border-gray-700">
                <div class="pt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                  {@html formatAnswer(faq.answer)}
                </div>
              </div>
            {/if}
          </div>
        {/each}
      </div>
      
      <div class="text-center mt-8">
        <a 
          href="#all-faqs" 
          class="inline-flex items-center space-x-2 bg-purple-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-purple-700 transform hover:-translate-y-1 transition-all shadow-lg"
        >
          <span>View All FAQs</span>
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
      </div>
    </div>
  </section>
  
  <!-- HELP TOPICS -->
  <section class="py-12 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">Browse Help Topics</h2>
        <p class="text-gray-600 dark:text-gray-400">Detailed guides and tutorials for all features</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each helpTopics as topic, i}
          <a 
            href={topic.href}
            class="group bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-gray-700"
            style="animation-delay: {i * 120}ms"
          >
            <div class="text-4xl mb-4">{topic.icon}</div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {topic.title}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">{topic.description}</p>
            <div class="flex items-center justify-between">
              <span class="text-sm text-purple-600 dark:text-purple-400 font-medium">{topic.articles} articles</span>
              <svg class="h-5 w-5 text-purple-600 dark:text-purple-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </a>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- ALL FAQs SECTION -->
  <section id="all-faqs" class="py-12 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">All Frequently Asked Questions</h2>
        <p class="text-gray-600 dark:text-gray-400">Find detailed answers to all common questions</p>
      </div>
      
      <!-- Category Filter -->
      <div class="mb-8">
        <div class="flex flex-wrap justify-center gap-3">
          {#each faqCategories as category}
            <button
              on:click={() => selectedCategory = category.id}
              class="flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all {selectedCategory === category.id ? 'bg-purple-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}"
            >
              <span class="text-lg">{category.icon}</span>
              <span>{category.name}</span>
              <span class="bg-white/20 text-xs px-2 py-1 rounded-full">({category.count})</span>
            </button>
          {/each}
        </div>
      </div>
      
      <!-- FAQ List -->
      <div class="space-y-4">
        {#each filteredFAQs as faq, i}
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700" style="animation-delay: {i * 80}ms">
            <button
              on:click={() => toggleFAQ(faq.id)}
              class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div class="flex items-start space-x-4">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm">Q</span>
                  </div>
                </div>
                <div class="flex-1">
                  <h3 class="font-semibold text-gray-900 dark:text-white">{faq.question}</h3>
                  {#if faq.popular}
                    <span class="inline-block mt-1 bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Popular</span>
                  {/if}
                </div>
              </div>
              <svg 
                class="w-5 h-5 text-gray-500 transform transition-transform flex-shrink-0 {expandedFAQ === faq.id ? 'rotate-180' : ''}" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {#if expandedFAQ === faq.id}
              <div class="px-6 pb-6 border-t border-gray-200 dark:border-gray-700">
                <div class="pt-4">
                  <div class="flex items-start space-x-4">
                    <div class="flex-shrink-0">
                      <div class="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                        <span class="text-white text-sm">A</span>
                      </div>
                    </div>
                    <div class="flex-1 text-gray-700 dark:text-gray-300 leading-relaxed">
                      {@html formatAnswer(faq.answer)}
                    </div>
                  </div>
                </div>
                
                <!-- Helpful Rating -->
                <div class="mt-6 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600 dark:text-gray-400">Was this helpful?</span>
                    <div class="flex space-x-2">
                      <button class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title="Yes, helpful">
                        👍
                      </button>
                      <button class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title="No, not helpful">
                        👎
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            {/if}
          </div>
        {/each}
      </div>
      
      {#if filteredFAQs.length === 0}
        <div class="text-center py-16">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">No results found</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-6">Try adjusting your search terms or category filter</p>
          <button 
            on:click={() => { searchQuery = ''; selectedCategory = 'all' }}
            class="bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700"
          >
            Clear Filters
          </button>
        </div>
      {/if}
    </div>
  </section>
  
  <!-- CONTACT SUPPORT CTA -->
  <section class="py-16 bg-gradient-to-r from-purple-700 via-blue-700 to-indigo-800 text-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="space-y-8">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold mb-4">Still Need Help?</h2>
          <p class="text-xl md:text-2xl opacity-90">
            Our support team is here to help you with any questions or issues
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6">
            <div class="text-3xl mb-3">⚡</div>
            <h3 class="font-bold text-lg mb-2">Fast Response</h3>
            <p class="text-sm opacity-90">Average response time under 2 hours</p>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6">
            <div class="text-3xl mb-3">🎯</div>
            <h3 class="font-bold text-lg mb-2">Expert Support</h3>
            <p class="text-sm opacity-90">Product specialists ready to help</p>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-2xl p-6">
            <div class="text-3xl mb-3">🤝</div>
            <h3 class="font-bold text-lg mb-2">Personal Touch</h3>
            <p class="text-sm opacity-90">Friendly, human support experience</p>
          </div>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="mailto:support@uniquemart.in" 
            class="inline-flex items-center space-x-2 bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all shadow-xl"
          >
            <span>Email Support</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
          <a 
            href="tel:+918888999000" 
            class="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-700 transition-all"
          >
            <span>Call Us Now</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </a>
        </div>
        
        <!-- Business Hours -->
        <div class="border-t border-white/20 pt-8">
          <h3 class="text-lg font-bold mb-4">Support Hours</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Phone & Live Chat:</strong><br>
              Monday - Saturday: 9:00 AM - 6:00 PM IST
            </div>
            <div>
              <strong>Email Support:</strong><br>
              24/7 - Response within 24 hours
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>

<style>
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
