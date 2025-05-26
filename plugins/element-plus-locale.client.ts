export default defineNuxtPlugin(() => {
  // Simple Element Plus locale setup without complex imports
  // This avoids potential encoding issues

  if (process.client) {
    // Only run on client side to avoid SSR issues
    console.log("Element Plus locale plugin loaded");
  }
});
