<template>
  <div class="profile-country-picker" ref="pickerRef">
    <button
      type="button"
      class="profile-country-trigger"
      :class="{ 'profile-country-trigger--open': isOpen }"
      :id="inputId"
      :aria-expanded="isOpen"
      :aria-haspopup="true"
      @click="togglePicker"
    >
      <span class="profile-country-display">
        <template v-if="selectedCountry">
          <CountryFlagImg
            class="profile-country-flag"
            :iso2="selectedCountry.iso2"
            :emoji="selectedCountry.flag"
          />
          <span>{{ selectedCountry.name }}</span>
        </template>
        <span v-else class="profile-country-placeholder">{{ placeholder }}</span>
      </span>
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="profile-country-chevron"
        :class="{ 'profile-country-chevron--rotated': isOpen }"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>

    <transition name="profile-country-dropdown">
      <div v-if="isOpen" class="profile-country-dropdown" @click.stop>
        <div class="profile-country-search-wrap">
          <input
            v-model="searchQuery"
            type="text"
            class="profile-country-search"
            placeholder="Search country..."
            autocomplete="off"
          />
        </div>
        <div class="profile-country-list" role="listbox">
          <button
            v-for="country in filteredCountries"
            :key="country.name"
            type="button"
            class="profile-country-item"
            :class="{ 'profile-country-item--selected': modelValue === country.name }"
            role="option"
            :aria-selected="modelValue === country.name"
            @click="selectCountry(country)"
          >
            <CountryFlagImg
              class="profile-country-flag"
              :iso2="country.iso2"
              :emoji="country.flag"
            />
            <span class="profile-country-name">{{ country.name }}</span>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { SIGNUP_DIAL_COUNTRIES } from '../../data/signupDialCountries.js';
import {
  fetchCountryHintFromIp,
  resolveCountryNameToSignupList,
} from '../../utils/ipCountryGuess.js';
import CountryFlagImg from './CountryFlagImg.vue';

function uniqueCountriesByName(list) {
  const seen = new Set();
  const out = [];
  for (const c of list) {
    if (!c || !c.name || seen.has(c.name)) continue;
    seen.add(c.name);
    out.push(c);
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

export default {
  name: 'ProfileCountryPicker',
  components: {
    CountryFlagImg,
  },
  props: {
    modelValue: {
      type: String,
      default: '',
    },
    inputId: {
      type: String,
      default: 'profile-country',
    },
    placeholder: {
      type: String,
      default: 'Select country',
    },
    /** When true and value is empty, try one IP-based country hint (non-blocking). */
    ipGuess: {
      type: Boolean,
      default: true,
    },
  },
  emits: ['update:modelValue'],
  data() {
    return {
      isOpen: false,
      searchQuery: '',
      countries: uniqueCountriesByName(SIGNUP_DIAL_COUNTRIES),
    };
  },
  computed: {
    selectedCountry() {
      return this.countries.find((c) => c.name === this.modelValue) || null;
    },
    filteredCountries() {
      const q = (this.searchQuery || '').trim().toLowerCase();
      if (!q) return this.countries;
      return this.countries.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.flag && c.flag.includes(q))
      );
    },
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
    this.maybeApplyIpCountryGuess();
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    async maybeApplyIpCountryGuess() {
      if (!this.ipGuess) return;
      if (String(this.modelValue || '').trim() !== '') return;
      const hint = await fetchCountryHintFromIp();
      if (!hint) return;
      if (String(this.modelValue || '').trim() !== '') return;
      const name = resolveCountryNameToSignupList(
        hint.countryName,
        hint.countryCode,
        this.countries
      );
      if (name) this.$emit('update:modelValue', name);
    },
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
      this.$emit('update:modelValue', country.name);
      this.closePicker();
    },
    handleClickOutside(event) {
      if (this.$refs.pickerRef && !this.$refs.pickerRef.contains(event.target)) {
        this.closePicker();
      }
    },
  },
};
</script>

<style scoped>
.profile-country-picker {
  position: relative;
  width: 100%;
}

.profile-country-trigger {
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
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}

.profile-country-trigger:hover {
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.08);
}

.profile-country-trigger--open {
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
}

.profile-country-display {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-align: left;
  min-width: 0;
}

.profile-country-placeholder {
  color: rgba(255, 255, 255, 0.45);
}

.profile-country-flag {
  flex-shrink: 0;
}

.profile-country-chevron {
  color: rgba(255, 255, 255, 0.7);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.profile-country-chevron--rotated {
  transform: rotate(180deg);
}

.profile-country-dropdown {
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

.profile-country-search-wrap {
  margin-bottom: 0.5rem;
}

.profile-country-search {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.profile-country-search:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.08);
}

.profile-country-search::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.profile-country-list {
  overflow-y: auto;
  max-height: 240px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.profile-country-list::-webkit-scrollbar {
  width: 6px;
}

.profile-country-list::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 3px;
}

.profile-country-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.profile-country-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.6rem 0.75rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid transparent;
  color: inherit;
  font: inherit;
  text-align: left;
}

.profile-country-item:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.profile-country-item--selected {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
}

.profile-country-name {
  flex: 1;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 400;
}

.profile-country-dropdown-enter-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.profile-country-dropdown-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 1, 1);
}

.profile-country-dropdown-enter-from {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}

.profile-country-dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}
</style>
