<template>
  <div @click="useDialog.toggleDialog()">
    <slot />
  </div>
  <el-dialog
    v-model="useDialog.isDialogActive.value"
    append-to-body
    style="border-radius: 10px; max-width: 1024px; width: 90%"
  >
    <template #header> </template>

    <div class="mx-4 mt-4 flex items-center gap-2">
      <el-button
        type="default"
        @click="
          () => {
            useDialog.toggleDialog();
          }
        "
        class="w-full"
        size="large"
      >
        <shared-typography
          tag="span"
          variant="body-medium"
          weight="semibold"
          :label="'Cancel'"
        />
      </el-button>
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import useDialogComposable from "~/composables/shared/use-dialog";

defineProps({
  onCreateSuccess: {
    type: Function,
    default: () => {},
  },
});

const emit = defineEmits(["cancel"]);

const useDialog = useDialogComposable();

watch(useDialog.isDialogActive, () => {});
</script>
