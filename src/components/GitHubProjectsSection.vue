<script setup>
import { ref, computed } from 'vue';
import { ExternalLink, Github } from 'lucide-vue-next';
import { GITHUB_PROJECTS, PROFILE } from '../data/profile.js';

const filter = ref('all');

const tabs = [
  { key: 'all', label: 'Semua', count: GITHUB_PROJECTS.length },
  {
    key: 'live',
    label: 'Live Web (Vercel & Pages)',
    count: GITHUB_PROJECTS.filter((p) => p.type === 'live').length,
  },
  {
    key: 'iot-python',
    label: 'IoT, Python & Repo',
    count: GITHUB_PROJECTS.filter((p) => p.type === 'iot-python').length,
  },
];

const filtered = computed(() =>
  GITHUB_PROJECTS.filter((project) => filter.value === 'all' || project.type === filter.value),
);
</script>

<template>
  <section class="section" id="github-projects">
    <div class="container">
      <div class="section-head section-head-row">
        <div>
          <span class="section-index">02 / GitHub &amp; Live Deployment</span>
          <h2 class="section-title">Proyek Web Live (Vercel &amp; Pages) &amp; Repo</h2>
          <p class="section-desc">
            Daftar proyek publik dari GitHub yang bisa langsung dibuka versi live-nya maupun kode
            sumbernya.
          </p>
        </div>
        <a
          :href="PROFILE.github"
          target="_blank"
          rel="noopener noreferrer"
          class="btn"
        >
          <Github :size="15" aria-hidden="true" />
          <span>Profil GitHub</span>
        </a>
      </div>

      <div class="tabs" role="tablist" aria-label="Filter proyek GitHub" style="margin-bottom: 24px">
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

      <div class="repo-grid">
        <article v-for="project in filtered" :key="project.id" class="repo-card">
          <div class="repo-top">
            <span class="repo-badge" :class="{ 'is-live': Boolean(project.demoUrl) }">
              {{ project.badge }}
            </span>
            <span class="mono repo-updated">{{ project.updated }}</span>
          </div>

          <h3 class="repo-title">
            <a
              :href="project.demoUrl || project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ project.name }}
            </a>
          </h3>

          <p class="repo-summary">{{ project.summary }}</p>

          <div class="tag-list" style="margin-bottom: 14px">
            <span v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</span>
          </div>

          <div class="repo-actions">
            <a
              v-if="project.demoUrl"
              :href="project.demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm"
            >
              <ExternalLink :size="14" aria-hidden="true" />
              <span>{{ project.demoLabel }}</span>
            </a>
            <a
              :href="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost btn-sm"
            >
              <Github :size="14" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
