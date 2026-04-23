<template>
  <div class="custom-country-picker" ref="countryPickerRef">
    <button
      type="button"
      class="country-picker-trigger"
      :class="{ 'country-picker-open': isOpen }"
      @click="togglePicker"
    >
      <span class="country-display">
        <template v-if="selectedCountry">
          <span class="country-display-emoji" aria-hidden="true">{{ selectedCountry.flag }}</span>
          <span class="country-display-dial">{{ selectedCountry.code }}</span>
          <span class="country-display-name">{{ selectedCountry.name }}</span>
        </template>
        <span v-else class="country-display-fallback">{{ modelValue }}</span>
      </span>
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

    <transition name="country-picker">
      <div v-if="isOpen" class="country-picker-dropdown" @click.stop>
        <div class="search-container">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search country..."
            class="search-input"
            @input="filterCountries"
          />
        </div>
        <div class="country-list">
          <div
            v-for="country in filteredCountries"
            :key="country.name"
            class="country-item"
            :class="{ selected: formData.countryCode === country.code }"
            @click="selectCountry(country)"
          >
            <span class="country-flag-emoji" aria-hidden="true">{{ country.flag }}</span>
            <span class="country-name">{{ country.name }}</span>
            <span class="country-code">{{ country.code }}</span>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { SIGNUP_DIAL_COUNTRIES } from '../../data/signupDialCountries.js';

export default {
  name: 'CustomCountryCodePicker',
  props: {
    modelValue: {
      type: String,
      default: '+44',
    },
  },
  emits: ['update:modelValue'],
  data() {
    return {
      isOpen: false,
      searchQuery: '',
      countries: SIGNUP_DIAL_COUNTRIES,
    };
  },
  computed: {
    formData() {
      return {
        countryCode: this.modelValue,
      };
    },
    selectedCountry() {
      return this.countries.find((c) => c.code === this.modelValue);
    },
    filteredCountries() {
      if (!this.searchQuery) {
        return this.countries;
      }
      const query = this.searchQuery.toLowerCase();
      return this.countries.filter(
        (country) =>
          country.name.toLowerCase().includes(query) ||
          country.code.includes(query) ||
          (country.flag && country.flag.includes(query))
      );
    },
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    togglePicker() {
      this.isOpen = !this.isOpen;
      if (this.isOpen) {
        this.searchQuery = '';
      }
    },
    closePicker() {
      this.isOpen = false;
      this.searchQuery = '';
    },
    selectCountry(country) {
      this.$emit('update:modelValue', country.code);
      this.closePicker();
    },
    filterCountries() {
      // Filtering is handled by computed property
    },
    handleClickOutside(event) {
      if (this.$refs.countryPickerRef && !this.$refs.countryPickerRef.contains(event.target)) {
        this.closePicker();
      }
    },
  },
};
</script>

<style scoped>
.custom-country-picker {
  position: relative;
  width: 100%;
}

.country-picker-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.country-picker-trigger:hover {
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.08);
}

.country-picker-trigger.country-picker-open {
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
}

.country-display {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-align: left;
  color: #ffffff;
  min-width: 0;
}

.country-display-emoji {
  font-size: 1.2rem;
  line-height: 1;
  flex-shrink: 0;
}

.country-display-dial {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #ffffff;
  flex-shrink: 0;
}

.country-display-name {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.55);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.country-display-fallback {
  word-break: break-all;
}

.dropdown-icon {
  color: rgba(255, 255, 255, 0.7);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.dropdown-icon.rotated {
  transform: rotate(180deg);
}

.country-picker-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  right: 0;
  background: rgba(20, 20, 20, 0.98);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  z-index: 999;
  padding: 0.75rem;
  max-height: 300px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.search-container {
  margin-bottom: 0.5rem;
}

.search-input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.08);
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.country-list {
  overflow-y: auto;
  max-height: 240px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.country-list::-webkit-scrollbar {
  width: 6px;
}

.country-list::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 3px;
}

.country-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.country-list::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

.country-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid transparent;
}

.country-item:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.country-item.selected {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
}

.country-flag-emoji {
  font-size: 1.2rem;
  line-height: 1;
  flex-shrink: 0;
  width: 1.5rem;
  text-align: center;
}

.country-name {
  flex: 1;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 400;
  text-align: left;
  min-width: 0;
}

.country-code {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.875rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

/* Country picker transition animations */
.country-picker-enter-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.country-picker-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 1, 1);
}

.country-picker-enter-from {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}

.country-picker-enter-to {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.country-picker-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.country-picker-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}
</style>
