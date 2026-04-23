<template>
  <div class="not-found">
    <div class="not-found__inner">
      <div class="not-found__icon-wrap" aria-hidden="true">
        <svg
          class="not-found__icon"
          width="112"
          height="112"
          viewBox="0 0 112 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g
            stroke="#d4d4d4"
            stroke-width="2.25"
            stroke-linecap="round"
            fill="none"
          >
            <circle cx="48" cy="48" r="22" />
            <line x1="64" y1="64" x2="84" y2="84" />
          </g>
        </svg>
      </div>

      <h1 class="not-found__title">Nothing at this address</h1>
      <div class="not-found__copy">
        <p class="not-found__lead">
          That page may have moved, or the link could be mistyped. Try the homepage — everything we publish
          lives there.
        </p>
      </div>
      <router-link to="/" class="not-found__cta">Go to homepage</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFoundView',
};
</script>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: min(78vh, calc(100vh - 5rem));
  padding: clamp(4rem, 10vw, 5rem) 1.5rem clamp(4rem, 12vw, 6rem);
  background: #000000;
  box-sizing: border-box;
}

.not-found__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 26rem;
  width: 100%;
}

.not-found__icon-wrap {
  margin-bottom: 1.75rem;
}

.not-found__icon {
  display: block;
  width: clamp(5rem, 16vw, 7rem);
  height: auto;
}

.not-found__title {
  font-family: 'DM Sans', system-ui, -apple-system, sans-serif;
  font-size: clamp(1.5rem, 4vw, 1.875rem);
  font-weight: 700;
  color: #fafafa;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin: 0 0 1.25rem;
}

.not-found__copy {
  margin: 0 0 2rem;
}

.not-found__lead {
  font-family: 'DM Sans', system-ui, -apple-system, sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.65;
  color: #a3a3a3;
  margin: 0;
}

.not-found__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.875rem 1.75rem;
  font-family: 'DM Sans', system-ui, -apple-system, sans-serif;
  font-size: 0.9375rem;
  font-weight: 500;
  color: #0a0a0a;
  background: #fafafa;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}

.not-found__cta:hover {
  background: #e5e5e5;
}

.not-found__cta:focus-visible {
  outline: 2px solid #fafafa;
  outline-offset: 3px;
}
</style>
