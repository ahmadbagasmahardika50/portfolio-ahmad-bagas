<script setup>
import { Copy, FileText, Github, LayoutGrid, Linkedin } from 'lucide-vue-next';
import { ref } from 'vue';
import CertificationsSection from './components/CertificationsSection.vue';
import ContactSection from './components/ContactSection.vue';
import CvModal from './components/CvModal.vue';
import ExperienceSection from './components/ExperienceSection.vue';
import GallerySection from './components/GallerySection.vue';
import GitHubProjectsSection from './components/GitHubProjectsSection.vue';
import { EDUCATION, PROFILE, SKILL_CLUSTERS } from './data/profile.js';

const cvOpen = ref(false);
const toastMessage = ref('');
let toastTimer = null;

const notify = (msg) => {
  toastMessage.value = msg;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastMessage.value = '';
  }, 2600);
};

const copyText = async (text, label) => {
  try {
    await navigator.clipboard.writeText(text);
    notify(`${label} berhasil disalin.`);
  } catch {
    notify(`Salin manual: ${text}`);
  }
};
</script>

<template>
  <a href="#main-content" class="skip-link">Lewati ke konten utama</a>

  <header class="site-header">
    <div class="container header-inner">
      <a href="#top" class="brand" aria-label="Beranda Ahmad Bagas Mahardika">
        <span class="brand-mark" aria-hidden="true">{{ PROFILE.initials }}</span>
        <span>{{ PROFILE.name }}</span>
      </a>

      <nav class="nav-links" aria-label="Navigasi utama">
        <a href="#gallery">Galeri</a>
        <a href="#github-projects">GitHub &amp; Web</a>
        <a href="#experience">Pengalaman</a>
        <a href="#certifications">Sertifikat (25)</a>
        <a href="#skills">Keahlian</a>
        <a href="#contact">Kontak</a>
      </nav>

      <button type="button" class="btn btn-primary header-cv-btn" @click="cvOpen = true">
        <FileText :size="15" aria-hidden="true" />
        <span class="cv-label-full">Lihat &amp; Unduh CV</span>
        <span class="cv-label-short">CV</span>
      </button>
    </div>
  </header>

  <main id="main-content">
    <section class="hero" id="top">
      <div class="container hero-grid">
        <div>
          <span class="eyebrow">D3 Teknik Informatika · UNS · Open to Collaboration</span>
          <h1>Ahmad Bagas<br />Mahardika</h1>
          <p class="hero-headline">{{ PROFILE.headline }}</p>
          <p class="hero-summary">{{ PROFILE.summary }}</p>
          <div class="hero-actions">
            <a href="#gallery" class="btn btn-dark">
              <LayoutGrid :size="15" aria-hidden="true" />
              <span>Jelajahi Galeri Proyek</span>
            </a>
            <a :href="PROFILE.linkedin" target="_blank" rel="noopener noreferrer" class="btn">
              <Linkedin :size="15" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a :href="PROFILE.github" target="_blank" rel="noopener noreferrer" class="btn">
              <Github :size="15" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <button type="button" class="btn" @click="copyText(PROFILE.email, 'Email')">
              <Copy :size="15" aria-hidden="true" />
              <span>Salin Email</span>
            </button>
          </div>
        </div>

        <aside class="meta-panel" aria-label="Ringkasan profil terverifikasi">
          <div class="meta-row">
            <span class="meta-label">Institusi</span>
            <span class="meta-value">Universitas Sebelas Maret</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Lokasi</span>
            <span class="meta-value">{{ PROFILE.location }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Pengalaman</span>
            <span class="meta-value">7 Peran (Kerja &amp; Organisasi)</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Kredensial</span>
            <span class="meta-value">25 Sertifikat Terverifikasi</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Skor Bahasa</span>
            <span class="meta-value mono">TOEIC 840 · TOEFL 543</span>
          </div>
          <div class="meta-badge-strip">
            <img
              src="/assets/badge-aws.webp"
              alt="AWS Academy Graduate Cloud Foundations Badge"
              width="44"
              height="44"
            />
            <div>
              <strong>AWS Academy Graduate — Cloud Foundations</strong>
              Terverifikasi Credly · Red Hat RH124 · Oracle DB · Cisco IoT
            </div>
          </div>
        </aside>
      </div>
    </section>

    <GallerySection @notify="notify" />
    <GitHubProjectsSection />
    <ExperienceSection />
    <CertificationsSection />

    <section class="section" id="skills">
      <div class="container">
        <div class="section-head">
          <span class="section-index">05 / Pendidikan &amp; Keahlian</span>
          <h2 class="section-title">Fondasi Akademik &amp; 16 Keahlian Utama</h2>
        </div>

        <div class="edu-grid">
          <article v-for="edu in EDUCATION" :key="edu.school" class="edu-card">
            <span class="edu-period">{{ edu.period }}</span>
            <h3 class="edu-school">{{ edu.school }}</h3>
            <p class="edu-degree">{{ edu.degree }}</p>
          </article>
        </div>

        <div class="skills-grid">
          <article v-for="cluster in SKILL_CLUSTERS" :key="cluster.title" class="skill-cluster">
            <h3 class="skill-cluster-title">
              <span>{{ cluster.title }}</span>
              <span class="mono" style="font-size: 11px; color: var(--ink-muted)">
                {{ cluster.items.length }}
              </span>
            </h3>
            <ul class="skill-list">
              <li v-for="skill in cluster.items" :key="skill" class="skill-pill">{{ skill }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <ContactSection @copy="copyText" />
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <span>&copy; 2026 {{ PROFILE.name }} · D3 Teknik Informatika UNS</span>
      <span class="mono">Vue 3 + CSS · Vercel-Ready · Anti-Slop Build</span>
    </div>
  </footer>

  <CvModal v-if="cvOpen" @close="cvOpen = false" />

  <div v-if="toastMessage" class="toast" role="status" aria-live="polite">{{ toastMessage }}</div>
</template>
