// src/lib/data/categories.js

export const categories = [
  {
    id: 'printed-tshirts',
    name: 'Printed T-Shirts',
    slug: 'printed-tshirts',
    image: '/api/placeholder/400/300',
    description: 'Express yourself with unique designs',
    count: '2000+ designs',
    featured: true,
    subcategories: [
      {
        id: 'cars',
        name: 'Cars & Vehicles',
        slug: 'cars',
        image: '/api/placeholder/300/200',
        description: 'Classic and modern car designs',
        count: '500+ designs'
      },
      {
        id: 'cartoons',
        name: 'Cartoons & Anime',
        slug: 'cartoons',
        image: '/api/placeholder/300/200',
        description: 'Favorite cartoon characters',
        count: '800+ designs'
      },
      {
        id: 'hollywood',
        name: 'Hollywood & Movies',
        slug: 'hollywood',
        image: '/api/placeholder/300/200',
        description: 'Movie quotes and characters',
        count: '600+ designs'
      },
      {
        id: 'sports',
        name: 'Sports',
        slug: 'sports',
        image: '/api/placeholder/300/200',
        description: 'Sports teams and themes',
        count: '400+ designs'
      },
      {
        id: 'music',
        name: 'Music & Bands',
        slug: 'music',
        image: '/api/placeholder/300/200',
        description: 'Favorite bands and artists',
        count: '350+ designs'
      },
      {
        id: 'quotes',
        name: 'Quotes & Typography',
        slug: 'quotes',
        image: '/api/placeholder/300/200',
        description: 'Inspirational and funny quotes',
        count: '700+ designs'
      }
    ]
  },
  {
    id: 'custom-mugs',
    name: 'Custom Mugs',
    slug: 'custom-mugs',
    image: '/api/placeholder/400/300',
    description: 'Perfect for gifts and daily use',
    count: '500+ designs',
    featured: false,
    subcategories: [
      {
        id: 'photo-mugs',
        name: 'Photo Mugs',
        slug: 'photo-mugs',
        image: '/api/placeholder/300/200',
        description: 'Personal photos on mugs'
      },
      {
        id: 'quote-mugs',
        name: 'Quote Mugs',
        slug: 'quote-mugs',
        image: '/api/placeholder/300/200',
        description: 'Motivational quotes'
      }
    ]
  },
  {
    id: 'phone-cases',
    name: 'Phone Cases',
    slug: 'phone-cases',
    image: '/api/placeholder/400/300',
    description: 'Protect your phone in style',
    count: '800+ designs',
    featured: false,
    subcategories: [
      {
        id: 'iphone-cases',
        name: 'iPhone Cases',
        slug: 'iphone-cases',
        image: '/api/placeholder/300/200',
        description: 'Cases for all iPhone models'
      },
      {
        id: 'android-cases',
        name: 'Android Cases',
        slug: 'android-cases',
        image: '/api/placeholder/300/200',
        description: 'Cases for Android phones'
      }
    ]
  },
  {
    id: 'hoodies',
    name: 'Custom Hoodies',
    slug: 'hoodies',
    image: '/api/placeholder/400/300',
    description: 'Cozy and stylish customization',
    count: '300+ designs',
    featured: false,
    subcategories: [
      {
        id: 'pullover-hoodies',
        name: 'Pullover Hoodies',
        slug: 'pullover-hoodies',
        image: '/api/placeholder/300/200',
        description: 'Classic pullover style'
      },
      {
        id: 'zip-hoodies',
        name: 'Zip Hoodies',
        slug: 'zip-hoodies',
        image: '/api/placeholder/300/200',
        description: 'Convenient zip-up hoodies'
      }
    ]
  },
  {
    id: 'bags',
    name: 'Custom Bags',
    slug: 'bags',
    image: '/api/placeholder/400/300',
    description: 'Stylish bags with your design',
    count: '200+ designs',
    featured: false,
    subcategories: [
      {
        id: 'tote-bags',
        name: 'Tote Bags',
        slug: 'tote-bags',
        image: '/api/placeholder/300/200',
        description: 'Eco-friendly tote bags'
      },
      {
        id: 'backpacks',
        name: 'Backpacks',
        slug: 'backpacks',
        image: '/api/placeholder/300/200',
        description: 'Custom printed backpacks'
      }
    ]
  }
]

