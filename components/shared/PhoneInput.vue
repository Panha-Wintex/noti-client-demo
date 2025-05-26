<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />

    <el-input v-bind="$attrs" class="rounded-md el-input">
      <template #prepend>
        <el-select
          :disabled="disabledCountrySelection"
          v-model="selectCountry"
          class="!w-[70px]"
        >
          <template #label="{ value }">
            <div v-if="value" class="flex gap-2 items-center">
              <img
                :src="`https://flagcdn.com/w40/${selectCountry?.alpha2.toLowerCase()}.png`"
                :alt="value.name"
                class="w-6 h-6 object-cover rounded-full"
              />
            </div>
          </template>
          <el-option
            v-for="country in countries"
            :key="country.name"
            :label="country.name"
            :value="country"
          >
            <div class="flex gap-2 items-center">
              <img
                :src="`https://flagcdn.com/w40/${country?.alpha2.toLowerCase()}.png`"
                :alt="country.alpha2"
                class="w-6 h-6 object-cover rounded-full"
              />
              <shared-typography
                tag="p"
                variant="body-small"
                class="text-secondary-800"
                :label="country.name"
              />
            </div>
          </el-option>
        </el-select>
      </template>
      <template #prefix>
        <shared-typography
          tag="p"
          variant="body-small"
          class="pt-[2px] text-black"
          weight="semibold"
          :label="`(${selectCountry?.dialing_code! ?? '00'})`"
        />
      </template>
    </el-input>
  </div>
</template>

<script setup lang="ts">
import { useCountryComposable } from "~/composables/country/use.country.composable";
import type { CountryDTO } from "~/types/dto/country/country.dto";

defineProps({
  label: {
    type: String,
    required: true,
  },
  disabledCountrySelection: {
    type: Boolean,
    required: false,
  },
});

const { countries, get } = useCountryComposable();
const { config } = useWebConfigStore()

const selectCountry = ref<CountryDTO>();

const select = defineModel<CountryDTO>("select", {
  required: false,
});
const uid = defineModel<string>("uid", {
  required: false,
});

await get(config?.brand_key as string)

watch(selectCountry, () => {
  select.value = selectCountry.value;
  uid.value = selectCountry.value?.uid;
});

if (!selectCountry.value?.uid) {
  selectCountry.value =
    countries.value?.find((country) => country.name.toLowerCase() === "cambodia") ||
    undefined;
}

defineOptions({
  inheritAttrs: false,
});
</script>

<style scoped>
:deep(.el-input__wrapper) {
  border-bottom-right-radius: 10px !important;
  border-top-right-radius: 10px !important;
  border-bottom-left-radius: 0px !important;
  border-top-left-radius: 0px !important;
}

:deep(.el-select__wrapper) {
  min-height: 46px !important;
}

:deep(.el-select__wrapper) {
  border-bottom-right-radius: 0px !important;
  border-top-right-radius: 0px !important;
  border-bottom-left-radius: 10px !important;
  border-top-left-radius: 10px !important;
}

:deep(.el-input-group__prepend) {
  border-bottom-right-radius: 0px !important;
  border-top-right-radius: 0px !important;
  border-bottom-left-radius: 10px !important;
  border-top-left-radius: 10px !important;
}
</style>
