<template>
  <ClientOnly>
    <VueApexCharts
      type="radialBar"
      width="280"
      :options="options"
      :series="[percentage]"
    />
  </ClientOnly>
</template>

<script lang="ts" setup>
import VueApexCharts from "vue3-apexcharts";

const props = defineProps({
  percentage: {
    type: Number,
    default: 0,
  },
  color: {
    type: String,
    default: "#155EEF",
  },
});

const options = ref({
  chart: {
    type: "radialBar",
    toolbar: {
      show: false,
    },
  },
  colors: [props.color],
  plotOptions: {
    radialBar: {
      hollow: {
        margin: 0,
        size: "50%",
      },
      track: {
        background: "#EAECF0",
      },
      dataLabels: {
        showOn: "always",
        name: {
          offsetY: 10,
          show: true,
          color: "#344054",
          fontFamily: "IBM Plex Sans Thai",
          fontSize: "12px",
          fontWeight: "medium",
        },
        value: {
          offsetY: 20,
          color: "#101828",
          fontSize: "20px",
          fontWeight: "bold",
          show: true,
          fontFamily: "IBM Plex Sans Thai",
        },
      },
    },
  },

  labels: ["success rate"],
});
</script>
