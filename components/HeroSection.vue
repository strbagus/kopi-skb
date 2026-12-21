<script setup lang="ts">
const { t } = useLocale()
</script>

<template>
  <section id="top" class="hero">
    <!-- Subtle decorative coffee beans echoing ArenLatte.png -->
    <svg class="hero-bean bean-left" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="14" ry="10" transform="rotate(-32 24 24)" stroke="#422B1C" stroke-width="1.8" />
      <path d="M14 29C21 27 25 20 34 18" stroke="#422B1C" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    <svg class="hero-bean bean-right" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="12" ry="8.5" transform="rotate(28 24 24)" stroke="#6F5A4B" stroke-width="1.6" />
      <path d="M15 20C22 23 26 24 33 29" stroke="#6F5A4B" stroke-width="1.4" stroke-linecap="round" />
    </svg>

    <div class="container hero-inner">
      <div class="hero-logo-wrap">
        <img
          src="/images/skb-logo.svg"
          alt="Kopi SKB hand-drawn Moka Pot and Filter Coffee logo"
          class="hero-logo"
          width="320"
          height="320"
        />
      </div>

      <p class="hero-kicker">{{ t.hero.kicker }}</p>

      <h1 class="hero-title">
        <span class="brand-kopi">Kopi</span>
        <span class="brand-skb">SKB</span>
      </h1>

      <p class="hero-tagline brand-tagline">Sak Karepe Bakul</p>

      <p class="hero-intro">{{ t.hero.intro }}</p>

      <div class="hero-actions">
        <a href="#brewing" class="btn-primary">
          <span>{{ t.hero.cta }}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
        <span class="hero-note">{{ t.hero.secondaryNote }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 44px 0 64px;
  text-align: center;
  overflow: hidden;
}

.hero-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-logo-wrap {
  position: relative;
  width: min(290px, 72vw);
  margin: 0 auto 12px;
}

.hero-logo {
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
  filter: drop-shadow(0 6px 14px rgba(43, 27, 18, 0.06));
}

.hero-kicker {
  margin: 0 0 6px;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.hero-title {
  margin: 0;
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  gap: 12px;
  line-height: 1.05;
}

.hero-title .brand-kopi {
  font-size: clamp(2.8rem, 7vw, 4.1rem);
}

.hero-title .brand-skb {
  font-size: clamp(2.4rem, 6vw, 3.6rem);
}

.hero-tagline {
  margin: 4px 0 20px;
  font-size: clamp(1.35rem, 3vw, 1.8rem);
}

.hero-intro {
  max-width: 54ch;
  margin: 0 auto 28px;
  font-size: 1.06rem;
  color: var(--ink-muted);
  line-height: 1.75;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 26px;
  border-radius: var(--radius-pill);
  background: var(--ink-espresso);
  color: var(--paper-card);
  font-weight: 600;
  font-size: 0.96rem;
  border: 1.5px solid var(--ink-espresso);
  box-shadow: 0 4px 0 rgba(43, 27, 18, 0.18);
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 rgba(43, 27, 18, 0.2);
  background: var(--ink-dark);
}

.btn-primary:active {
  transform: translateY(1px);
  box-shadow: 0 2px 0 rgba(43, 27, 18, 0.2);
}

.hero-note {
  font-size: 0.86rem;
  color: var(--ink-subtle);
}

.hero-bean {
  position: absolute;
  pointer-events: none;
  opacity: 0.28;
}

.bean-left {
  width: 56px;
  top: 22%;
  left: 8%;
  animation: steam-drift 7s ease-in-out infinite;
}

.bean-right {
  width: 48px;
  bottom: 24%;
  right: 9%;
  animation: steam-drift 8.5s ease-in-out infinite reverse;
}

@media (max-width: 720px) {
  .hero {
    padding: 32px 0 48px;
  }
  .hero-bean {
    display: none;
  }
}
</style>
