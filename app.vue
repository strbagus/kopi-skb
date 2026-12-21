<script setup lang="ts">
const { initLocale } = useLocale()

onMounted(() => {
  initLocale()
})
</script>

<template>
  <div class="page-shell">
    <SiteHeader />
    <main>
      <HeroSection />
      <StorySection />
      <BrewMethodsSection />
      <!-- <RitualSection /> -->
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.page-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
