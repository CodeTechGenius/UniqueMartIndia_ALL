<!-- src/lib/components/layout/Layout.svelte -->
<script>
  import Navbar from './Navbar.svelte'
  import BottomNavbar from './BottomNavbar.svelte'
  import Footer from './Footer.svelte'
  import LoginModal from '$lib/components/auth/LoginModal.svelte'
  import CartSidebar from '$lib/components/cart/CartSidebar.svelte'
  
  import { showLoginModal, showCartSidebar } from '$lib/stores/ui.js'
  import { onMount } from 'svelte'
  
  // Handle scroll effects
  let scrollY = 0
  let innerHeight = 0
  
  onMount(() => {
    // Initialize any global effects
    document.documentElement.classList.add('scroll-smooth')
  })
</script>

<svelte:window bind:scrollY bind:innerHeight />

<div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-300">
  <!-- Top Navbar with scroll effect -->
  <div class="sticky top-0 z-50 transition-all duration-300" 
       class:shadow-xl={scrollY > 50}
       class:backdrop-blur-md={scrollY > 50}>
    <Navbar />
  </div>
  
  <!-- Main Content with smooth transitions -->
  <main class="min-h-screen pb-20 md:pb-0 relative">
    <!-- Background decorative elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <!-- Floating circles for visual appeal -->
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute top-1/2 -left-40 w-60 h-60 bg-secondary-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div class="absolute -bottom-40 right-1/4 w-96 h-96 bg-primary-300/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
    </div>
    
    <!-- Page content -->
    <div class="relative z-10">
      <slot />
    </div>
  </main>
  
  <!-- Footer (Hidden on mobile) -->
  <div class="hidden md:block relative z-10">
    <Footer />
  </div>
  
  <!-- Bottom Navbar (Mobile Only) with slide-up animation -->
  <div class="md:hidden fixed bottom-0 left-0 right-0 z-40 transform transition-transform duration-300"
       class:translate-y-0={true}
       class:translate-y-full={false}>
    <BottomNavbar />
  </div>
  
  <!-- Modals with backdrop effects -->
  {#if $showLoginModal}
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <LoginModal />
    </div>
  {/if}
  
  {#if $showCartSidebar}
    <div class="fixed inset-0 z-50 lg:flex lg:justify-end bg-black/30 backdrop-blur-sm animate-fade-in">
      <CartSidebar />
    </div>
  {/if}
</div>

<!-- Loading overlay for page transitions -->
<style>
 
</style>