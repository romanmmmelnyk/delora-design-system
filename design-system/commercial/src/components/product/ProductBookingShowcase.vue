<template>
  <section
    :id="sectionId"
    class="product-booking-showcase"
    :aria-labelledby="headingId"
    data-scroll-reveal
  >
    <div class="product-booking-showcase__glow" aria-hidden="true" />
    <div class="product-booking-showcase__inner">
      <div class="product-booking-showcase__grid">
        <div class="product-booking-showcase__copy">
          <p class="product-booking-showcase__eyebrow">Dashboard · Bookings</p>
          <h2 :id="headingId" class="product-booking-showcase__title">
            Bookings that never hide in the inbox
          </h2>
          <p class="product-booking-showcase__lead">
            See your week at a glance: calendar, day timeline, and status in one place - the same flow you use in the
            Delora dashboard. Confirm, nudge, or reschedule without losing the thread.
          </p>
          <ul class="product-booking-showcase__bullets" role="list">
            <li v-for="item in bullets" :key="item">
              <span class="product-booking-showcase__bullet-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              {{ item }}
            </li>
          </ul>
        </div>

        <BookingDashboardMock class="product-booking-showcase__visual" />
      </div>
    </div>
  </section>
</template>

<script>
import BookingDashboardMock from './BookingDashboardMock.vue';

export default {
  name: 'ProductBookingShowcase',
  components: { BookingDashboardMock },
  props: {
    sectionId: {
      type: String,
      default: 'product-bookings',
    },
    headingId: {
      type: String,
      default: 'product-booking-heading',
    },
  },
  data() {
    return {
      bullets: [
        'Calendar + day timeline - pick a date and see what’s locked in.',
        'Statuses you can act on - pending, confirmed, done, without tab soup.',
        'Built next to your site and gallery - one login, one rhythm.',
      ],
    };
  },
};
</script>

<style scoped>
.product-booking-showcase {
  position: relative;
  padding: clamp(2.75rem, 6vw, 4.5rem) 1.5rem clamp(3rem, 7vw, 5rem);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: linear-gradient(165deg, #050508 0%, #0a0a10 45%, #050508 100%);
  overflow: hidden;
  scroll-margin-top: 5rem;
}

.product-booking-showcase__glow {
  pointer-events: none;
  position: absolute;
  width: min(90vw, 52rem);
  height: min(90vw, 52rem);
  left: 50%;
  top: -20%;
  transform: translateX(-50%);
  background: radial-gradient(
    closest-side,
    rgba(6, 209, 212, 0.12) 0%,
    rgba(6, 209, 212, 0.04) 42%,
    transparent 70%
  );
  opacity: 0.9;
}

.product-booking-showcase__inner {
  position: relative;
  z-index: 1;
  max-width: min(72rem, 100%);
  margin: 0 auto;
}

.product-booking-showcase__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 3.5rem);
  align-items: center;
}

@media (min-width: 960px) {
  .product-booking-showcase__grid {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    gap: clamp(2.5rem, 4vw, 4rem);
    align-items: start;
  }
}

.product-booking-showcase__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #06d1d4;
  margin: 0 0 0.85rem;
}

.product-booking-showcase__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.85rem, 4.2vw + 0.5rem, 2.65rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.03em;
  color: #ffffff;
  margin: 0 0 1rem;
}

.product-booking-showcase__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
  margin: 0 0 1.75rem;
  max-width: 36rem;
}

.product-booking-showcase__bullets {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  max-width: 38rem;
}

.product-booking-showcase__bullets li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.98rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.82);
}

.product-booking-showcase__bullet-icon {
  flex-shrink: 0;
  margin-top: 0.12rem;
  color: #06d1d4;
  opacity: 0.95;
}

.product-booking-showcase__visual {
  min-width: 0;
}
</style>
