<template>
  <!-- Static snapshot of the `day` site renderer — mobile nav + hero strip with social circles (no Three.js). -->
  <div class="day-prev">
    <div class="day-prev__frame">
      <div class="day-prev__scroll">
        <header class="day-prev__topbar">
          <div class="day-prev__topbar-inner">
            <div class="day-prev__brand">
              <small>Daylight Story</small>
              <span class="day-prev__brand-name">{{ displayName }}</span>
            </div>
            <nav class="day-prev__topnav" aria-label="Section navigation">
              <span>Vision</span>
              <span>Gallery</span>
              <span>Book</span>
            </nav>
          </div>
        </header>

        <section class="day-prev__hero">
          <div class="day-prev__hero-bg" aria-hidden="true" />
          <div class="day-prev__shell">
            <div class="day-prev__grid">
              <div class="day-prev__glass">
                <span class="day-prev__eyebrow">{{ locationLine }}</span>
                <h1 class="day-prev__h1">{{ displayName }}</h1>
                <p class="day-prev__lead">{{ lead }}</p>
                <div class="day-prev__socials" aria-label="Social links">
                  <span
                    v-for="s in socials"
                    :key="s.id"
                    class="day-prev__social-link"
                    role="img"
                    :aria-label="s.label"
                  >
                    <svg class="day-prev__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path fill="currentColor" :d="s.path" />
                    </svg>
                  </span>
                </div>
              </div>
              <div class="day-prev__visual">
                <div class="day-prev__portrait">
                  <img :src="heroImage" alt="" width="800" height="1000" loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    <p class="day-prev__caption">Our Day template — mobile layout. Available on Lite.</p>
  </div>
</template>

<script>
/** Path `d` values aligned with `site-engine/src/rendering/social-platform-icon.ts` (Simple Icons). */
const PATH = {
  instagram:
    'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z',
  tiktok:
    'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  behance:
    'M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z',
};

export default {
  name: 'DayTemplateSocialPreview',
  props: {
    displayName: { type: String, default: 'Alex Morgan' },
    locationLine: { type: String, default: 'Paris, France' },
    heroImage: { type: String, default: '/images/product/portfolio/model-jennie.webp' },
    lead: {
      type: String,
      default:
        'Professional portfolio for editorial, commercial, and runway — clear, confident, and easy to book.',
    },
  },
  data() {
    return {
      socials: [
        { id: 'instagram', label: 'Instagram', path: PATH.instagram },
        { id: 'tiktok', label: 'TikTok', path: PATH.tiktok },
        { id: 'x', label: 'X', path: PATH.x },
        { id: 'behance', label: 'Behance', path: PATH.behance },
      ],
    };
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Sora:wght@400;500;600;700&display=swap');

.day-prev {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}

.day-prev__frame {
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid rgba(88, 56, 30, 0.14);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.06),
    0 28px 70px rgba(60, 40, 24, 0.22);
  background: #fbf7f1;
}

.day-prev__scroll {
  max-height: min(720px, 78vh);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.day-prev__topbar {
  position: sticky;
  top: 0;
  z-index: 5;
  padding: 0.65rem 0;
  backdrop-filter: blur(18px);
  background: rgba(248, 243, 235, 0.88);
  border-bottom: 1px solid rgba(78, 49, 28, 0.08);
}

.day-prev__topbar-inner {
  padding: 0 0.85rem;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.65rem;
}

.day-prev__brand {
  display: grid;
  gap: 0.2rem;
  min-width: 0;
  justify-items: center;
  text-align: center;
}

.day-prev__brand small {
  font-family: 'Sora', sans-serif;
  color: #9c4f28;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.65rem;
  font-weight: 700;
  display: block;
}

.day-prev__brand-name {
  font-family: 'Instrument Serif', serif;
  font-size: clamp(1.35rem, 4.2vw, 1.65rem);
  font-weight: 400;
  line-height: 1.05;
  color: #241813;
  overflow-wrap: anywhere;
  display: block;
  width: 100%;
}

.day-prev__topnav {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: stretch;
  justify-content: stretch;
  gap: 0;
  width: 100%;
  padding: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(96, 60, 32, 0.1);
  font-family: 'Sora', sans-serif;
}

.day-prev__topnav span {
  flex: 1 1 0;
  min-width: 0;
  text-align: center;
  padding: 0.45rem 0.15rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  font-size: clamp(0.62rem, 2.4vw, 0.72rem);
  line-height: 1.25;
  border-radius: 999px;
  color: #735f52;
}

.day-prev__hero {
  position: relative;
  min-height: 0;
}

.day-prev__hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.55;
  background:
    radial-gradient(circle at 0% 0%, rgba(255, 215, 175, 0.65), transparent 26%),
    radial-gradient(circle at 90% 10%, rgba(242, 170, 114, 0.32), transparent 24%),
    radial-gradient(circle at 50% 100%, rgba(229, 194, 162, 0.52), transparent 30%),
    linear-gradient(180deg, #fbf7f1 0%, #f7efe4 48%, #f3e5d6 100%);
}

.day-prev__shell {
  position: relative;
  z-index: 1;
  width: min(1240px, calc(100% - 20px));
  margin: 0 auto;
  padding: 0.75rem 0.65rem 1.25rem;
}

.day-prev__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
}

.day-prev__glass {
  font-family: 'Sora', sans-serif;
  background: rgba(255, 250, 243, 0.62);
  border: 1px solid rgba(88, 56, 30, 0.11);
  box-shadow: 0 30px 90px rgba(126, 82, 47, 0.14);
  backdrop-filter: blur(18px);
  border-radius: 22px;
  padding: 1rem 1rem 1.1rem;
}

.day-prev__eyebrow {
  display: block;
  color: #9c4f28;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: 0.68rem;
  font-weight: 700;
  margin-bottom: 0.35rem;
}

.day-prev__h1 {
  margin: 0;
  font-family: 'Instrument Serif', serif;
  font-weight: 400;
  font-size: clamp(2.1rem, 8vw, 2.65rem);
  line-height: 0.95;
  color: #241813;
  max-width: 12ch;
}

.day-prev__lead {
  margin: 0.65rem 0 0;
  color: #735f52;
  font-size: 0.78rem;
  line-height: 1.65;
}

.day-prev__socials {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 0.85rem;
}

.day-prev__social-link {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.42);
  border: 1px solid rgba(96, 60, 32, 0.1);
  color: #735f52;
}

.day-prev__icon {
  width: 20px;
  height: 20px;
  display: block;
}

.day-prev__visual {
  border-radius: 22px;
  padding: 10px;
  min-height: 0;
  background:
    radial-gradient(circle at top left, rgba(255, 255, 255, 0.85), transparent 28%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.55), rgba(250, 241, 231, 0.58)),
    rgba(255, 250, 243, 0.62);
  border: 1px solid rgba(88, 56, 30, 0.11);
  box-shadow: 0 30px 90px rgba(126, 82, 47, 0.12);
}

.day-prev__portrait {
  border-radius: 18px;
  overflow: hidden;
  height: 220px;
  transform: none;
}

.day-prev__portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
}

.day-prev__caption {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: rgba(255, 251, 245, 0.48);
  text-align: center;
  margin: 0.85rem 0 0;
  line-height: 1.45;
}

@media (prefers-reduced-motion: reduce) {
  .day-prev__scroll {
    scroll-behavior: auto;
  }
}
</style>
