<template>
  <el-calendar v-model="selectedDate" ref="calendar">
    <template #header="{ date }">
      <div
        class="flex flex-col md:flex-row md:items-center justify-between w-full gap-2"
      >
        <div class="flex flex-col md:flex-row items-center gap-2">
          <div class="w-full">
            <SharedButton
              class="!bg-primary-300 !h-[40px]"
              size="small"
              @click="handleDateChange('today')"
            >
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="$t('today')"
              />
            </SharedButton>
          </div>
          <div class="w-full">
            <SharedButton
              class="!h-[40px] md:!w-auto !bg-primary-300"
              @click="handleResetClick()"
            >
              <SharedTypography
                tag="p"
                variant="body-small"
                class="text-white"
                :label="$t('reset')"
              />
            </SharedButton>
          </div>
          <div
            class="w-full flex flex-col md:flex-row justify-between items-center gap-3"
          >
            <SharedButton
              variants="outline"
              class="!border-secondary-400"
              @click="handleDateChange('prev-month')"
            >
              <IconsRightArrow class="rotate-180" />
            </SharedButton>
            <div
              v-show="selectedRange.from || selectedRange.to"
              class="space-x-2 flex flex-col sm:flex-row items-center text-sm md:text-lg font-medium md:font-semibold"
            >
              <p class="md:text-nowrap">
                {{
                  selectedRange.from
                    ? dayjs(selectedRange.from).format("DD MMMM YYYY")
                    : $t("not_selected")
                }}
              </p>
              <p class="md:text-nowrap">to</p>
              <p class="md:text-nowrap">
                {{
                  selectedRange.to
                    ? dayjs(selectedRange.to).format("DD MMMM YYYY")
                    : $t("not_selected")
                }}
              </p>
            </div>
            <div v-show="!selectedRange.from && !selectedRange.to">
              <p
                class="text-nowrap text-sm md:text-lg font-medium md:font-semibold"
              >
                {{ dayjs(selectedDate).format("MMMM YYYY") }}
              </p>
            </div>
            <SharedButton
              variants="outline"
              class="!border-secondary-400"
              @click="handleDateChange('next-month')"
            >
              <IconsRightArrow />
            </SharedButton>
          </div>
        </div>
        <div class="w-full text-end">
          <SharedSelect
            class="md:!w-[120px]"
            v-model="selectedMonth"
            :items="MONTHS"
          />
        </div>
      </div>
    </template>

    <template #date-cell="{ data }">
      <div
        class="calendar-cell"
        :class="{
          'selected-start': isStartDate(data.day),
          'selected-end': isEndDate(data.day),
          'selected-range': isInRange(data.day),
        }"
        @click="selectDate(data.day)"
      >
        <span class="day">{{ data.day.split("-")[2] }}</span>
      </div>
    </template>
  </el-calendar>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import type { CalendarDateType, CalendarInstance } from "element-plus";
import { nextTick } from "vue";
import dayjs from "dayjs";
import { MONTHS } from "~/utils/constants/month.constant";

export interface SelectedRange {
  from: string | Date | null;
  to: string | Date | null;
}

const calendar = ref<CalendarInstance>();
const selectedDate = defineModel<Date>("selectedDate", { default: new Date() });
const selectedMonth = ref<number>(selectedDate.value.getMonth());
const selectedRange = defineModel<SelectedRange>("selectedRange", {
  required: true,
});

const isStartDate = (date: string) => selectedRange.value.from === date;
const isEndDate = (date: string) => selectedRange.value.to === date;

const handleDateChange = (val: CalendarDateType) => {
  if (!calendar.value) return;
  calendar.value.selectDate(val);
  nextTick(() => {
    selectedMonth.value = selectedDate.value.getMonth();
    const newStartDate = dayjs(selectedDate.value).format("YYYY-MM-DD");
    if (val === "today") {
      selectedRange.value = { from: newStartDate, to: null };
    }
  });
};

const selectDate = (date: string) => {
  if (!selectedRange.value.from || selectedRange.value.to) {
    selectedRange.value = { from: date, to: null };
    return;
  }

  selectedRange.value.to = date;

  if (selectedRange.value.from > selectedRange.value.to) {
    //swap start to end and end to start
    [selectedRange.value.from, selectedRange.value.to] = [
      selectedRange.value.to,
      selectedRange.value.from,
    ];
  }
};

const isInRange = (date: string) => {
  const startAndEndExist = selectedRange.value.from && selectedRange.value.to;
  if (!startAndEndExist) return false;

  const selectedDateIsBetweenStartAndEnd =
    date > selectedRange.value.from! && date < selectedRange.value.to!;
  return selectedDateIsBetweenStartAndEnd;
};

const handleResetClick = () => {
  selectedDate.value = new Date();
  selectedRange.value = { from: null, to: null };
};

watch(selectedMonth, () => {
  const newSelectedDate = dayjs(selectedDate.value)
    .month(selectedMonth.value)
    .toDate();
  const today = dayjs();
  const formatSelectedDate = dayjs(newSelectedDate).format("MM-YYYY");
  const formatToday = today.format("MM-YYYY");
  const isToday = formatSelectedDate === formatToday;
  selectedDate.value = isToday
    ? today.toDate()
    : dayjs(newSelectedDate).date(1).toDate();
});

watch(
  selectedDate,
  () => (selectedMonth.value = selectedDate.value.getMonth())
);

watch(selectedRange, () => {
  if (selectedRange.value.from && selectedRange.value.to) {
    const fromDate = dayjs(selectedRange.value.from).toDate();
    selectedDate.value = fromDate;
    selectedMonth.value = fromDate.getMonth();
  }
});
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
  background-color: rgb(var(--primary-300), 0.2);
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
