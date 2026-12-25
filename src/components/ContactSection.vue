<script setup>
import { reactive, ref } from 'vue';
import { Send } from 'lucide-vue-next';
import { PROFILE } from '../data/profile.js';

const emit = defineEmits(['copy']);

const form = reactive({ name: '', email: '', subject: '', message: '', website: '' });
const sending = ref(false);
const status = reactive({ text: '', kind: '' });

const submitForm = async () => {
  status.text = '';
  if (form.name.trim().length < 2) {
    status.text = 'Nama minimal 2 karakter.';
    status.kind = 'error';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    status.text = 'Masukkan alamat email yang valid.';
    status.kind = 'error';
    return;
  }
  if (form.message.trim().length < 10) {
    status.text = 'Pesan minimal 10 karakter.';
    status.kind = 'error';
    return;
  }

  sending.value = true;
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) {
      status.text = data.message || 'Pesan berhasil dikirim!';
      status.kind = 'success';
      form.name = '';
      form.email = '';
      form.subject = '';
      form.message = '';
      form.website = '';
    } else {
      status.text =
        data?.error ||
        `Endpoint /api/contact belum aktif di mode lokal. Kirim langsung ke ${PROFILE.email}.`;
      status.kind = 'error';
    }
  } catch {
    status.text = `Tidak dapat menghubungi server /api/contact di mode lokal. Kirim langsung ke ${PROFILE.email}.`;
    status.kind = 'error';
  } finally {
    sending.value = false;
  }
};
</script>

<template>
  <section class="section" id="contact">
    <div class="container">
      <div class="section-head">
        <span class="section-index">06 / Kontak</span>
        <h2 class="section-title">Hubungi &amp; Kolaborasi</h2>
        <p class="section-desc">
          Terbuka untuk peluang magang, proyek pengembangan web/IoT, kolaborasi riset, maupun
          diskusi teknis.
        </p>
      </div>

      <div class="contact-grid">
        <div class="contact-card">
          <div class="contact-channel">
            <div>
              <span class="channel-label">Email Pribadi</span>
              <span class="channel-value">{{ PROFILE.email }}</span>
            </div>
            <button type="button" class="btn btn-ghost" @click="emit('copy', PROFILE.email, 'Email pribadi')">
              Salin
            </button>
          </div>
          <div class="contact-channel">
            <div>
              <span class="channel-label">Email Akademik</span>
              <span class="channel-value">{{ PROFILE.campusEmail }}</span>
            </div>
            <button type="button" class="btn btn-ghost" @click="emit('copy', PROFILE.campusEmail, 'Email UNS')">
              Salin
            </button>
          </div>
          <div class="contact-channel">
            <div>
              <span class="channel-label">LinkedIn</span>
              <a :href="PROFILE.linkedin" target="_blank" rel="noopener noreferrer" class="channel-value">
                linkedin.com/in/ahmad-bagas-mahardika-010b19357
              </a>
            </div>
            <a :href="PROFILE.linkedin" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
              Buka
            </a>
          </div>
          <div class="contact-channel">
            <div>
              <span class="channel-label">GitHub</span>
              <a :href="PROFILE.github" target="_blank" rel="noopener noreferrer" class="channel-value">
                github.com/ahmadbagasmahardika50
              </a>
            </div>
            <a :href="PROFILE.github" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
              Buka
            </a>
          </div>
          <div class="contact-channel">
            <div>
              <span class="channel-label">Telepon / WhatsApp</span>
              <span class="channel-value mono">{{ PROFILE.phone }}</span>
            </div>
            <a :href="PROFILE.phoneHref" class="btn btn-ghost">Hubungi</a>
          </div>
        </div>

        <form class="contact-card" novalidate @submit.prevent="submitForm">
          <div class="hp-field" aria-hidden="true">
            <label for="website">Website</label>
            <input id="website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
          </div>

          <div class="form-row">
            <div class="form-field">
              <label class="form-label" for="senderName">Nama</label>
              <input
                id="senderName"
                v-model="form.name"
                class="form-input"
                type="text"
                required
                maxlength="80"
                placeholder="Nama lengkapmu"
              />
            </div>
            <div class="form-field">
              <label class="form-label" for="senderEmail">Email</label>
              <input
                id="senderEmail"
                v-model="form.email"
                class="form-input"
                type="email"
                required
                maxlength="120"
                placeholder="nama@domain.com"
              />
            </div>
          </div>

          <div class="form-field">
            <label class="form-label" for="senderSubject">Subjek</label>
            <input
              id="senderSubject"
              v-model="form.subject"
              class="form-input"
              type="text"
              maxlength="120"
              placeholder="Mis. Kolaborasi Proyek / Peluang Magang"
            />
          </div>

          <div class="form-field">
            <label class="form-label" for="senderMessage">Pesan</label>
            <textarea
              id="senderMessage"
              v-model="form.message"
              class="form-textarea"
              required
              maxlength="2000"
              placeholder="Tuliskan pesan atau detail kebutuhanmu..."
            ></textarea>
          </div>

          <button type="submit" class="btn btn-primary" :disabled="sending">
            <Send :size="15" aria-hidden="true" />
            <span>{{ sending ? 'Mengirim...' : 'Kirim Pesan' }}</span>
          </button>

          <div v-if="status.text" class="form-status" :class="status.kind" role="status" aria-live="polite">
            {{ status.text }}
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
