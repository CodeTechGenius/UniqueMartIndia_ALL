export async function load({ params }) {
  const { slug } = params;
  
  // This would typically come from your API/database
  const categoryData = {
    't-shirts': {
      name: 'Printed T-Shirts',
      description: 'Express yourself with our premium custom printed t-shirts',
      heroGradient: 'bg-gradient-to-br from-blue-700 via-indigo-600 to-purple-600',
      heroImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1600',
      emoji: '👕',
      rating: 4.8,
      subCategories: [
        { name: 'Graphic Tees', slug: 'graphic', count: 450 },
        { name: 'Typography', slug: 'typography', count: 320 },
        { name: 'Vintage Designs', slug: 'vintage', count: 280 },
        { name: 'Minimalist', slug: 'minimal', count: 190 }
      ],
      products: [
        {
          id: 1,
          name: 'Vintage Car Collection T-Shirt',
          price: 599,
          originalPrice: 799,
          image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
          rating: 4.8,
          reviews: 324,
          badge: 'Bestseller',
          subCategory: 'vintage',
          popularity: 95,
          createdAt: '2024-01-15'
        },
        {
          id: 2,
          name: 'Minimalist Typography Tee',
          price: 549,
          originalPrice: 699,
          image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400',
          rating: 4.7,
          reviews: 189,
          badge: 'New',
          subCategory: 'typography',
          popularity: 88,
          createdAt: '2024-02-10'
        },
        {
          id: 3,
          name: 'Retro Gaming Graphic Tee',
          price: 649,
          originalPrice: 849,
          image: 'https://images.unsplash.com/photo-1583743814966-8936f37f4cd2?w=400',
          rating: 4.9,
          reviews: 267,
          badge: 'Popular',
          subCategory: 'graphic',
          popularity: 92,
          createdAt: '2024-01-28'
        }
      ]
    },
    'mugs': {
      name: 'Custom Mugs',
      description: 'Perfect companions for your daily coffee and tea rituals',
      heroGradient: 'bg-gradient-to-br from-orange-600 via-red-500 to-pink-600',
      heroImage: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1600',
      emoji: '☕',
      rating: 4.9,
      subCategories: [
        { name: 'Photo Mugs', slug: 'photo', count: 180 },
        { name: 'Quote Mugs', slug: 'quotes', count: 220 },
        { name: 'Corporate Gifts', slug: 'corporate', count: 95 },
        { name: 'Color Changing', slug: 'magic', count: 85 }
      ],
      products: [
        {
          id: 10,
          name: 'Personalized Photo Mug',
          price: 299,
          originalPrice: 399,
          image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400',
          rating: 4.9,
          reviews: 156,
          badge: 'Gift',
          subCategory: 'photo',
          popularity: 94,
          createdAt: '2024-02-05'
        },
        {
          id: 11,
          name: 'Motivational Quote Mug',
          price: 249,
          originalPrice: 349,
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
          rating: 4.7,
          reviews: 203,
          badge: 'Trending',
          subCategory: 'quotes',
          popularity: 87,
          createdAt: '2024-01-20'
        }
      ]
    },
    'camping': {
      name: 'Camping Gear',
      description: 'Adventure-ready equipment for your outdoor expeditions',
      heroGradient: 'bg-gradient-to-br from-green-700 via-teal-600 to-blue-600',
      heroImage: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=1600',
      emoji: '🏕️',
      rating: 4.6,
      subCategories: [
        { name: 'Tents & Shelters', slug: 'tents', count: 45 },
        { name: 'Cooking Equipment', slug: 'cooking', count: 78 },
        { name: 'Lighting', slug: 'lighting', count: 62 },
        { name: 'Backpacks', slug: 'backpacks', count: 38 }
      ],
      products: [
        {
          id: 20,
          name: 'LED Solar Camping Lantern',
          price: 899,
          originalPrice: 1199,
          image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400',
          rating: 4.8,
          reviews: 142,
          badge: 'Eco-Friendly',
          subCategory: 'lighting',
          popularity: 91,
          createdAt: '2024-01-18'
        },
        {
          id: 21,
          name: 'Portable Camping Stove',
          price: 1299,
          originalPrice: 1599,
          image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
          rating: 4.7,
          reviews: 98,
          badge: 'Durable',
          subCategory: 'cooking',
          popularity: 85,
          createdAt: '2024-02-01'
        }
      ]
    },
    'kitchen': {
      name: 'Kitchen Gadgets',
      description: 'Smart tools and innovative gadgets for modern home chefs',
      heroGradient: 'bg-gradient-to-br from-yellow-600 via-orange-500 to-red-500',
      heroImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600',
      emoji: '🍳',
      rating: 4.7,
      subCategories: [
        { name: 'Smart Appliances', slug: 'smart', count: 85 },
        { name: 'Utensils & Tools', slug: 'tools', count: 156 },
        { name: 'Storage Solutions', slug: 'storage', count: 98 },
        { name: 'Baking Essentials', slug: 'baking', count: 67 }
      ],
      products: [
        {
          id: 30,
          name: 'Multi-Function Food Processor',
          price: 2499,
          originalPrice: 2999,
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
          rating: 4.6,
          reviews: 89,
          badge: 'Smart',
          subCategory: 'smart',
          popularity: 78,
          createdAt: '2024-01-25'
        }
      ]
    },
    'electronics': {
      name: 'Electronics & Gadgets',
      description: 'Cutting-edge technology and innovative electronic devices',
      heroGradient: 'bg-gradient-to-br from-purple-700 via-blue-600 to-indigo-700',
      heroImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1600',
      emoji: '⚡',
      rating: 4.5,
      subCategories: [
        { name: 'Audio & Headphones', slug: 'audio', count: 45 },
        { name: 'Smart Home', slug: 'smart-home', count: 38 },
        { name: 'Mobile Accessories', slug: 'mobile', count: 67 },
        { name: 'Gaming', slug: 'gaming', count: 29 }
      ],
      products: [
        {
          id: 40,
          name: 'Wireless Bluetooth Earbuds',
          price: 1999,
          originalPrice: 2499,
          image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400',
          rating: 4.7,
          reviews: 234,
          badge: 'Trending',
          subCategory: 'audio',
          popularity: 93,
          createdAt: '2024-02-08'
        }
      ]
    },
    'kids': {
      name: 'Kids Learning Toys',
      description: 'Educational and fun toys for children ages 3-12',
      heroGradient: 'bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500',
      heroImage: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=1600',
      emoji: '🧸',
      rating: 4.8,
      subCategories: [
        { name: 'STEM Toys', slug: 'stem', count: 89 },
        { name: 'Arts & Crafts', slug: 'arts', count: 124 },
        { name: 'Board Games', slug: 'games', count: 67 },
        { name: 'Building Blocks', slug: 'blocks', count: 78 }
      ],
      products: [
        {
          id: 50,
          name: 'Educational Microscope Set',
          price: 1299,
          originalPrice: 1699,
          image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400',
          rating: 4.9,
          reviews: 167,
          badge: 'Educational',
          subCategory: 'stem',
          popularity: 89,
          createdAt: '2024-01-30'
        }
      ]
    },
    'antique': {
      name: 'Antique & Handcrafted',
      description: 'Unique vintage pieces and artisan handcrafted items',
      heroGradient: 'bg-gradient-to-br from-amber-700 via-orange-600 to-red-600',
      heroImage: 'https://images.unsplash.com/photo-1512813382946-944c2e5bf6d1?w=1600',
      emoji: '🏺',
      rating: 4.9,
      subCategories: [
        { name: 'Vintage Decor', slug: 'decor', count: 45 },
        { name: 'Handcrafted Items', slug: 'handmade', count: 38 },
        { name: 'Collectibles', slug: 'collectibles', count: 29 },
        { name: 'Jewelry', slug: 'jewelry', count: 18 }
      ],
      products: [
        {
          id: 60,
          name: 'Vintage Brass Compass',
          price: 899,
          originalPrice: 1199,
          image: 'https://images.unsplash.com/photo-1516569422415-cb802348bb43?w=400',
          rating: 5.0,
          reviews: 45,
          badge: 'Rare',
          subCategory: 'collectibles',
          popularity: 76,
          createdAt: '2024-01-12'
        }
      ]
    },
    'pets': {
      name: 'Pet Accessories',
      description: 'Everything your furry friends need for a happy life',
      heroGradient: 'bg-gradient-to-br from-emerald-600 via-green-500 to-teal-600',
      heroImage: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=1600',
      emoji: '🐾',
      rating: 4.6,
      subCategories: [
        { name: 'Dog Accessories', slug: 'dogs', count: 89 },
        { name: 'Cat Accessories', slug: 'cats', count: 76 },
        { name: 'Pet Toys', slug: 'toys', count: 67 },
        { name: 'Health & Care', slug: 'health', count: 45 }
      ],
      products: [
        {
          id: 70,
          name: 'Premium Dog Collar Set',
          price: 599,
          originalPrice: 799,
          image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400',
          rating: 4.7,
          reviews: 123,
          badge: 'Premium',
          subCategory: 'dogs',
          popularity: 82,
          createdAt: '2024-02-03'
        }
      ]
    }
  };

  const category = categoryData[slug];
  
  if (!category) {
    throw new Error(`Category "${slug}" not found`);
  }

  return {
    category,
    products: category.products,
    subCategories: category.subCategories
  };
}
