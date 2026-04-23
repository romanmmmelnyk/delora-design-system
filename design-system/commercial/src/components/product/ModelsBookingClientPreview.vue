<template>
  <div class="models-booking-client-preview">
    <div class="client-banner client-banner--embed">
      <div class="client-model-profile">
        <div class="client-model-photo">
          <img
            src="/assets/images/hero/model-hero.png"
            alt=""
            class="client-model-image"
            width="320"
            height="320"
            loading="lazy"
            decoding="async"
          />
        </div>
        <h3 class="model-name">Anna M.</h3>
        <div class="model-measurements">
          <div class="measurement-item">
            <span class="measurement-label">Height:</span>
            <span class="measurement-value">180 / 5'11"</span>
          </div>
          <div class="measurement-item">
            <span class="measurement-label">Breast:</span>
            <span class="measurement-value">80 / 32"</span>
          </div>
          <div class="measurement-item">
            <span class="measurement-label">Waist:</span>
            <span class="measurement-value">60 / 24"</span>
          </div>
          <div class="measurement-item">
            <span class="measurement-label">Hips:</span>
            <span class="measurement-value">90 / 35"</span>
          </div>
        </div>
        <a href="#" class="profile-link" @click.prevent>
          View Full Profile
          <svg class="external-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M3.5 3.5L8.5 8.5M8.5 8.5H3.5M8.5 8.5V3.5"
              stroke="currentColor"
              stroke-width="1"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
      </div>

      <div class="booking-calendar">
        <Transition name="booking-stage" mode="out-in">
          <div v-if="bookingStage === 'calendar'" key="calendar" class="booking-stage">
            <h3 class="calendar-title">Book a model</h3>

            <div class="calendar-header">
              <button type="button" class="nav-arrow" @click="navigateMonth('prev')">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M10 12L6 8L10 4"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <div class="month-year-container">
                <Transition name="month-slide" mode="out-in">
                  <span :key="currentDate.getMonth() + currentDate.getFullYear()" class="month-year">{{
                    getMonthYear()
                  }}</span>
                </Transition>
              </div>
              <button type="button" class="nav-arrow" @click="navigateMonth('next')">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M6 4L10 8L6 12"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div class="calendar-days">
              <div class="day-header">SUN</div>
              <div class="day-header">MON</div>
              <div class="day-header">TUE</div>
              <div class="day-header">WED</div>
              <div class="day-header">THU</div>
              <div class="day-header">FRI</div>
              <div class="day-header">SAT</div>
            </div>

            <div class="calendar-grid-container">
              <Transition name="calendar-slide" mode="out-in">
                <div :key="currentDate.getMonth() + currentDate.getFullYear()" class="calendar-grid">
                  <div
                    v-for="date in 30"
                    :key="date"
                    class="calendar-date"
                    :class="{
                      selected: selectedDate === date,
                      unavailable: [3, 7, 11, 15, 19, 23, 27].includes(date),
                    }"
                    @click="selectDate(date)"
                  >
                    {{ date }}
                  </div>
                </div>
              </Transition>
            </div>

            <div class="booking-actions">
              <button type="button" class="btn-cancel" @click="resetBooking">Cancel</button>
              <button type="button" class="btn-book" :disabled="selectedDate == null" @click="openBookingForm">
                Book Now
              </button>
            </div>
          </div>

          <div v-else-if="bookingStage === 'form'" key="form" class="booking-stage">
            <h3 class="calendar-title">Booking Details</h3>

            <div class="selected-date-card">
              <div class="selected-date-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M8 2V5M16 2V5M3.5 9.09H20.5M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z"
                    stroke="#111111"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M15.695 13.7H15.704M15.695 16.7H15.704M11.995 13.7H12.005M11.995 16.7H12.005M8.294 13.7H8.304M8.294 16.7H8.304"
                    stroke="#111111"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div class="selected-date-content">
                <div class="selected-date-label">Selected Date</div>
                <div class="selected-date-value">{{ getMonthYear() }} {{ selectedDate }}</div>
              </div>
            </div>

            <div class="booking-form">
              <div class="form-group">
                <label for="mbcp-name">Full name</label>
                <input id="mbcp-name" v-model="bookingForm.name" type="text" placeholder="Enter your full name" />
              </div>
              <div class="form-group">
                <label for="mbcp-org">Organisation or freelance</label>
                <input
                  id="mbcp-org"
                  v-model="bookingForm.organisation"
                  type="text"
                  placeholder="Enter your organisation or freelance"
                />
              </div>
              <div class="form-group">
                <label for="mbcp-price">Price</label>
                <div class="price-input-wrapper">
                  <span class="currency-symbol">$</span>
                  <input id="mbcp-price" v-model="bookingForm.price" type="number" placeholder="0" min="0" step="0.01" />
                </div>
              </div>
            </div>

            <div class="booking-actions">
              <button type="button" class="btn-cancel" @click="resetBooking">Back</button>
              <button
                type="button"
                class="btn-book"
                :disabled="!bookingForm.name || !bookingForm.organisation || !bookingForm.price"
                @click="submitBooking"
              >
                Confirm Booking
              </button>
            </div>
          </div>

          <div v-else-if="bookingStage === 'success'" key="success" class="booking-stage">
            <div class="success-content">
              <div class="success-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                    stroke="#111111"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <h3 class="success-title">Booked Successfully!</h3>
              <p class="success-message">
                Your booking for {{ getMonthYear() }} {{ selectedDate }} has been confirmed. We'll send you a confirmation
                email shortly.
              </p>
              <button type="button" class="btn-book" @click="resetBooking">Book Another Date</button>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const currentDate = ref(new Date());
