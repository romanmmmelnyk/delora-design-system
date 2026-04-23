const getApiUrl = () => {
  const envUrl = import.meta.env.VITE_API_URL;
  if (!envUrl) {
    throw new Error('VITE_API_URL environment variable is required. Set it in your .env file.');
  }
  let processedUrl = envUrl;

  if (!processedUrl.match(/^https?:\/\//)) {
    if (processedUrl.startsWith('localhost') || processedUrl.match(/^\d+\.\d+\.\d+\.\d+/)) {
      processedUrl = `http://${processedUrl}`;
    } else {
      processedUrl = `http://${processedUrl}`;
    }
  }

  if (!processedUrl.endsWith('/api') && !processedUrl.endsWith('/api/')) {
    processedUrl = processedUrl.replace(/\/$/, '');
    if (!processedUrl.includes('/api')) {
      processedUrl = `${processedUrl}/api`;
    }
  }

  return processedUrl;
};

const API_URL = getApiUrl();

class ApiClient {
  constructor() {
    this.baseURL = API_URL;
    this.token = null;
  }

  setToken(token) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const isFormData =
      typeof FormData !== 'undefined' && options.body instanceof FormData;
    const config = {
      method: options.method || 'GET',
      credentials: options.credentials ?? 'include',
      headers: {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
    };

    if (options.body && config.method !== 'GET') {
      config.body = options.body;
    }

    const response = await fetch(url, config);
    const text = await response.text();
    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { message: text };
      }
    }

    if (!response.ok) {
      const rawMsg = data.message;
      const messageStr = Array.isArray(rawMsg) ? rawMsg[0] : rawMsg;
      const userFacing =
        data.userMessage ||
        messageStr ||
        data.error?.message ||
        `HTTP error! status: ${response.status}`;
      const error = new Error(userFacing);
      error.status = response.status;
      error.data = data;
      error.errorCode = data.errorCode;
      error.userMessage = data.userMessage || userFacing;
      error.retryable = data.retryable === true;
      throw error;
    }

    return { data };
  }

  // Registration (cookie-based draft session)
  async registrationStart(payload) {
    return this.request('/registration/start', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async registrationStep2(payload) {
    return this.request('/registration/step-2', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async registrationStep3(payload) {
    return this.request('/registration/step-3', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async registrationStatus() {
    return this.request('/registration/status', { method: 'GET' });
  }

  async registrationAbandon() {
    return this.request('/registration/abandon', {
      method: 'POST',
      body: JSON.stringify({}),
    });
  }

  async registrationCheckout(plan, billingPeriod) {
    return this.request('/registration/checkout', {
      method: 'POST',
      body: JSON.stringify({ plan, billingPeriod }),
    });
  }

  async registrationFinalizePaid(checkoutSessionId) {
    return this.request('/registration/finalize-paid', {
      method: 'POST',
      body: JSON.stringify(
        checkoutSessionId ? { checkoutSessionId } : {},
      ),
    });
  }

  async sendEmailVerificationCode(email) {
    return this.request('/auth/send-verification-code', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async verifyEmailCode(email, code) {
    return this.request('/auth/verify-email-code', {
      method: 'POST',
      body: JSON.stringify({ email, code }),
    });
  }

  async getPlans() {
    return this.request('/plans');
  }

  /** Geo + UK/EUR prices; blocked countries return allowed: false */
  async getRegistrationPricing() {
    return this.request('/registration/pricing');
  }

  /**
   * Trust & safety: impersonation report (multipart — text fields + optional image files).
   * Pass a FormData with: turnstileToken, reportedSubject, details, optional reporterEmail, pageUrl,
   * clientLocale, _companyWebsite (honeypot, leave empty), and repeated `files` entries.
   * @param {FormData} formData
   */
  /**
   * Public support / trust report (multipart). Include reportReason, reportSource (`marketing_site` requires
   * reporterEmail; `dashboard_app` may omit it), turnstileToken, reportedSubject, details, pageUrl,
   * clientLocale, honeypot, files.
   */
  async submitPublicReport(formData) {
    return this.request('/public/commercial/public-report', {
      method: 'POST',
      body: formData,
      credentials: 'omit',
    });
  }

  /** @deprecated Use submitPublicReport — same backend, legacy path */
  async submitImpersonationReport(formData) {
    return this.submitPublicReport(formData);
  }

  async verifyPdfPortfolioGate(opts = {}) {
    const payload =
      typeof opts === 'string'
        ? { turnstileToken: opts || '', marketingOptIn: false }
        : {
            turnstileToken: opts.turnstileToken || '',
            marketingOptIn: opts.marketingOptIn === true,
            marketingEmail: opts.marketingEmail,
          };
    return this.request('/public/commercial/pdf-portfolio-gate', {
      method: 'POST',
      body: JSON.stringify(payload),
      credentials: 'omit',
    });
  }

  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }
}

export default new ApiClient();
