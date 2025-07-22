import { defineStore } from "pinia";

export const usePermissionsStore = defineStore("permission", () => {
  const permission = ref<string[]>([]);

  return { permission };
});
