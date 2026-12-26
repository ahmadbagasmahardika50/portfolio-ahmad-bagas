<script setup>
import { ref, computed } from 'vue';
import { Search } from 'lucide-vue-next';
import { FEATURED_CERTS, CERTIFICATIONS } from '../data/profile.js';

const category = ref('all');
const query = ref('');

const tabs = [
  { key: 'all', label: 'Semua', count: CERTIFICATIONS.length },
  {
    key: 'cloud-it',
    label: 'Cloud & IT',
    count: CERTIFICATIONS.filter((c) => c.cat === 'cloud-it').length,
  },
  {
    key: 'competition',
    label: 'Kompetisi & Riset',
    count: CERTIFICATIONS.filter((c) => c.cat === 'competition').length,
  },
  {
    key: 'org-seminar',
    label: 'Organisasi & Seminar',
    count: CERTIFICATIONS.filter((c) => c.cat === 'org-seminar').length,
  },
  {
    key: 'language',
    label: 'Bahasa & Prestasi',
    count: CERTIFICATIONS.filter((c) => c.cat === 'language').length,
  },
];

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return CERTIFICATIONS.filter((cert) => {
    const matchCat = category.value === 'all' || cert.cat === category.value;
    const matchQuery =
      !q ||
      cert.name.toLowerCase().includes(q) ||
      cert.issuer.toLowerCase().includes(q) ||
      cert.date.toLowerCase().includes(q) ||
      cert.credId.toLowerCase().includes(q) ||
      cert.catLabel.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });
});
</script>

<template>
  <section class="section" id="certifications">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Sertifikat</h2>
        <p class="section-desc">Yang utama ada di atas. Sisanya bisa dicari di daftar.</p>
      </div>

      <div class="featured-certs">
        <article v-for="cert in FEATURED_CERTS" :key="cert.name" class="featured-card">
          <div class="featured-thumb">
            <img :src="cert.image" :alt="cert.alt" loading="lazy" />
          </div>
          <div class="featured-body">
            <span class="featured-issuer">{{ cert.issuer }}</span>
            <h3 class="featured-name">{{ cert.name }}</h3>
            <div class="featured-actions">
              <span class="featured-date">{{ cert.date }}</span>
              <a
                v-if="cert.url"
                :href="cert.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link-btn"
              >
                Verify &rarr;
              </a>
              <span v-else class="mono" style="font-size: 11px; color: var(--ink-muted)">
                Terverifikasi
              </span>
            </div>
          </div>
        </article>
      </div>

      <div class="vault-controls">
        <div class="tabs" role="tablist" aria-label="Filter kategori sertifikat">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            type="button"
            class="tab-btn"
            role="tab"
            :aria-selected="category === tab.key"
            @click="category = tab.key"
          >
            {{ tab.label }} <span class="tab-count">({{ tab.count }})</span>
          </button>
        </div>

        <div class="search-wrap">
          <Search :size="15" class="search-icon" aria-hidden="true" />
          <label for="certSearch" class="sr-only">Cari sertifikat</label>
          <input
            id="certSearch"
            v-model="query"
            type="search"
            class="search-input"
            placeholder="Cari nama, penerbit, tahun, atau ID..."
            autocomplete="off"
          />
        </div>
      </div>

      <ul class="cert-grid">
        <li v-for="cert in filtered" :key="cert.id" class="cert-item">
          <a
            v-if="cert.image"
            :href="cert.image"
            target="_blank"
            rel="noopener noreferrer"
            class="cert-pic"
          >
            <img :src="cert.image" :alt="`Sertifikat ${cert.name}`" loading="lazy" />
          </a>
          <div v-else class="cert-pic is-text" aria-hidden="true">{{ cert.issuer }}</div>
          <div class="cert-info">
            <span class="cert-row-cat">{{ cert.catLabel }}</span>
            <h3>{{ cert.name }}</h3>
            <p>{{ cert.issuer }}, {{ cert.date }}</p>
            <a
              v-if="cert.url"
              :href="cert.url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-link-btn"
            >
              Verify Credly &rarr;
            </a>
            <span v-else-if="cert.credId" class="cert-row-id">{{ cert.credId }}</span>
          </div>
        </li>
      </ul>
      <div v-if="filtered.length === 0" class="vault-empty">
        Tidak ada sertifikat yang cocok dengan pencarianmu.
      </div>

      <div class="vault-status" aria-live="polite">
        Menampilkan {{ filtered.length }} dari {{ CERTIFICATIONS.length }} sertifikat terverifikasi.
      </div>
    </div>
  </section>
</template>
