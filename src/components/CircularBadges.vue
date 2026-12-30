<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { Motion } from 'motion-v';
import { BadgeCheck, ChevronLeft, ChevronRight, ExternalLink, FileText, QrCode } from 'lucide-vue-next';
import { badges, verifiedCerts, LINKS, type Lang } from '../data/portfolio';
import qrAtestados from '../assets/qr-atestados.svg';
import qrAtestadosEn from '../assets/qr-atestados-en.svg';

defineProps<{
  lang: Lang;
}>();

const filter = ref<'all' | 'Google Cloud' | 'IRSI'>('all');
const activeIndex = ref(0);
const isDesktop = ref(true);
const isPaused = ref(false);
let startX: number | null = null;
let autoTimer: ReturnType<typeof setInterval> | null = null;

function syncViewport() {
  isDesktop.value = window.innerWidth >= 1024;
}

function startAutoplay() {
  stopAutoplay();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  autoTimer = setInterval(() => {
    if (!isPaused.value) step(1);
  }, 3600);
}

function stopAutoplay() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
  }
}

onMounted(() => {
  syncViewport();
  window.addEventListener('resize', syncViewport, { passive: true });
  startAutoplay();
});

onUnmounted(() => {
  window.removeEventListener('resize', syncViewport);
  stopAutoplay();
});

const filtered = computed(() =>
  filter.value === 'all' ? badges : badges.filter((b) => b.category === filter.value)
);

const activeBadge = computed(() => filtered.value[activeIndex.value] ?? filtered.value[0]);

function setFilter(next: 'all' | 'Google Cloud' | 'IRSI') {
  filter.value = next;
  activeIndex.value = 0;
}

function step(delta: number) {
  const n = filtered.value.length;
  if (!n) return;
  activeIndex.value = (activeIndex.value + delta + n) % n;
}

function getOffset(index: number) {
  const n = filtered.value.length;
  let diff = index - activeIndex.value;
  if (diff > n / 2) diff -= n;
  if (diff < -n / 2) diff += n;
  return diff;
}

function cardStyle(index: number) {
  const offset = getOffset(index);
  const abs = Math.abs(offset);
  const spread = isDesktop.value ? 305 : 210;
  if (abs > 2) {
    return {
      opacity: 0,
      pointerEvents: 'none' as const,
      transform: `translate3d(${offset > 0 ? spread * 2.1 : -spread * 2.1}px, 55px, -280px) rotateY(${offset > 0 ? -34 : 34}deg) scale(0.68)`,
      zIndex: 0,
    };
  }
  return {
    opacity: 1 - abs * 0.24,
    transform: `translate3d(${offset * spread}px, ${abs * abs * 16}px, ${-abs * 105}px) rotateY(${-offset * 15}deg) rotateZ(${offset * 3}deg) scale(${1 - abs * 0.12})`,
    zIndex: 20 - abs * 5,
  };
}

function onPointerDown(e: PointerEvent) {
  startX = e.clientX;
}
function onPointerUp(e: PointerEvent) {
  if (startX === null) return;
  const dx = e.clientX - startX;
  startX = null;
  if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
}
</script>

