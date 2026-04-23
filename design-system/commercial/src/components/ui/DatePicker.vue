<template>
  <div class="date-picker-container" ref="datePickerRef">
    <button
      type="button"
      class="date-picker-trigger"
      :class="{ 'date-picker-open': isOpen, 'date-picker-disabled': disabled }"
      :disabled="disabled"
      @click="!disabled && togglePicker()"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
      <span class="date-display">{{ displayDate || placeholder || 'Select date' }}</span>
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="dropdown-icon"
        :class="{ rotated: isOpen }"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>

    <Teleport to="body">
      <Transition name="date-picker">
        <div
          v-if="isOpen"
          ref="dropdownRef"
          class="date-picker-dropdown"
          :style="dropdownStyle"
          @click.stop
        >
          <div class="date-picker-header">
            <button type="button" class="month-nav-btn" @click="previousMonth">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <div
              class="month-year-display"
              :class="{ 'month-year-display--year-dropdown': showYearDropdown }"
            >
              <template v-if="showYearDropdown">
                <div class="month-year-row">
                  <div class="month-dropdown-wrap" @click.stop>
                    <Dropdown
                      :model-value="currentDate.getMonth()"
                      :options="monthOptions"
                      nested-in-overlay
                      @update:model-value="onMonthDropdownSelect"
                    />
                  </div>
                  <div class="year-dropdown-wrap" @click.stop>
                    <Dropdown
                      :model-value="currentDate.getFullYear()"
                      :options="yearOptions"
                      nested-in-overlay
                      @update:model-value="onYearDropdownSelect"
                    />
                  </div>
                </div>
              </template>
              <span v-else class="month-year-text">{{ currentMonthYear }}</span>
            </div>
            <button type="button" class="month-nav-btn" @click="nextMonth">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

          <div class="date-picker-calendar">
            <div class="calendar-weekdays">
              <div v-for="day in weekdays" :key="day" class="weekday">{{ day }}</div>
            </div>
            <div class="calendar-days">
              <div
                v-for="(day, index) in calendarDays"
                :key="index"
                class="calendar-day"
                :class="{
                  'other-month': !day.isCurrentMonth,
                  today: day.isToday,
                  selected: day.isSelected,
                  disabled: day.disabled,
                }"
                @click="selectDate(day)"
              >
                {{ day.day }}
              </div>
            </div>
          </div>

          <div class="date-picker-actions">
            <button type="button" class="date-action-btn clear-btn" @click="clearDate">Clear</button>
            <button type="button" class="date-action-btn apply-btn" @click="applyDate">Apply</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { usePickerSingleton } from '../../composables/usePickerSingleton.js';
import Dropdown from './Dropdown.vue';

const DROPDOWN_MAX_WIDTH_PX = 350;
/** Narrow screens: keep calendar compact so the panel does not dominate the viewport */
const DROPDOWN_MOBILE_MAX_WIDTH_PX = 288;
const VIEWPORT_EDGE_PX = 12;

const props = defineProps({
  modelValue: {
    type: String,
    default: null,
  },
  placeholder: String,
  minDate: String,
  maxDate: String,
  disabled: {
    type: Boolean,
    default: false,
  },
  showYearDropdown: {
    type: Boolean,
    default: false,
  },
  minYear: Number,
  maxYear: Number,
  /** When there is no value yet, opening the picker shows this day (YYYY-MM-DD) in the calendar. */
  initialViewDate: {
    type: String,
    default: null,
  },
});

const emit = defineEmits(['update:modelValue']);

const { closeOthers, register, unregister } = usePickerSingleton();

const datePickerRef = ref(null);
const dropdownRef = ref(null);
const isOpen = ref(false);
const dropdownStyle = ref({ top: '0', left: '0', width: 'auto' });

const updateDropdownPosition = () => {
  if (!datePickerRef.value) return;
  const rect = datePickerRef.value.getBoundingClientRect();
  const vw = window.innerWidth;
  const isNarrow = vw <= 640;
  const maxW = isNarrow
    ? Math.min(DROPDOWN_MOBILE_MAX_WIDTH_PX, vw - VIEWPORT_EDGE_PX * 2)
    : DROPDOWN_MAX_WIDTH_PX;
  let widthPx = Math.min(rect.width, maxW, vw - VIEWPORT_EDGE_PX * 2);
  widthPx = Math.max(240, widthPx);

  let left = isNarrow
    ? rect.left + rect.width / 2 - widthPx / 2
    : rect.left;
  left = Math.min(
    Math.max(left, VIEWPORT_EDGE_PX),
    vw - VIEWPORT_EDGE_PX - widthPx,
  );

  dropdownStyle.value = {
    top: `${rect.bottom + 8}px`,
    left: `${left}px`,
    width: `${widthPx}px`,
    maxWidth: `${vw - VIEWPORT_EDGE_PX * 2}px`,
  };
};

