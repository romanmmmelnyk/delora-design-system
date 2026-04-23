<template>
  <div class="what-we-offer">
    <section class="offer-hero">
      <img
        src="/images/hero-what-we-offer.jpg"
        alt="Professional film studio set with crew, camera, and lighting"
        class="hero-video"
      />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1 class="offer-title">What we offer</h1>
        <p class="offer-subtitle">
          Discover a comprehensive suite of professional tools designed to elevate your modeling career. 
          From intelligent gallery management to seamless booking systems, we provide everything you need 
          to succeed in the modern modeling industry.
        </p>
        <router-link to="/models" class="button offer-hero__cta">Learn more</router-link>
      </div>
    </section>
    <section class="offer-cards" data-scroll-reveal data-scroll-reveal-stagger>
      <router-link
        v-for="card in offerCards"
        :key="card.title"
        :to="card.to"
        class="offer-card"
      >
        <div class="card-background"></div>
        <div class="card-overlay"></div>
        <div class="card-content">
          <h2 class="card-title">{{ card.title }}</h2>
          <span class="card-button button">Explore</span>
        </div>
      </router-link>
    </section>
    <section class="booking-section" data-scroll-reveal>
      <div class="booking-content">
        <h1 class="booking-title">Booking Management</h1>
        <p class="booking-description">
          Streamline your modeling career with our comprehensive booking management system. 
          Track all your bookings in one place, from pending confirmations to completed shoots. 
          Manage your schedule, view revenue at a glance, and keep detailed notes for each booking.
        </p>
      </div>
      <div class="booking-apple-view">
        <div class="apple-display">
          <div 
            class="display-content"
            :class="{ 'customer-view': activeView === 'customer' }"
          >
            <transition name="fade" mode="out-in">
              <img 
                v-if="activeView === 'management'" 
                key="management"
                src="/images/whatweoffercards/bookingpics/management.png" 
                alt="Management Board" 
                class="display-image"
              />
              <img 
                v-else-if="activeView === 'customer'" 
                key="customer"
                src="/images/whatweoffercards/bookingpics/client.png" 
                alt="Customer Side" 
                class="display-image"
              />
              <img 
                v-else-if="activeView === 'notification'" 
                key="notification"
                src="/images/whatweoffercards/bookingpics/notific.png" 
                alt="Notification" 
                class="display-image"
              />
              <img 
                v-else-if="activeView === 'email'" 
                key="email"
                src="/images/whatweoffercards/bookingpics/email.png" 
                alt="Email" 
                class="display-image"
              />
            </transition>
          </div>
        </div>
        <div class="apple-controls">
          <button 
            class="control-button"
            :class="{ active: activeView === 'management' }"
            @click="activeView = 'management'"
          >
            Management board
          </button>
          <button 
            class="control-button"
            :class="{ active: activeView === 'customer' }"
            @click="activeView = 'customer'"
          >
            Customer side
          </button>
          <button 
            class="control-button"
            :class="{ active: activeView === 'notification' }"
            @click="activeView = 'notification'"
          >
            Notification
          </button>
          <button 
            class="control-button"
            :class="{ active: activeView === 'email' }"
            @click="activeView = 'email'"
          >
            Email
          </button>
        </div>
        <div class="booking-cta">
          <router-link to="/product/booking" class="button try-now-button">Try now</router-link>
        </div>
      </div>
    </section>
    <section class="privacy-section" data-scroll-reveal>
      <div class="privacy-content">
        <h2 class="privacy-title">Confidentiality of personal information</h2>
        <p class="privacy-text">
          We value your privacy and are committed to protecting your personal information. 
          Your data security is our top priority, and we implement industry-standard measures 
          to ensure your information remains safe and confidential.
        </p>
        <div class="privacy-question">
          <p class="privacy-question-text">How we store and use your personal information?</p>
        </div>
        <router-link to="/support" class="button-secondary">See more →</router-link>
      </div>
      <div class="privacy-image">
        <img 
          src="/images/whatweoffercards/privacylocation.png" 
          alt="Privacy and Location" 
          class="privacy-img"
        />
      </div>
    </section>
    <section class="gallery-section" data-scroll-reveal>
      <div class="gallery-image">
        <div class="ai-animation-container">
          <div class="ai-image-wrapper">
            <transition name="fade" mode="out-in">
              <img 
                :key="currentImageIndex"
                :src="galleryImages[currentImageIndex].src" 
                :alt="galleryImages[currentImageIndex].alt" 
                class="ai-processed-image"
              />
            </transition>
            <div class="ai-prompt">
              <div class="ai-symbol">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="url(#rainbowGradient)"/>
                  <defs>
                    <linearGradient id="rainbowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style="stop-color:#ff0000;stop-opacity:1" />
                      <stop offset="14%" style="stop-color:#ff7f00;stop-opacity:1" />
                      <stop offset="28%" style="stop-color:#ffff00;stop-opacity:1" />
                      <stop offset="42%" style="stop-color:#00ff00;stop-opacity:1" />
                      <stop offset="57%" style="stop-color:#0000ff;stop-opacity:1" />
                      <stop offset="71%" style="stop-color:#4b0082;stop-opacity:1" />
                      <stop offset="85%" style="stop-color:#9400d3;stop-opacity:1" />
                      <stop offset="100%" style="stop-color:#ff0000;stop-opacity:1" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <p class="prompt-text">{{ galleryImages[currentImageIndex].prompt }}</p>
            </div>
          </div>
          <div class="image-carousel-controls">
            <button
              v-for="(image, index) in galleryImages"
              :key="index"
              class="carousel-dot"
              :class="{ active: currentImageIndex === index }"
              @click="currentImageIndex = index"
              :aria-label="`View image ${index + 1}`"
            ></button>
          </div>
        </div>
      </div>
      <div class="gallery-content">
        <h2 class="gallery-title">Intelligent Gallery Management</h2>
        <p class="gallery-text">
          Transform your portfolio into a powerful, organized showcase with our cutting-edge gallery management system. 
          Effortlessly organize thousands of images, create custom categories, and let artificial intelligence handle 
          the heavy lifting of sorting and describing your work.
        </p>
        <div class="gallery-features">
          <div class="gallery-feature">
            <h3 class="feature-title">Smart Organization</h3>
            <p class="feature-text">
              Advanced categorization tools that let you organize your portfolio exactly how you want. 
              Create custom tags, collections, and folders with intuitive drag-and-drop functionality.
            </p>
          </div>
          <div class="gallery-feature">
            <h3 class="feature-title">AI-Powered Intelligence</h3>
            <p class="feature-text">
              Our sophisticated AI automatically analyzes, sorts, and generates detailed descriptions for your images. 
              Save hours of manual work while ensuring every photo is perfectly categorized and searchable.
            </p>
          </div>
          <div class="gallery-feature">
            <h3 class="feature-title">Seamless Management</h3>
            <p class="feature-text">
              Complete control at your fingertips. Edit metadata, adjust privacy settings, and manage your entire 
              gallery from one powerful, user-friendly interface designed for professionals.
            </p>
          </div>
        </div>
        <router-link to="/gallery" class="button-secondary">Explore Gallery →</router-link>
      </div>
    </section>
    <section class="socials-section" data-scroll-reveal>
      <div class="socials-content">
        <h2 class="socials-title">Manage your Socials</h2>
        <p class="socials-subtitle">
          Connect and manage all your social media profiles from one centralized location. 
          Keep your online presence organized and easily accessible for clients and collaborators.
        </p>
        <div class="socials-image">
          <img 
            src="/images/whatweoffercards/smlinks.png" 
            alt="Social Media Management" 
            class="socials-img"
          />
        </div>
      </div>
    </section>
    <section class="offer-content" data-scroll-reveal>
      <p class="offer-description">Content coming soon...</p>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../utils/scrollReveal.js';

