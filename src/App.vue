<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { ArrowUp, Menu, X } from 'lucide-vue-next';
import type { Lang } from './data/portfolio';
import HeroSection from './components/HeroSection.vue';
import LogoLoop from './components/LogoLoop.vue';
import KeynoteAbout from './components/KeynoteAbout.vue';
import ProjectsShowcase from './components/ProjectsShowcase.vue';
import SecurityAccordion from './components/SecurityAccordion.vue';
import TechStackSection from './components/TechStackSection.vue';
import TimelineSection from './components/TimelineSection.vue';
import CircularBadges from './components/CircularBadges.vue';
import ContactSection from './components/ContactSection.vue';
import TargetCursor from './components/TargetCursor.vue';
import LightboxViewer, { type LightboxPayload } from './components/LightboxViewer.vue';

const lang = ref<Lang>('es');
const mobileMenuOpen = ref(false);
const lightboxPayload = ref<LightboxPayload | null>(null);

const navItems = [
  { href: '#sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
  { href: '#proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { href: '#ciberseguridad', label: { es: 'Ciberseguridad', en: 'Security' } },
  { href: '#stack', label: { es: 'Stack', en: 'Stack' } },
  { href: '#investigacion', label: { es: 'IEEE & Exp.', en: 'IEEE & Exp.' } },
  { href: '#credenciales', label: { es: 'Insignias', en: 'Badges' } },
];

// Header hides while scrolling down and returns on any upward scroll.
const headerHidden = ref(false);
// Floating back-to-top: appears after the first screen and shows reading progress
const showBackToTop = ref(false);
const pageProgress = ref(0);
let lastY = 0;
let ticking = false;

function updateHeader() {
  const y = window.scrollY;
  const delta = y - lastY;
  if (y < 120 || mobileMenuOpen.value) headerHidden.value = false;
  else if (delta > 6) headerHidden.value = true;
  else if (delta < -6) headerHidden.value = false;
  if (Math.abs(delta) > 6 || y < 120) lastY = y;
  showBackToTop.value = y > window.innerHeight * 0.9;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  pageProgress.value = max > 0 ? Math.min(1, y / max) : 0;
  ticking = false;
}

function onScroll() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateHeader);
  }
}

watch(mobileMenuOpen, (open) => {
  if (open) headerHidden.value = false;
});

onMounted(() => {
  lastY = window.scrollY;
  window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => window.removeEventListener('scroll', onScroll));

function backToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
}

function openLightbox(payload: LightboxPayload) {
  lightboxPayload.value = payload;
}
</script>

<template>
  <div class="scroll-progress" aria-hidden="true"></div>
  <TargetCursor />

  <header
    class="sticky top-0 z-40 h-[4.5rem] border-b border-white/10 bg-[#0A0B0E]/92 backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-within:translate-y-0"
    :class="headerHidden ? '-translate-y-full' : 'translate-y-0'"
  >
    <div class="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8">
      <a href="#inicio" class="font-serif text-2xl font-semibold tracking-tight text-[#E0B252] hover:text-[#F2CB78] transition-colors">
        R. Torres
      </a>

      <nav aria-label="Navegación principal" class="hidden lg:flex items-center gap-7 text-sm font-medium text-[#E2E4EA]">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="hover:text-[#E0B252] transition-colors"
        >
          {{ item.label[lang] }}
        </a>
        <a
          href="#contacto"
          class="rounded-xl border border-[#E0B252]/65 px-4 py-2 text-[#E0B252] hover:bg-[#E0B252] hover:text-[#0A0B0E] transition-colors"
        >
          {{ lang === 'es' ? 'Contacto' : 'Contact' }}
        </a>
      </nav>

      <div class="flex items-center gap-2.5">
        <div class="inline-flex rounded-xl border border-white/15 p-0.5 text-xs font-mono" role="group" aria-label="Idioma">
          <button
            type="button"
            @click="lang = 'es'"
            :aria-pressed="lang === 'es'"
            class="min-h-[34px] min-w-[38px] rounded-lg px-2.5 font-semibold transition-colors cursor-pointer"
            :class="lang === 'es' ? 'bg-[#E0B252] text-[#0A0B0E]' : 'text-[#D4D6DC] hover:text-white'"
          >
            ES
          </button>
          <button
            type="button"
            @click="lang = 'en'"
            :aria-pressed="lang === 'en'"
            class="min-h-[34px] min-w-[38px] rounded-lg px-2.5 font-semibold transition-colors cursor-pointer"
            :class="lang === 'en' ? 'bg-[#E0B252] text-[#0A0B0E]' : 'text-[#D4D6DC] hover:text-white'"
          >
            EN
          </button>
        </div>

        <button
          type="button"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen"
          aria-label="Menú"
          class="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white hover:border-[#E0B252]"
        >
          <X v-if="mobileMenuOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <nav v-if="mobileMenuOpen" aria-label="Menú móvil" class="lg:hidden border-b border-white/10 bg-[#12141A] px-5 py-4 shadow-2xl">
      <ul class="space-y-1 text-base font-medium">
        <li v-for="item in navItems" :key="item.href">
          <a
            :href="item.href"
            @click="mobileMenuOpen = false"
            class="block rounded-xl px-4 py-3 text-[#F5F5F7] hover:bg-white/5 hover:text-[#E0B252]"
          >
            {{ item.label[lang] }}
          </a>
        </li>
        <li>
          <a
            href="#contacto"
            @click="mobileMenuOpen = false"
            class="block rounded-xl px-4 py-3 text-[#E0B252] hover:bg-[#E0B252]/10"
          >
            {{ lang === 'es' ? 'Contacto' : 'Contact' }}
          </a>
        </li>
      </ul>
    </nav>
  </header>

  <main>
    <HeroSection :lang="lang" />
    <LogoLoop :lang="lang" />
    <KeynoteAbout :lang="lang" />
    <ProjectsShowcase :lang="lang" @open-lightbox="openLightbox" />
    <SecurityAccordion :lang="lang" @open-lightbox="openLightbox" />
    <TechStackSection :lang="lang" />
    <TimelineSection :lang="lang" />
    <CircularBadges :lang="lang" />
    <ContactSection :lang="lang" />
  </main>

  <button
    type="button"
    @click="backToTop"
    :aria-label="lang === 'es' ? 'Volver al inicio' : 'Back to top'"
    :tabindex="showBackToTop ? 0 : -1"
    class="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-[#0A0B0E]/90 text-[#E0B252] shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#F2CB78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B252] cursor-pointer sm:bottom-8 sm:right-8 sm:h-13 sm:w-13"
    :class="showBackToTop ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-3'"
  >
    <!-- Progress ring: how far through the page the visitor is -->
    <svg class="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" />
      <circle
        cx="24"
        cy="24"
        r="22"
        fill="none"
        stroke="#E0B252"
        stroke-width="1.5"
        stroke-linecap="round"
        :stroke-dasharray="138.23"
        :stroke-dashoffset="138.23 * (1 - pageProgress)"
      />
    </svg>
    <ArrowUp class="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
  </button>

  <LightboxViewer :payload="lightboxPayload" @close="lightboxPayload = null" />
</template>
