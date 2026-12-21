<template>
  <div class="ornament-divider" aria-hidden="true">
    <svg viewBox="0 0 360 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="8" y1="14" x2="132" y2="14" stroke="#422B1C" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="144" cy="14" r="2.2" fill="#422B1C" />
      <path
        d="M156 14C161 7 169 7 173 14C175 18 178 21 180 23C182 21 185 18 187 14C191 7 199 7 204 14"
        stroke="#422B1C"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M174 10C176.5 6.5 183.5 6.5 186 10"
        stroke="#6F5A4B"
        stroke-width="1.2"
        stroke-linecap="round"
      />
      <circle cx="180" cy="13" r="2" fill="#422B1C" />
      <circle cx="216" cy="14" r="2.2" fill="#422B1C" />
      <line x1="228" y1="14" x2="352" y2="14" stroke="#422B1C" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  </div>
</template>

<style scoped>
.ornament-divider {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 6px 0;
}

.ornament-divider svg {
  width: min(320px, 78%);
  height: auto;
  opacity: 0.82;
}
</style>
