<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { ImagePlus, Info } from 'lucide-vue-next';
import { PROJECTS } from '../data/profile.js';

const emit = defineEmits(['notify']);

const projects = ref(PROJECTS.map((item) => ({ ...item })));
const editPhotos = ref(false);
const activeIndex = ref(null);
const fileInput = ref(null);
let swapTarget = -1;

const openModal = (index) => {
  activeIndex.value = (index + projects.value.length) % projects.value.length;
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  activeIndex.value = null;
  document.body.style.overflow = '';
};

const triggerSwap = (index) => {
  swapTarget = index;
  fileInput.value?.click();
};

const onFileChange = (event) => {
  const file = event.target.files?.[0];
  if (!file || swapTarget < 0) return;
  const reader = new FileReader();
  reader.onload = () => {
    projects.value[swapTarget].image = String(reader.result);
    projects.value[swapTarget].alt = `Foto lokal: ${file.name}`;
    emit('notify', `Foto "${projects.value[swapTarget].title}" diperbarui (preview lokal).`);
  };
  reader.readAsDataURL(file);
  event.target.value = '';
};

const onKeydown = (event) => {
  if (activeIndex.value === null) return;
  if (event.key === 'Escape') closeModal();
  if (event.key === 'ArrowLeft') openModal(activeIndex.value - 1);
  if (event.key === 'ArrowRight') openModal(activeIndex.value + 1);
};

onMounted(() => window.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
  <section class="section" id="gallery">
    <div class="container">
      <div class="section-head section-head-row">
        <div>
          <span class="section-index">01 / Proyek, Riset &amp; Dokumentasi</span>
          <h2 class="section-title">Galeri Visual &amp; Rekam Jejak Utama</h2>
          <p class="section-desc">
            Klik kartu mana saja untuk membaca studi kasus singkat, peran, dan teknologi yang
            digunakan. Navigasi modal mendukung panah kiri/kanan dan
            <span class="mono">Esc</span>.
          </p>
        </div>
        <button
          type="button"
          class="toolbar-toggle"
          :aria-pressed="editPhotos"
          @click="editPhotos = !editPhotos"
        >
          <ImagePlus :size="16" aria-hidden="true" />
          <span>Mode Ganti Foto Lokal</span>
        </button>
      </div>

      <div v-if="editPhotos" class="local-hint" role="status">
        <Info :size="16" aria-hidden="true" />
        <span>
          Mode uji coba aktif: klik <strong>Ganti Foto</strong> pada kartu untuk mempratinjau foto
          dari komputer lokalmu (tidak diunggah ke server).
        </span>
      </div>

      <div class="gallery-grid">
        <article v-for="(item, index) in projects" :key="item.id" class="project-card">
          <div class="project-thumb-wrap">
            <button
              type="button"
              class="project-thumb-btn"
              :aria-label="`Buka detail ${item.title}`"
              @click="openModal(index)"
            >
              <img :src="item.image" :alt="item.alt" :loading="index < 3 ? 'eager' : 'lazy'" />
            </button>
            <button
              v-if="editPhotos"
              type="button"
              class="project-swap-btn"
              @click="triggerSwap(index)"
            >
              Ganti Foto
            </button>
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span class="project-category">{{ item.category }}</span>
              <span>{{ item.year }}</span>
            </div>
            <h3 class="project-title">{{ item.title }}</h3>
            <p class="project-summary">{{ item.summary }}</p>
            <div class="project-footer">
              <div class="tag-list">
                <span v-for="tag in item.tags.slice(0, 2)" :key="tag" class="tag">{{ tag }}</span>
              </div>
              <button type="button" class="text-link-btn" @click="openModal(index)">
                Detail &rarr;
              </button>
            </div>
          </div>
        </article>
      </div>

      <input ref="fileInput" type="file" accept="image/*" hidden @change="onFileChange" />
    </div>

    <div
      v-if="activeIndex !== null"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="galleryModalTitle"
      @click.self="closeModal"
    >
      <div class="modal-panel">
        <div class="modal-header">
          <span class="modal-header-title">
            Proyek {{ activeIndex + 1 }} / {{ projects.length }}
          </span>
          <button type="button" class="btn btn-ghost" @click="closeModal">Tutup (Esc)</button>
        </div>
        <div class="modal-body">
          <div class="modal-media">
            <img :src="projects[activeIndex].image" :alt="projects[activeIndex].alt" />
          </div>
          <span class="project-category mono" style="font-size: 11px; text-transform: uppercase">
            {{ projects[activeIndex].category }} · {{ projects[activeIndex].year }}
          </span>
          <h2 id="galleryModalTitle" class="modal-title">{{ projects[activeIndex].title }}</h2>
          <p style="margin: 0; color: var(--ink-secondary)">{{ projects[activeIndex].summary }}</p>
          <div class="modal-grid">
            <div>
              <span class="modal-detail-label">Konteks &amp; Masalah</span>
              <p style="margin: 0; font-size: 13.5px; color: var(--ink-secondary)">
                {{ projects[activeIndex].problem }}
              </p>
            </div>
            <div>
              <span class="modal-detail-label">Peran &amp; Solusi</span>
              <p style="margin: 0; font-size: 13.5px; color: var(--ink-secondary)">
                {{ projects[activeIndex].solution }}
              </p>
            </div>
          </div>
          <div style="margin-top: 16px">
            <span class="modal-detail-label">Tech Stack &amp; Bukti</span>
            <div class="tag-list">
              <span v-for="tag in projects[activeIndex].tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn" @click="openModal(activeIndex - 1)">Sebelumnya</button>
          <a
            v-if="projects[activeIndex].link"
            :href="projects[activeIndex].link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            {{ projects[activeIndex].link.label }}
          </a>
          <button type="button" class="btn" @click="openModal(activeIndex + 1)">Berikutnya</button>
        </div>
      </div>
    </div>
  </section>
</template>
