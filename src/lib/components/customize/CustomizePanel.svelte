<script>
  import { createEventDispatcher } from 'svelte';
  import DesignCatalog from './DesignCatalog.svelte';
  import ImageUpload from './ImageUpload.svelte';

  const dispatch = createEventDispatcher();

  export let activeTab = 'designs';
  export let selectedDesign = null;
  export let uploadedImage = null;
  export let customText = '';

  let textInput = '';

  const tabs = [
    { id: 'designs', name: 'Design Catalog', icon: '🎨' },
    { id: 'upload', name: 'Upload Image', icon: '📁' },
    { id: 'text', name: 'Custom Text', icon: '✏️' }
  ];

  function handleDesignSelect(event) {
    dispatch('designSelect', event.detail);
  }

  function handleImageUpload(event) {
    dispatch('imageUpload', event.detail);
  }

  function handleTextChange() {
    dispatch('textChange', { text: textInput });
  }

  // Update text input when customText prop changes
  $: textInput = customText;
</script>

<div class="bg-white rounded-xl shadow-lg overflow-hidden">
  <!-- Tab Headers -->
  <div class="border-b border-gray-200">
    <nav class="flex">
      {#each tabs as tab}
        <button
          class="flex-1 px-4 py-3 text-sm font-medium text-center border-b-2 transition-colors"
          class:border-blue-500={activeTab === tab.id}
          class:text-blue-600={activeTab === tab.id}
          class:border-transparent={activeTab !== tab.id}
          class:text-gray-500={activeTab !== tab.id}
          on:click={() => activeTab = tab.id}
        >
          <span class="mr-2">{tab.icon}</span>
          <span class="hidden sm:inline">{tab.name}</span>
        </button>
      {/each}
    </nav>
  </div>

  <!-- Tab Content -->
  <div class="p-6">
    {#if activeTab === 'designs'}
      <DesignCatalog on:designSelect={handleDesignSelect} />
    {:else if activeTab === 'upload'}
      <ImageUpload on:imageUpload={handleImageUpload} />
    {:else if activeTab === 'text'}
      <!-- Custom Text Input -->
      <div class="space-y-4">
        <div>
          <label for="customText" class="block text-sm font-medium text-gray-700 mb-2">
            Enter your custom text
          </label>
          <textarea
            id="customText"
            bind:value={textInput}
            on:input={handleTextChange}
            placeholder="Enter your text here..."
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            maxlength="100"
          ></textarea>
          <p class="text-xs text-gray-500 mt-1">
            {textInput.length}/100 characters
          </p>
        </div>

        <!-- Text Styling Options -->
        <div class="space-y-4">
          <h4 class="font-medium text-gray-900">Text Options</h4>
          
          <!-- Font Family -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Font</label>
            <select class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option value="arial">Arial</option>
              <option value="helvetica">Helvetica</option>
              <option value="times">Times New Roman</option>
              <option value="courier">Courier</option>
              <option value="impact">Impact</option>
            </select>
          </div>

          <!-- Font Size -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Size</label>
            <input
              type="range"
              min="12"
              max="48"
              value="24"
              class="w-full"
            />
          </div>

          <!-- Text Alignment -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Alignment</label>
            <div class="flex space-x-2">
              <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Left</button>
              <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 bg-blue-50 border-blue-500">Center</button>
              <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Right</button>
            </div>
          </div>
        </div>

        <!-- Text Preview -->
        {#if textInput.trim()}
          <div class="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 class="font-medium text-gray-900 mb-2">Text Preview</h4>
            <div class="bg-white p-4 rounded border text-center">
              <span class="text-lg font-medium">{textInput}</span>
            </div>
          </div>
        {/if}
      </div>
    {/if}
  </div>
</div>
