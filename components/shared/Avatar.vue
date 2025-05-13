<template>
  <img
    v-if="src"
    :src="src"
    class="rounded-full"
    :style="`width: ${size}px; height: ${size}px;`"
  />
  <div
    v-else
    :circle="true"
    type="warning"
    size="large"
    class="rounded-full flex items-center justify-center"
    :style="`width: ${size}px; height: ${size}px; background: linear-gradient(143.29deg, #FF6A04 15.11%, #661FBD 93.94%);`"
  >
    <shared-typography
      tag="span"
      variant="body-small"
      weight="medium"
      class="text-white leading-none"
      :style="`font-size: ${size / 3}px`"
      :label="getAbbriavatedName()"
    />
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  size: {
    type: Number,
    default: 40,
  },
  src: {
    type: String as PropType<string | null>,
    required: false,
  },
  firstname: {
    type: String,
  },
  lastname: {
    type: String,
  },
});

const getAbbriavatedName = () => {
  const f = props.firstname ? props.firstname.charAt(0).toUpperCase() : "";
  const l = props.lastname ? props.lastname.charAt(0).toUpperCase() : "";

  return `${f}${l}`;
};
</script>
