<!-- src/lib/components/auth/LoginModal.svelte -->
<script>
  import { X, Phone, Shield, ArrowRight, Check } from 'lucide-svelte'
  import { showLoginModal } from '$lib/stores/ui.js'
  import { createEventDispatcher } from 'svelte'
  import {loginUser} from '../../../store/store'
  
  const dispatch = createEventDispatcher()
  
  // Modal states
  let step = 'phone' // 'phone', 'otp', 'success'
  let phoneNumber = ''
  let otp = ''
  let isLoading = false
  let otpData=''
  let error = ''
  let countdown = 0
  let countdownInterval
  let otpErrorMsg=""
  // OTP input references
  let otpInputs = []
  
  function closeModal() {
    showLoginModal.set(false)
    resetForm()
  }
  
  function resetForm() {
    step = 'phone'
    phoneNumber = ''
    otp = ''
    error = ''
    isLoading = false
    countdown = 0
    if (countdownInterval) {
      clearInterval(countdownInterval)
    }
  }
  
  function validatePhoneNumber(phone) {
    // Indian phone number validation
    const phoneRegex = /^[6-9]\d{9}$/
    return phoneRegex.test(phone.replace(/\D/g, ''))
  }
  
  async function sendOTP() {
    if (!validatePhoneNumber(phoneNumber)) {
      error = 'Please enter a valid 10-digit mobile number'
      return
    }
    
    isLoading = true
    error = ''
    
    try {
      // Simulate API call
      let response = await fetch(`/api/login?mobileNo=${phoneNumber}`)
      let {error,errorMsg,data} = await response.json()
      otpData = data
    
      // Mock success
      step = 'otp'
      startCountdown()
      
      // Focus first OTP input
      setTimeout(() => {
        if (otpInputs[0]) {
          otpInputs[0].focus()
        }
      }, 100)
      
    } catch (err) {
      error = 'Failed to send OTP. Please try again.'
    } finally {
      isLoading = false
    }
  }
  
  function startCountdown() {
    countdown = 30
    countdownInterval = setInterval(() => {
      countdown--
      if (countdown <= 0) {
        clearInterval(countdownInterval)
      }
    }, 1000)
  }
  
  async function verifyOTP() {
    if (otp.length !== 4) {
      error = 'Please enter complete 4-digit OTP'
      return
    }
    
    isLoading = true
    error = ''
    
    try {
      // Simulate API call
      let response = await fetch(`/api/login`,{
        method: 'POST',
        headers: {
            "content-type":"application/json"
        },
        body: JSON.stringify({mobileNo:phoneNumber,id:otpData.id,otp})
      })
      let {error:lerror,errorMsg,login} = await response.json()
       if(lerror) {
        error=errorMsg
        return
       }
      if(login){
      // Mock success
      $loginUser=phoneNumber
      step = 'success'
      
      // Auto close after success
      setTimeout(() => {
        closeModal()
        // Dispatch login success event
        dispatch('loginSuccess', { phone: phoneNumber })
      }, 2000)
    }
    } catch (err) {
      error = 'Invalid OTP. Please try again.'
      otp = ''
      // Focus first input again
      if (otpInputs[0]) {
        otpInputs[0].focus()
      }
    } finally {
      isLoading = false
    }
  }
  
  function handleOTPInput(event, index) {
    const value = event.target.value.replace(/\D/g, '') // Only digits
    
    if (value.length > 1) {
      // Handle paste
      const digits = value.slice(0, 4).split('')
      digits.forEach((digit, i) => {
        if (otpInputs[i]) {
          otpInputs[i].value = digit
        }
      })
      otp = digits.join('')
      
      // Focus last filled input or submit
      const lastIndex = Math.min(digits.length - 1, 3)
      if (otpInputs[lastIndex + 1]) {
        otpInputs[lastIndex + 1].focus()
      }
    } else {
      event.target.value = value
      
      // Update OTP string
      let newOtp = ''
      otpInputs.forEach(input => {
        newOtp += input.value || ''
      })
      otp = newOtp
      
      // Auto-focus next input
      if (value && index < 3 && otpInputs[index + 1]) {
        otpInputs[index + 1].focus()
      }
    }
    
    // Auto-submit when complete
    if (otp.length === 4) {
      setTimeout(verifyOTP, 500)
    }
  }
  
  function handleOTPKeydown(event, index) {
    if (event.key === 'Backspace' && !event.target.value && index > 0) {
      otpInputs[index - 1].focus()
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      otpInputs[index - 1].focus()
    }
    if (event.key === 'ArrowRight' && index < 3) {
      otpInputs[index + 1].focus()
    }
  }
  
  function formatPhoneNumber(value) {
    const digits = value.replace(/\D/g, '')
    if (digits.length <= 10) {
      return digits.replace(/(\d{5})(\d{5})/, '$1 $2')
    }
    return phoneNumber
  }
  
  function handlePhoneInput(event) {
    const formatted = formatPhoneNumber(event.target.value)
    phoneNumber = formatted
    error = ''
  }
</script>

