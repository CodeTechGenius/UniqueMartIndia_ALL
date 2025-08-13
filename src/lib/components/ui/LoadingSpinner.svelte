
<!-- src/lib/components/ui/LoadingSpinner.svelte -->
<script>
  export let size = 'md' // sm, md, lg, xl
  export let color = 'blue' // blue, gray, white
  
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }
  
  const colorClasses = {
    blue: 'border-blue-600',
    gray: 'border-gray-600',
    white: 'border-white'
  }
</script>

<div class="flex items-center justify-center">
  <div 
    class="animate-spin rounded-full border-4 border-gray-200 {sizeClasses[size]} {colorClasses[color]}"
    style="border-top-color: transparent;"
    role="status"
    aria-label="Loading"
  >
    <span class="sr-only">Loading...</span>
  </div>
</div>
