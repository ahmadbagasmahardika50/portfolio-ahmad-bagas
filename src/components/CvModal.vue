<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import cv from '../data/cv.json';
import { PROFILE } from '../data/profile.js';

const emit = defineEmits(['close']);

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
        <span id="cvModalTitle" class="modal-header-title">Curriculum Vitae</span>
        <div style="display: flex; gap: 8px; flex-wrap: wrap">
          <a :href="PROFILE.cvUrl" download class="btn btn-primary">Unduh PDF</a>
          <a :href="PROFILE.cvUrl" target="_blank" rel="noopener" class="btn btn-ghost">Cetak</a>
          <button type="button" class="btn btn-ghost" @click="emit('close')">Tutup</button>
        </div>
      </div>

      <div class="modal-body">
        <div class="cv-pro">
          <h2>{{ cv.name }}</h2>
          <p class="cv-pro-contact">{{ cv.contact }}</p>
          <p v-for="[label, url] in cv.links" :key="url" class="cv-pro-contact">
            {{ label }}: <a :href="'https://' + url" target="_blank" rel="noopener">{{ url }}</a>
          </p>
          <section v-for="section in cv.sections" :key="section.h">
            <h3>{{ section.h }}</h3>
            <div v-for="item in section.items" :key="item.title + item.date">
              <p v-if="['SUMMARY', 'SKILLS'].includes(section.h)">{{ item.title }}</p>
              <p v-else class="cv-pro-head">
                <strong>{{ item.title }}</strong>
                <span>{{ item.date }}</span>
              </p>
              <p v-if="item.sub">{{ item.sub }}</p>
              <ul v-if="item.bullets.length">
                <li v-for="bullet in item.bullets" :key="bullet">{{ bullet }}</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>
