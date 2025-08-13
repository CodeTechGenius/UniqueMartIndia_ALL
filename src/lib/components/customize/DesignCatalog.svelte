<script>
  import { createEventDispatcher } from 'svelte';
  import { designs } from '$lib/data/designs.js';

  const dispatch = createEventDispatcher();

  let selectedCategory = 'all';
  let searchQuery = '';

  // Categories
  const categories = [
    { id: 'all', name: 'All Designs' },
    { id: 'cars', name: 'Cars' },
    { id: 'cartoons', name: 'Cartoons' },
    { id: 'hollywood', name: 'Hollywood' },
    { id: 'anime', name: 'Anime' },
    { id: 'sports', name: 'Sports' },
    { id: 'music', name: 'Music' }
  ];

  // Filter designs
  $: filteredDesigns = designs.filter(design => {
    const matchesCategory = selectedCategory === 'all' || design.category === selectedCategory;
    const matchesSearch = design.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         design.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  function selectDesign(design) {
    dispatch('designSelect', { design });
  }
</script>

<div class="space-y-6">
  <!-- Search -->
  <div class="relative">
    <input
      type="text"
      placeholder="Search designs..."
      bind:value={searchQuery}
      class="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    />
    <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
    </svg>
  </div>

  <!-- Category Filter -->
  <div class="flex flex-wrap gap-2">
    {#each categories as category}
      <button
        class="px-3 py-1 rounded-full text-sm font-medium transition-colors"
        class:bg-blue-600={selectedCategory === category.id}
        class:text-white={selectedCategory === category.id}
        class:bg-gray-200={selectedCategory !== category.id}
        class:text-gray-700={selectedCategory !== category.id}
        on:click={() => selectedCategory = category.id}
      >
        {category.name}
      </button>
    {/each}
  </div>

  <!-- Design Grid -->
  <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
    {#each filteredDesigns as design}
      <button
        class="group relative aspect-square bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        on:click={() => selectDesign(design)}
      >
        <img
          src={design.image}
          alt={design.name}
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity">
          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
            <h4 class="text-white text-xs font-medium">{design.name}</h4>
          </div>
        </div>
      </button>
    {/each}
  </div>

  {#if filteredDesigns.length === 0}
    <div class="text-center py-8">
      <p class="text-gray-500">No designs found matching your criteria.</p>
    </div>
  {/if}
</div>
