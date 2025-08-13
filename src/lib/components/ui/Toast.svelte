<!-- src/lib/components/ui/Toast.svelte -->
<script>
  import { onMount } from 'svelte'
  import { toastStore } from '$lib/stores/toast.js'
  import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-svelte'
  
  let toasts = []
  
  onMount(() => {
    const unsubscribe = toastStore.subscribe(value => {
      toasts = value
    })
    
    return unsubscribe
  })
  
  function removeToast(id) {
    toastStore.remove(id)
  }
  
  function getToastIcon(type) {
    switch (type) {
      case 'success': return CheckCircle
      case 'error': return AlertCircle
      case 'warning': return AlertTriangle
      default: return Info
    }
  }
  
  function getToastStyles(type) {
    switch (type) {
      case 'success': return 'bg-green-50 border-green-200 text-green-800'
      case 'error': return 'bg-red-50 border-red-200 text-red-800'
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      default: return 'bg-blue-50 border-blue-200 text-blue-800'
    }
  }
</script>

<!-- Toast Container -->
{#if toasts.length > 0}
  <div class="fixed top-20 right-4 z-50 space-y-3 max-w-sm w-full">
    {#each toasts as toast (toast.id)}
      <div 
        class="animate-slide-down border rounded-2xl p-4 shadow-lg backdrop-blur-sm {getToastStyles(toast.type)}"
        role="alert"
      >
        <div class="flex items-start space-x-3">
          <svelte:component 
            this={getToastIcon(toast.type)} 
            class="h-5 w-5 mt-0.5 flex-shrink-0" 
          />
          <div class="flex-1 min-w-0">
            {#if toast.title}
              <h4 class="font-semibold text-sm">{toast.title}</h4>
            {/if}
            <p class="text-sm {toast.title ? 'mt-1' : ''}">{toast.message}</p>
          </div>
          {#if toast.dismissible}
            <button 
              on:click={() => removeToast(toast.id)}
              class="flex-shrink-0 hover:opacity-75 transition-opacity"
            >
              <X class="h-4 w-4" />
            </button>
          {/if}
        </div>
      </div>
    {/each}
  </div>
{/if}