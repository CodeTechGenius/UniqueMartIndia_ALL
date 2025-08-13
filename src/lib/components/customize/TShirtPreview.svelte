<script>
  export let color = 'white';
  export let design = null;
  export let uploadedImage = null;
  export let customText = '';

  // Color mappings for t-shirt display
  const colorMap = {
    white: '#FFFFFF',
    black: '#000000',
    navy: '#1E293B',
    red: '#DC2626',
    blue: '#2563EB',
    green: '#16A34A',
    yellow: '#EAB308',
    pink: '#EC4899'
  };

  $: tshirtColor = colorMap[color] || '#FFFFFF';
  $: hasContent = design || uploadedImage || customText.trim();
</script>

<div class="relative w-full max-w-md mx-auto">
  <!-- T-Shirt SVG -->
  <div class="relative">
    <svg
      viewBox="0 0 300 350"
      class="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- T-Shirt Shape -->
      <path
        d="M50 80 L50 50 L80 50 L80 30 L220 30 L220 50 L250 50 L250 80 L280 80 L280 120 L250 120 L250 320 L50 320 L50 120 L20 120 L20 80 Z"
        fill={tshirtColor}
        stroke="#e5e7eb"
        stroke-width="2"
      />
      
      <!-- Design Area -->
      <rect
        x="100"
        y="100"
        width="100"
        height="100"
        fill="transparent"
        stroke="#d1d5db"
        stroke-width="1"
        stroke-dasharray="5,5"
        opacity="0.5"
      />
    </svg>

    <!-- Design Content Overlay -->
    {#if hasContent}
      <div class="absolute top-[28%] left-1/2 transform -translate-x-1/2 w-[33%] h-[28%] flex items-center justify-center">
        {#if design}
          <img
            src={design.image}
            alt={design.name}
            class="max-w-full max-h-full object-contain"
          />
        {:else if uploadedImage}
          <img
            src={uploadedImage}
            alt="Uploaded design"
            class="max-w-full max-h-full object-contain"
          />
        {:else if customText.trim()}
          <div class="text-center">
            <span
              class="text-xs sm:text-sm font-bold"
              style="color: {color === 'white' || color === 'yellow' ? '#000000' : '#FFFFFF'}"
            >
              {customText}
            </span>
          </div>
        {/if}
      </div>
    {/if}

    <!-- No Content Message -->
    {#if !hasContent}
      <div class="absolute top-[35%] left-1/2 transform -translate-x-1/2 text-center">
        <p class="text-xs text-gray-500">
          Select a design, upload image,<br />or add custom text
        </p>
      </div>
    {/if}
  </div>

  <!-- Color Label -->
  <div class="text-center mt-3">
    <span class="text-sm font-medium text-gray-700 capitalize">{color} T-Shirt</span>
  </div>
</div>