const currentDate = ref(new Date());
const selectedDate = ref(null);

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const currentMonthYear = computed(
  () => `${monthNames[currentDate.value.getMonth()]} ${currentDate.value.getFullYear()}`,
);

const formatDateString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const parseDateString = (dateString) => {
  if (!dateString) return null;
  const parts = dateString.split('-').map(Number);
  if (parts.length >= 3) {
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    if (!Number.isNaN(date.getTime())) return date;
  }
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;
  return date;
};

const yearOptions = computed(() => {
  if (!props.showYearDropdown) return [];

  let minY = props.minYear;
  if (minY == null && props.minDate) {
    const d = parseDateString(props.minDate);
    if (d) minY = d.getFullYear();
  }
  if (minY == null) minY = new Date().getFullYear() - 120;

  let maxY = props.maxYear;
  if (maxY == null && props.maxDate) {
    const d = parseDateString(props.maxDate);
    if (d) maxY = d.getFullYear();
  }
  if (maxY == null) maxY = new Date().getFullYear();

  if (minY > maxY) {
    const t = minY;
    minY = maxY;
    maxY = t;
  }

  const list = [];
  for (let y = maxY; y >= minY; y--) list.push(y);
  return list;
});

const displayDate = computed(() => {
  if (props.modelValue) {
    if (selectedDate.value) {
      return formatDateString(selectedDate.value);
    }
    return props.modelValue;
  }
  return null;
});

const getMonthBoundsForYear = (year) => {
  let minM = 0;
  let maxM = 11;
  if (props.minDate) {
    const min = parseDateString(props.minDate);
    if (min && min.getFullYear() === year) {
      minM = min.getMonth();
    }
  }
  if (props.maxDate) {
    const max = parseDateString(props.maxDate);
    if (max && max.getFullYear() === year) {
      maxM = max.getMonth();
    }
  }
  if (minM > maxM) {
    return { minM: 0, maxM: 11 };
  }
  return { minM, maxM };
};

const monthOptions = computed(() => {
  if (!props.showYearDropdown) return [];
  const y = currentDate.value.getFullYear();
  const { minM, maxM } = getMonthBoundsForYear(y);
  const list = [];
  for (let m = minM; m <= maxM; m++) {
    list.push({ label: monthNames[m], value: m });
  }
  return list;
});

const applyCurrentDateClamp = () => {
  if (!props.showYearDropdown) return;
  const y = currentDate.value.getFullYear();
  const { minM, maxM } = getMonthBoundsForYear(y);
  const m = Math.min(maxM, Math.max(minM, currentDate.value.getMonth()));
  currentDate.value = new Date(y, m, 1);
};

const isSameDay = (date1, date2) =>
  date1.getFullYear() === date2.getFullYear() &&
  date1.getMonth() === date2.getMonth() &&
  date1.getDate() === date2.getDate();

const isDateDisabled = (date) => {
  const d = new Date(date.getTime());
  d.setHours(0, 0, 0, 0);
  if (props.minDate) {
    const minDate = parseDateString(props.minDate);
    if (minDate) {
      minDate.setHours(0, 0, 0, 0);
      if (d.getTime() < minDate.getTime()) return true;
    }
  }
  if (props.maxDate) {
    const maxDate = parseDateString(props.maxDate);
    if (maxDate) {
      maxDate.setHours(0, 0, 0, 0);
      if (d.getTime() > maxDate.getTime()) return true;
    }
  }
  return false;
};

const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear();
  const month = currentDate.value.getMonth();

  const firstDay = new Date(year, month, 1);
  const firstDayOfWeek = (firstDay.getDay() + 6) % 7;

  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDateString = selectedDate.value ? formatDateString(selectedDate.value) : null;

  const days = [];

  const prevMonthLastDay = new Date(year, month, 0).getDate();
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const day = prevMonthLastDay - i;
    const date = new Date(year, month - 1, day);
    const dateString = formatDateString(date);
    date.setHours(0, 0, 0, 0);

    days.push({
      day,
      date,
      dateString,
      isCurrentMonth: false,
      isToday: isSameDay(date, today),
      isSelected: selectedDateString === dateString,
      disabled: isDateDisabled(date),
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateString = formatDateString(date);
    date.setHours(0, 0, 0, 0);

    days.push({
      day,
      date,
      dateString,
      isCurrentMonth: true,
      isToday: isSameDay(date, today),
      isSelected: selectedDateString === dateString,
      disabled: isDateDisabled(date),
    });
  }

  const remainingDays = 42 - days.length;
  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(year, month + 1, day);
    const dateString = formatDateString(date);
    date.setHours(0, 0, 0, 0);

    days.push({
      day,
      date,
      dateString,
      isCurrentMonth: false,
      isToday: isSameDay(date, today),
      isSelected: selectedDateString === dateString,
      disabled: isDateDisabled(date),
    });
  }

  return days;
});

