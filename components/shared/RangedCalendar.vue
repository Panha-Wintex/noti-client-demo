<template>
  <div>
    <el-calendar v-model="currentDate"> </el-calendar>
    <p>Selected Range: {{ selectedRange }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";

const currentDate = ref(new Date());
const selectedRange = ref({ start: null, end: null });

const selectDate = (date) => {
  if (
    !selectedRange.value.start ||
    (selectedRange.value.start && selectedRange.value.end)
  ) {
    selectedRange.value = { start: date, end: null };
  } else {
    selectedRange.value.end = date;
    if (selectedRange.value.start > selectedRange.value.end) {
      selectedRange.value = {
        start: selectedRange.value.end,
        end: selectedRange.value.start,
      };
    }
  }
};

const isStartDate = (date) => selectedRange.value.start === date;
const isEndDate = (date) => selectedRange.value.end === date;
const isInRange = (date) => {
  return (
    selectedRange.value.start &&
    selectedRange.value.end &&
    date > selectedRange.value.start &&
    date < selectedRange.value.end
  );
};
</script>

<style scoped>
.calendar-cell {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 5px;
  border-radius: 5px;
  transition: background 0.2s ease-in-out;
}

.calendar-cell:hover {
  background-color: #f0faff;
}

.selected-start,
.selected-end {
  background-color: rgb(var(--primary-400)) !important;
  color: white;
  border-radius: 5px;
}

.selected-range {
  background-color: rgba(var(--primary-300), 0.5);
  color: black;
}
</style>
