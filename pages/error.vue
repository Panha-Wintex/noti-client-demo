<script setup lang="ts">
import type { NuxtError } from "#app";

definePageMeta({
  layout: false,
});

const props = defineProps({
  error: Object as () => NuxtError,
});

const route = useRoute();

// Get error data from multiple sources
const getErrorData = () => {
  // First try to get from sessionStorage (client-side)
  if (process.client && sessionStorage.getItem("errorData")) {
    try {
      const storedError = JSON.parse(
        sessionStorage.getItem("errorData") || "{}"
      );
      // Clear the stored error after reading
      sessionStorage.removeItem("errorData");
      return storedError;
    } catch (e) {
      console.error("Error parsing stored error data:", e);
    }
  }

  // Then try to get from query parameters (server-side)
  if (route.query.statusCode || route.query.message) {
    return {
      statusCode: route.query.statusCode
        ? parseInt(route.query.statusCode as string)
        : undefined,
      statusMessage: route.query.statusMessage as string,
      message: route.query.message as string,
    };
  }

  // Finally fallback to props.error
  return props.error;
};

const errorData = ref(getErrorData());

// Handle different types of errors
const getErrorMessage = () => {
  const error = errorData.value;
  if (error?.message?.includes("Network Error")) {
    return "Network connection problem. Please check your internet connection.";
  }
  if (error?.message?.includes("Cannot read properties of undefined")) {
    return "Error loading data. Please try again.";
  }
  return error?.message || "An unexpected error occurred. Please try again.";
};

const getErrorTitle = () => {
  const error = errorData.value;
  if (error?.statusCode) {
    return `Error ${error.statusCode}`;
  }
  if (error?.message?.includes("Network Error")) {
    return "Connection Problem";
  }
  return "An Error Occurred";
};

const handleGoBack = () => {
  if (process.client) {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigateTo("/", { external: true });
    }
  }
};
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100"
  >
    <div
      class="max-w-lg w-full mx-auto text-center p-8 bg-white rounded-2xl shadow-2xl border-2 border-gray-300"
    >
      <div class="mb-8">
        <div
          class="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center shadow-2xl border-4 border-red-500"
        >
          <svg
            class="w-12 h-12 text-red-500 drop-shadow-md"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="3"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            ></path>
          </svg>
        </div>

        <h1 class="text-4xl font-bold text-gray-900 mb-2 drop-shadow-sm">
          {{ getErrorTitle() }}
        </h1>

        <h2 class="text-xl font-semibold text-gray-800 mb-4">
          {{ errorData?.statusMessage || "An error occurred" }}
        </h2>

        <p class="text-gray-700 mb-8 leading-relaxed">
          {{ getErrorMessage() }}
        </p>
      </div>

      <div class="flex justify-center">
        <button
          @click="handleGoBack"
          class="w-full max-w-xs bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 border-2 border-blue-500"
        >
          🔄 Try again
        </button>
      </div>
    </div>
  </div>
</template>
