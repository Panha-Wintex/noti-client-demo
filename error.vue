<script setup lang="ts">
import type { NuxtError } from "#app";

// definePageMeta({
//   layout: false,
// });

const props = defineProps({
  error: Object as () => NuxtError,
});

// Handle 401 errors by redirecting to login
if (props.error?.statusCode === 401) {
  navigateTo("/");
}

function handleError() {
  clearError({ redirect: "/" });
}
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4"
  >
    <div
      class="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:scale-[1.02]"
    >
      <!-- Error Icon -->
      <div class="flex justify-center mb-6">
        <div
          class="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center"
        >
          <svg
            class="w-10 h-10 text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
      </div>

      <!-- Error Content -->
      <div class="text-center">
        <h1 class="text-6xl font-bold text-gray-800 mb-4">
          {{ props.error?.statusCode }}
        </h1>
        <p class="text-xl text-gray-600 mb-8">
          {{ props.error?.message || "Something went wrong" }}
        </p>

        <!-- Back Home Button -->
        <button
          @click="handleError"
          class="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <svg
            class="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          Back to Home
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