// T-shirt specific data
export const tshirtSizes = [
  { id: 'xs', name: 'XS', label: 'Extra Small', measurements: '34"' },
  { id: 's', name: 'S', label: 'Small', measurements: '36"' },
  { id: 'm', name: 'M', label: 'Medium', measurements: '38"' },
  { id: 'l', name: 'L', label: 'Large', measurements: '40"' },
  { id: 'xl', name: 'XL', label: 'Extra Large', measurements: '42"' },
  { id: 'xxl', name: 'XXL', label: 'Double XL', measurements: '44"' },
  { id: 'xxxl', name: 'XXXL', label: 'Triple XL', measurements: '46"' }
]

export const tshirtColors = [
  { 
    id: 'white',
    name: 'White', 
    hex: '#FFFFFF',
    image: '/api/placeholder/200/250?color=white',
    popular: true
  },
  { 
    id: 'black',
    name: 'Black', 
    hex: '#000000',
    image: '/api/placeholder/200/250?color=black',
    popular: true
  },
  { 
    id: 'navy',
    name: 'Navy Blue', 
    hex: '#1E3A8A',
    image: '/api/placeholder/200/250?color=navy',
    popular: true
  },
  { 
    id: 'red',
    name: 'Red', 
    hex: '#DC2626',
    image: '/api/placeholder/200/250?color=red',
    popular: false
  },
  { 
    id: 'green',
    name: 'Forest Green', 
    hex: '#16A34A',
    image: '/api/placeholder/200/250?color=green',
    popular: false
  },
  { 
    id: 'blue',
    name: 'Royal Blue', 
    hex: '#3B82F6',
    image: '/api/placeholder/200/250?color=blue',
    popular: true
  },
  { 
    id: 'gray',
    name: 'Heather Gray', 
    hex: '#6B7280',
    image: '/api/placeholder/200/250?color=gray',
    popular: true
  },
  { 
    id: 'pink',
    name: 'Pink', 
    hex: '#EC4899',
    image: '/api/placeholder/200/250?color=pink',
    popular: false
  },
  { 
    id: 'yellow',
    name: 'Yellow', 
    hex: '#EAB308',
    image: '/api/placeholder/200/250?color=yellow',
    popular: false
  },
  { 
    id: 'purple',
    name: 'Purple', 
    hex: '#9333EA',
    image: '/api/placeholder/200/250?color=purple',
    popular: false
  }
]

