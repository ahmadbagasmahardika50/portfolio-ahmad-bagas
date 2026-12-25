<script setup>
import { ref, computed } from 'vue';
import { EXPERIENCES } from '../data/profile.js';

const filter = ref('all');

const tabs = [
  { key: 'all', label: 'Semua', count: EXPERIENCES.length },
  {
    key: 'tech',
    label: 'Tech & Kepanitiaan',
    count: EXPERIENCES.filter((e) => e.track === 'tech').length,
  },
  {
    key: 'ops',
    label: 'Operasional & Wirausaha',
    count: EXPERIENCES.filter((e) => e.track === 'ops').length,
  },
];

const filtered = computed(() =>
  EXPERIENCES.filter((item) => filter.value === 'all' || item.track === filter.value),
);
</script>

<template>
  <section class="section" id="experience">
    <div class="container">
      <div class="section-head section-head-row">
        <div>
          <span class="section-index">02 / Pengalaman</span>
          <h2 class="section-title">Kerja Lapangan &amp; Kepemimpinan</h2>
          <p class="section-desc">
            Kombinasi pengalaman teknis/kepanitiaan IT dan operasional harian untuk menonjolkan
            ketelitian, disiplin, dan kerja tim.
          </p>
        </div>
        <div class="tabs" role="tablist" aria-label="Filter pengalaman">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            type="button"
            class="tab-btn"
            role="tab"
            :aria-selected="filter === tab.key"
            @click="filter = tab.key"
          >
            {{ tab.label }} <span class="tab-count">({{ tab.count }})</span>
          </button>
        </div>
      </div>

      <div class="exp-list" role="region" aria-live="polite">
        <article v-for="exp in filtered" :key="`${exp.role}-${exp.period}`" class="exp-item">
          <div>
            <div class="exp-period">{{ exp.period }}</div>
            <div class="exp-org-meta">{{ exp.location }}</div>
            <span class="exp-track" :class="{ 'is-tech': exp.track === 'tech' }">
              {{ exp.trackLabel }}
            </span>
          </div>
          <div>
            <h3 class="exp-role">{{ exp.role }}</h3>
            <p class="exp-company">{{ exp.company }}</p>
            <ul class="exp-bullets">
              <li v-for="bullet in exp.bullets" :key="bullet">{{ bullet }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