<!-- Modal Backdrop -->
<div class="fixed inset-0 z-50 flex items-center justify-center p-4">
  
  <!-- Modal Container -->
  <div class="relative w-full max-w-md">
    
    <!-- Modal Content -->
    <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden animate-fade-in">
      
      <!-- Header -->
      <div class="relative bg-gradient-to-r from-primary-500 to-secondary-500 px-6 py-8 text-white">
        <!-- Close Button -->
        <button 
          on:click={closeModal}
          class="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
        >
          <X class="h-5 w-5" />
        </button>
        
        <!-- Header Content -->
        <div class="text-center">
          <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            {#if step === 'phone'}
              <Phone class="h-8 w-8" />
            {:else if step === 'otp'}
              <Shield class="h-8 w-8" />
            {:else}
              <Check class="h-8 w-8" />
            {/if}
          </div>
          
          <h2 class="text-2xl font-bold mb-2">
            {#if step === 'phone'}
              Welcome Back!
            {:else if step === 'otp'}
              Verify Your Number
            {:else}
              Login Successful!
            {/if}
          </h2>
          
          <p class="text-blue-100">
            {#if step === 'phone'}
              Enter your mobile number to get started
            {:else if step === 'otp'}
              Enter the 4-digit code sent to your phone
            {:else}
              You're now logged in to your account
            {/if}
          </p>
        </div>
      </div>
      
      <!-- Body -->
      <div class="p-6">
        
        {#if step === 'phone'}
          <!-- Phone Number Step -->
          <form on:submit|preventDefault={sendOTP} class="space-y-6">
            
            <!-- Phone Input -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Mobile Number
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span class="text-gray-500 text-sm">+91</span>
                </div>
                <input
                  type="tel"
                  bind:value={phoneNumber}
                  on:input={handlePhoneInput}
                  placeholder="XXXXXXXXXX"
                  maxlength="11"
                  class="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl 
                         bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                         transition-all duration-200 text-lg"
                />
              </div>
            </div>
            
            <!-- Error Message -->
            {#if error}
              <div class="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl p-4">
                <p class="text-red-600 dark:text-red-400 text-sm">{error}</p>
              </div>
            {/if}
            
            <!-- Submit Button -->
            <button 
              type="submit"
              disabled={isLoading || !phoneNumber}
              class="w-full bg-gradient-to-r from-primary-500 to-secondary-500 
                     hover:from-primary-600 hover:to-secondary-600
                     disabled:from-gray-400 disabled:to-gray-400
                     text-white py-4 px-6 rounded-2xl font-medium text-lg
                     transition-all duration-200 transform hover:-translate-y-0.5
                     disabled:transform-none disabled:cursor-not-allowed
                     shadow-lg hover:shadow-xl disabled:shadow-none
                     flex items-center justify-center space-x-2"
            >
              {#if isLoading}
                <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Sending OTP...</span>
              {:else}
                <span>Send OTP</span>
                <ArrowRight class="h-5 w-5" />
              {/if}
            </button>
          </form>
        
        {:else if step === 'otp'}
          <!-- OTP Verification Step -->
          <form on:submit|preventDefault={verifyOTP} class="space-y-6">
            {otpData.otp}
            <!-- OTP Inputs -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Enter 4-digit OTP
              </label>
              <div class="flex space-x-3 justify-center">
                {#each Array(4) as _, i}
                  <input
                    bind:this={otpInputs[i]}
                    type="text"
                    inputmode="numeric"
                    maxlength="1"
                    on:input={(e) => handleOTPInput(e, i)}
                    on:keydown={(e) => handleOTPKeydown(e, i)}
                    class="w-14 h-14 text-center text-2xl font-bold border border-gray-300 dark:border-gray-600 
                           rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 
                           focus:border-transparent text-gray-900 dark:text-white
                           transition-all duration-200"
                  />
                {/each}
              </div>
              
              <!-- Phone Number Display -->
              <p class="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">
                Sent to +91 {phoneNumber}
                <button 
                  type="button"
                  on:click={() => step = 'phone'}
                  class="text-primary-500 hover:text-primary-600 ml-1"
                >
                  Change
                </button>
              </p>
            </div>
            
            <!-- Error Message -->
            {#if error}
              <div class="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl p-4">
                <p class="text-red-600 dark:text-red-400 text-sm text-center">{error}</p>
              </div>
            {/if}
            
            <!-- Resend OTP -->
            <div class="text-center">
              {#if countdown > 0}
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  Resend OTP in {countdown} seconds
                </p>
              {:else}
                <button 
                  type="button"
                  on:click={sendOTP}
                  class="text-sm text-primary-500 hover:text-primary-600 font-medium"
                >
                  Resend OTP
                </button>
              {/if}
            </div>
            
            <!-- Verify Button -->
            <button 
              type="submit"
              disabled={isLoading || otp.length !== 4}
              class="w-full bg-gradient-to-r from-primary-500 to-secondary-500 
                     hover:from-primary-600 hover:to-secondary-600
                     disabled:from-gray-400 disabled:to-gray-400
                     text-white py-4 px-6 rounded-2xl font-medium text-lg
                     transition-all duration-200 transform hover:-translate-y-0.5
                     disabled:transform-none disabled:cursor-not-allowed
                     shadow-lg hover:shadow-xl disabled:shadow-none
                     flex items-center justify-center space-x-2"
            >
              {#if isLoading}
                <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Verifying...</span>
              {:else}
                <span>Verify & Login</span>
                <ArrowRight class="h-5 w-5" />
              {/if}
            </button>
          </form>
        
        {:else}
          <!-- Success Step -->
          <div class="text-center py-8">
            <div class="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check class="h-10 w-10 text-green-600 dark:text-green-400" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome to Unique Mart!
            </h3>
            <p class="text-gray-600 dark:text-gray-400">
              You've successfully logged into your account
            </p>
          </div>
        {/if}
        
        <!-- Terms -->
        <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p class="text-xs text-gray-500 dark:text-gray-400 text-center">
            By continuing, you agree to our 
            <a href="/terms" class="text-primary-500 hover:text-primary-600">Terms of Service</a> 
            and 
            <a href="/privacy" class="text-primary-500 hover:text-primary-600">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</div>