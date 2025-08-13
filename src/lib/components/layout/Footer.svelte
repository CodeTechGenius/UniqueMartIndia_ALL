<!-- src/lib/components/layout/Footer.svelte -->
<script>
  import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Heart } from 'lucide-svelte'
  
  const currentYear = new Date().getFullYear()
  
  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Story', href: '/story' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Blog', href: '/blog' }
    ],
    products: [
      { name: 'Custom T-Shirts', href: '/categories/printed-tshirts' },
      { name: 'Custom Mugs', href: '/categories/custom-mugs' },
      { name: 'Phone Cases', href: '/categories/phone-cases' },
      { name: 'Hoodies', href: '/categories/hoodies' },
      { name: 'Accessories', href: '/products' }
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Size Guide', href: '/size-guide' },
      { name: 'Shipping Info', href: '/shipping' },
      { name: 'Returns', href: '/returns' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Refund Policy', href: '/refund' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'GDPR', href: '/gdpr' }
    ]
  }
  
  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/uniquemartindia', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/uniquemartindia', color: 'hover:text-blue-400' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/uniquemartindia', color: 'hover:text-pink-600' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/uniquemartindia', color: 'hover:text-red-600' }
  ]
  
  const contactInfo = [
    { icon: Phone, text: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: Mail, text: 'hello@uniquemartindia.com', href: 'mailto:hello@uniquemartindia.com' },
    { icon: MapPin, text: 'Mumbai, Maharashtra, India', href: '#' }
  ]
</script>

<footer class="bg-gray-900 dark:bg-gray-950 text-white">
  <!-- Main Footer Content -->
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
      
      <!-- Brand Section -->
      <div class="lg:col-span-2">
        <!-- Logo -->
        <div class="flex items-center space-x-2 mb-6">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
            <span class="text-white font-bold text-lg">U</span>
          </div>
          <div>
            <span class="text-xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
              Unique Mart
            </span>
            <div class="text-sm text-gray-400 -mt-1">India</div>
          </div>
        </div>
        
        <!-- Description -->
        <p class="text-gray-400 mb-6 leading-relaxed">
          Create unique, personalized products that express your style. From custom t-shirts to personalized accessories, we bring your ideas to life with premium quality and fast delivery across India.
        </p>
        
        <!-- Contact Info -->
        <div class="space-y-3">
          {#each contactInfo as contact}
            <a href={contact.href} 
               class="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200 group">
              <svelte:component this={contact.icon} class="h-5 w-5 group-hover:text-primary-400 transition-colors" />
              <span>{contact.text}</span>
            </a>
          {/each}
        </div>
        
        <!-- Social Links -->
        <div class="flex space-x-4 mt-6">
          {#each socialLinks as social}
            <a href={social.href} 
               target="_blank" 
               rel="noopener noreferrer"
               class="w-10 h-10 bg-gray-800 dark:bg-gray-900 rounded-xl flex items-center justify-center text-gray-400 {social.color} transition-all duration-200 hover:scale-110 hover:shadow-lg">
              <svelte:component this={social.icon} class="h-5 w-5" />
            </a>
          {/each}
        </div>
      </div>
      
      <!-- Company Links -->
      <div>
        <h3 class="text-lg font-semibold mb-6 text-white">Company</h3>
        <ul class="space-y-3">
          {#each footerLinks.company as link}
            <li>
              <a href={link.href} 
                 class="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block">
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>
      
      <!-- Products Links -->
      <div>
        <h3 class="text-lg font-semibold mb-6 text-white">Products</h3>
        <ul class="space-y-3">
          {#each footerLinks.products as link}
            <li>
              <a href={link.href} 
                 class="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block">
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>
      
      <!-- Support Links -->
      <div>
        <h3 class="text-lg font-semibold mb-6 text-white">Support</h3>
        <ul class="space-y-3">
          {#each footerLinks.support as link}
            <li>
              <a href={link.href} 
                 class="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block">
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>
      
      <!-- Legal Links -->
      <div>
        <h3 class="text-lg font-semibold mb-6 text-white">Legal</h3>
        <ul class="space-y-3">
          {#each footerLinks.legal as link}
            <li>
              <a href={link.href} 
                 class="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block">
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
  
  <!-- Newsletter Section -->
  <div class="border-t border-gray-800 dark:border-gray-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid md:grid-cols-2 gap-8 items-center">
        
        <!-- Newsletter Content -->
        <div>
          <h3 class="text-xl font-bold text-white mb-2">Stay in the Loop</h3>
          <p class="text-gray-400">
            Get exclusive designs, special offers, and early access to new products delivered to your inbox.
          </p>
        </div>
        
        <!-- Newsletter Form -->
        <div class="flex flex-col sm:flex-row gap-3">
          <div class="flex-1">
            <input 
              type="email" 
              placeholder="Enter your email address"
              class="w-full px-4 py-3 rounded-xl bg-gray-800 dark:bg-gray-900 border border-gray-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-white placeholder-gray-400 transition-all duration-200"
            />
          </div>
          <button class="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl whitespace-nowrap">
            Subscribe Now
          </button>
        </div>
      </div>
    </div>
  </div>
  
  <!-- Bottom Bar -->
  <div class="border-t border-gray-800 dark:border-gray-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        
        <!-- Copyright -->
        <div class="flex items-center space-x-2 text-gray-400">
          <span>© {currentYear} Unique Mart India. Made with</span>
          <Heart class="h-4 w-4 text-red-500 fill-current animate-pulse" />
          <span>in India.</span>
        </div>
        
        <!-- Payment Methods -->
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-400">We Accept:</span>
          <div class="flex space-x-2">
            <!-- Payment icons would go here -->
            <div class="w-8 h-5 bg-gray-700 rounded flex items-center justify-center">
              <span class="text-xs text-white font-bold">💳</span>
            </div>
            <div class="w-8 h-5 bg-gray-700 rounded flex items-center justify-center">
              <span class="text-xs text-white font-bold">🏦</span>
            </div>
            <div class="w-8 h-5 bg-gray-700 rounded flex items-center justify-center">
              <span class="text-xs text-white font-bold">📱</span>
            </div>
          </div>
        </div>
        
        <!-- Back to Top -->
        <button 
          on:click={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          class="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200 group"
        >
          <span class="text-sm">Back to Top</span>
          <div class="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center group-hover:bg-primary-500 transition-colors duration-200">
            <span class="text-xs">↑</span>
          </div>
        </button>
      </div>
    </div>
  </div>
</footer>