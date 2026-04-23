<template>
  <div
    class="pbs-wrap"
    :class="{ 'pbs-wrap--hero': hero }"
    role="region"
    aria-label="Interactive preview of the bookings calendar and day timeline"
  >
    <div class="pbs-mock">
      <header class="pbs-mock__titlebar">
        <span class="pbs-mock__dot" /><span class="pbs-mock__dot" /><span class="pbs-mock__dot" />
        <span class="pbs-mock__titlebar-label">Bookings</span>
      </header>
      <div class="pbs-mock__stats" role="presentation">
        <div
          v-for="(s, i) in statStrip"
          :key="s.label"
          class="pbs-mock__stat"
          :class="{ 'is-active': statPulse === i }"
        >
          <span class="pbs-mock__stat-val">{{ s.value }}</span>
          <span class="pbs-mock__stat-label">{{ s.label }}</span>
        </div>
      </div>

      <div class="pbs-mock__body">
        <div class="pbs-mock__cal">
          <div class="pbs-mock__cal-head">
            <button type="button" class="pbs-mock__nav" aria-hidden="true" tabindex="-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <span class="pbs-mock__month">{{ currentMonthLabel }}</span>
            <button type="button" class="pbs-mock__nav" aria-hidden="true" tabindex="-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
          <div class="pbs-mock__week" role="tablist" aria-label="Pick a day">
            <button
              v-for="(d, i) in weekDays"
              :key="d.iso"
              type="button"
              role="tab"
              class="pbs-mock__day"
              :class="{ 'is-selected': selectedIndex === i, 'is-today': d.today }"
              :aria-selected="selectedIndex === i"
              @click="selectedIndex = i"
            >
              <span class="pbs-mock__dow">{{ d.dow }}</span>
              <span class="pbs-mock__dom">{{ d.dom }}</span>
              <span v-if="d.dots > 0" class="pbs-mock__dots" aria-hidden="true">
                <span v-for="j in Math.min(d.dots, 3)" :key="j" class="pbs-mock__dotline" />
              </span>
            </button>
          </div>
        </div>

        <div class="pbs-mock__timeline">
          <p class="pbs-mock__timeline-label">{{ timelineLabel }}</p>
          <div class="pbs-mock__cards">
            <p v-if="visibleBookings.length === 0" class="pbs-mock__empty">No bookings - pick another day.</p>
            <template v-else>
              <article
                v-for="(b, idx) in visibleBookings"
                :key="b.id"
                class="pbs-mock__card"
                :style="{ animationDelay: `${idx * 0.06}s` }"
              >
                <div class="pbs-mock__card-top">
                  <h3 class="pbs-mock__card-title">{{ b.title }}</h3>
                  <span class="pbs-mock__badge" :class="`pbs-mock__badge--${b.status}`">{{ b.statusLabel }}</span>
                </div>
                <p class="pbs-mock__card-meta">
                  <span class="pbs-mock__card-time">{{ b.time }}</span>
                  <span v-if="b.note" class="pbs-mock__card-note">{{ b.note }}</span>
                </p>
              </article>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BookingDashboardMock',
  props: {
    /** Full-width mock (e.g. booking page hero) — no 440px cap */
    hero: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      selectedIndex: 3,
      statPulse: 0,
      statTimer: null,
      weekDays: [
        { dow: 'Mon', dom: '14', iso: '1', dots: 1, today: false },
        { dow: 'Tue', dom: '15', iso: '2', dots: 0, today: false },
        { dow: 'Wed', dom: '16', iso: '3', dots: 2, today: true },
        { dow: 'Thu', dom: '17', iso: '4', dots: 3, today: false },
        { dow: 'Fri', dom: '18', iso: '5', dots: 1, today: false },
        { dow: 'Sat', dom: '19', iso: '6', dots: 0, today: false },
        { dow: 'Sun', dom: '20', iso: '7', dots: 0, today: false },
      ],
      bookingsByDay: {
        0: [
          { id: 'a', title: 'Polaroids - Studio North', time: '10:00 – 11:30', status: 'confirmed', statusLabel: 'Confirmed' },
        ],
        1: [],
        2: [
          { id: 'b', title: 'Casting call - Brand', time: '09:30 – 10:15', status: 'pending', statusLabel: 'Pending' },
          { id: 'c', title: 'Callback - same client', time: '15:00 – 15:45', status: 'pending', statusLabel: 'Pending' },
        ],
        3: [
          { id: 'd', title: 'Editorial - Magazine X', time: '11:00 – 17:00', status: 'confirmed', statusLabel: 'Confirmed', note: 'Location TBC' },
          { id: 'e', title: 'Video call - agent', time: '18:30 – 19:00', status: 'confirmed', statusLabel: 'Confirmed' },
          { id: 'f', title: 'Test shoot - portfolio', time: '20:00 – 21:30', status: 'pending', statusLabel: 'Pending' },
        ],
        4: [{ id: 'g', title: 'Travel day', time: 'All day', status: 'confirmed', statusLabel: 'Confirmed' }],
        5: [],
        6: [],
      },
    };
  },
  computed: {
    currentMonthLabel() {
      const now = new Date();
      return now.toLocaleString('en-GB', { month: 'long', year: 'numeric' });
    },
    visibleBookings() {
      return this.bookingsByDay[this.selectedIndex] ?? [];
    },
    timelineLabel() {
      const d = this.weekDays[this.selectedIndex];
      if (!d) return 'Timeline';
      const y = new Date().getFullYear();
      return `${d.dow} ${d.dom} ${y} · timeline`;
    },
    statStrip() {
      const n = this.visibleBookings.length;
      const p = this.visibleBookings.filter((b) => b.status === 'pending').length;
      return [
        { label: 'Day', value: String(n) },
        { label: 'Pending', value: String(p) },
        { label: 'Week', value: '12' },
      ];
    },
  },
  mounted() {
    if (typeof window === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    this.statTimer = window.setInterval(() => {
      this.statPulse = (this.statPulse + 1) % 3;
    }, 3200);
  },
  beforeUnmount() {
    if (this.statTimer != null) {
      clearInterval(this.statTimer);
    }
  },
};
</script>

