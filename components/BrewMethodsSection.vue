<script setup lang="ts">
const { t } = useLocale()
</script>

<template>
  <section id="brewing" class="section brewing-section">
    <div class="container">
      <OrnamentDivider />

      <div class="brewing-head">
        <p class="section-label">{{ t.brewing.label }}</p>
        <h2 class="section-title">{{ t.brewing.title }}</h2>
        <p class="section-lead">{{ t.brewing.lead }}</p>
      </div>

      <div class="brew-grid">
        <!-- Moka Pot Card -->
        <article class="brew-card">
          <div class="brew-illustration" aria-hidden="true">
            <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Steam swirls -->
              <path
                class="steam steam-1"
                d="M108 42C116 32 110 20 120 12"
                stroke="#837267"
                stroke-width="1.8"
                stroke-linecap="round"
              />
              <path
                class="steam steam-2"
                d="M122 48C131 39 126 29 135 23"
                stroke="#9D8F85"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <!-- Lid knob -->
              <path d="M71 25h18l-2.5 8h-13L71 25Z" fill="#FCFBF8" stroke="#422B1C" stroke-width="2.5" stroke-linejoin="round" />
              <!-- Lid -->
              <path d="M54 44l26-11 26 11H54Z" fill="#FCFBF8" stroke="#422B1C" stroke-width="2.5" stroke-linejoin="round" />
              <!-- Spout -->
              <path d="M104 46l17 4-13 22" fill="#FCFBF8" stroke="#422B1C" stroke-width="2.5" stroke-linejoin="round" />
              <!-- Handle -->
              <path
                d="M55 48H41c-6 0-10 5-9 11l4 24c1 5 5 8 10 8h5"
                stroke="#422B1C"
                stroke-width="5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <!-- Top chamber -->
              <path d="M54 44h52l-6 42H60L54 44Z" fill="#FCFBF8" stroke="#422B1C" stroke-width="2.5" stroke-linejoin="round" />
              <line x1="71" y1="44" x2="73" y2="86" stroke="#422B1C" stroke-width="1.8" />
              <line x1="89" y1="44" x2="87" y2="86" stroke="#422B1C" stroke-width="1.8" />
              <!-- Waist band -->
              <rect x="57" y="86" width="46" height="8" rx="3" fill="#422B1C" />
              <!-- Bottom chamber -->
              <path d="M60 94h40l8 42H52l8-42Z" fill="#FCFBF8" stroke="#422B1C" stroke-width="2.5" stroke-linejoin="round" />
              <line x1="72" y1="94" x2="69" y2="136" stroke="#422B1C" stroke-width="1.8" />
              <line x1="88" y1="94" x2="91" y2="136" stroke="#422B1C" stroke-width="1.8" />
              <!-- Safety valve -->
              <circle cx="80" cy="112" r="4" fill="#FCFBF8" stroke="#422B1C" stroke-width="2" />
              <!-- Ground line -->
              <line x1="36" y1="139" x2="124" y2="139" stroke="#C8C2BD" stroke-width="2" stroke-linecap="round" />
            </svg>
          </div>

          <span class="brew-badge">{{ t.brewing.mokaPot.badge }}</span>
          <h3 class="brew-name">{{ t.brewing.mokaPot.name }}</h3>
          <p class="brew-summary">{{ t.brewing.mokaPot.summary }}</p>

          <ul class="brew-notes">
            <li v-for="(note, idx) in t.brewing.mokaPot.notes" :key="idx">{{ note }}</li>
          </ul>
        </article>

        <!-- Filter Coffee Card -->
        <article class="brew-card">
          <div class="brew-illustration" aria-hidden="true">
            <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Steam swirls -->
              <path
                class="steam steam-1"
                d="M78 36C69 27 83 18 76 9"
                stroke="#837267"
                stroke-width="1.8"
                stroke-linecap="round"
              />
              <path
                class="steam steam-2"
                d="M94 38C88 29 101 22 96 14"
                stroke="#9D8F85"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <!-- Dripper handle -->
              <path
                d="M107 48h6c6 0 9 4 8 10-1 6-6 9-12 9h-5"
                stroke="#422B1C"
                stroke-width="3.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <!-- V60 dripper cone -->
              <path d="M46 44h68L92 84H68L46 44Z" fill="#FCFBF8" stroke="#422B1C" stroke-width="2.5" stroke-linejoin="round" />
              <!-- Spiral ribs -->
              <path d="M58 45c2 14 7 26 14 38" stroke="#6F5A4B" stroke-width="1.6" stroke-linecap="round" />
              <path d="M76 45c1 14 2 26 2 38" stroke="#6F5A4B" stroke-width="1.6" stroke-linecap="round" />
              <path d="M96 45c-2 14-6 26-10 38" stroke="#6F5A4B" stroke-width="1.6" stroke-linecap="round" />
              <!-- Dripper flange -->
              <rect x="57" y="84" width="46" height="6" rx="3" fill="#422B1C" />
              <!-- Carafe handle -->
              <path
                d="M100 97h10c6 0 11 5 11 12l-2 22"
                stroke="#422B1C"
                stroke-width="4"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <!-- Glass carafe -->
              <path
                d="M60 90h40l12 36c2 6-2 12-9 12H57c-7 0-11-6-9-12l12-36Z"
                fill="#FCFBF8"
                stroke="#422B1C"
                stroke-width="2.5"
                stroke-linejoin="round"
              />
              <!-- Coffee level inside carafe -->
              <path
                d="M52 117c14 4 42 4 56 0l4 10c1 5-2 10-8 10H56c-6 0-9-5-8-10l4-10Z"
                fill="#533C2C"
                fill-opacity="0.16"
                stroke="#422B1C"
                stroke-width="1.6"
              />
              <!-- Ground line -->
              <line x1="36" y1="140" x2="124" y2="140" stroke="#C8C2BD" stroke-width="2" stroke-linecap="round" />
            </svg>
          </div>

          <span class="brew-badge">{{ t.brewing.filter.badge }}</span>
          <h3 class="brew-name">{{ t.brewing.filter.name }}</h3>
          <p class="brew-summary">{{ t.brewing.filter.summary }}</p>

          <ul class="brew-notes">
            <li v-for="(note, idx) in t.brewing.filter.notes" :key="idx">{{ note }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.brewing-head {
  text-align: center;
  margin-top: 40px;
  margin-bottom: 40px;
}

.brew-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}

