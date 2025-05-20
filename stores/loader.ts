import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useLoaderStore = defineStore('loader', () => {
  const _loading = ref<boolean>(false);

  const loading = computed<boolean>({
    get: () => _loading.value,
    set: (value: boolean) => {
      if (value === true) {
        _loading.value = value;
      } else {
        setTimeout(() => {
          _loading.value = value;
        }, 250);
      }
    }
  });

  return { loading };
});