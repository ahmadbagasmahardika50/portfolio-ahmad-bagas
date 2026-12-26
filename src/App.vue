<script setup>
import { ref } from 'vue';
import { FileText, LayoutGrid, Linkedin, Copy, Github } from 'lucide-vue-next';
import { PROFILE, EDUCATION, SKILL_CLUSTERS } from './data/profile.js';
import GallerySection from './components/GallerySection.vue';
import ExperienceSection from './components/ExperienceSection.vue';
import CertificationsSection from './components/CertificationsSection.vue';
import ContactSection from './components/ContactSection.vue';
import GitHubProjectsSection from './components/GitHubProjectsSection.vue';
import CvModal from './components/CvModal.vue';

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
        <a href="#gallery">Kegiatan</a>
        <a href="#github-projects">Proyek</a>
        <a href="#experience">Pengalaman</a>
        <a href="#certifications">Sertifikat</a>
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
          <h1>Ahmad Bagas Mahardika</h1>
          <p class="hero-summary">Saya mahasiswa Teknik Informatika UNS asal Ponorogo. Saat ini saya sedang mendalami cloud, Linux, IoT, dan pengembangan web. Saya juga punya pengalaman kerja sebagai kasir dan barista, serta mengurus perlengkapan acara kampus.</p>
          <div class="hero-actions">
            <a href="#gallery" class="btn btn-dark">
              <LayoutGrid :size="15" aria-hidden="true" />
              <span>Lihat kegiatan saya</span>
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
              <span>Salin email</span>
            </button>
          </div>
        </div>
        <figure class="portrait">
          <div class="portrait-arch">
            <img src="/assets/foto-bagas-potong.webp" alt="Foto Ahmad Bagas Mahardika" width="720" height="946" />
          </div>
          <figcaption>Ponorogo &rarr; Surakarta</figcaption>
        </figure>
      </div>

      <ul class="container shelf" aria-label="Beberapa sertifikat">
        <li>
          <img src="/assets/gallery-vr-eeg.webp" alt="Sertifikat partisipan penelitian VR EEG" />
          <span>Partisipan riset VR &amp; EEG</span>
        </li>
        <li>
          <img src="/assets/gallery-pkkmb-2026.webp" alt="Sertifikat koordinator perlengkapan PKKMB" />
          <span>Koordinator perlengkapan PKKMB</span>
        </li>
        <li>
          <img src="/assets/gallery-smart-it-fest.webp" alt="Sertifikat panitia Smart IT Festival" />
          <span>Panitia Smart IT Festival</span>
        </li>
      </ul>
    </section>

    <GallerySection />
    <GitHubProjectsSection />
    <ExperienceSection />
    <CertificationsSection />

    <section class="section" id="skills">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title">Pendidikan &amp; keahlian</h2>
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
      <span>&copy; 2026 {{ PROFILE.name }}</span>
      <span>Ponorogo &amp; Surakarta</span>
    </div>
  </footer>

  <CvModal v-if="cvOpen" @close="cvOpen = false" />

  <div v-if="toastMessage" class="toast" role="status" aria-live="polite">{{ toastMessage }}</div>
</template>
