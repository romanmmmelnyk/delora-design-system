<template>
  <div
    v-if="config"
    class="mega-content"
    :class="{ 'mega-content--dark': variant === 'dark' }"
  >
    <router-link
      v-if="config.kickerTo"
      :to="config.kickerTo"
      class="mega-content__kicker mega-content__kicker--link"
      @click="onMegaLinkClick"
    >
      {{ config.kicker }}
    </router-link>
    <p v-else class="mega-content__kicker">{{ config.kicker }}</p>

    <!-- Product + mobile drawer only: collapsible sections (desktop mega menu stays grid) -->
    <div v-if="isProductAccordion" class="mega-content__accordion">
      <div
        v-for="(block, idx) in productAccordionBlocks"
        :key="`acc-${idx}-${block.title}`"
        class="mega-accordion__item"
        :class="{ 'mega-accordion__item--open': isProductSectionOpen(idx) }"
      >
        <button
          type="button"
          class="mega-accordion__trigger"
          :aria-expanded="isProductSectionOpen(idx)"
          :aria-controls="`mega-acc-panel-${idx}`"
          :id="`mega-acc-header-${idx}`"
          @click="toggleProductSection(idx)"
        >
          <span class="mega-accordion__title">{{ block.title }}</span>
          <svg
            class="mega-accordion__chev"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <div
          :id="`mega-acc-panel-${idx}`"
          class="mega-accordion__panel"
          role="region"
          :aria-labelledby="`mega-acc-header-${idx}`"
        >
          <div class="mega-accordion__panel-inner">
            <ul class="mega-content__list mega-content__list--accordion">
              <li v-for="(item, li) in block.links" :key="li">
                <router-link
                  v-if="megaLinkTo(item)"
                  :to="megaLinkTo(item)"
                  class="mega-content__link"
                  @click="onMegaLinkClick"
                >
                  {{ megaLinkLabel(item) }}
                </router-link>
                <a v-else href="#" class="mega-content__link" @click.prevent>{{ megaLinkLabel(item) }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div
      v-else
      class="mega-content__grid"
      :class="{
        'mega-content__grid--two': config.gridColumns === 2,
        'mega-content__grid--three': config.gridColumns === 3,
        'mega-content__grid--one': config.gridColumns === 1,
      }"
    >
      <div v-for="(col, ci) in config.columns" :key="ci" class="mega-content__col">
        <template v-for="(block, bi) in col.blocks" :key="bi">
          <h3 v-if="block.title" class="mega-content__block-title">{{ block.title }}</h3>
          <p v-if="block.note" class="mega-content__note">{{ block.note }}</p>
          <ul v-if="block.links && block.links.length" class="mega-content__list">
            <li v-for="(item, li) in block.links" :key="li">
              <router-link
                v-if="megaLinkTo(item)"
                :to="megaLinkTo(item)"
                class="mega-content__link"
                @click="onMegaLinkClick"
              >
                {{ megaLinkLabel(item) }}
              </router-link>
              <a v-else href="#" class="mega-content__link" @click.prevent>{{ megaLinkLabel(item) }}</a>
            </li>
          </ul>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
