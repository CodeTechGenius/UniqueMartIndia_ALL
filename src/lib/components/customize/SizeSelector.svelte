<script>
  export let sizes = [];
  export let selectedSize = 'M';
</script>

<div class="grid grid-cols-3 sm:grid-cols-6 gap-3">
  {#each sizes as size}
    <button
      class="px-4 py-3 border-2 rounded-lg font-medium transition-all duration-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      class:border-blue-500={selectedSize === size.value}
      class:bg-blue-50={selectedSize === size.value}
      class:text-blue-700={selectedSize === size.value}
      class:border-gray-300={selectedSize !== size.value}
      on:click={() => selectedSize = size.value}
    >
      <div class="text-center">
        <div class="font-bold">{size.name}</div>
        {#if size.price > 0}
          <div class="text-xs text-gray-500 mt-1">+₹{size.price}</div>
        {/if}
      </div>
    </button>
  {/each}
</div>

<!-- Size Guide Link -->
<div class="mt-3 text-center">
  <button class="text-sm text-blue-600 hover:text-blue-800 underline">
    Size Guide
  </button>
</div>