export default {
  name: 'WhatWeOffer',
  data() {
    return {
      offerCards: [
        { title: 'Personal Dashboard', to: '/product' },
        { title: 'Professional Website', to: '/product/website' },
        { title: '24/7 Tech. Support', to: '/support' },
      ],
      activeView: 'management',
      currentImageIndex: 0,
      galleryImages: [
        {
          src: '/images/whatweoffercards/aiimages/modelyellow.jpg',
          alt: 'AI Processed Image 1',
          prompt: 'professional, full height, yellow suit, white hills, summer, sky, basketball'
        },
        {
          src: '/images/whatweoffercards/aiimages/wedding.jpg',
          alt: 'AI Processed Image 2',
          prompt: 'wedding, full height, couple, dress, white dress, blonde, suit, two models'
        },
        {
          src: '/images/whatweoffercards/aiimages/gay.jpg',
          alt: 'AI Processed Image 3',
          prompt: 'couple, gay, portrait, fire, earrings, trees'
        }
      ]
    }
  },
  mounted() {
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
  },
}
</script>

<style scoped>
.what-we-offer {
  min-height: 100vh;
  background-color: #000000;
  color: #ffffff;
}

.offer-hero {
  width: 100%;
  height: 85vh;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  filter: brightness(0.6);
  position: absolute;
  top: 0;
  left: 0;
}

