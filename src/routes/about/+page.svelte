<script>
  import { onMount } from 'svelte'
  
  let innerWidth = 0
  let currentTestimonial = 0
  let testimonialInterval
  
  // Company statistics
  const stats = [
    { number: '120K+', label: 'Happy Customers', icon: '😊' },
    { number: '50K+', label: 'Products Sold', icon: '📦' },
    { number: '8+', label: 'Categories', icon: '🏆' },
    { number: '4.9★', label: 'Average Rating', icon: '⭐' }
  ]
  
  // Team members
  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      bio: 'Visionary entrepreneur with 10+ years in e-commerce. Passionate about bringing unique products to Indian consumers.',
      linkedin: '#',
      email: 'rajesh@uniquemart.in'
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      bio: 'Creative director specializing in custom product design and user experience. Leading our design innovation.',
      linkedin: '#',
      email: 'priya@uniquemart.in'
    },
    {
      name: 'Amit Patel',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      bio: 'Operations expert ensuring quality delivery and customer satisfaction across all product lines.',
      linkedin: '#',
      email: 'amit@uniquemart.in'
    },
    {
      name: 'Sneha Gupta',
      role: 'Customer Success Lead',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      bio: 'Dedicated to providing exceptional customer service and building lasting relationships with our community.',
      linkedin: '#',
      email: 'sneha@uniquemart.in'
    }
  ]
  
  // Company values
  const values = [
    {
      icon: '🎨',
      title: 'Creativity & Innovation',
      description: 'We believe every product should tell a story and spark joy. Innovation drives everything we do.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🤝',
      title: 'Customer-Centric',
      description: 'Our customers are at the heart of every decision. Their happiness is our success metric.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🌱',
      title: 'Sustainable Practice',
      description: 'We\'re committed to eco-friendly packaging and sustainable sourcing for a better tomorrow.',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: '⚡',
      title: 'Fast & Reliable',
      description: 'Quick delivery, reliable service, and consistent quality - that\'s our promise to you.',
      color: 'from-orange-500 to-red-500'
    }
  ]
  
  // Customer testimonials
  const testimonials = [
    {
      name: 'Rohit Verma',
      location: 'Mumbai',
      text: 'Unique Mart has become my go-to store for personalized gifts. The quality is exceptional and the customization options are endless!',
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      product: 'Custom T-Shirt'
    },
    {
      name: 'Kavya Singh',
      location: 'Delhi',
      text: 'Love the variety and uniqueness of products here. From camping gear to custom mugs, they have everything I need for my adventurous lifestyle.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      product: 'Camping Equipment'
    },
    {
      name: 'Arjun Mishra',
      location: 'Bangalore',
      text: 'The team at Unique Mart really understands what customers want. Fast shipping, great prices, and products that actually work as advertised.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      product: 'Electronics'
    }
  ]
  
  // Company milestones
  const milestones = [
    { year: '2019', title: 'Company Founded', description: 'Started with a vision to bring unique products to Indian consumers' },
    { year: '2020', title: 'First 1000 Customers', description: 'Reached our first major milestone during the pandemic' },
    { year: '2021', title: 'Custom Design Studio', description: 'Launched our proprietary design customization platform' },
    { year: '2022', title: '50K+ Products Sold', description: 'Expanded to serve customers across all major Indian cities' },
    { year: '2023', title: 'Sustainability Initiative', description: 'Introduced eco-friendly packaging and carbon-neutral shipping' },
    { year: '2024', title: '100K+ Happy Customers', description: 'Achieved major customer satisfaction and growth milestones' }
  ]
  
  $: isMobile = innerWidth < 768
  
  // Auto-rotate testimonials
  onMount(() => {
    testimonialInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length
    }, 5000)
    
    return () => {
      if (testimonialInterval) clearInterval(testimonialInterval)
    }
  })
</script>

<svelte:window bind:innerWidth />