<style scoped>
.pbs-wrap {
  width: 100%;
}

.pbs-mock {
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(155deg, rgba(22, 20, 28, 0.98) 0%, rgba(8, 8, 12, 0.99) 100%);
  box-shadow:
    0 24px 64px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  overflow: hidden;
  max-width: 440px;
  margin-left: auto;
  margin-right: auto;
}

.pbs-wrap--hero .pbs-mock {
  max-width: none;
  width: 100%;
  margin-left: 0;
  margin-right: 0;
}

@media (min-width: 960px) {
  .pbs-mock {
    margin-left: 0;
    margin-right: 0;
    max-width: none;
  }
}

.pbs-mock__titlebar {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.55rem 0.85rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(0, 0, 0, 0.35);
}

.pbs-mock__titlebar .pbs-mock__dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
}
.pbs-mock__titlebar .pbs-mock__dot:nth-child(1) {
  background: #ff5f57;
}
.pbs-mock__titlebar .pbs-mock__dot:nth-child(2) {
  background: #febc2e;
}
.pbs-mock__titlebar .pbs-mock__dot:nth-child(3) {
  background: #28c840;
}

.pbs-mock__titlebar-label {
  margin-left: auto;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.pbs-mock__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.4rem;
  padding: 0.65rem 0.75rem 0.5rem;
}

.pbs-mock__stat {
  text-align: center;
  padding: 0.45rem 0.35rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition:
    border-color 0.35s ease,
    box-shadow 0.35s ease,
    background 0.35s ease;
}

.pbs-mock__stat.is-active {
  border-color: rgba(6, 209, 212, 0.45);
  background: rgba(6, 209, 212, 0.08);
  box-shadow: 0 0 0 1px rgba(6, 209, 212, 0.12);
}

.pbs-mock__stat-val {
  display: block;
  font-family: 'Raleway', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.2;
}

.pbs-mock__stat-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
}

.pbs-mock__body {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

@media (min-width: 420px) {
  .pbs-mock__body {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  }
}

.pbs-mock__cal {
  padding: 0.65rem 0.65rem 0.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

@media (min-width: 420px) {
  .pbs-mock__cal {
    border-bottom: none;
    border-right: 1px solid rgba(255, 255, 255, 0.06);
  }
}

.pbs-mock__cal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.55rem;
}

.pbs-mock__month {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.55);
}

.pbs-mock__nav {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.6rem;
  height: 1.6rem;
  border: none;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.45);
  cursor: default;
}

.pbs-mock__week {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0.2rem;
}

.pbs-mock__day {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  padding: 0.35rem 0.1rem 0.45rem;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.pbs-mock__day:hover {
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.88);
}

.pbs-mock__day.is-selected {
  background: rgba(6, 209, 212, 0.14);
  color: #ffffff;
  box-shadow: 0 0 0 1px rgba(6, 209, 212, 0.45);
}

.pbs-mock__day.is-today:not(.is-selected) .pbs-mock__dom {
  box-shadow: 0 0 0 1px rgba(6, 209, 212, 0.35);
  border-radius: 6px;
}

.pbs-mock__dow {
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.85;
}

.pbs-mock__dom {
  font-size: 0.8rem;
  font-weight: 700;
  padding: 0.1rem 0.25rem;
}

.pbs-mock__dots {
  display: flex;
  gap: 2px;
  min-height: 4px;
  align-items: center;
  justify-content: center;
}

.pbs-mock__dotline {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #06d1d4;
  opacity: 0.85;
}

.pbs-mock__timeline {
  padding: 0.65rem 0.65rem 0.85rem;
  min-height: 11rem;
  display: flex;
  flex-direction: column;
}

.pbs-mock__timeline-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.4);
  margin: 0 0 0.5rem;
}

.pbs-mock__cards {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  overflow: hidden;
}

.pbs-mock__card {
  padding: 0.5rem 0.55rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  animation: pbs-card-in 0.45s ease both;
}

@keyframes pbs-card-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pbs-mock__card {
    animation: none;
  }
}

.pbs-mock__card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.35rem;
}

.pbs-mock__card-title {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.92);
  line-height: 1.3;
}

.pbs-mock__badge {
  flex-shrink: 0;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.15rem 0.35rem;
  border-radius: 999px;
}

.pbs-mock__badge--pending {
  background: rgba(6, 209, 212, 0.18);
  color: #7ef0f2;
  border: 1px solid rgba(6, 209, 212, 0.35);
}

.pbs-mock__badge--confirmed {
  background: rgba(120, 220, 140, 0.12);
  color: #9fe8b0;
  border: 1px solid rgba(120, 220, 140, 0.28);
}

.pbs-mock__card-meta {
  margin: 0.35rem 0 0;
  font-size: 0.65rem;
  color: rgba(255, 255, 255, 0.45);
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.pbs-mock__card-time {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.55);
}

.pbs-mock__card-note {
  font-style: italic;
  opacity: 0.9;
}

.pbs-mock__empty {
  margin: 0;
  padding: 0.85rem 0.25rem;
  text-align: center;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.38);
}
</style>