.hero-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40%;
  background: linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.8), #000000);
  z-index: 2;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 5;
  text-align: center;
  color: #ffffff;
  padding: 2rem;
  transform: translateY(50%);
  animation: offer-hero-content-enter 0.95s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes offer-hero-content-enter {
  from {
    opacity: 0;
    transform: translateY(calc(50% + 14px));
  }
  to {
    opacity: 1;
    transform: translateY(50%);
  }
}

.offer-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 4rem;
  color: #ffffff;
  line-height: 1.2;
  margin-bottom: 2.5rem;
}

.offer-subtitle {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  max-width: 700px;
  margin: 0;
  text-align: center;
  margin-top: 1rem;
}

.offer-hero__cta {
  margin-top: 1.75rem;
  display: inline-flex;
}

/* Staggered cards: keep hover lift after global scroll-reveal (higher specificity) */
[data-scroll-reveal][data-scroll-reveal-stagger].scroll-reveal--visible .offer-card:hover {
  transform: translateY(-5px);
}

.offer-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  padding: 4rem 2rem;
  width: 100%;
  max-width: 100%;
}

.offer-card {
  position: relative;
  height: 500px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease;
  display: block;
  text-decoration: none;
  color: inherit;
}

.offer-card:hover {
  transform: translateY(-5px);
}

.card-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.offer-card:nth-child(1) .card-background {
  background-image: url('/images/whatweoffercards/dashboard_dark.png');
}

.offer-card:nth-child(2) .card-background {
  background-image: url('/images/whatweoffercards/model_website.jpg');
}

.offer-card:nth-child(3) .card-background {
  background-image: url('/images/whatweoffercards/techsupport.jpg');
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.card-content {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  padding: 2rem;
}

.card-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 2rem;
  color: #ffffff;
  text-align: center;
  line-height: 1.3;
  transition: opacity 0.3s ease;
}

.card-button {
  display: inline-block;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
  pointer-events: none;
}

.offer-card:hover .card-title {
  opacity: 0.8;
}

.offer-card:hover .card-button {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.booking-section {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  padding: 6rem 3rem;
  max-width: 1400px;
  margin: 0 auto;
}

.booking-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.booking-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 3.5rem;
  color: #ffffff;
  line-height: 1.2;
  margin: 0;
}

.booking-description {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
}

.booking-apple-view {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.booking-cta {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem 0;
}

.privacy-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  padding: 6rem 3rem;
  max-width: 1400px;
  margin: 0 auto;
  align-items: center;
}

.privacy-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.privacy-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 3rem;
  color: #ffffff;
  line-height: 1.2;
  margin: 0;
}

.privacy-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
}

.privacy-question {
  margin-top: 0.5rem;
}

.privacy-question-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.button-secondary {
  display: inline-block;
  background: transparent;
  color: #06D1D4;
  border: 1px solid #06D1D4;
  border-radius: 8px;
  padding: 1rem 2rem;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-start;
  margin-top: 0;
}

.button-secondary:hover {
  background: rgba(6, 209, 212, 0.1);
  border-color: #06D1D4;
}

.privacy-image {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.privacy-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
}

.gallery-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  padding: 6rem 3rem;
  max-width: 1400px;
  margin: 0 auto;
  align-items: center;
}

.gallery-image {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  order: 1;
}

.gallery-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.ai-animation-container {
  width: 100%;
  max-width: 600px;
  position: relative;
}

.ai-image-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #06D1D4;
  width: 100%;
  aspect-ratio: 3 / 4;
  background: #000;
}

.ai-processed-image {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 12px 12px 0 0;
  object-fit: cover;
  object-position: center;
}

.ai-prompt {
  position: absolute;
  bottom: -1px;
  left: -2px;
  right: -2px;
  background: rgba(0, 0, 0, 0.97);
  border: 2px solid #06D1D4;
  border-top: none;
  border-radius: 0 0 12px 12px;
  padding: 2rem 1.5rem;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.ai-symbol {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.prompt-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  color: #ffffff;
  margin: 0;
  line-height: 1.6;
  flex: 1;
}

.image-carousel-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.5rem;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
  flex-shrink: 0;
}

.carousel-dot:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: scale(1.2);
}

.carousel-dot.active {
  width: 32px;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.6);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.gallery-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  order: 2;
}

.gallery-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 3rem;
  color: #ffffff;
  line-height: 1.2;
  margin: 0;
}

.gallery-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
}

.gallery-features {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1rem;
}

.gallery-feature {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.feature-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  color: #06D1D4;
  margin: 0;
}

.feature-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin: 0;
}

.socials-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6rem 3rem;
  max-width: 1400px;
  margin: 0 auto;
}

.socials-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  width: 100%;
}

.socials-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 3rem;
  color: #ffffff;
  line-height: 1.2;
  margin: 0;
  text-align: center;
}

.socials-subtitle {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
  text-align: center;
  max-width: 800px;
}