const selectedDate = ref(null);
const bookingStage = ref('calendar');
const bookingForm = ref({
  name: '',
  organisation: '',
  price: '',
});

function navigateMonth(direction) {
  const newDate = new Date(currentDate.value);
  if (direction === 'prev') {
    newDate.setMonth(newDate.getMonth() - 1);
  } else {
    newDate.setMonth(newDate.getMonth() + 1);
  }
  currentDate.value = newDate;
}

function selectDate(date) {
  if ([3, 7, 11, 15, 19, 23, 27].includes(date)) return;
  selectedDate.value = date;
}

function getMonthYear() {
  return currentDate.value.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function openBookingForm() {
  bookingStage.value = 'form';
}

function submitBooking() {
  window.setTimeout(() => {
    bookingStage.value = 'success';
  }, 600);
}

function resetBooking() {
  bookingStage.value = 'calendar';
  selectedDate.value = null;
  bookingForm.value = { name: '', organisation: '', price: '' };
}
</script>

<style scoped>
/* From /models — Manage your bookings → Client (client-banner) */
.client-banner {
  background: #141414;
  border-radius: 20px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  max-width: 100%;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 0;
  opacity: 1;
  transform: none;
}

.client-banner--embed {
  transition: none;
}

.client-model-profile {
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background: linear-gradient(135deg, #1a1a1a 0%, #121212 100%);
}

.client-model-photo {
  width: 120px;
  height: 120px;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 16px;
  background: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.client-model-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
}

.model-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #f5f5f7;
  margin-bottom: 16px;
  font-family: 'DM Sans', sans-serif;
}

.model-measurements {
  width: 100%;
  margin-bottom: 20px;
}

.measurement-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.measurement-item:last-child {
  border-bottom: none;
}

.measurement-label {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.55);
  font-weight: 500;
}

.measurement-value {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
}

.profile-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.55);
  text-decoration: underline;
  font-size: 0.85rem;
  font-weight: 500;
  transition: color 0.3s ease;
}

.profile-link:hover {
  color: rgba(255, 255, 255, 0.85);
}

.external-icon {
  opacity: 0.7;
  width: 12px;
  height: 12px;
}