.brew-card {
  background: var(--paper-card);
  border: 1.5px solid var(--ink-espresso);
  border-radius: var(--radius-card);
  padding: 34px 30px;
  box-shadow: 6px 6px 0 rgba(66, 43, 28, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.brew-card:hover {
  transform: translateY(-4px);
  box-shadow: 8px 10px 0 rgba(66, 43, 28, 0.11);
}

.brew-illustration {
  width: 144px;
  height: 144px;
  margin-bottom: 18px;
}

.brew-illustration svg {
  width: 100%;
  height: 100%;
}

.steam-1 {
  animation: steam-drift 4.5s ease-in-out infinite;
  transform-origin: center;
}

.steam-2 {
  animation: steam-drift 5.5s ease-in-out infinite 0.7s;
  transform-origin: center;
}

.brew-badge {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  background: var(--paper-warm);
  border: 1px solid rgba(66, 43, 28, 0.24);
  color: var(--ink-roast);
  margin-bottom: 12px;
}

.brew-name {
  font-family: var(--font-display);
  font-size: 1.65rem;
  font-weight: 700;
  color: var(--ink-espresso);
  margin: 0 0 12px;
}

.brew-summary {
  color: var(--ink-muted);
  font-size: 0.98rem;
  line-height: 1.75;
  margin: 0 0 22px;
  max-width: 38ch;
}

.brew-notes {
  list-style: none;
  padding: 16px 0 0;
  margin: auto 0 0;
  width: 100%;
  border-top: 1px dashed rgba(66, 43, 28, 0.22);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 16px;
}

.brew-notes li {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--ink-roast);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.brew-notes li::before {
  content: '•';
  color: var(--ink-subtle);
}

@media (max-width: 720px) {
  .brew-grid {
    grid-template-columns: 1fr;
    gap: 22px;
  }
  .brew-card {
    padding: 28px 22px;
  }
}
</style>
