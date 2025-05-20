<template>
  <el-upload
    v-if="!state.name || !state.size"
    drag
    :show-file-list="false"
    :auto-upload="false"
    :accept="accept"
    :on-change="onHandleUpload"
  >
    <div class="flex flex-col justify-center items-center">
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
  <div
    v-else
    class="border border-secondary-200 rounded-lg dark:bg-slate-700 dark:border-slate-200 flex justify-between p-4 w-full"
  >
    <div class="flex gap-2 w-full">
      <div>
        <svg
          width="17"
          height="19"
          viewBox="0 0 17 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.6668 5.33464V5.16797C14.6668 3.76784 14.6668 3.06777 14.3943 2.53299C14.1547 2.06259 13.7722 1.68014 13.3018 1.44045C12.767 1.16797 12.067 1.16797 10.6668 1.16797H5.3335C3.93336 1.16797 3.2333 1.16797 2.69852 1.44045C2.22811 1.68014 1.84566 2.06259 1.60598 2.53299C1.3335 3.06777 1.3335 3.76784 1.3335 5.16797V13.8346C1.3335 15.2348 1.3335 15.9348 1.60598 16.4696C1.84566 16.94 2.22811 17.3225 2.69852 17.5622C3.2333 17.8346 3.93336 17.8346 5.3335 17.8346H8.41683M8.41683 8.66797H4.66683M7.5835 12.0013H4.66683M11.3335 5.33464H4.66683M13.0002 14.5013V9.91797C13.0002 9.22761 13.5598 8.66797 14.2502 8.66797C14.9405 8.66797 15.5002 9.22761 15.5002 9.91797V14.5013C15.5002 15.882 14.3809 17.0013 13.0002 17.0013C11.6195 17.0013 10.5002 15.882 10.5002 14.5013V11.168"
            stroke="#98A2B3"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <div class="flex flex-col w-[90%]">
        <shared-typography
          tag="span"
          variant="body-small"
          weight="medium"
          :label="state.name"
          class="text-secondary-900 dark:text-button-secondary"
        />
        <div class="flex items-center gap-2 w-full">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="normal"
            :label="formatFileSize(state.size)"
            class="text-secondary-800 dark:text-secondary-600"
          />
          <shared-typography
            tag="span"
            variant="body-small"
            weight="normal"
            label="-"
            class="text-secondary-800 dark:text-secondary-600"
          />
          <shared-typography
            tag="span"
            variant="body-small"
            weight="normal"
            :label="`${state.percentage}% uploaded`"
            class="text-secondary-800 dark:text-secondary-600"
          />
        </div>
        <div class="hidden lg:flex">
          <el-progress
            :percentage="state.percentage"
            color="#155EEF"
            style="width: 100%"
          />
        </div>
        <div class="lg:hidden">
          <el-progress
            :percentage="state.percentage"
            color="#155EEF"
            style="width: 100%"
          />
        </div>
      </div>
      <div
        @click="onHandleCancelled"
        class="flex justify-end cursor-pointer w-[10%]"
      >
        <svg
          width="18"
          height="20"
          viewBox="0 0 18 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.3333 4.99935V4.33268C12.3333 3.39926 12.3333 2.93255 12.1517 2.57603C11.9919 2.26243 11.7369 2.00746 11.4233 1.84767C11.0668 1.66602 10.6001 1.66602 9.66667 1.66602H8.33333C7.39991 1.66602 6.9332 1.66602 6.57668 1.84767C6.26308 2.00746 6.00811 2.26243 5.84832 2.57603C5.66667 2.93255 5.66667 3.39926 5.66667 4.33268V4.99935M7.33333 9.58268V13.7493M10.6667 9.58268V13.7493M1.5 4.99935H16.5M14.8333 4.99935V14.3327C14.8333 15.7328 14.8333 16.4329 14.5608 16.9677C14.3212 17.4381 13.9387 17.8205 13.4683 18.0602C12.9335 18.3327 12.2335 18.3327 10.8333 18.3327H7.16667C5.76654 18.3327 5.06647 18.3327 4.53169 18.0602C4.06129 17.8205 3.67883 17.4381 3.43915 16.9677C3.16667 16.4329 3.16667 15.7328 3.16667 14.3327V4.99935"
            :stroke="'#344054'"
            stroke-width="1.66667"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { formatFileSize } from "~/helpers/file";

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
});

const onHandleUpload = async (data: any) => {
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