.booking-calendar {
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.calendar-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #f5f5f7;
  margin-bottom: 16px;
  font-family: 'DM Sans', sans-serif;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.nav-arrow {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-arrow:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

.month-year-container {
  position: relative;
  overflow: hidden;
  min-width: 100px;
  text-align: center;
}

.month-year {
  font-size: 0.95rem;
  font-weight: 600;
  color: #f5f5f7;
  display: inline-block;
}

.month-slide-enter-active,
.month-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.month-slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.month-slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.month-slide-enter-to,
.month-slide-leave-from {
  opacity: 1;
  transform: translateX(0);
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
  margin-bottom: 10px;
}

.day-header {
  text-align: center;
  font-size: 0.65rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  padding: 4px 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.calendar-grid-container {
  position: relative;
  overflow: hidden;
  margin-bottom: 16px;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
}

.calendar-slide-enter-active,
.calendar-slide-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.calendar-slide-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.calendar-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(1.05);
}

.calendar-slide-enter-to,
.calendar-slide-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.calendar-date {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.88);
  background: #1a1a1a;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.calendar-date:hover {
  background: #242424;
  border-color: rgba(255, 255, 255, 0.22);
}

.calendar-date.selected {
  background: #f5f5f7;
  color: #000000;
  border: 2px solid #ffffff;
  font-weight: 600;
}

.calendar-date.unavailable {
  background: #121212;
  color: rgba(255, 255, 255, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: not-allowed;
  opacity: 0.55;
  text-decoration: line-through;
}

.calendar-date.unavailable:hover {
  background: #121212;
  border-color: rgba(255, 255, 255, 0.08);
}

.booking-actions {
  display: flex;
  gap: 10px;
  margin-top: auto;
}

.btn-cancel,
.btn-book {
  flex: 1;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  font-family: 'DM Sans', sans-serif;
}

.btn-cancel {
  background: #1a1a1a;
  color: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.btn-cancel:hover {
  background: #242424;
  border-color: rgba(255, 255, 255, 0.28);
}

.btn-book {
  background: #ffffff;
  color: #000000;
}

.btn-book:hover:not(:disabled) {
  background: #e8e8ea;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.btn-book:disabled {
  background: #3a3a3a;
  color: rgba(255, 255, 255, 0.35);
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.booking-stage-enter-active,
.booking-stage-leave-active {
  transition: all 0.3s ease;
}

.booking-stage-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.booking-stage-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

.selected-date-card {
  background: linear-gradient(135deg, #1f1f1f 0%, #161616 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.selected-date-icon {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.selected-date-label {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
  margin-bottom: 2px;
}

.selected-date-value {
  font-size: 0.9rem;
  color: #f5f5f7;
  font-weight: 600;
}

.booking-form {
  margin-bottom: 16px;
}

.form-group {
  margin-bottom: 12px;
}

.form-group label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 6px;
}

.form-group input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 8px;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  background: #141414;
  color: #f5f5f7;
  font-family: 'DM Sans', sans-serif;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.45);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.08);
}

.price-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.currency-symbol {
  position: absolute;
  left: 10px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 600;
  font-size: 0.8rem;
  z-index: 1;
  pointer-events: none;
}

.price-input-wrapper input {
  padding-left: 26px;
}

.success-content {
  text-align: center;
  padding: 12px 0;
}

.success-icon {
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
}

.success-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #f5f5f7;
  margin-bottom: 10px;
  font-family: 'DM Sans', sans-serif;
}

.success-message {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.5;
  margin-bottom: 16px;
}

@media (max-width: 640px) {
  .client-banner {
    grid-template-columns: 1fr;
  }

  .client-model-profile,
  .booking-calendar {
    padding: 20px 16px;
  }

  .client-model-photo {
    width: 100px;
    height: 100px;
  }

  .booking-actions {
    flex-direction: column;
  }
}
</style>