<template>
  <section id="credenciales" class="relative overflow-hidden border-y border-white/10 py-24 lg:py-32">
    <!-- Quiet surface: the badges are the imagery here -->
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(224,178,82,0.07),transparent_55%)]"></div>

    <Motion
      :initial="{ opacity: 0, y: 24 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.1 }"
      :transition="{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }"
      class="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12"
    >
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 class="font-serif text-[2.1rem] sm:text-5xl font-semibold text-[#F5F5F7] tracking-[-0.02em]">
            {{ lang === 'es' ? 'Certificaciones e insignias' : 'Certifications & badges' }}
          </h2>
          <p class="mt-3 text-lg text-[#D4D6DC]">
            {{ lang === 'es' ? 'Cada credencial se puede verificar en el sitio oficial del emisor.' : 'Every credential can be verified on the issuer’s official site.' }}
          </p>
        </div>

        <a
          :href="LINKS.dossier[lang]"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E0B252]/55 bg-[#E0B252]/10 px-5 py-2.5 text-sm font-semibold text-[#E0B252] hover:bg-[#E0B252] hover:text-[#0A0B0E] transition-colors"
        >
          <span>{{ lang === 'es' ? 'Título y dossier en Drive' : 'Degree & dossier on Drive' }}</span>
          <ExternalLink class="w-4 h-4" />
        </a>
      </div>

      <!-- Certifications: the heavier credentials, shown first -->
      <div class="space-y-6">
        <div class="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
          <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
            {{ lang === 'es' ? 'Certificaciones' : 'Certifications' }}
          </h3>
          <span class="font-mono text-sm text-[#A9ADB8] tabular-nums">{{ verifiedCerts.length }}</span>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Motion
            v-for="(cert, idx) in verifiedCerts"
            :key="cert.name.es"
            as="a"
            :initial="{ opacity: 0, y: 22 }"
            :while-in-view="{ opacity: 1, y: 0 }"
            :in-view-options="{ once: true, amount: 0.5 }"
            :transition="{ duration: 0.55, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }"
            :href="typeof cert.url === 'string' ? cert.url : cert.url[lang]"
            target="_blank"
            rel="noopener noreferrer"
            class="group relative isolate overflow-hidden flex flex-col rounded-2xl border border-[#E0B252]/30 bg-[#12141A]/90 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[#E0B252]/75"
          >
            <img
              :src="cert.preview"
              alt=""
              aria-hidden="true"
              loading="lazy"
              class="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-105 blur-[2px] saturate-125 opacity-65 transition-all duration-500 ease-out group-hover:scale-100 group-hover:blur-[0.5px] group-hover:opacity-85"
            />
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/82 via-[#0A0B0E]/48 to-[#0A0B0E]/22 backdrop-blur-[1.5px] transition-opacity duration-500 group-hover:opacity-75"
            ></div>
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.16),transparent_55%)] rounded-2xl ring-1 ring-inset ring-white/20"
            ></div>
            <div class="relative z-10 flex flex-1 flex-col gap-5">
              <BadgeCheck class="h-7 w-7 text-[#E0B252] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]" aria-hidden="true" />
              <div class="flex-1">
                <h4 class="text-lg font-semibold text-[#F5F5F7] leading-snug text-balance [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">{{ cert.name[lang] }}</h4>
                <p class="mt-1.5 text-sm font-medium text-[#E8EAF0] [text-shadow:0_1px_8px_rgba(0,0,0,0.95)]">{{ cert.issuer }}</p>
              </div>
              <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2CB78] drop-shadow-[0_1px_8px_rgba(0,0,0,0.95)] group-hover:text-white">
                {{ lang === 'es' ? 'Verificar credencial' : 'Verify credential' }}
                <ExternalLink class="w-3.5 h-3.5" />
              </span>
            </div>
          </Motion>
        </div>
      </div>

      <!-- Badges: digital micro-credentials, explored in the 3D carousel -->
      <div class="flex flex-col gap-1.5 border-b border-white/10 pb-4 pt-8 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 class="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
          {{ lang === 'es' ? 'Insignias digitales' : 'Digital badges' }}
        </h3>
        <p class="text-sm text-[#A9ADB8]">
          {{ lang === 'es' ? 'Google Cloud e IRSI CERT · arrastrá o tocá para girar' : 'Google Cloud & IRSI CERT · drag or tap to spin' }}
        </p>
      </div>

      <!-- Controls -->
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="inline-flex max-w-full gap-1.5 overflow-x-auto rounded-2xl border border-white/12 bg-[#0A0B0E] p-1.5 [scrollbar-width:none]" role="tablist">
          <button
            type="button"
            role="tab"
            :aria-selected="filter === 'all'"
            @click="setFilter('all')"
            class="min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 sm:px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
            :class="filter === 'all' ? 'bg-[#E0B252] text-[#0A0B0E] font-semibold' : 'text-[#D4D6DC] hover:text-white'"
          >
            {{ lang === 'es' ? `Todas (${badges.length})` : `All (${badges.length})` }}
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="filter === 'Google Cloud'"
            @click="setFilter('Google Cloud')"
            class="min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 sm:px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
            :class="filter === 'Google Cloud' ? 'bg-[#E0B252] text-[#0A0B0E] font-semibold' : 'text-[#D4D6DC] hover:text-white'"
          >
            Google Cloud ({{ badges.filter((b) => b.category === 'Google Cloud').length }})
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="filter === 'IRSI'"
            @click="setFilter('IRSI')"
            class="min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 sm:px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
            :class="filter === 'IRSI' ? 'bg-[#E0B252] text-[#0A0B0E] font-semibold' : 'text-[#D4D6DC] hover:text-white'"
          >
            IRSI CERT ({{ badges.filter((b) => b.category === 'IRSI').length }})
          </button>
        </div>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            @click="step(-1)"
            aria-label="Anterior"
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0A0B0E] text-white hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
          >
            <ChevronLeft class="w-5 h-5" />
          </button>
          <span class="min-w-[4.5rem] text-center font-mono text-sm text-[#D4D6DC] tabular-nums">
            {{ activeIndex + 1 }} / {{ filtered.length }}
          </span>
          <button
            type="button"
            @click="step(1)"
            aria-label="Siguiente"
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0A0B0E] text-white hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
          >
            <ChevronRight class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- 3D Circular Arc Stage (auto-rotates smoothly, pauses on hover/focus/drag) -->
      <div
        class="relative h-[400px] sm:h-[440px] lg:h-[490px] w-full overflow-hidden flex items-center justify-center select-none touch-pan-y"
        style="perspective: 1250px;"
        @pointerenter="isPaused = true"
        @pointerleave="isPaused = false"
        @focusin="isPaused = true"
        @focusout="isPaused = false"
        @pointerdown="isPaused = true; onPointerDown($event)"
        @pointerup="onPointerUp($event)"
      >
        <button
          v-for="(badge, idx) in filtered"
          :key="`${badge.category}-${badge.title}`"
          type="button"
          @click="activeIndex = idx"
          :aria-label="badge.title"
          :style="cardStyle(idx)"
          class="absolute w-60 sm:w-72 lg:w-80 aspect-square rounded-3xl p-5 bg-[#F8F9FA] shadow-[0_28px_70px_rgba(0,0,0,0.68)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex items-center justify-center"
          :class="idx === activeIndex ? 'ring-2 ring-[#E0B252]' : 'ring-1 ring-white/20'"
        >
          <img
            :src="badge.src"
            :alt="`${badge.title} — ${badge.issuer}`"
            loading="lazy"
            draggable="false"
            class="max-h-full max-w-full object-contain pointer-events-none"
          />
        </button>
      </div>

      <!-- Active Badge Caption -->
      <div v-if="activeBadge" class="mx-auto max-w-xl text-center space-y-1.5">
        <p class="text-sm font-medium text-[#E0B252]">
          {{ activeBadge.issuer }}
        </p>
        <h3 class="font-serif text-2xl font-semibold text-[#F5F5F7]">
          {{ activeBadge.title }}
        </h3>
        <a
          v-if="activeBadge.verifyUrl"
          :href="activeBadge.verifyUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 pt-1 text-sm text-[#E0B252] underline underline-offset-4"
        >
          {{ lang === 'es' ? 'Verificar credencial oficial' : 'Verify official credential' }}
          <ExternalLink class="w-3.5 h-3.5" />
        </a>
      </div>

      <!-- Prominent Scannable QR Dossier Card (Degree & Attestations) -->
      <Motion
        :initial="{ opacity: 0, y: 32, scale: 0.98 }"
        :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
        :in-view-options="{ once: true, amount: 0.35 }"
        :transition="{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }"
        class="mt-8 rounded-3xl border border-[#E0B252]/40 bg-[#0A0B0E]/88 p-7 sm:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
      >
        <div class="grid gap-8 lg:grid-cols-12 items-center">
          <div class="lg:col-span-4 flex justify-center">
            <a
              :href="LINKS.dossier[lang]"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="lang === 'es' ? 'Escanear o abrir QR de atestados en Google Drive' : 'Scan or open attestations QR on Google Drive'"
              class="group block rounded-2xl bg-white p-4 sm:p-5 shadow-[0_20px_50px_rgba(224,178,82,0.22)] ring-2 ring-[#E0B252]/60 transition-transform duration-300 hover:scale-[1.03]"
            >
              <img
                :src="lang === 'en' ? qrAtestadosEn : qrAtestados"
                :alt="lang === 'es' ? 'Código QR hacia Título Universitario y Atestados en Google Drive' : 'QR code to University Degree and Attestations on Google Drive'"
                loading="lazy"
                class="h-44 w-44 sm:h-52 sm:w-52 object-contain"
              />
            </a>
          </div>

          <div class="lg:col-span-8 space-y-5 text-center lg:text-left">
            <div class="inline-flex items-center gap-2 text-sm font-medium text-[#E0B252]">
              <QrCode class="w-4 h-4" />
              <span>{{ lang === 'es' ? 'Verificación inmediata desde tu teléfono' : 'Instant verification from your phone' }}</span>
            </div>

            <h3 class="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F5F7] tracking-[-0.02em]">
              {{ lang === 'es' ? 'Título Universitario y Atestados Completos' : 'Engineering Degree & Full Attestations' }}
            </h3>

            <p class="text-base sm:text-lg text-[#D4D6DC] leading-relaxed max-w-2xl">
              {{
                lang === 'es'
                  ? 'Escaneá el código QR o abrí el expediente consolidado en Google Drive: título de Ingeniería en Sistemas y Computación (UNAB), certificación de notas, ponencias IEEE, insignias Google Cloud y diplomas IRSI CERT.'
                  : 'Scan the QR code or open the consolidated dossier on Google Drive: Systems & Computer Engineering degree (UNAB), official transcript, IEEE papers, Google Cloud badges, and IRSI CERT diplomas.'
              }}
            </p>

            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
              <a
                :href="LINKS.dossier[lang]"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#E0B252] px-6 py-3 text-base font-semibold text-[#0A0B0E] hover:bg-[#F2CB78] transition-colors"
              >
                <span>{{ lang === 'es' ? 'Abrir Atestados en Drive' : 'Open Attestations on Drive' }}</span>
                <ExternalLink class="w-4 h-4" />
              </a>

              <a
                :href="LINKS.cv[lang]"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-[#12141A]/80 px-5 py-3 text-base font-medium text-[#F5F5F7] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors"
              >
                <FileText class="w-4 h-4" />
                <span>{{ lang === 'es' ? 'Ver CV en PDF' : 'View Resume PDF' }}</span>
              </a>
            </div>
          </div>
        </div>
      </Motion>
    </Motion>
  </section>
</template>
