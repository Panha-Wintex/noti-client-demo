<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />

    <el-input v-bind="$attrs" class="rounded-md el-input">
      <template #prepend>
        <el-select 
          :disabled="disabledCountrySelection" 
          v-model="selectedCountryUid" 
          :style="{ width: selectedCountry?.uid ? '70px' : '100px' }"
          placeholder="Country"
          @click="handleSelectClick"
        >
          <template #label="{ value }">
            <div v-if="value" class="flex gap-2 items-center">
              <img :src="`https://flagcdn.com/w40/${selectedCountry?.alpha2?.toLowerCase()}.png`" :alt="value.name"
                class="w-6 h-6 object-cover rounded-full" />
            </div>
          </template>
          <el-option v-for="country in countries" :key="country.name" :label="country.name" :value="country.uid">
            <div class="flex gap-2 items-center">
              <img :src="`https://flagcdn.com/w40/${country?.alpha2?.toLowerCase()}.png`" :alt="country.alpha2"
                class="w-6 h-6 object-cover rounded-full" />
              <shared-typography tag="p" variant="body-small" class="text-secondary-800" :label="country.name" />
            </div>
          </el-option>
        </el-select>
      </template>
      <template #prefix>
        <shared-typography tag="p" variant="body-small" class="pt-[2px] text-black" weight="semibold"
          :label="`(${selectedCountry?.dialing_code || '+00'})`" />
      </template>
    </el-input>
  </div>
</template>

<script setup lang="ts">
import { useCountryComposable } from "~/composables/country/use.country.composable";
import type { CountryDTO } from "~/types/dto/country/country.dto";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

interface Props {
  label: string;
  disabledCountrySelection?: boolean;
  defaultCountries?: CountryDTO[]
}

interface EmitEvents {
  (e: "countryChange", value: CountryDTO): void;
}

const props = defineProps<Props>();
const emit = defineEmits<EmitEvents>();

const loading = ref<boolean>(false)
const { countries, get } = useCountryComposable();
const { config } = useWebConfigStore()

countries.value = props.defaultCountries ?? [{
  uid: '',
  name: '',
  alpha2: '',
  dialing_code: '',
  created_at: ''
}]

const selectedCountryUid = defineModel<string>("selectCountryUid", {
  required: false,
});

const selectedCountry = computed<CountryDTO | undefined>(() => {
  if (selectedCountryUid.value) {
    return countries.value?.find((country) => country.uid === selectedCountryUid.value);
  }

  const defaultCountry = countries.value?.find((country) => country?.name?.toLowerCase() === "cambodia") || undefined;
  if (defaultCountry?.uid) {
    selectedCountryUid.value = defaultCountry.uid;
    return defaultCountry;
  }

  // fallback: pick the first country if available
  if (countries.value && countries.value.length > 0) {
    selectedCountryUid.value = countries.value[0].uid;
    return countries.value[0];
  }

  return undefined
})

const handleSelectClick = useDebounceFn(async() => {
  try{
    loading.value = true
    if(props.disabledCountrySelection){
      return
    }
    await get(config?.brand_key as string)
  }
  finally{
    loading.value = false
  }
  
}, DEFAULT_DEBOUNCE_MS)

watch(selectedCountry, () => {
  emit("countryChange", selectedCountry.value!);
}, { immediate: true });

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
