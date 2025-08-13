<script>
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();

  let fileInput;
  let dragActive = false;
  let uploading = false;
  let previewUrl = null;

  function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
      processFile(file);
    }
  }

  function handleDrop(event) {
    event.preventDefault();
    dragActive = false;
    
    const file = event.dataTransfer.files[0];
    if (file) {
      processFile(file);
    }
  }

  function handleDragOver(event) {
    event.preventDefault();
    dragActive = true;
  }

  function handleDragLeave() {
    dragActive = false;
  }

  async function processFile(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    uploading = true;

    try {
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        previewUrl = e.target.result;
        dispatch('imageUpload', { image: previewUrl });
        uploading = false;
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error processing file:', error);
      uploading = false;
    }
  }

  function removeImage() {
    previewUrl = null;
    fileInput.value = '';
    dispatch('imageUpload', { image: null });
  }
</script>

<div class="space-y-4">
  {#if !previewUrl}
    <!-- Upload Area -->
    <div
      class="border-2 border-dashed rounded-lg p-8 text-center transition-colors"
      class:border-blue-500={dragActive}
      class:bg-blue-50={dragActive}
      class:border-gray-300={!dragActive}
      on:drop={handleDrop}
      on:dragover={handleDragOver}
      on:dragleave={handleDragLeave}
    >
      {#if uploading}
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p class="text-gray-600">Processing image...</p>
      {:else}
        <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" stroke="currentColor" fill="none" viewBox="0 0 48 48">
          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        
        <p class="text-lg font-medium text-gray-900 mb-2">Upload your design</p>
        <p class="text-sm text-gray-600 mb-4">
          Drag and drop an image here, or click to select
        </p>
        
        <button
          type="button"
          class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          on:click={() => fileInput.click()}
        >
          Choose File
        </button>
        
        <p class="text-xs text-gray-500 mt-4">
          Supported formats: JPG, PNG, GIF • Max size: 5MB
        </p>
      {/if}
    </div>

    <input
      bind:this={fileInput}
      type="file"
      accept="image/*"
      class="hidden"
      on:change={handleFileSelect}
    />
  {:else}
    <!-- Image Preview -->
    <div class="bg-gray-100 rounded-lg p-4">
      <div class="flex items-center justify-between mb-3">
        <h4 class="font-medium">Your Image</h4>
        <button
          class="text-red-600 hover:text-red-800 text-sm font-medium"
          on:click={removeImage}
        >
          Remove
        </button>
      </div>
      
      <div class="relative bg-white rounded border p-4">
        <img
          src={previewUrl}
          alt="Uploaded design"
          class="max-w-full max-h-48 mx-auto object-contain"
        />
      </div>
      
      <p class="text-xs text-gray-600 mt-2 text-center">
        Image uploaded successfully
      </p>
    </div>
  {/if}

  <!-- Upload Guidelines -->
  <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
    <h4 class="font-medium text-yellow-800 mb-2">Image Guidelines:</h4>
    <ul class="text-sm text-yellow-700 space-y-1">
      <li>• Use high-resolution images for best print quality</li>
      <li>• Recommended size: 300 DPI, 10"x10" minimum</li>
      <li>• Avoid copyrighted images</li>
      <li>• PNG format recommended for designs with transparency</li>
    </ul>
  </div>
</div>
