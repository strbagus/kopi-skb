<script setup lang="ts">
const { locale, setLocale, t } = useLocale()
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#top" class="brand-link" aria-label="Kopi SKB - Sak Karepe Bakul">
        <img src="/images/moka-mark.svg" alt="" class="brand-mark" width="28" height="28" />
        <span class="brand-text">
          <span class="brand-kopi">Kopi</span>
          <span class="brand-skb">SKB</span>
        </span>
      </a>

      <nav class="nav-links" aria-label="Section navigation">
        <a href="#story">{{ t.nav.story }}</a>
        <a href="#brewing">{{ t.nav.brewing }}</a>
        <a href="#ritual">{{ t.nav.ritual }}</a>
      </nav>

      <div class="lang-switch" role="group" aria-label="Language switcher">
        <button
          type="button"
          class="lang-btn"
          :class="{ active: locale === 'id' }"
          :aria-pressed="locale === 'id'"
          @click="setLocale('id')"
        >
          ID
        </button>
        <button
          type="button"
          class="lang-btn"
          :class="{ active: locale === 'en' }"
          :aria-pressed="locale === 'en'"
          @click="setLocale('en')"
        >
          EN
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(250, 248, 243, 0.88);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(66, 43, 28, 0.12);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 66px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.brand-mark {
  width: 28px;
  height: 28px;
  transition: transform 0.25s ease;
}

.brand-link:hover .brand-mark {
  transform: rotate(-8deg) scale(1.05);
}

.brand-text {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  line-height: 1;
}

.brand-kopi {
  font-size: 1.45rem;
}

.brand-skb {
  font-size: 1.25rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.nav-links a {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ink-muted);
  transition: color 0.2s ease;
  position: relative;
}

.nav-links a:hover {
  color: var(--ink-espresso);
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: var(--radius-pill);
  border: 1.5px solid rgba(66, 43, 28, 0.28);
  background: var(--paper-card);
  flex-shrink: 0;
}

.lang-btn {
  border: none;
  background: transparent;
  color: var(--ink-muted);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  transition: all 0.2s ease;
}

.lang-btn.active {
  background: var(--ink-espresso);
  color: var(--paper-card);
}

.lang-btn:not(.active):hover {
  color: var(--ink-espresso);
}

@media (max-width: 640px) {
  .nav-links {
    display: none;
  }
  .header-inner {
    min-height: 60px;
  }
}
</style>
