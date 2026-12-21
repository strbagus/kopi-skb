<script setup lang="ts">
const { t } = useLocale()
</script>

<template>
  <section id="story" class="section story-section">
    <div class="container">
      <OrnamentDivider />

      <div class="story-grid">
        <div class="story-copy">
          <p class="section-label">{{ t.story.label }}</p>
          <h2 class="section-title">{{ t.story.title }}</h2>
          <p v-for="(paragraph, idx) in t.story.paragraphs" :key="idx" class="story-paragraph">
            {{ paragraph }}
          </p>
        </div>

        <aside class="story-card">
          <div class="ribbon-tag brand-tagline">Sak Karepe Bakul</div>
          <blockquote class="story-quote">{{ t.story.asideQuote }}</blockquote>
          <p class="story-caption">{{ t.story.asideCaption }}</p>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.9fr;
  gap: 44px;
  align-items: center;
  margin-top: 44px;
}

.story-paragraph {
  color: var(--ink-muted);
  margin: 0 0 16px;
  font-size: 1rem;
  line-height: 1.8;
}

.story-paragraph:last-child {
  margin-bottom: 0;
}

.story-card {
  background: var(--paper-card);
  border: 1.5px solid var(--ink-espresso);
  border-radius: var(--radius-card);
  padding: 32px 28px;
  box-shadow: 6px 6px 0 rgba(66, 43, 28, 0.09);
  position: relative;
  text-align: center;
}

.ribbon-tag {
  display: inline-block;
  font-size: 1.15rem;
  padding: 4px 18px;
  margin-bottom: 18px;
  border: 1.5px solid var(--ink-espresso);
  border-radius: var(--radius-pill);
  background: var(--paper-warm);
  color: var(--ink-espresso);
}

.story-quote {
  margin: 0 0 16px;
  font-size: 1.08rem;
  font-weight: 500;
  line-height: 1.7;
  color: var(--ink-dark);
}

.story-caption {
  margin: 0;
  font-size: 0.84rem;
  color: var(--ink-subtle);
  letter-spacing: 0.02em;
}

@media (max-width: 780px) {
  .story-grid {
    grid-template-columns: 1fr;
    gap: 28px;
    margin-top: 32px;
  }
}
</style>