// Sample products data
export const sampleProducts = [
  {
    id: 1,
    name: 'Vintage Car Collection T-Shirt',
    slug: 'vintage-car-collection-tshirt',
    price: 599,
    originalPrice: 799,
    image: '/api/placeholder/400/500',
    images: [
      '/api/placeholder/400/500',
      '/api/placeholder/400/500?view=back',
      '/api/placeholder/400/500?view=side'
    ],
    category: 'printed-tshirts',
    subcategory: 'cars',
    rating: 4.8,
    reviews: 124,
    badge: 'Bestseller',
    description: 'Classic vintage car designs featuring iconic automobiles from the golden era of motoring.',
    features: ['100% Cotton', 'Premium Print Quality', 'Pre-shrunk Fabric', 'Comfortable Fit'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['white', 'black', 'navy', 'gray'],
    tags: ['vintage', 'cars', 'classic', 'retro'],
    inStock: true,
    stockCount: 50
  },
  {
    id: 2,
    name: 'Marvel Heroes Premium Tee',
    slug: 'marvel-heroes-premium-tee',
    price: 699,
    originalPrice: 899,
    image: '/api/placeholder/400/500',
    images: [
      '/api/placeholder/400/500',
      '/api/placeholder/400/500?view=back',
      '/api/placeholder/400/500?view=side'
    ],
    category: 'printed-tshirts',
    subcategory: 'hollywood',
    rating: 4.9,
    reviews: 256,
    badge: 'Premium',
    description: 'Official Marvel superhero designs featuring your favorite characters in high-quality prints.',
    features: ['Premium Cotton Blend', 'Fade Resistant', 'Official Licensed', 'Soft Touch'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['black', 'navy', 'red', 'blue'],
    tags: ['marvel', 'superhero', 'comics', 'premium'],
    inStock: true,
    stockCount: 35
  },
  {
    id: 3,
    name: 'Minimalist Quote T-Shirt',
    slug: 'minimalist-quote-tshirt',
    price: 499,
    originalPrice: 699,
    image: '/api/placeholder/400/500',
    images: [
      '/api/placeholder/400/500',
      '/api/placeholder/400/500?view=back'
    ],
    category: 'printed-tshirts',
    subcategory: 'quotes',
    rating: 4.7,
    reviews: 89,
    badge: 'Trending',
    description: 'Clean, minimalist typography with inspirational quotes for everyday motivation.',
    features: ['Organic Cotton', 'Eco-Friendly Ink', 'Lightweight', 'Modern Fit'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['white', 'black', 'gray', 'navy'],
    tags: ['minimalist', 'quotes', 'typography', 'inspiration'],
    inStock: true,
    stockCount: 42
  },
  {
    id: 4,
    name: 'Custom Photo T-Shirt',
    slug: 'custom-photo-tshirt',
    price: 799,
    originalPrice: 999,
    image: '/api/placeholder/400/500',
    images: [
      '/api/placeholder/400/500',
      '/api/placeholder/400/500?view=back'
    ],
    category: 'printed-tshirts',
    subcategory: 'custom',
    rating: 4.6,
    reviews: 67,
    badge: 'New',
    description: 'Upload your own photo or design for a truly personalized t-shirt experience.',
    features: ['High-Res Printing', 'Custom Upload', 'Photo Quality', 'Personal Design'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    colors: ['white', 'black', 'gray', 'navy', 'red', 'blue'],
    tags: ['custom', 'photo', 'personalized', 'upload'],
    inStock: true,
    stockCount: 100,
    customizable: true
  },
  {
    id: 5,
    name: 'Anime Character Collection',
    slug: 'anime-character-collection',
    price: 649,
    originalPrice: 849,
    image: '/api/placeholder/400/500',
    images: [
      '/api/placeholder/400/500',
      '/api/placeholder/400/500?view=back',
      '/api/placeholder/400/500?view=side'
    ],
    category: 'printed-tshirts',
    subcategory: 'cartoons',
    rating: 4.8,
    reviews: 198,
    badge: 'Popular',
    description: 'Popular anime characters and designs from your favorite series.',
    features: ['Japanese Quality', 'Vibrant Colors', 'Soft Fabric', 'Authentic Designs'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['black', 'white', 'navy', 'red'],
    tags: ['anime', 'manga', 'japanese', 'characters'],
    inStock: true,
    stockCount: 28
  },
  {
    id: 6,
    name: 'Sports Team Logo Tee',
    slug: 'sports-team-logo-tee',
    price: 549,
    originalPrice: 749,
    image: '/api/placeholder/400/500',
    images: [
      '/api/placeholder/400/500',
      '/api/placeholder/400/500?view=back'
    ],
    category: 'printed-tshirts',
    subcategory: 'sports',
    rating: 4.5,
    reviews: 143,
    badge: 'Team Spirit',
    description: 'Show your team pride with official sports team logos and designs.',
    features: ['Team Official', 'Durable Print', 'Sports Fabric', 'Fan Favorite'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['navy', 'red', 'blue', 'green'],
    tags: ['sports', 'team', 'logo', 'official'],
    inStock: true,
    stockCount: 60
  }
]

// Design categories for the customize page
export const designCategories = [
  {
    id: 'trending',
    name: 'Trending',
    icon: '🔥',
    count: 150,
    designs: [
      { id: 1, name: 'Retro Wave', image: '/api/placeholder/200/200', price: 0 },
      { id: 2, name: 'Neon City', image: '/api/placeholder/200/200', price: 0 },
      { id: 3, name: 'Cosmic Cat', image: '/api/placeholder/200/200', price: 49 }
    ]
  },
  {
    id: 'abstract',
    name: 'Abstract',
    icon: '🎨',
    count: 200,
    designs: [
      { id: 4, name: 'Geometric Shapes', image: '/api/placeholder/200/200', price: 0 },
      { id: 5, name: 'Fluid Art', image: '/api/placeholder/200/200', price: 29 }
    ]
  },
  {
    id: 'nature',
    name: 'Nature',
    icon: '🌿',
    count: 180,
    designs: [
      { id: 6, name: 'Mountain Range', image: '/api/placeholder/200/200', price: 0 },
      { id: 7, name: 'Forest Silhouette', image: '/api/placeholder/200/200', price: 0 }
    ]
  },
  {
    id: 'typography',
    name: 'Typography',
    icon: '📝',
    count: 300,
    designs: [
      { id: 8, name: 'Motivational Quote', image: '/api/placeholder/200/200', price: 0 },
      { id: 9, name: 'Modern Font Art', image: '/api/placeholder/200/200', price: 39 }
    ]
  },
  {
    id: 'vintage',
    name: 'Vintage',
    icon: '🕰️',
    count: 120,
    designs: [
      { id: 10, name: 'Classic Car', image: '/api/placeholder/200/200', price: 0 },
      { id: 11, name: 'Retro Badge', image: '/api/placeholder/200/200', price: 25 }
    ]
  }
]

// Carousel slides data
export const carouselSlides = [
  {
    id: 1,
    title: "Create Your Unique Style",
    subtitle: "Design Custom T-Shirts",
    description: "Upload your artwork or choose from 5000+ premium designs. Express yourself with unlimited customization options.",
    ctaText: "Start Designing",
    ctaLink: "/customize",
    secondaryCtaText: "Browse Designs",
    secondaryCtaLink: "/categories/printed-tshirts",
    backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    textColor: "white",
    badge: "Most Popular"
  },
  {
    id: 2,
    title: "Premium Quality Guaranteed",
    subtitle: "Professional Printing",
    description: "High-quality materials and advanced printing technology ensure your designs look amazing and last longer.",
    ctaText: "Shop Now",
    ctaLink: "/products",
    secondaryCtaText: "Learn More",
    secondaryCtaLink: "/about",
    backgroundImage: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    textColor: "white",
    badge: "Quality First"
  },
  {
    id: 3,
    title: "Fast Delivery Across India",
    subtitle: "Quick & Reliable",
    description: "Get your custom products delivered within 3-5 business days. Free shipping on orders above ₹999.",
    ctaText: "Order Now",
    ctaLink: "/products",
    secondaryCtaText: "Track Order",
    secondaryCtaLink: "/track",
    backgroundImage: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    textColor: "white",
    badge: "Free Shipping"
  }
]

// Helper functions
export function getCategoryBySlug(slug) {
  return categories.find(cat => cat.slug === slug)
}

export function getSubcategoryBySlug(categorySlug, subcategorySlug) {
  const category = getCategoryBySlug(categorySlug)
  return category?.subcategories?.find(sub => sub.slug === subcategorySlug)
}

export function getProductById(id) {
  return sampleProducts.find(product => product.id === parseInt(id))
}

export function getProductsByCategory(categorySlug) {
  return sampleProducts.filter(product => product.category === categorySlug)
}

export function getProductsBySubcategory(subcategorySlug) {
  return sampleProducts.filter(product => product.subcategory === subcategorySlug)
}

export function getFeaturedProducts() {
  return sampleProducts.filter(product => ['Bestseller', 'Premium', 'Popular'].includes(product.badge))
}

export function getPopularColors() {
  return tshirtColors.filter(color => color.popular)
}

export function searchProducts(query) {
  const searchTerm = query.toLowerCase()
  return sampleProducts.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  )
}