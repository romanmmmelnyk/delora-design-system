<template>
  <div class="signup-progress">
    <div class="steps">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="step-wrapper"
      >
        <div
          class="step"
          :class="{
            active: currentStep === index,
            completed: currentStep > index,
          }"
        >
          <div class="step-number">
            <span v-if="currentStep > index">✓</span>
            <span v-else>{{ index + 1 }}</span>
          </div>
          <div class="step-label">{{ step }}</div>
        </div>
        <div
          v-if="index < steps.length - 1"
          class="step-connector"
          :class="{
            completed: currentStep > index,
          }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SignupProgress',
  props: {
    currentStep: {
      type: Number,
      required: true,
    },
    steps: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
.signup-progress {
  margin-bottom: 3rem;
}

.steps {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0;
  flex-wrap: wrap;
}

.step-wrapper {
  display: flex;
  align-items: center;
  gap: 0;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  opacity: 0.5;
  transition: opacity 0.3s ease;
  position: relative;
  z-index: 1;
}

.step-connector {
  width: 4rem;
  height: 2px;
  background: rgba(255, 255, 255, 0.2);
  margin: 0 1rem;
  transition: all 0.3s ease;
  position: relative;
  z-index: 0;
}

.step-connector.completed {
  background: #ffffff;
}

.step.active {
  opacity: 1;
}

.step.completed {
  opacity: 1;
}

.step-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  background: transparent;
  color: #ffffff;
  transition: all 0.3s ease;
}

.step.active .step-number {
  background: #ffffff;
  color: #000000;
}

.step.completed .step-number {
  background: #ffffff;
  border-color: #ffffff;
  color: #000000;
}

.step-label {
  font-size: 0.875rem;
  text-align: center;
  white-space: nowrap;
}

@media (min-width: 769px) {
  .signup-progress {
    margin-top: 2.25rem;
  }
}

@media (max-width: 768px) {
  .signup-progress {
    margin-top: 6rem;
  }
  
  .steps {
    gap: 0;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: 0 0.5rem;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE and Edge */
  }
  
  .steps::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }
  
  .step-wrapper {
    flex-shrink: 0;
  }
  
  .step {
    flex-shrink: 0;
    gap: 0.25rem;
  }
  
  .step-connector {
    width: 1.5rem;
    margin: 0 0.25rem;
  }
  
  .step-number {
    width: 28px;
    height: 28px;
    font-size: 0.75rem;
    border-width: 1.5px;
  }
  
  .step-label {
    font-size: 0.65rem;
  }
}
</style>


