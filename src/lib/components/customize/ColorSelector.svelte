<script>
  export let colors = [];
  export let selectedColor = 'white';
</script>

<div class="grid grid-cols-4 sm:grid-cols-8 gap-3">
  {#each colors as color}
    <button
      class="w-12 h-12 rounded-full border-2 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      class:ring-2={selectedColor === color.value}
      class:ring-blue-500={selectedColor === color.value}
      class:ring-offset-2={selectedColor === color.value}
      style="background-color: {color.hex}; border-color: {color.hex === '#FFFFFF' ? '#e5e7eb' : color.hex}"
      on:click={() => selectedColor = color.value}
      title={color.name}
    >
      {#if selectedColor === color.value}
        <svg class="w-6 h-6 mx-auto" fill={color.hex === '#FFFFFF' ? '#000000' : '#FFFFFF'} viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
        </svg>
      {/if}
    </button>
  {/each}
</div>

<!-- Selected Color Name -->
<div class="mt-3 text-center">
  <span class="text-sm font-medium text-gray-700">
    Selected: {colors.find(c => c.value === selectedColor)?.name}
  </span>
</div>
