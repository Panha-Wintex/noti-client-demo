<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />

    <el-input
      v-bind="$attrs"
      class="rounded-md el-input" 
    >
      <template #prepend>
        <el-select v-model="select" class="!w-[70px]">
          <template #label="{ value }">
            <div v-if="value" class="flex gap-2 items-center">
              <img :src="value.flag" :alt="value.name" class="w-6 h-6 object-cover rounded-full" />
            </div>
          </template>
          <el-option
            v-for="country in countries"
            :key="country.name"
            :label="country.name"
            :value="country"
          >
            <div class="flex gap-2 items-center">
              <img :src="country.flag" :alt="country.name" class="w-4 h-4 object-cover rounded-full" />
              <shared-typography tag="p" variant="body-small" :label="country.name" />
            </div>
          </el-option>
        </el-select>
      </template>
    </el-input>
  </div>
</template>

<script setup lang="ts">
import countries from '../../data/country.json';

interface Country {
  name: string,
  flag: string,
  countryCode: string,
  phoneCode: string
}

interface Props {
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
})

const select = defineModel<Country>('select', {required: false})

select.value = countries[0]

defineOptions({
  inheritAttrs: false
})

</script>

<style scoped>

::v-deep .el-select__wrapper{
  min-height: 44px !important;
}

::v-deep .el-input__wrapper {
  border-bottom-right-radius: 10px !important;
  border-top-right-radius: 10px !important;
  border-bottom-left-radius: 0px !important;
  border-top-left-radius: 0px !important;
}

::v-deep .el-select__wrapper {
  border-bottom-right-radius: 0px !important;
  border-top-right-radius: 0px !important;
  border-bottom-left-radius: 10px !important;
  border-top-left-radius: 10px !important;
}
 
 ::v-deep .el-input-group__prepend {
  border-bottom-right-radius: 0px !important;
  border-top-right-radius: 0px !important;
  border-bottom-left-radius: 10px !important;
  border-top-left-radius: 10px !important;
 }
</style>