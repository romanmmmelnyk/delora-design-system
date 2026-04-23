<template>
  <div :class="containerClasses">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: { type: String, default: 'lg' },
  padding: { type: String, default: 'md' },
  center: { type: Boolean, default: true }
})

const containerClasses = computed(() => [
  'container',
  `container-${props.size}`,
  `container-padding-${props.padding}`,
  {
    'container-center': props.center
  }
])
</script>

<style scoped>
.container {
  width: 100%;
}

.container-center {
  margin: 0 auto;
}

/* Sizes */
.container-sm {
  max-width: 640px;
}

.container-md {
  max-width: 768px;
}

/* Matches .header-inner (App) — 1200px content width */
.container-lg {
  max-width: 1200px;
}

.container-xl {
  max-width: 1600px;
}

.container-full {
  max-width: none;
}

/* Padding */
.container-padding-none {
  padding: 0;
}

.container-padding-sm {
  padding: 0 16px;
}

.container-padding-md {
  padding-left: max(1rem, env(safe-area-inset-left));
  padding-right: max(1rem, env(safe-area-inset-right));
}

.container-padding-lg {
  padding-left: max(1.25rem, env(safe-area-inset-left));
  padding-right: max(1.25rem, env(safe-area-inset-right));
}

/* Responsive padding */
@media (min-width: 640px) {
  .container-padding-sm {
    padding-left: max(1.25rem, env(safe-area-inset-left));
    padding-right: max(1.25rem, env(safe-area-inset-right));
  }

  .container-padding-md {
    padding-left: max(1.5rem, env(safe-area-inset-left));
    padding-right: max(1.5rem, env(safe-area-inset-right));
  }

  .container-padding-lg {
    padding-left: max(2rem, env(safe-area-inset-left));
    padding-right: max(2rem, env(safe-area-inset-right));
  }
}

@media (min-width: 1024px) {
  .container-padding-sm {
    padding-left: max(1.5rem, env(safe-area-inset-left));
    padding-right: max(1.5rem, env(safe-area-inset-right));
  }

  .container-padding-md {
    padding-left: max(1.75rem, env(safe-area-inset-left));
    padding-right: max(1.75rem, env(safe-area-inset-right));
  }

  .container-padding-lg {
    padding-left: max(2.5rem, env(safe-area-inset-left));
    padding-right: max(2.5rem, env(safe-area-inset-right));
  }
}
</style>
