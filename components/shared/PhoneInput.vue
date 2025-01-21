<template>
  <div class="w-full">
    <shared-typography tag="p" variant="body-small" :label="label" />

    <el-input
      v-bind="$attrs"
      class="rounded-md" 
    >
      <template #prepend>
        <el-select v-model="select" style="width: 70px">
          <template #label="{ value }">
            <div v-if="value" class="flex gap-2 items-center">
              <img :src="value.flag" :alt="value.name" class="w-4 h-4 object-cover rounded-full" />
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
      <div>
        hello
      </div>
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
