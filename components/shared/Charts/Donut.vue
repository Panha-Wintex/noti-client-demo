<template>
  <client-only>
    <div class="donut flex items-center justify-center ">
      <VueApexCharts
        type="donut"
        width="216"
        :options="options"
        :series="isZero() ? [1, ...series] : series"
      />
    </div>
  </client-only>
</template>

<script lang="ts" setup>
import VueApexCharts from "vue3-apexcharts";

const isZero = () => {
  return props.series.reduce((a: any, b: any) => a + b) === 0;
};

const props = defineProps({
  series: {
    type: Array,
    default: [],
  },
  labels: {
    type: Array,
    default: [],
  },
  colors: {
    type: Array,
    default: [],
  },
});

const options = ref({
  chart: {
    width: 200,  // 👈 Custom width (px or string like '100%')
    height: 200,
    type: "donut",
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    pie: {

      donut: {
        size: "70%",
        
        labels: {
          show: false,
        },
      },
    },
  },

  dataLabels: {
    enabled: false,
  },
  tooltip: {
    enabled: false,
  },
  legend: {
    show:false
  },
  labels: isZero() ? ["empty", ...props.labels] : props.labels,
  colors: isZero() ? ["#f0f0f0", ...props.colors] : props.colors,
  responsive: [
    {
      breakpoint: 480,
      options: {
        legend: {
          position: "bottom",
        },
      },
    },
  ],
});
</script>
