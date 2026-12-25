<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import { PROFILE, EDUCATION, EXPERIENCES } from '../data/profile.js';

const emit = defineEmits(['close']);

const printCv = () => window.print();

const onKeydown = (event) => {
  if (event.key === 'Escape') emit('close');
};

onMounted(() => {
  document.body.style.overflow = 'hidden';
  window.addEventListener('keydown', onKeydown);
});
onBeforeUnmount(() => {
  document.body.style.overflow = '';
  window.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div
    class="modal-backdrop cv-modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-labelledby="cvModalTitle"
    @click.self="emit('close')"
  >
    <div class="modal-panel">
      <div class="modal-header">
        <span id="cvModalTitle" class="modal-header-title">Ringkasan CV — Siap Cetak PDF</span>
        <div style="display: flex; gap: 8px; flex-wrap: wrap">
          <a :href="PROFILE.cvUrl" download class="btn btn-ghost">Unduh PDF Asli</a>
          <button type="button" class="btn btn-primary" @click="printCv">Cetak / Simpan PDF</button>
          <button type="button" class="btn btn-ghost" @click="emit('close')">Tutup</button>
        </div>
      </div>

      <div class="modal-body">
        <div class="cv-sheet">
          <div class="cv-sheet-header">
            <div>
              <h2 style="margin: 0; font-size: 22px; letter-spacing: -0.02em">{{ PROFILE.name }}</h2>
              <p style="margin: 4px 0 0; color: var(--ink-secondary); font-size: 12.5px">
                D3 Informatics Engineering Student at UNS | AWS, Red Hat &amp; Cisco Certified
              </p>
            </div>
            <div class="mono" style="text-align: right; font-size: 12px; color: var(--ink-secondary)">
              {{ PROFILE.email }}<br />
              {{ PROFILE.phone }}<br />
              Ponorogo / Surakarta, Indonesia
            </div>
          </div>

          <h3>Pendidikan</h3>
          <div v-for="edu in EDUCATION" :key="edu.school" class="cv-entry">
            <div class="cv-entry-head">
              <span>{{ edu.school }}</span>
              <span class="mono">{{ edu.period }}</span>
            </div>
            <div>{{ edu.degree }}</div>
          </div>

          <h3>Pengalaman Kerja &amp; Organisasi (7)</h3>
          <div v-for="exp in EXPERIENCES" :key="`${exp.role}-${exp.period}`" class="cv-entry">
            <div class="cv-entry-head">
              <span>{{ exp.role }} — {{ exp.company }}</span>
              <span class="mono">{{ exp.period }}</span>
            </div>
            <div>{{ exp.bullets[0] }}</div>
          </div>

          <h3>Sertifikasi Utama (dari 25 Total)</h3>
          <ul style="margin: 6px 0 0; padding-left: 18px">
            <li>AWS Academy Graduate - Cloud Foundations - Training Badge (AWS, Jun 2026)</li>
            <li>Database Design – English (Oracle Academy, Jul 2026)</li>
            <li>Red Hat System Administration I (RH124 - RHA) - Ver. 9.3 (Red Hat, Nov 2025)</li>
            <li>Cisco NetAcad: Industrial IoT (Energy &amp; Manufacturing), Intro to IoT, IT Essentials, Python Essentials 1, Hardware, OS, Digital Awareness, Mobile Devices</li>
            <li>Dashboard Analytics Competition 2026 · M-ONE Telkomsel Coding Competition 2026 · Riset VR EEG UNS</li>
            <li>National TOEIC Olympic (Score: 840) · National TOEFL Olympic (Score: 543)</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
