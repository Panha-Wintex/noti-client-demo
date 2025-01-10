<template>
  <div>
    <shared-typography tag="p" variant="body-small" :label="label" />
    <el-input 
      v-model="input"
      :type="type"
      :placeholder="placeholder"
      :clearable="clearable" 
      :disabled="disabled"
      :prefix-icon="prefixIcon"
      :suffix-icon="suffixIcon"
      :showPassword="showPassword"
      class="rounded-md py-1" 
    />
  </div>
</template>

<script setup lang="ts">

interface Props {
  type?: 'default' | 'password' | 'email';
  label?: string;
  placeholder?: string;
  clearable?: boolean;
  disabled?: boolean; 
  showPassword?: boolean;
  prefixIcon?: Component;
  suffixIcon?: Component;
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  type: 'default',
  clearable: false,
  disabled: false,
})

const input = defineModel<string>('input')

</script>
