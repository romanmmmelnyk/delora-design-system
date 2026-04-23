<template>
  <span class="country-flag-wrap">
    <img
      v-if="showImg"
      :src="src"
      alt=""
      class="country-flag-img"
      width="20"
      height="15"
      loading="lazy"
      decoding="async"
      @error="imgFailed = true"
    />
    <span v-else class="country-flag-emoji" aria-hidden="true">{{ emoji }}</span>
  </span>
</template>

<script>
import { flagImgUrl } from '../../utils/flagDisplay.js';

export default {
  name: 'CountryFlagImg',
  props: {
    /** ISO 3166-1 alpha-2 — display only, not sent to API */
    iso2: {
      type: String,
      default: '',
    },
    /** Fallback when image missing or failed to load */
    emoji: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      imgFailed: false,
    };
  },
  computed: {
    src() {
      return flagImgUrl(this.iso2);
    },
    showImg() {
      return Boolean(this.src) && !this.imgFailed;
    },
  },
  watch: {
    iso2() {
      this.imgFailed = false;
    },
  },
};
</script>

<style scoped>
.country-flag-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.country-flag-img {
  display: block;
  width: 20px;
  height: 15px;
  object-fit: cover;
  border-radius: 2px;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15);
}

.country-flag-emoji {
  font-size: 1.25rem;
  line-height: 1;
  width: 20px;
  text-align: center;
}
</style>
