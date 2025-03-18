<template>
  <el-calendar v-model="selectedDate" ref="calendar">
    <template #header="{ date }">
      <div class="flex items-center justify-between w-full">
        <div class="flex gap-2">
          <ElButton type="primary" class="!bg-primary-300 !h-[40px]" size="small" @click="handleDateChange('today')">
            <SharedTypography tag="p" variant="body-small" :label="'Today'" />
          </ElButton>
          <div class="flex items-center gap-2">
            <ElButton size="small" class="!h-[40px]" @click="handleDateChange('prev-month')">
              <IconsRightArrow class="rotate-180" />
            </ElButton>
            <div v-show="selectedRange.from || selectedRange.to" class="space-x-2">
              <SharedTypography tag="span" variant="headline-1" weight="medium"
              :label="selectedRange.from ? format(selectedRange.from, 'dd MMMM yyyy') : 'Not Selected'" />
              <SharedTypography tag="span" variant="headline-1" weight="medium"
              label="to" />
              <SharedTypography tag="span" variant="headline-1" weight="medium"
              :label="selectedRange.to ? format(selectedRange.to, 'dd MMMM yyyy') : 'Not Selected'" />
            </div>
            <div v-show="!selectedRange.from && !selectedRange.to">
              <SharedTypography tag="span" variant="headline-1" weight="medium"
              :label="format(selectedDate, 'MMMM yyyy')" />
            </div>
            <ElButton size="small" class="!h-[40px]" @click="handleDateChange('next-month')">
              <IconsRightArrow />
            </ElButton>
            <ElButton size="small" class="!h-[40px] !w-auto !bg-primary-300" @click="handleResetClick()">
              <SharedTypography tag="p" variant="body-small" class="text-white" :label="'Reset'" />
            </ElButton>
          </div>
        </div>
        <div>
          <SharedSelect class="!w-[120px]" v-model="selectedMonth" :items="MONTHS" />
        </div>
      </div>
    </template>

    <template #date-cell="{ data }">
      <div class="calendar-cell" :class="{
        'selected-start': isStartDate(data.day),
        'selected-end': isEndDate(data.day),
        'selected-range': isInRange(data.day)
      }" @click="selectDate(data.day)">
        <span class="day">{{ data.day.split('-')[2] }}</span>
      </div>
    </template>

  </el-calendar>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import type { CalendarDateType, CalendarInstance } from 'element-plus'
import { nextTick } from 'vue'
import { format } from 'date-fns'
import { MONTHS } from '~/utils/constants/month'

export interface SelectedRange { 
  from: string | Date | null, 
  to: string | Date | null
}

const calendar = ref<CalendarInstance>()
const selectedDate = defineModel<Date>('selectedDate', { default: new Date()})
const selectedMonth = ref<number>(selectedDate.value.getMonth())
const selectedRange = defineModel<SelectedRange>('selectedRange', { required: true });

const isStartDate = (date: string) => selectedRange.value.from === date;
const isEndDate = (date: string) => selectedRange.value.to === date;

const handleDateChange = (val: CalendarDateType) => {
  if (!calendar.value) return
  calendar.value.selectDate(val)
  nextTick(() => {
    selectedMonth.value = selectedDate.value.getMonth()
    const newStartDate = format(selectedDate.value, 'yyyy-MM-dd')
    if(val === 'today'){
      selectedRange.value = { from: newStartDate, to: null }
    }
  })
}

const selectDate = (date: string) => {
  if (!selectedRange.value.from || selectedRange.value.to) {
    selectedRange.value = { from: date, to: null };
    return;
  }
  
  selectedRange.value.to = date;
  
  if (selectedRange.value.from > selectedRange.value.to) {
    //swap start to end and end to start 
    [selectedRange.value.from, selectedRange.value.to] = [selectedRange.value.to, selectedRange.value.from];
  }
};

const isInRange = (date: string) => {
  const startAndEndExist = selectedRange.value.from && selectedRange.value.to
  const selectedDateIsBetweenStartAndEnd = date > selectedRange.value.from && date < selectedRange.value.to
  return startAndEndExist && selectedDateIsBetweenStartAndEnd 
};

const handleResetClick = () => {
  selectedDate.value = new Date()
  selectedRange.value = { from: null, to: null }
}

watch(selectedMonth, () => {
  const newSelectedDate = new Date(selectedDate.value.setMonth(selectedMonth.value))
  newSelectedDate.setDate(1)
  const today = new Date()

  const formatSelectedDate = format(newSelectedDate, 'MM-yyyy')
  const formatToday = format(today, 'MM-yyyy')
  const isToday = formatSelectedDate === formatToday

  selectedDate.value = newSelectedDate

  //selectedRange.value = { from: newSelectedDate, to: null }
})


watch(selectedDate, () => {
  selectedMonth.value = selectedDate.value.getMonth()
})

watch(selectedRange, () => {
  if (selectedRange.value.from && selectedRange.value.to) {
    const fromDate = new Date(selectedRange.value.from)

    selectedDate.value = fromDate
    selectedMonth.value = fromDate.getMonth()
  }
})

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
  background-color: rgb(var(--primary-200), 0.2);
}

.selected-start,
.selected-end {
  background-color: rgb(var(--primary-300)) !important;
  color: white;
  border-radius: 5px;
}

.selected-range {
  background-color: rgba(var(--primary-200), 0.5);
  color: black;
}
</style>