watch(isOpen, (open) => {
  if (open) {
    updateDropdownPosition();
    if (props.showYearDropdown) applyCurrentDateClamp();
  }
});

watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue) {
      const parsed = parseDateString(newValue);
      if (parsed) {
        selectedDate.value = parsed;
        currentDate.value = new Date(parsed.getFullYear(), parsed.getMonth(), 1);
      }
    } else {
      selectedDate.value = null;
    }
  },
  { immediate: true },
);

const closePicker = () => {
  unregister();
  isOpen.value = false;
};

const togglePicker = () => {
  if (props.disabled) return;
  if (!isOpen.value) {
    closeOthers();
    updateDropdownPosition();
    if (!props.modelValue && props.initialViewDate) {
      const parsed = parseDateString(props.initialViewDate);
      if (parsed) {
        selectedDate.value = new Date(parsed);
        currentDate.value = new Date(parsed.getFullYear(), parsed.getMonth(), 1);
        if (props.showYearDropdown) applyCurrentDateClamp();
      }
    }
    isOpen.value = true;
    register(closePicker);
  } else {
    closePicker();
  }
};

const previousMonth = () => {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() - 1,
    1,
  );
  if (props.showYearDropdown) applyCurrentDateClamp();
};

const nextMonth = () => {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() + 1,
    1,
  );
  if (props.showYearDropdown) applyCurrentDateClamp();
};

const onMonthDropdownSelect = (value) => {
  const m = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(m) || m < 0 || m > 11) return;
  const y = currentDate.value.getFullYear();
  currentDate.value = new Date(y, m, 1);
  applyCurrentDateClamp();
};

const onYearDropdownSelect = (value) => {
  const y = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(y)) return;
  const m = currentDate.value.getMonth();
  currentDate.value = new Date(y, m, 1);
  applyCurrentDateClamp();
};

const selectDate = (day) => {
  if (day.disabled) return;
  selectedDate.value = new Date(day.date);
  emit('update:modelValue', formatDateString(selectedDate.value));
  closePicker();
};

const applyDate = () => {
  if (selectedDate.value) {
    emit('update:modelValue', formatDateString(selectedDate.value));
  } else {
    emit('update:modelValue', null);
  }
  closePicker();
};

const clearDate = () => {
  selectedDate.value = null;
  emit('update:modelValue', null);
  closePicker();
};

const handleClickOutside = (event) => {
  if (!isOpen.value) return;
  const target = event.target;
  const inTrigger = datePickerRef.value?.contains(target);
  const inDropdown = dropdownRef.value?.contains(target);
  if (!inTrigger && !inDropdown) {
    closePicker();
  }
};

const handleReposition = () => {
  if (isOpen.value) updateDropdownPosition();
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  window.addEventListener('resize', handleReposition);
  window.addEventListener('scroll', handleReposition, true);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
  window.removeEventListener('resize', handleReposition);
  window.removeEventListener('scroll', handleReposition, true);
  unregister();
});
</script>

<style scoped>
@import './commercial-ui-tokens.css';

.date-picker-container {
  position: relative;
  width: 100%;
  border: var(--dp-border-white);
  border-radius: var(--border-radius-lg);
}

.date-picker-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: var(--color-background);
  border: var(--dp-border-white);
  border-radius: var(--border-radius);
  color: var(--color-text);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  cursor: pointer;
  transition:
    background 0.2s ease,
    opacity 0.2s ease;
  box-shadow: none;
}

.date-picker-trigger:hover {
  background: var(--color-background-mute);
}

.date-picker-trigger.date-picker-open {
  background: rgba(255, 255, 255, 0.1);
}

