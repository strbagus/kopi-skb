<script setup lang="ts">
const { t } = useLocale()
</script>

<template>
  <section id="ritual" class="section ritual-section">
    <div class="container">
      <OrnamentDivider />

      <div class="ritual-head">
        <p class="section-label">{{ t.ritual.label }}</p>
        <h2 class="section-title">{{ t.ritual.title }}</h2>
      </div>

      <div class="ritual-grid">
        <div v-for="step in t.ritual.steps" :key="step.num" class="ritual-step">
          <span class="step-num">{{ step.num }}</span>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-desc">{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ritual-head {
  text-align: center;
  margin-top: 40px;
  margin-bottom: 36px;
}

.ritual-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.ritual-step {
  padding: 26px 22px;
  border-radius: 18px;
  border: 1.5px dashed rgba(66, 43, 28, 0.3);
  background: rgba(252, 251, 248, 0.72);
  text-align: center;
}

.step-num {
  display: inline-block;
  font-family: var(--font-script);
  font-size: 1.6rem;
  color: var(--ink-roast);
  line-height: 1;
  margin-bottom: 10px;
}

.step-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--ink-espresso);
  margin: 0 0 8px;
}

.step-desc {
  margin: 0;
  font-size: 0.94rem;
  color: var(--ink-muted);
  line-height: 1.65;
}

@media (max-width: 720px) {
  .ritual-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
