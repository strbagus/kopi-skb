<script setup lang="ts">
const { t } = useLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <OrnamentDivider />

      <div class="footer-brand">
        <img src="/images/moka-mark.svg" alt="" class="footer-mark" width="32" height="32" />
        <p class="footer-title">
          <span class="brand-kopi">Kopi</span>
          <span class="brand-skb">SKB</span>
        </p>
        <p class="footer-tagline brand-tagline">Sak Karepe Bakul</p>
        <p class="footer-meta">{{ t.footer.note }} · © {{ year }} Kopi SKB</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 24px 0 56px;
}

.footer-inner {
  text-align: center;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 28px;
}

.footer-mark {
  width: 30px;
  height: 30px;
  opacity: 0.88;
  margin-bottom: 10px;
}

.footer-title {
  margin: 0;
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
  line-height: 1.1;
}

.footer-title .brand-kopi {
  font-size: 1.55rem;
}

.footer-title .brand-skb {
  font-size: 1.35rem;
}

.footer-tagline {
  margin: 2px 0 10px;
  font-size: 1.08rem;
}

.footer-meta {
  margin: 0;
  font-size: 0.84rem;
  color: var(--ink-subtle);
}
</style>