.socials-image {
  width: 100%;
  max-width: 1000px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 2rem;
}

.socials-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  border: 2px solid #06D1D4;
}

.ai-image-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #06D1D4;
  width: 100%;
  aspect-ratio: 3 / 4;
  background: #000;
}

.ai-processed-image {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 12px 12px 0 0;
  object-fit: cover;
  object-position: center;
}

.ai-prompt {
  position: absolute;
  bottom: -1px;
  left: -2px;
  right: -2px;
  background: rgba(0, 0, 0, 0.7);
  border: 2px solid #06D1D4;
  border-top: none;
  border-radius: 0 0 12px 12px;
  padding: 2rem 1.5rem;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.ai-symbol {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.prompt-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  color: #ffffff;
  margin: 0;
  line-height: 1.6;
  flex: 1;
}

.image-carousel-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.5rem;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
  flex-shrink: 0;
}

.carousel-dot:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: scale(1.2);
}

.carousel-dot.active {
  width: 32px;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.6);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.gallery-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  order: 2;
}

.gallery-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 3rem;
  color: #ffffff;
  line-height: 1.2;
  margin: 0;
}

.gallery-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
}

.gallery-features {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1rem;
}

.gallery-feature {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.feature-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  color: #06D1D4;
  margin: 0;
}

.feature-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin: 0;
}

.socials-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6rem 3rem;
  max-width: 1400px;
  margin: 0 auto;
}

.socials-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  width: 100%;
}

.socials-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 3rem;
  color: #ffffff;
  line-height: 1.2;
  margin: 0;
  text-align: center;
}

.socials-subtitle {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
  text-align: center;
  max-width: 800px;
}

.socials-image {
  width: 100%;
  max-width: 1000px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 2rem;
}

.socials-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  border: 2px solid #06D1D4;
}

.apple-display {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 24px;
  padding: 0;
  overflow: hidden;
}


.display-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 24px;
  overflow: hidden;
  background: #000;
  position: relative;
}

.display-content.customer-view {
  border: 1px solid #06D1D4;
}

.display-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.apple-controls {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 1.5rem 2rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50px;
  backdrop-filter: blur(10px);
  flex-wrap: wrap;
}

.control-button {
  padding: 0.875rem 2rem;
  border: none;
  border-radius: 50px;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  backdrop-filter: blur(10px);
}

.control-button:hover {
  background: rgba(255, 255, 255, 0.15);
  color: rgba(255, 255, 255, 0.9);
  transform: translateY(-2px);
}

.control-button.active {
  background: #000000;
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border: 1px solid #06D1D4;
}

@media (max-width: 768px) {
  .apple-display {
    padding: 0;
    aspect-ratio: 16 / 13;
  }
  
  .apple-controls {
    gap: 0.75rem;
    padding: 1rem;
  }
  
  .control-button {
    padding: 0.75rem 1.5rem;
    font-size: 0.875rem;
  }
}

.offer-content {
  padding: 3rem;
  max-width: 1200px;
  margin: 0 auto;
}

.offer-description {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
}

@media (max-width: 968px) {
  .booking-section {
    gap: 2.5rem;
    padding: 4rem 2rem;
  }
  
  .booking-title {
    font-size: 2.5rem;
  }
  
  .booking-description {
    font-size: 1.1rem;
  }

  .privacy-section {
    grid-template-columns: 1fr;
    gap: 3rem;
    padding: 4rem 2rem;
  }

  .privacy-title {
    font-size: 2.5rem;
  }

  .privacy-text {
    font-size: 1.1rem;
  }

  .gallery-section {
    grid-template-columns: 1fr;
    gap: 3rem;
    padding: 4rem 2rem;
  }

  .gallery-image {
    order: 1;
  }

  .gallery-content {
    order: 2;
  }

  .gallery-title {
    font-size: 2.5rem;
  }

  .gallery-text {
    font-size: 1.1rem;
  }

  .feature-title {
    font-size: 1.1rem;
  }

  .feature-text {
    font-size: 0.95rem;
  }
}

@media (max-width: 968px) {
  .offer-cards {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 3rem 1.5rem;
  }
  
  .offer-card {
    height: 400px;
  }
  
  .card-title {
    font-size: 1.75rem;
  }

  .privacy-section {
    grid-template-columns: 1fr;
    gap: 3rem;
    padding: 4rem 2rem;
  }

  .privacy-title {
    font-size: 2.5rem;
  }

  .privacy-text {
    font-size: 1.1rem;
  }

  .socials-section {
    padding: 4rem 2rem;
  }

  .socials-title {
    font-size: 2.5rem;
  }

  .socials-subtitle {
    font-size: 1.1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-content {
    animation: none;
  }
}
</style>