const menus = {
  product: {
    kicker: 'Discover Our Product →',
    kickerTo: '/product',
    gridColumns: 3,
    columns: [
      {
        blocks: [
          {
            title: 'Model Card',
            links: [
              { label: 'Your portfolio', to: '/product/model-card' },
              { label: 'Measurements', to: '/product/measurements' },
              { label: 'Explore Gallery', to: '/gallery' },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            title: 'Features',
            links: [
              { label: 'Explore Website', to: '/product/website' },
              { label: 'Explore Booking', to: '/product/booking' },
              { label: 'PDF Portfolio', to: '/product/generate-portfolio' },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            title: 'Plans',
            links: [
              { label: 'Lite', to: '/product/plan-lite' },
              { label: 'Pro', to: '/product/plan-pro' },
              { label: 'Compare plans', to: '/product/compare-plans' },
            ],
          },
        ],
      },
    ],
  },
  pricing: {
    kicker: 'Discover Our Prices →',
    kickerTo: '/product/compare-plans',
    gridColumns: 2,
    columns: [
      {
        blocks: [
          {
            title: 'Plans',
            links: [
              { label: 'Lite', to: '/product/plan-lite' },
              { label: 'Pro', to: '/product/plan-pro' },
              { label: 'Compare plans', to: '/product/compare-plans' },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            title: 'Billing',
            links: [
              { label: 'Subscription & renewal', to: '/subscription-renewal' },
              { label: 'Payment methods', to: '/payment-methods' },
            ],
          },
        ],
      },
    ],
  },
  support: {
    kicker: 'Support →',
    kickerTo: '/support',
    gridColumns: 3,
    columns: [
      {
        blocks: [
          {
            title: 'Plans, billing & account',
            links: [
              { label: 'Getting started with Delora', to: '/support/getting-started' },
              { label: 'Plans & subscriptions', to: '/support/plans-subscriptions' },
              { label: 'Payments & invoices', to: '/support/payments-invoices' },
              { label: 'Account & sign-in', to: '/support/account-sign-in' },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            title: 'Portfolio, site & booking',
            links: [
              { label: 'Portfolio & PDF export', to: '/support/portfolio-pdf-export' },
              { label: 'Gallery & metadata', to: '/support/gallery-metadata' },
              { label: 'Your public website', to: '/support/your-public-website' },
              { label: 'Booking & client enquiries', to: '/support/booking-client-enquiries' },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            title: 'Trust, partners & platform',
            links: [
              { label: 'Trust, safety & impersonation', to: '/support/trust-safety-impersonation' },
              { label: 'Partners & agents', to: '/support/partners-agents' },
              { label: 'Browsers & performance', to: '/support/browsers-performance' },
              { label: 'Legal & policies', to: '/support/legal-policies' },
            ],
          },
        ],
      },
    ],
  },
  partners: {
    kicker: 'Partners →',
    kickerTo: '/partners',
    gridColumns: 2,
    columns: [
      {
        blocks: [
          {
            title: 'Partners',
            links: [
              { label: 'Our partners', to: '/partners' },
              { label: 'Partners Program', to: '/partners/program' },
              { label: 'Apply as a partner', to: '/partners/apply' },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            title: 'Agencies',
            links: [
              { label: 'Agents hub', to: '/agents' },
              { label: 'Why agencies choose us', to: '/agents#why' },
            ],
          },
        ],
      },
    ],
  },
};

export default {
  name: 'MegaMenuContent',
  props: {
    menu: {
      type: String,
      default: null,
    },
    /** Mobile drawer: light text on dark background */
    variant: {
      type: String,
      default: 'light',
      validator: (v) => v === 'light' || v === 'dark',
    },
  },
  data() {
    return {
      productOpenMask: {},
    };
  },
  computed: {
    config() {
      return this.menu ? menus[this.menu] : null;
    },
    /** Accordion only in burger menu (`variant="dark"`); desktop uses classic grid */
    isProductAccordion() {
      return this.menu === 'product' && this.variant === 'dark';
    },
    productAccordionBlocks() {
      if (!this.isProductAccordion || !this.config) return [];
      const out = [];
      for (const col of this.config.columns) {
        for (const block of col.blocks) {
          if (block.title && block.links && block.links.length) {
            out.push(block);
          }
        }
      }
      return out;
    },
  },
  watch: {
    menu() {
      this.productOpenMask = {};
    },
  },
  methods: {
    isProductSectionOpen(idx) {
      return !!this.productOpenMask[idx];
    },
    toggleProductSection(idx) {
      const next = { ...this.productOpenMask };
      next[idx] = !next[idx];
      this.productOpenMask = next;
    },
    megaLinkLabel(item) {
      return typeof item === 'object' && item !== null && 'label' in item ? item.label : item;
    },
    megaLinkTo(item) {
      return typeof item === 'object' && item !== null && item.to ? item.to : null;
    },
    onMegaLinkClick() {
      window.dispatchEvent(new CustomEvent('mega-menu-close'));
    },
  },
};
</script>

<style scoped>
.mega-content {
  color: #111111;
}

.mega-content__kicker {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.125rem;
  font-weight: 700;
  margin: 0 0 1.75rem;
  letter-spacing: -0.02em;
}

.mega-content__kicker--link {
  position: relative;
  display: inline-block;
  color: inherit;
  text-decoration: none;
  transition: color 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.mega-content__kicker--link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -0.12em;
  width: 100%;
  height: 2px;
  border-radius: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.mega-content__kicker--link:hover,
.mega-content__kicker--link:focus-visible {
  color: #0d9488;
}

.mega-content__kicker--link:hover::after,
.mega-content__kicker--link:focus-visible::after {
  transform: scaleX(1);
}

@media (prefers-reduced-motion: reduce) {
  .mega-content__kicker--link,
  .mega-content__kicker--link::after {
    transition-duration: 0.01ms;
  }
}

.mega-content__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem 2.5rem;
}

.mega-content__grid--two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: 520px;
}

.mega-content__grid--one {
  grid-template-columns: 1fr;
  max-width: 420px;
}

.mega-content__grid--three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  max-width: 920px;
}

.mega-content__col {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
}

.mega-content__block-title {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #111111;
  margin: 0;
}

.mega-content__note {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 400;
  line-height: 1.5;
  color: #4b5563;
  margin: 0 0 0.25rem;
  max-width: 28rem;
}

.mega-content__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.mega-content__link {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 400;
  color: #374151;
  text-decoration: none;
  line-height: 1.35;
  display: inline-block;
  transform: translateX(0);
  transition:
    color 0.28s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}

.mega-content__link:hover,
.mega-content__link:focus-visible {
  color: #0d9488;
  transform: translateX(5px);
}

.mega-content__link:focus-visible {
  outline: 2px solid #0d9488;
  outline-offset: 2px;
  border-radius: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .mega-content__link {
    transition-duration: 0.01ms;
  }

  .mega-content__link:hover,
  .mega-content__link:focus-visible {
    transform: none;
  }
}

@media (max-width: 1100px) {
  .mega-content__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .mega-content__grid--three {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .mega-content__grid {
    grid-template-columns: 1fr;
  }

  .mega-content__grid--three {
    grid-template-columns: 1fr;
  }
}

/* Product menu: accordion (desktop mega + mobile drawer) */
.mega-content__accordion {
  display: flex;
  flex-direction: column;
}

.mega-accordion__item {
  border-bottom: 1px solid rgba(17, 17, 17, 0.1);
}

.mega-accordion__trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.9rem 0;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  font: inherit;
  border-radius: 6px;
  margin: 0 -4px;
  padding-left: 4px;
  padding-right: 4px;
  transition: background-color 0.2s ease;
}

.mega-accordion__trigger:hover {
  background-color: rgba(0, 0, 0, 0.04);
}

.mega-accordion__title {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #111111;
}

.mega-accordion__chev {
  flex-shrink: 0;
  opacity: 0.5;
  color: #111111;
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

.mega-accordion__item--open .mega-accordion__chev {
  transform: rotate(180deg);
}

.mega-accordion__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.48s cubic-bezier(0.4, 0, 0.2, 1);
}

.mega-accordion__item--open .mega-accordion__panel {
  grid-template-rows: 1fr;
}

.mega-accordion__panel-inner {
  overflow: hidden;
  min-height: 0;
  padding-top: 0.35rem;
}

.mega-content__list--accordion {
  padding-bottom: 0.9rem;
  margin-top: 0;
}

.mega-accordion__trigger:focus-visible {
  outline: 2px solid #0d9488;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .mega-accordion__panel {
    transition-duration: 0.01ms;
  }

  .mega-accordion__chev {
    transition-duration: 0.01ms;
  }
}

/* Dark variant (mobile full-screen menu) */
.mega-content--dark {
  color: rgba(250, 250, 250, 0.96);
}

.mega-content--dark .mega-content__kicker {
  color: rgba(250, 250, 250, 0.96);
}

.mega-content--dark .mega-content__kicker--link:hover,
.mega-content--dark .mega-content__kicker--link:focus-visible {
  color: #5eead4;
}

.mega-content--dark .mega-content__block-title {
  color: rgba(255, 255, 255, 0.55);
}

.mega-content--dark .mega-content__note {
  color: rgba(255, 255, 255, 0.62);
}

.mega-content--dark .mega-content__link {
  color: rgba(255, 255, 255, 0.78);
}

.mega-content--dark .mega-content__link:hover,
.mega-content--dark .mega-content__link:focus-visible {
  color: #5eead4;
}

.mega-content--dark .mega-content__link:focus-visible {
  outline-color: #5eead4;
}

.mega-content--dark .mega-accordion__item {
  border-bottom-color: rgba(255, 255, 255, 0.12);
}

.mega-content--dark .mega-accordion__trigger:hover {
  background-color: rgba(255, 255, 255, 0.06);
}

.mega-content--dark .mega-accordion__title {
  color: rgba(255, 255, 255, 0.88);
}

.mega-content--dark .mega-accordion__chev {
  color: rgba(255, 255, 255, 0.65);
}

.mega-content--dark .mega-accordion__trigger:focus-visible {
  outline-color: #5eead4;
}
</style>
