<script>
  // Example Categories (you can re-use from homepage or from data file)
  const categories = [
    {
      name: 'Printed T-Shirts',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop',
      count: '2000+ designs',
      badge: 'Custom',
      href: '/categories/t-shirts',
      description: 'Express yourself with quality prints.'
    },
    {
      name: 'Custom Mugs',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&h=600&fit=crop',
      count: '800+ mugs',
      badge: 'Gift',
      href: '/categories/mugs',
      description: 'Perfect daily companions & gifts.'
    },
    {
      name: 'Camping Gear',
      image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=800&h=600&fit=crop',
      count: '350+ items',
      badge: 'Outdoor',
      href: '/categories/camping',
      description: 'Adventure-ready equipment for your trips.'
    },
    {
      name: 'Kitchen Gadgets',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop',
      count: '500+ gadgets',
      badge: 'Home',
      href: '/categories/kitchen',
      description: 'Smart tools for every home chef.'
    },
    {
      name: 'Electronics',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop',
      count: '200+ products',
      badge: 'Tech',
      href: '/categories/electronics',
      description: 'Innovative gadgets & devices.'
    },
    {
      name: 'Kids Learning Toys',
      image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=800&h=600&fit=crop',
      count: '1500+ toys',
      badge: 'Edu',
      href: '/categories/kids',
      description: 'Fun and learning for ages 3-12.'
    },
    {
      name: 'Antique Collectibles',
      image: 'https://images.unsplash.com/photo-1512813382946-944c2e5bf6d1?w=800&h=600&fit=crop',
      count: '130+ antiques',
      badge: 'Rare',
      href: '/categories/antique',
      description: 'Vintage and timeless finds.'
    },
    {
      name: 'Pet Accessories',
      image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800&h=600&fit=crop',
      count: '320+ items',
      badge: 'Pets',
      href: '/categories/pets',
      description: 'Everything your furry friends need.'
    }
  ]
</script>

<svelte:head>
  <title>Categories - Unique Mart India</title>
  <meta name="description" content="Browse all product categories from Unique Mart India - from custom prints to camping gear, electronics, antiques, and more." />
</svelte:head>

<!-- HERO SECTION -->
<section class="relative bg-gradient-to-r from-indigo-700 via-purple-700 to-blue-700 text-white py-16">
  <div class="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600')] bg-cover bg-center"></div>
  <div class="relative z-10 max-w-6xl mx-auto px-4 text-center">
    <h1 class="text-4xl md:text-5xl font-bold mb-4">Browse Our Categories</h1>
    <p class="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
      Discover products across all collections - from personalized printables to rare collectibles.
    </p>
  </div>
</section>

<!-- CATEGORY GRID -->
<section class="py-12 bg-gray-50 dark:bg-gray-900">
  <div class="max-w-7xl mx-auto px-4">
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      {#each categories as category, i}
        <a href={category.href} class="group rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-800 transition transform hover:-translate-y-1 hover:shadow-2xl relative">
          <div class="relative aspect-[4/3] overflow-hidden">
            <img src={category.image} alt={category.name} class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
            <span class="absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-pink-500 to-yellow-500 text-white shadow">{category.badge}</span>
            <span class="absolute top-3 right-3 px-3 py-1 text-xs font-bold rounded-full bg-white/80 text-gray-900 shadow">{category.count}</span>
          </div>
          <div class="p-4">
            <h3 class="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600">{category.name}</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{category.description}</p>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>

<!-- FEATURED CATEGORIES -->
<section class="py-16 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900">
  <div class="max-w-7xl mx-auto px-4">
    <h2 class="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">Featured Collections</h2>
    <div class="grid md:grid-cols-2 gap-8">
      <a href="/categories/camping" class="relative rounded-xl overflow-hidden shadow-lg group">
        <img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=1200&h=800&fit=crop" alt="Camping" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
        <div class="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>
        <div class="absolute bottom-4 left-4 text-white">
          <h3 class="text-2xl font-bold">Camping Gear Spotlight</h3>
          <p class="text-sm">Adventure essentials for your next trip.</p>
        </div>
      </a>
      <a href="/categories/antique" class="relative rounded-xl overflow-hidden shadow-lg group">
        <img src="https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=1200&h=800&fit=crop" alt="Antiques" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
        <div class="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>
        <div class="absolute bottom-4 left-4 text-white">
          <h3 class="text-2xl font-bold">Antique & Handcrafted</h3>
          <p class="text-sm">Unique vintage pieces & artisan crafts.</p>
        </div>
      </a>
    </div>
  </div>
</section>

<!-- CALL TO ACTION -->
<section class="py-16 bg-gradient-to-r from-purple-700 via-indigo-800 to-blue-700 text-center text-white">
  <h2 class="text-3xl md:text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
  <p class="mb-8 text-lg opacity-90">Find products you'll love from hundreds of categories</p>
  <a href="/trending" class="inline-block bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition">Shop Trending</a>
</section>

<style>
  .line-clamp-2 {
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
</style>
