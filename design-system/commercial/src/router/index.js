import { createRouter, createWebHistory } from 'vue-router'
import { getLenis, HEADER_SCROLL_OFFSET } from '../lenisScroll.js'
import { pageLoading } from '../navigationState.js'
import { dashboardUrl } from '../utils/dashboardUrls.js'
import Home from '../views/Home.vue'
import WhatWeOffer from '../views/WhatWeOffer.vue'
import Gallery from '../views/Gallery.vue'
import SignupView from '../views/SignupView.vue'
import ProductView from '../views/ProductView.vue'
import AgentsHubView from '../views/agents/AgentsHubView.vue'
import AgentsPartnerProgramView from '../views/agents/AgentsPartnerProgramView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    const lenis = getLenis()

    if (savedPosition) {
      if (lenis) {
        return new Promise((resolve) => {
          lenis.scrollTo(savedPosition.top, {
            onComplete: () => resolve(false),
          })
        })
      }
      return savedPosition
    }

    if (to.hash) {
      if (lenis) {
        return new Promise((resolve) => {
          lenis.scrollTo(to.hash, {
            offset: -HEADER_SCROLL_OFFSET,
            onComplete: () => resolve(false),
          })
        })
      }
      return { el: to.hash, behavior: 'smooth', top: HEADER_SCROLL_OFFSET }
    }

    if (lenis) {
      return new Promise((resolve) => {
        lenis.scrollTo(0, {
          immediate: true,
          onComplete: () => resolve(false),
        })
      })
    }

    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/what-we-offer',
      name: 'WhatWeOffer',
      component: WhatWeOffer
    },
    {
      path: '/gallery',
      name: 'Gallery',
      component: Gallery,
      meta: { title: 'Gallery' }
    },
    {
      path: '/partners',
      name: 'Partners',
      component: () => import('../views/PartnersView.vue'),
      meta: { title: 'Partners' }
    },
    {
      path: '/models',
      name: 'Models',
      component: () => import('../views/ModelsView.vue'),
      meta: { title: 'Models' }
    },
    {
      path: '/product',
      name: 'Product',
      component: ProductView,
      meta: { title: 'Product' }
    },
    {
      path: '/product/model-card',
      name: 'ProductModelCard',
      component: () => import('../views/product/ModelCardView.vue'),
      meta: { title: 'Model Card — Your portfolio' }
    },
    {
      path: '/product/measurements',
      name: 'ProductMeasurements',
      component: () => import('../views/product/MeasurementsView.vue'),
      meta: { title: 'Measurements' }
    },
    {
      path: '/product/subdomain',
      name: 'ProductSubdomain',
      component: () => import('../views/product/SubdomainView.vue'),
      meta: { title: 'Subdomain' }
    },
    {
      path: '/product/website',
      name: 'ProductWebsite',
      component: () => import('../views/product/WebsiteView.vue'),
      meta: { title: 'Website' }
    },
    {
      path: '/product/booking',
      name: 'ProductBooking',
      component: () => import('../views/product/BookingView.vue'),
      meta: { title: 'Booking' }
    },
    {
      path: '/product/generate-portfolio',
      name: 'ProductGeneratePortfolio',
      component: () => import('../views/product/GeneratePortfolioView.vue'),
      meta: { title: 'Generate Portfolio (PDF)' }
    },
    {
      path: '/product/plan-lite',
      name: 'ProductPlanLite',
      component: () => import('../views/plans/PlanLiteView.vue'),
      meta: { title: 'Lite plan' }
    },
    {
      path: '/product/plan-pro',
      name: 'ProductPlanPro',
      component: () => import('../views/plans/PlanProView.vue'),
      meta: { title: 'Pro plan' }
    },
    {
      path: '/product/compare-plans',
      name: 'ProductComparePlans',
      component: () => import('../views/plans/ComparePlansView.vue'),
      meta: { title: 'Compare plans' }
    },
    {
      path: '/pricing',
      name: 'Pricing',
      component: () => import('../views/PricingView.vue'),
      meta: { title: 'Pricing' }
    },
    {
      path: '/support',
      name: 'Support',
      component: () => import('../views/SupportView.vue'),
      meta: { title: 'Support' }
    },
    {
      path: '/support/getting-started',
      name: 'SupportGettingStarted',
      component: () => import('../views/support/SupportGettingStartedView.vue'),
      meta: { title: 'Getting started with Delora' }
    },
    {
      path: '/support/plans-subscriptions',
      name: 'SupportPlansSubscriptions',
      component: () => import('../views/support/SupportPlansSubscriptionsView.vue'),
      meta: { title: 'Plans & subscriptions' }
    },
    {
      path: '/support/payments-invoices',
      name: 'SupportPaymentsInvoices',
      component: () => import('../views/support/SupportPaymentsInvoicesView.vue'),
      meta: { title: 'Payments & invoices' }
    },
    {
      path: '/support/portfolio-pdf-export',
      name: 'SupportPortfolioPdfExport',
      component: () => import('../views/support/SupportPortfolioPdfExportView.vue'),
      meta: { title: 'Portfolio & PDF export' }
    },
    {
      path: '/support/gallery-metadata',
      name: 'SupportGalleryMetadata',
      component: () => import('../views/support/SupportGalleryMetadataView.vue'),
      meta: { title: 'Gallery & metadata' }
    },
    {
      path: '/support/your-public-website',
      name: 'SupportYourPublicWebsite',
      component: () => import('../views/support/SupportYourPublicWebsiteView.vue'),
      meta: { title: 'Your public website' }
    },
    {
      path: '/support/booking-client-enquiries',
      name: 'SupportBookingClientEnquiries',
      component: () => import('../views/support/SupportBookingClientEnquiriesView.vue'),
      meta: { title: 'Booking & client enquiries' }
    },
    {
      path: '/support/account-sign-in',
      name: 'SupportAccountSignIn',
      component: () => import('../views/support/SupportAccountSignInView.vue'),
      meta: { title: 'Account & sign-in' }
    },
    {
      path: '/support/trust-safety-impersonation',
      name: 'SupportTrustSafetyImpersonation',
      component: () => import('../views/support/SupportTrustSafetyImpersonationView.vue'),
      meta: { title: 'Trust, safety & impersonation' }
    },
    {
      path: '/support/partners-agents',
      name: 'SupportPartnersAgents',
      component: () => import('../views/support/SupportPartnersAgentsView.vue'),
      meta: { title: 'Partners & agents' }
    },
    {
      path: '/support/browsers-performance',
      name: 'SupportBrowsersPerformance',
      component: () => import('../views/support/SupportBrowsersPerformanceView.vue'),
      meta: { title: 'Browsers & performance' }
    },
    {
      path: '/support/legal-policies',
      name: 'SupportLegalPolicies',
      component: () => import('../views/support/SupportLegalPoliciesView.vue'),
      meta: { title: 'Legal & policies' }
    },
    {
      path: '/report-impersonation',
      name: 'ReportImpersonation',
      redirect: (to) => ({
        path: '/support',
        query: { ...to.query, reason: to.query.reason || 'impersonation' },
      }),
    },
    {
      path: '/security/responsible-disclosure',
      name: 'ResponsibleDisclosure',
      component: () => import('../views/ResponsibleDisclosureView.vue'),
      meta: { title: 'Responsible disclosure' }
    },
    {
      path: '/legal/terms',
      name: 'TermsOfService',
      component: () => import('../views/legal/TermsOfServiceView.vue'),
      meta: { title: 'Terms of service' }
    },
    {
      path: '/legal/terms-of-service',
      redirect: '/legal/terms'
    },
    {
      path: '/legal/privacy',
      name: 'PrivacyPolicy',
      component: () => import('../views/legal/PrivacyPolicyView.vue'),
      meta: { title: 'Privacy notice' }
    },
    {
      path: '/legal/privacy-policy',
      redirect: '/legal/privacy'
    },
    {
      path: '/legal/refund-policy',
      name: 'RefundPolicy',
      component: () => import('../views/legal/RefundPolicyView.vue'),
      meta: { title: 'Refund policy' }
    },
    {
      path: '/legal/cookies-policy',
      name: 'CookiesPolicy',
      component: () => import('../views/legal/CookiesPolicyView.vue'),
      meta: { title: 'Cookies policy' }
    },
    {
      path: '/legal/aup',
      redirect: '/legal/acceptable-use-policy'
    },
    {
      path: '/legal/acceptable-use-policy',
      name: 'AcceptableUsePolicy',
      component: () => import('../views/legal/AcceptableUsePolicyView.vue'),
      meta: { title: 'Acceptable use policy' }
    },
    {
      path: '/payment-methods',
      name: 'PaymentMethods',
      component: () => import('../views/PaymentMethodsView.vue'),
      meta: { title: 'Payment methods' }
    },
    {
      path: '/subscription-renewal',
      name: 'SubscriptionRenewal',
      component: () => import('../views/SubscriptionRenewalView.vue'),
      meta: { title: 'Subscription & renewal' }
    },
    {
      path: '/partners/program',
      name: 'PartnersProgram',
      component: AgentsPartnerProgramView,
      meta: { title: 'Partners Program' }
    },
    {
      path: '/partners/apply',
      name: 'PartnersApply',
      component: () => import('../views/partners/PartnersApplyView.vue'),
      meta: { title: 'Apply as a partner' }
    },
    {
      path: '/agents/partners',
      redirect: '/partners/program'
    },
    {
      path: '/agents',
      name: 'Agents',
      component: AgentsHubView,
      meta: { title: 'Agents' }
    },
    {
      path: '/signup',
      name: 'Signup',
      component: SignupView
    },
    {
      path: '/signup/success',
      name: 'SignupSuccess',
      component: () => import('../views/SignupSuccessView.vue')
    },
    {
      path: '/login',
      name: 'Login',
      beforeEnter() {
        const url = dashboardUrl('/login')
        if (url) {
          window.location.replace(url)
          return false
        }
        return { name: 'Home' }
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: 'Page not found' }
    }
  ]
})

/** Minimum time the bar stays visible so fast navigations still feel intentional. */
const MIN_LOADING_MS = 520
let loadingStartedAt = 0
let hideTimer = null

router.beforeEach((to, from, next) => {
  if (to.fullPath === from.fullPath) {
    next()
    return
  }
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
  loadingStartedAt = Date.now()
  pageLoading.value = true
  next()
})

router.afterEach(() => {
  const elapsed = Date.now() - loadingStartedAt
  const remain = Math.max(0, MIN_LOADING_MS - elapsed)
  hideTimer = setTimeout(() => {
    hideTimer = null
    pageLoading.value = false
  }, remain)
})

router.onError(() => {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
  pageLoading.value = false
})

export default router



