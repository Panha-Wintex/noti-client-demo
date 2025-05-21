<template>
  <el-upload
    drag
    :show-file-list="false"
    :auto-upload="false"
    accept="#"
    :on-change="onHandleUpload"
    list-type="picture"
    :class="state.size && 'hidden'"
  >
    <div :class="['flex flex-col justify-center items-center']">
      <div
        class="p-2 border border-1 border-secondary-200 rounded-lg dark:border-slate-200"
      >
        <svg
          width="20"
          height="18"
          viewBox="0 0 20 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.66406 12.3333L9.9974 9M9.9974 9L13.3307 12.3333M9.9974 9V16.5M16.6641 12.9524C17.682 12.1117 18.3307 10.8399 18.3307 9.41667C18.3307 6.88536 16.2787 4.83333 13.7474 4.83333C13.5653 4.83333 13.3949 4.73833 13.3025 4.58145C12.2158 2.73736 10.2094 1.5 7.91406 1.5C4.46228 1.5 1.66406 4.29822 1.66406 7.75C1.66406 9.47175 2.36027 11.0309 3.48652 12.1613"
            :stroke="'#344054'"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <div class="mt-4 flex items-center space-x-2">
        <shared-typography
          tag="span"
          variant="body-small"
          weight="semibold"
          :label="'Click to upload'"
          class="whitespace-nowrap text-primary-500 dark:text-white font-semibold"
        />
        <shared-typography
          tag="span"
          variant="body-small"
          weight="normal"
          :label="'or drag and drop'"
          class="text-secondary-800 dark:text-secondary-600 font-normal"
        />
      </div>
      <div class="hidden lg:flex flex-col items-center">
        <shared-typography
          v-if="description"
          tag="span"
          variant="body-extra-small"
          weight="normal"
          :label="$t(description)"
          class="mt-2 text-secondary-800 dark:text-secondary-600"
        />
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="normal"
          :label="`For successful import of supported files: ${accept}`"
          class="text-secondary-800 dark:text-secondary-600"
        />
      </div>
      <div class="flex flex-col items-center lg:hidden">
        <shared-typography
          v-if="description"
          tag="span"
          variant="body-extra-small"
          weight="normal"
          :label="$t(description)"
          class="mt-2 text-secondary-800 dark:text-secondary-600"
        />
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="normal"
          :label="$t('supported_files')"
          class="text-secondary-800 dark:text-secondary-600"
        />
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="normal"
          :label="accept ?? ''"
          class="text-secondary-800 dark:text-secondary-600"
        />
      </div>
    </div>
  </el-upload>
  <div v-if="state.size" class="flex items-center justify-center p-4">
    <img class="max-w-40 max-h-40" :src="state.url" />
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  accept?: string;
  description?: string;
  image?: File | null;
}>();

const emit = defineEmits(["update:image"]);

const state = reactive({
  name: "",
  size: 0,
  file: null as File | null,
  percentage: 0,
  url: "",
});

const onHandleUpload = async (data: any) => {
  state.url = data.url;
  state.name = data.name;
  state.size = data.size;
  emit("update:image", data.raw as File);

  setTimeout(() => {
    state.percentage = 100;
  }, 1000);
};

const onHandleCancelled = () => {
  state.name = "";
  state.size = 0;
  state.file = null;
  state.percentage = 0;
  emit("update:image", null);
};
</script>