<svelte:head>
  <title>About Us - Unique Mart India | Our Story & Mission</title>
  <meta name="description" content="Learn about Unique Mart India's journey, mission, and the passionate team behind India's most unique marketplace for custom and rare products." />
  <meta name="keywords" content="about unique mart, our story, company mission, team, india ecommerce" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:to-blue-950">
  
  <!-- HERO SECTION -->
  <section class="relative bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 text-white py-16 md:py-24 overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
      <div class="absolute bottom-20 right-20 w-48 h-48 bg-white/5 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      <div class="absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 rounded-full blur-xl animate-bounce" style="animation-delay: 2s"></div>
    </div>
    
    <div class="relative z-10 max-w-7xl mx-auto px-4">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        
        <!-- Content -->
        <div class="space-y-8">
          <div class="space-y-4">
            <div class="inline-flex items-center bg-white/20 backdrop-blur px-6 py-3 rounded-full text-lg font-bold">
              <span class="mr-2">✨</span>
              Our Story
            </div>
            <h1 class="text-4xl md:text-6xl font-black leading-tight">
              Making the
              <span class="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
                Unique
              </span>
              Accessible
            </h1>
            <p class="text-xl md:text-2xl opacity-90 leading-relaxed">
              From a small idea to India's most loved marketplace for unique, custom, and rare products.
            </p>
          </div>
          
          <div class="flex flex-col sm:flex-row gap-4">
            <a 
              href="/categories" 
              class="inline-flex items-center space-x-2 bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all shadow-xl"
            >
              <span>Explore Our Products</span>
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a 
              href="#team" 
              class="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-700 transition-all"
            >
              <span>Meet Our Team</span>
            </a>
          </div>
        </div>
        
        <!-- Visual Element -->
        <div class="hidden md:flex items-center justify-center">
          <div class="relative">
            <div class="w-80 h-80 bg-white/10 rounded-full flex items-center justify-center backdrop-blur">
              <div class="text-8xl animate-bounce" style="animation-duration: 3s;">🎨</div>
            </div>
            <div class="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-pink-400/20 rounded-full blur-xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- COMPANY STATS -->
  <section class="py-12 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        {#each stats as stat, i}
          <div class="text-center transform hover:scale-105 transition-transform duration-300" style="animation-delay: {i * 150}ms">
            <div class="text-4xl mb-3">{stat.icon}</div>
            <div class="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {stat.number}
            </div>
            <div class="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- OUR STORY SECTION -->
  <section class="py-16 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        
        <!-- Story Content -->
        <div class="space-y-8">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              The Story Behind Unique Mart India
            </h2>
            <div class="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                It all started in 2019 when our founder, Rajesh Kumar, couldn't find unique, personalized products for his daughter's birthday. Everything in the market seemed mass-produced and generic.
              </p>
              <p>
                That frustration sparked an idea: <strong>What if there was a marketplace dedicated entirely to unique, custom, and rare products?</strong> A place where creativity meets commerce, and every purchase tells a story.
              </p>
              <p>
                From our humble beginning in a small Mumbai apartment, we've grown into India's most loved destination for one-of-a-kind products. Today, we serve over 120,000 happy customers across the country.
              </p>
              <p>
                But we're not just an e-commerce platform. We're a community of creators, dreamers, and people who believe that everyone deserves something special.
              </p>
            </div>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <span class="mr-2">🎯</span>
              Our Mission
            </h3>
            <p class="text-gray-700 dark:text-gray-300 italic text-lg">
              "To make unique, personalized, and rare products accessible to every Indian, while supporting small businesses and individual creators who bring these amazing products to life."
            </p>
          </div>
        </div>
        
        <!-- Story Images -->
        <div class="space-y-6">
          <div class="relative">
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop" 
              alt="Unique Mart team working"
              class="w-full rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
            />
            <div class="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-gray-900">
              📍 Our Mumbai Office
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=250&fit=crop" 
              alt="Team collaboration"
              class="w-full rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            />
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=250&fit=crop" 
              alt="Product showcase"
              class="w-full rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
  
  <!-- VALUES SECTION -->
  <section class="py-16 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Our Core Values
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          These principles guide everything we do, from product curation to customer service.
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each values as value, i}
          <div class="text-center group" style="animation-delay: {i * 200}ms">
            <div class="relative mb-6 inline-block">
              <div class="w-20 h-20 mx-auto bg-gradient-to-r {value.color} rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300">
                <span class="text-3xl">{value.icon}</span>
              </div>
              <div class="absolute inset-0 w-20 h-20 mx-auto bg-gradient-to-r {value.color} rounded-full opacity-25 animate-ping"></div>
            </div>
            
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {value.title}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              {value.description}
            </p>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- TIMELINE SECTION -->
  <section class="py-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Our Journey
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          From idea to India's favorite unique marketplace
        </p>
      </div>
      
      <div class="relative">
        <!-- Timeline Line -->
        <div class="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full hidden md:block"></div>
        
        <div class="space-y-12">
          {#each milestones as milestone, i}
            <div class="flex flex-col md:flex-row items-center {i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}" style="animation-delay: {i * 300}ms">
              
              <!-- Content -->
              <div class="flex-1 {i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'} mb-6 md:mb-0">
                <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">{milestone.year}</div>
                  <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{milestone.title}</h3>
                  <p class="text-gray-600 dark:text-gray-400">{milestone.description}</p>
                </div>
              </div>
              
              <!-- Timeline Dot -->
              <div class="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex-shrink-0 shadow-lg z-10 hidden md:block"></div>
              
              <!-- Spacer -->
              <div class="flex-1"></div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </section>
  
  <!-- TEAM SECTION -->
  <section id="team" class="py-16 bg-white dark:bg-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Meet Our Amazing Team
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          The passionate people behind Unique Mart India who make magic happen every day.
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each team as member, i}
          <div class="group text-center" style="animation-delay: {i * 150}ms">
            <div class="relative mb-6">
              <div class="w-48 h-48 mx-auto rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                <img 
                  src={member.image} 
                  alt={member.name}
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div class="absolute inset-0 w-48 h-48 mx-auto rounded-2xl bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <div class="flex space-x-3">
                  <a 
                    href={member.linkedin} 
                    class="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <svg class="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clip-rule="evenodd" />
                    </svg>
                  </a>
                  <a 
                    href={`mailto:${member.email}`}
                    class="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {member.name}
            </h3>
            <div class="text-purple-600 dark:text-purple-400 font-semibold mb-3">{member.role}</div>
            <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{member.bio}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>
  
  <!-- CUSTOMER TESTIMONIALS -->
  <section class="py-16 bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 dark:from-gray-800 dark:to-gray-900">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          What Our Customers Say
        </h2>
        <p class="text-lg text-gray-600 dark:text-gray-400">
          Real stories from real customers across India
        </p>
      </div>
      
      <div class="relative max-w-4xl mx-auto">
        <!-- Testimonial Slider -->
        <div class="overflow-hidden">
          {#each testimonials as testimonial, i}
            <div class="transition-all duration-500 {currentTestimonial === i ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full absolute inset-0'}">
              <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl text-center">
                
                <!-- Rating Stars -->
                <div class="flex justify-center mb-4">
                  {#each Array(testimonial.rating) as _}
                    <svg class="h-6 w-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  {/each}
                </div>
                
                <!-- Quote -->
                <blockquote class="text-xl md:text-2xl text-gray-700 dark:text-gray-300 italic mb-6 leading-relaxed">
                  "{testimonial.text}"
                </blockquote>
                
                <!-- Customer Info -->
                <div class="flex items-center justify-center space-x-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    class="w-16 h-16 rounded-full object-cover"
                  />
                  <div class="text-left">
                    <div class="font-bold text-gray-900 dark:text-white text-lg">{testimonial.name}</div>
                    <div class="text-gray-600 dark:text-gray-400">{testimonial.location}</div>
                    <div class="text-sm text-purple-600 dark:text-purple-400 font-medium">Purchased: {testimonial.product}</div>
                  </div>
                </div>
              </div>
            </div>
          {/each}
        </div>
        
        <!-- Testimonial Dots -->
        <div class="flex justify-center mt-8 space-x-2">
          {#each testimonials as _, i}
            <button
              on:click={() => currentTestimonial = i}
              class="w-3 h-3 rounded-full transition-all {currentTestimonial === i ? 'bg-purple-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'}"
            ></button>
          {/each}
        </div>
      </div>
    </div>
  </section>
  
  <!-- CTA SECTION -->
  <section class="py-16 bg-gradient-to-r from-purple-700 via-blue-700 to-indigo-800 text-white">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <div class="space-y-8">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold mb-4">Ready to Join Our Community?</h2>
          <p class="text-xl md:text-2xl opacity-90">
            Discover unique products, create custom designs, and be part of something special.
          </p>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/categories" 
            class="inline-flex items-center space-x-2 bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all shadow-xl"
          >
            <span>Start Shopping</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a 
            href="/customize" 
            class="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-700 transition-all"
          >
            <span>Create Custom Product</span>
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </a>
        </div>
        
        <!-- Contact Information -->
        <div class="border-t border-white/20 pt-8">
          <h3 class="text-xl font-bold mb-4">Get in Touch</h3>
          <div class="flex flex-col sm:flex-row gap-6 justify-center text-sm">
            <div class="flex items-center space-x-2">
              <span>📧</span>
              <a href="mailto:hello@uniquemart.in" class="hover:text-yellow-300">hello@uniquemart.in</a>
            </div>
            <div class="flex items-center space-x-2">
              <span>📞</span>
              <a href="tel:+918888999000" class="hover:text-yellow-300">+91 88889 99000</a>
            </div>
            <div class="flex items-center space-x-2">
              <span>📍</span>
              <span>Mumbai, Maharashtra, India</span>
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
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  [style*="animation-delay"] {
    animation: fadeInUp 0.8s cubic-bezier(0.25, 1.1, 0.51, 1.18) forwards;
    opacity: 0;
  }
</style>