.date-picker-trigger svg:first-child {
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.date-display {
  flex: 1;
  text-align: left;
  color: var(--color-text);
}

.dropdown-icon {
  color: var(--color-text-muted);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.dropdown-icon.rotated {
  transform: rotate(180deg);
}

.date-picker-dropdown {
  position: fixed;
  background: var(--color-secondary);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  box-shadow: var(--shadow-lg);
  z-index: 1100;
  padding: 0.75rem;
  box-sizing: border-box;
  min-width: 280px;
  border-radius: var(--border-radius-lg);
}

.date-picker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.month-nav-btn {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  padding: 0.375rem;
  cursor: pointer;
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.month-nav-btn:hover {
  background: var(--color-accent-alpha);
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.month-year-display {
  flex: 1;
  text-align: center;
}

.month-year-text {
  font-weight: 600;
  color: var(--color-text);
  font-size: 0.875rem;
}

.month-year-display--year-dropdown {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  min-width: 0;
}

.month-year-row {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  justify-content: center;
  gap: 0.45rem;
  width: 100%;
  min-width: 0;
}

.month-dropdown-wrap {
  flex: 1 1 0;
  min-width: 0;
  max-width: 10.5rem;
}

.month-dropdown-wrap :deep(.dropdown-value) {
  text-align: left;
  font-weight: 600;
  font-size: 0.8125rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.month-dropdown-wrap :deep(.dropdown-trigger) {
  padding: 0.35rem 0.45rem;
  min-height: 2rem;
  box-sizing: border-box;
}

.year-dropdown-wrap {
  flex: 0 0 auto;
  width: 5.75rem;
  max-width: 5.75rem;
}

.year-dropdown-wrap :deep(.dropdown-value) {
  text-align: center;
  font-weight: 600;
  font-size: 0.8125rem;
}

.year-dropdown-wrap :deep(.dropdown-trigger) {
  padding: 0.35rem 0.45rem;
  min-height: 2rem;
  box-sizing: border-box;
}

.date-picker-calendar {
  margin-bottom: 0.75rem;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.25rem;
  margin-bottom: 0.5rem;
}

.weekday {
  text-align: center;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0.25rem;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.25rem;
}

.calendar-day {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius);
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.8rem;
  color: var(--color-text);
  font-weight: 500;
  background: var(--color-background);
  border: 1px solid transparent;
}

.calendar-day:hover:not(.disabled) {
  background: var(--color-background-mute);
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.calendar-day.other-month {
  color: var(--color-text-muted);
  opacity: 0.5;
}

.calendar-day.today {
  border-color: var(--color-accent);
  background: var(--color-accent-alpha);
  font-weight: 600;
}

.calendar-day.selected {
  background: var(--color-accent);
  color: var(--color-bg-primary);
  font-weight: 600;
  border-color: var(--color-accent);
}

.calendar-day.disabled {
  opacity: 0.3;
  cursor: not-allowed;
  background: var(--color-background-mute);
}

.calendar-day.disabled:hover {
  background: var(--color-background-mute);
  border-color: transparent;
  color: var(--color-text-muted);
}

.date-picker-trigger:disabled,
.date-picker-trigger.date-picker-disabled {
  opacity: 0.55;
  cursor: not-allowed;
  pointer-events: none;
}

.date-picker-actions {
  display: flex;
  gap: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--color-border);
}

.date-action-btn {
  flex: 1;
  padding: 0.45rem 0.75rem;
  border-radius: var(--border-radius);
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  font-family: 'DM Sans', sans-serif;
}

.clear-btn {
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.clear-btn:hover {
  background: var(--color-background-mute);
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.apply-btn {
  background: var(--color-accent);
  color: var(--color-bg-primary);
  box-shadow: var(--shadow-sm);
}

.apply-btn:hover {
  background: var(--color-accent-hover);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.date-picker-enter-active {
  transition: all 0.3s ease-out;
}

.date-picker-leave-active {
  transition: all 0.2s ease-in;
}

.date-picker-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.date-picker-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.date-picker-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.date-picker-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (max-width: 640px) {
  .date-picker-dropdown {
    min-width: 0;
    padding: 0.45rem 0.4rem;
    border-radius: 0.75rem;
  }

  .date-picker-header {
    margin-bottom: 0.4rem;
    padding-bottom: 0.4rem;
  }

  .month-nav-btn {
    padding: 0.28rem;
  }

  .month-nav-btn svg {
    width: 14px;
    height: 14px;
  }

  .month-year-text {
    font-size: 0.8125rem;
  }

  .month-year-row {
    gap: 0.35rem;
  }

  .month-dropdown-wrap {
    max-width: 8.5rem;
  }

  .month-dropdown-wrap :deep(.dropdown-value) {
    font-size: 0.75rem;
  }

  .month-dropdown-wrap :deep(.dropdown-trigger) {
    padding: 0.3rem 0.35rem;
    min-height: 1.85rem;
  }

  .year-dropdown-wrap {
    width: 5.25rem;
    max-width: 5.25rem;
  }

  .year-dropdown-wrap :deep(.dropdown-value) {
    font-size: 0.75rem;
  }

  .year-dropdown-wrap :deep(.dropdown-trigger) {
    padding: 0.3rem 0.35rem;
    min-height: 1.85rem;
  }

  .calendar-weekdays {
    gap: 0.125rem;
    margin-bottom: 0.25rem;
  }

  .weekday {
    font-size: 0.65rem;
    padding: 0.125rem;
  }

  .calendar-days {
    gap: 0.125rem;
  }

  .calendar-day {
    font-size: 0.75rem;
    aspect-ratio: 1;
    min-height: 0;
  }

  .date-picker-actions {
    padding-top: 0.5rem;
  }

  .date-action-btn {
    padding: 0.5rem;
    font-size: 0.8125rem;
  }
}
</style>
