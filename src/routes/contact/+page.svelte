<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: 'general',
    message: '',
    priority: 'normal'
  }
  let isSubmitting = false
  let showSuccess = false
  let showMap = true
  
  // Contact methods
  const contactMethods = [
    {
      title: 'Customer Support',
      description: 'Get help with orders, returns, and general inquiries',
      icon: '🎧',
      contacts: [
        { type: 'phone', label: '+91 88889 99000', value: 'tel:+918888999000' },
        { type: 'email', label: 'support@uniquemart.in', value: 'mailto:support@uniquemart.in' },
        { type: 'hours', label: 'Mon-Sat: 9 AM - 6 PM IST', value: '' }
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Sales & Partnerships',
      description: 'Business inquiries, bulk orders, and partnerships',
      icon: '🤝',
      contacts: [
        { type: 'phone', label: '+91 88889 99001', value: 'tel:+918888999001' },
        { type: 'email', label: 'sales@uniquemart.in', value: 'mailto:sales@uniquemart.in' },
        { type: 'hours', label: 'Mon-Fri: 10 AM - 7 PM IST', value: '' }
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Technical Support',
      description: 'Website issues, design studio help, and technical queries',
      icon: '🔧',
      contacts: [
        { type: 'phone', label: '+91 88889 99002', value: 'tel:+918888999002' },
        { type: 'email', label: 'tech@uniquemart.in', value: 'mailto:tech@uniquemart.in' },
        { type: 'hours', label: 'Mon-Fri: 9 AM - 8 PM IST', value: '' }
      ],
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Media & Press',
      description: 'Press inquiries, media kits, and brand information',
      icon: '📰',
      contacts: [
        { type: 'phone', label: '+91 88889 99003', value: 'tel:+918888999003' },
        { type: 'email', label: 'press@uniquemart.in', value: 'mailto:press@uniquemart.in' },
        { type: 'hours', label: 'Mon-Fri: 11 AM - 5 PM IST', value: '' }
      ],
      color: 'from-orange-500 to-red-500'
    }
  ]
  
  // Office locations
  const locations = [
    {
      name: 'Mumbai Headquarters',
      address: '123 Marine Drive, Nariman Point, Mumbai 400001',
      phone: '+91 88889 99000',
      email: 'mumbai@uniquemart.in',
      hours: 'Mon-Sat: 9 AM - 6 PM',
      mapUrl: 'https://goo.gl/maps/xyz',
      isHQ: true
    },
    {
      name: 'Delhi Branch',
      address: '456 Connaught Place, New Delhi 110001',
      phone: '+91 88889 99100',
      email: 'delhi@uniquemart.in',
      hours: 'Mon-Fri: 10 AM - 6 PM',
      mapUrl: 'https://goo.gl/maps/abc',
      isHQ: false
    },
    {
      name: 'Bangalore Office',
      address: '789 MG Road, Bangalore 560001',
      phone: '+91 88889 99200',
      email: 'bangalore@uniquemart.in',
      hours: 'Mon-Fri: 9 AM - 6 PM',
      mapUrl: 'https://goo.gl/maps/def',
      isHQ: false
    }
  ]
  
  // Social media links
  const socialLinks = [
    { name: 'Facebook', icon: '📘', url: 'https://facebook.com/uniquemartindia', color: 'bg-blue-600' },
    { name: 'Instagram', icon: '📷', url: 'https://instagram.com/uniquemartindia', color: 'bg-pink-600' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/uniquemartindia', color: 'bg-sky-500' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/company/uniquemartindia', color: 'bg-blue-700' },
    { name: 'YouTube', icon: '🎥', url: 'https://youtube.com/uniquemartindia', color: 'bg-red-600' },
    { name: 'WhatsApp', icon: '💚', url: 'https://wa.me/918888999000', color: 'bg-green-600' }
  ]
  
  // FAQ quick answers
  const quickAnswers = [
    {
      question: 'What are your business hours?',
      answer: 'Customer support: Mon-Sat 9 AM - 6 PM IST. Orders can be placed 24/7 online.'
    },
    {
      question: 'How long does shipping take?',
      answer: 'Standard: 3-5 days, Express: 1-2 days. Custom products need additional 1-2 days.'
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Currently we ship within India only. International shipping coming soon!'
    },
    {
      question: 'Can I cancel my order?',
      answer: 'Yes, if order hasn\'t been processed yet. Contact us immediately for cancellations.'
    }
  ]
  
  $: isMobile = innerWidth < 768
  
  async function handleSubmit() {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields')
      return
    }
    
    isSubmitting = true
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    isSubmitting = false
    showSuccess = true
    
    // Reset form
    formData = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: 'general',
      message: '',
      priority: 'normal'
    }
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      showSuccess = false
    }, 5000)
  }
  
  onMount(() => {
    // Initialize contact page
  })
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>Contact Us - Unique Mart India</title>
  <meta name="description" content="Get in touch with Unique Mart India. Customer support, sales inquiries, technical help. Multiple ways to reach our team." />
  <meta name="keywords" content="contact, support, customer service, help, phone, email, unique mart india" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
  
  <!-- HERO SECTION -->
  <section class="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-700 text-white py-16 overflow-hidden">
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
      <div class="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      <div class="absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 rounded-full blur-xl animate-bounce" style="animation-delay: 2s"></div>
    </div>
    
    <div class="relative z-10 max-w-7xl mx-auto px-4">
      <div class="text-center">
        <div class="inline-flex items-center bg-white/20 backdrop-blur px-6 py-3 rounded-full text-lg font-bold mb-6">
          <span class="mr-2 text-2xl">📞</span>
          <span>Get in Touch</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-black mb-4">
          We'd Love to
          <span class="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
            Hear From You
          </span>
        </h1>
        <p class="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">
          Have questions? Need support? Want to partner with us? Our team is here to help.
        </p>
        
        <!-- Quick Contact Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
          <div class="bg-white/10 backdrop-blur rounded-xl p-4">
            <div class="text-2xl font-bold"> 2hr</div>
            <div class="text-sm opacity-80">Response Time</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-xl p-4">
            <div class="text-2xl font-bold">24/7</div>
            <div class="text-sm opacity-80">Email Support</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-xl p-4">
            <div class="text-2xl font-bold">99%</div>
            <div class="text-sm opacity-80">Satisfaction</div>
          </div>
          <div class="bg-white/10 backdrop-blur rounded-xl p-4">
            <div class="text-2xl font-bold">5★</div>
            <div class="text-sm opacity-80">Support Rating</div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- CONTACT METHODS -->
  <section class="py-12 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">Choose How to Reach Us</h2>
        <p class="text-gray-600 dark:text-gray-400">Different departments for specific needs</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {#each contactMethods as method, i}
          <div class="bg-gradient-to-br {method.color} rounded-2xl p-6 text-white hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300" style="animation-delay: {i * 150}ms">
            <div class="text-4xl mb-4">{method.icon}</div>
            <h3 class="text-xl font-bold mb-2">{method.title}</h3>
            <p class="text-white/90 text-sm mb-6">{method.description}</p>
            
            <div class="space-y-3">
              {#each method.contacts as contact}
                <div class="flex items-center space-x-3">
                  {#if contact.type === 'phone'}
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  {:else if contact.type === 'email'}
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  {:else}
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  {/if}
                  {#if contact.value}
                    <a href={contact.value} class="text-sm hover:text-yellow-300 transition-colors">{contact.label}</a>
                  {:else}
                    <span class="text-sm">{contact.label}</span>
                  {/if}
                </div>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- CONTACT FORM & QUICK ANSWERS -->
  <section class="py-12 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid lg:grid-cols-2 gap-12">
        
        <!-- CONTACT FORM -->
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Send Us a Message</h2>
            <p class="text-gray-600 dark:text-gray-400">Fill out the form below and we'll get back to you within 24 hours</p>
          </div>
          
          {#if showSuccess}
            <div class="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-green-800 dark:text-green-200">Message Sent Successfully!</h3>
                  <p class="text-sm text-green-600 dark:text-green-300">We'll get back to you within 24 hours.</p>
                </div>
              </div>
            </div>
          {/if}
          
          <form on:submit|preventDefault={handleSubmit} class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name *</label>
                <input
                  type="text"
                  bind:value={formData.name}
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address *</label>
                <input
                  type="email"
                  bind:value={formData.email}
                  required
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                <input
                  type="tel"
                  bind:value={formData.phone}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="+91 98765 43210"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <select
                  bind:value={formData.category}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="general">General Inquiry</option>
                  <option value="support">Customer Support</option>
                  <option value="sales">Sales & Business</option>
                  <option value="technical">Technical Issue</option>
                  <option value="feedback">Feedback</option>
                  <option value="press">Media & Press</option>
                </select>
              </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <input
                  type="text"
                  bind:value={formData.subject}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Brief subject line"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                <select
                  bind:value={formData.priority}
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message *</label>
              <textarea
                bind:value={formData.message}
                required
                rows="6"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Please describe your inquiry in detail..."
              ></textarea>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              class="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center space-x-2"
            >
              {#if isSubmitting}
                <div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Sending...</span>
              {:else}
                <span>Send Message</span>
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              {/if}
            </button>
          </form>
        </div>
        
        <!-- QUICK ANSWERS & INFO -->
        <div class="space-y-8">
          
          <!-- Quick Answers -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Quick Answers</h3>
            <div class="space-y-4">
              {#each quickAnswers as qa}
                <div class="border-l-4 border-purple-500 pl-4">
                  <h4 class="font-semibold text-gray-900 dark:text-white text-sm mb-1">{qa.question}</h4>
                  <p class="text-gray-600 dark:text-gray-400 text-sm">{qa.answer}</p>
                </div>
              {/each}
            </div>
            <div class="mt-6">
              <a href="/help" class="text-purple-600 hover:text-purple-800 font-medium text-sm">View all FAQs →</a>
            </div>
          </div>
          
          <!-- Social Media -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Connect With Us</h3>
            <div class="grid grid-cols-3 gap-4">
              {#each socialLinks as social}
                <a 
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex flex-col items-center p-4 rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-1 {social.color} text-white"
                >
                  <span class="text-2xl mb-2">{social.icon}</span>
                  <span class="text-xs font-medium">{social.name}</span>
                </a>
              {/each}
            </div>
          </div>
          
          <!-- Response Time Info -->
          <div class="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white">
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-lg mb-2">Fast Response Guaranteed</h4>
                <p class="text-white/90 text-sm mb-3">We pride ourselves on quick, helpful responses:</p>
                <ul class="text-sm space-y-1">
                  <li>• Urgent inquiries: Within 2 hours</li>
                  <li>• General support: Within 24 hours</li>
                  <li>• Business inquiries: Within 48 hours</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- OFFICE LOCATIONS -->
  <section class="py-12 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Offices</h2>
        <p class="text-gray-600 dark:text-gray-400">Visit us at any of our locations across India</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {#each locations as location, i}
          <div class="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 hover:shadow-lg transition-shadow" style="animation-delay: {i * 200}ms">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-bold text-gray-900 dark:text-white">{location.name}</h3>
              {#if location.isHQ}
                <span class="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full font-bold">HQ</span>
              {/if}
            </div>
            
            <div class="space-y-3 text-sm">
              <div class="flex items-start space-x-3">
                <svg class="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span class="text-gray-600 dark:text-gray-400">{location.address}</span>
              </div>
              
              <div class="flex items-center space-x-3">
                <svg class="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:{location.phone.replace(/\s/g, '')}" class="text-purple-600 hover:text-purple-800">{location.phone}</a>
              </div>
              
              <div class="flex items-center space-x-3">
                <svg class="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:{location.email}" class="text-purple-600 hover:text-purple-800">{location.email}</a>
              </div>
              
              <div class="flex items-center space-x-3">
                <svg class="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span class="text-gray-600 dark:text-gray-400">{location.hours}</span>
              </div>
            </div>
            
            <div class="mt-6">
              <a 
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-800 font-medium text-sm"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <span>View on Map</span>
              </a>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- MAP SECTION (OPTIONAL) -->
  {#if showMap}
    <section class="py-12 bg-gray-100 dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4">
        <div class="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg">
          <div class="p-6 border-b border-gray-200 dark:border-gray-700">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-xl font-bold text-gray-900 dark:text-white">Find Us on Map</h3>
                <p class="text-gray-600 dark:text-gray-400">Mumbai Headquarters Location</p>
              </div>
              <button 
                on:click={() => showMap = false}
                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          <div class="h-96 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
            <!-- Replace with actual map embed -->
            <div class="text-center">
              <div class="text-4xl mb-4">🗺️</div>
              <p class="text-gray-600 dark:text-gray-400">Interactive map will be displayed here</p>
              <p class="text-sm text-gray-500 dark:text-gray-500 mt-2">123 Marine Drive, Nariman Point, Mumbai</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  {/if}
  
  <!-- FINAL CTA -->
  <section class="py-16 bg-gradient-to-r from-purple-700 via-blue-700 to-indigo-800 text-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="space-y-8">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p class="text-xl md:text-2xl opacity-90">
            Join thousands of happy customers and create something unique today
          </p>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/categories" 
            class="inline-flex items-center space-x-2 bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all shadow-xl"
          >
            <span>Start Shopping</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5a2 2 0 11-4 0 2 2 0 014 0zm-2 5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </a>
          <a 
            href="/customize" 
            class="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-700 transition-all"
          >
            <span>Design Custom Product</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </a>
        </div>
        
        <!-- Emergency Contact -->
        <div class="border-t border-white/20 pt-8">
          <p class="text-lg font-semibold mb-2">Need Urgent Help?</p>
          <a href="tel:+918888999000" class="text-2xl font-bold hover:text-yellow-300 transition-colors">
            📞 +91 88889 99000
          </a>
          <p class="text-sm opacity-80 mt-2">Emergency support available 24/7</p>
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
