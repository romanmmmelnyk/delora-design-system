<template>
  <div>
    <div class="hero">
      <video 
        src="/videos/LFD_VIDEO.mp4" 
        autoplay 
        muted 
        loop 
        playsinline
        preload="metadata"
        class="hero-image"
        @loadedmetadata="onVideoLoaded"
      ></video>
      <div class="hero-content">
        <div class="hero-text">
          <p class="hero-secondary">Manage your modelling career in one place</p>
          <h1 class="hero-primary">With website as your runway</h1>
        </div>
        <div class="hero-buttons">
          <router-link to="/signup" class="button hero-button hero-button-primary">Get Started</router-link>
          <router-link to="/what-we-offer" class="button hero-button">See more</router-link>
        </div>
      </div>
    </div>
    <section id="partnership" class="partnership-section" data-scroll-reveal>
      <p class="partnership-text">IN PARTNERSHIP WITH</p>
      <div class="partners">
        <div class="partner-item">
          <div class="partner-circle">
            <img src="/images/partners/lfd.png" alt="LFD" class="partner-logo-circle" />
          </div>
        </div>
        <div class="partner-item partner-moth">
          <img src="/images/partners/mothsolutions.png" alt="Moth Solutions" class="partner-logo partner-logo-moth" />
          <span class="partner-name">Moth Solutions</span>
        </div>
        <div class="partner-item">
          <img src="/images/partners/prominent.png" alt="Prominent Magazine" class="partner-logo partner-logo-prominent" />
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../utils/scrollReveal.js';

export default {
  name: 'Home',
  mounted() {
    const video = this.$el.querySelector('video');
    if (video) {
      video.load();
    }
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
  },
  methods: {
    onVideoLoaded(event) {
      // Video metadata loaded, can start playing
      const video = event.target
      video.play().catch(() => {
        // Autoplay was prevented, but video is ready
      })
    }
  },
}
</script>

<style scoped>
.hero {
  width: 100%;
  min-height: 85vh;
  box-sizing: border-box;
  padding-top: max(4.5rem, env(safe-area-inset-top));
  padding-bottom: 0;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.hero::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40%;
  background: linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.8), #000000);
  z-index: 2;
  pointer-events: none;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: brightness(0.6);
  position: absolute;
  top: 0;
  left: 0;
  /* Performance optimizations */
  will-change: transform;
  transform: translateZ(0);
  backface-visibility: hidden;
}

.hero-content {
  position: relative;
  z-index: 5;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
  width: 100%;
  max-width: 56rem;
  margin: 0 auto;
  box-sizing: border-box;
  color: #ffffff;
  padding-left: max(1rem, env(safe-area-inset-left));
  padding-right: max(1rem, env(safe-area-inset-right));
  animation: hero-content-enter 0.95s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes hero-content-enter {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-text {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem 1rem 1rem;
  box-sizing: border-box;
}

.hero-secondary {
  font-family: 'DM Sans', sans-serif;
  font-weight: 200;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: rgba(255, 255, 255, 0.8);
}

.hero-primary {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 4rem;
  margin-bottom: 0;
  color: #ffffff;
  line-height: 1.2;
}

.hero-buttons {
  flex-shrink: 0;
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  padding: 0.5rem 1rem max(2rem, env(safe-area-inset-bottom));
  box-sizing: border-box;
}

.hero-button {
  display: inline-block;
  background: transparent;
  color: #ffffff;
  border: 1px solid #ffffff;
  border-radius: 8px;
  padding: 1.25rem 3rem;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1.25rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.hero-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.hero-button-primary {
  background: #ffffff;
  color: #000000;
}

.hero-button-primary:hover {
  background: rgba(255, 255, 255, 0.9);
}

.partnership-section {
  background-color: #000000;
  padding: 3rem 3rem;
  text-align: center;
}

.partnership-text {
  font-family: 'Raleway', sans-serif;
  font-weight: 300;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}

.partners {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.partner-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.partner-circle {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 1px solid #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 0.75rem;
}

.partner-logo-circle {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

.partner-logo {
  height: 40px;
  width: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

.partner-moth {
  gap: 0.3rem;
}

.partner-logo-moth {
  height: 100px;
}

.partner-logo-prominent {
  height: 150px;
}

.partner-name {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.5rem;
  color: #ffffff;
}

@media (max-width: 900px) {
  .hero-text {
    padding: 1.5rem 1.25rem 1rem;
  }

  .hero-buttons {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }
}

@media (max-width: 640px) {
  .hero {
    height: auto;
    min-height: 85vh;
  }

  .hero-text {
    padding: 1.25rem 1rem 0.75rem;
  }

  .hero-primary {
    font-size: 3rem;
    line-height: 1.12;
  }

  .hero-secondary {
    margin-bottom: 1rem;
  }

  .hero-buttons {
    width: 100%;
    max-width: none;
  }

  .hero-button {
    font-size: 1rem;
    padding: 1rem 1.75rem;
  }

  .partnership-section {
    padding: 2rem 1.25rem;
    padding-left: max(1.25rem, env(safe-area-inset-left));
    padding-right: max(1.25rem, env(safe-area-inset-right));
  }

  .partners {
    gap: 1.25rem 1rem;
  }

  .partner-logo-prominent {
    height: 72px;
  }

  .partner-logo-moth {
    height: 56px;
  }

  .partner-name {
    font-size: 1.125rem;
  }

  .partner-circle {
    width: 58px;
    height: 58px;
    padding: 0.5rem;
  }
}

@media (max-width: 480px) {
  .hero {
    height: auto;
    min-height: 100vh;
    min-height: 100dvh;
  }

  .hero-primary {
    font-size: 2.5rem;
    line-height: 1.18;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
    width: 100%;
    max-width: none;
    padding-left: 0;
    padding-right: 0;
  }

  .hero-button {
    text-align: center;
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    padding: 1rem 1.25rem;
  }

  .partners {
    flex-direction: column;
    gap: 1.5rem;
  }

  .partner-item {
    flex-wrap: wrap;
  }

  .partner-logo-prominent {
    height: 56px;
  }

  .partner-logo-moth {
    height: 48px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-content {
    animation: none;
  }

  .hero-button {
    transition: none;
  }
}
</style>



