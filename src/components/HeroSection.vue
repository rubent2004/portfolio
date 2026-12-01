<script setup lang="ts">
import { ArrowDown, ExternalLink, FileText, Mail, MapPin } from 'lucide-vue-next';
import { LINKS, PHOTOS, type Lang } from '../data/portfolio';

defineProps<{
  lang: Lang;
}>();
</script>

<template>
  <section
    id="inicio"
    class="relative overflow-hidden border-b border-white/10 bg-[#0A0B0E] min-h-[min(calc(100svh-4.5rem),880px)] flex items-center"
  >
    <!-- Full-bleed editorial portrait (LCP: fetchpriority="high", NO loading="lazy") -->
    <div class="pointer-events-none absolute inset-x-0 top-0 h-[44svh] overflow-hidden sm:inset-0 sm:h-auto">
      <img
        :src="PHOTOS.hero"
        :srcset="`${PHOTOS.heroXs} 800w, ${PHOTOS.heroSmall} 1200w, ${PHOTOS.hero} 1672w`"
        sizes="100vw"
        alt="Rubén Alejandro Torres Sánchez — Ingeniero de Inteligencia Artificial y Ciberseguridad"
        fetchpriority="high"
        width="1672"
        height="941"
        class="h-full w-full object-cover object-[69%_18%] scale-[1.45] origin-[69%_20%] sm:scale-100 sm:object-[72%_8%] lg:object-[75%_10%] opacity-80 sm:opacity-55 lg:opacity-85"
      />
      <div class="absolute inset-0 hidden sm:block bg-gradient-to-r from-[#0A0B0E] via-[#0A0B0E]/88 via-45% to-[#0A0B0E]/15"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-transparent to-[#0A0B0E]/35"></div>
    </div>

    <div class="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-[36svh] sm:px-8 sm:pt-16 lg:py-24">
      <div class="max-w-2xl">
        <h1 class="font-serif text-[clamp(3.4rem,7.2vw,5.75rem)] font-semibold leading-[1.01] tracking-[-0.025em]">
          <span class="block text-[#F5F5F7]">Rubén</span>
          <span class="block text-[#E0B252]">Torres</span>
        </h1>

        <div class="my-7 h-[2px] w-16 bg-[#E0B252]" aria-hidden="true"></div>

        <p class="text-xl sm:text-2xl text-[#F5F5F7] leading-relaxed font-normal max-w-xl">
          {{
            lang === 'es'
              ? 'Ingeniero de Inteligencia Artificial, Backend & Ciberseguridad. Construyo sistemas que funcionan en el mundo real.'
              : 'AI, Backend & Cybersecurity Engineer. Building systems that perform in the real world.'
          }}
        </p>

        <p class="mt-4 text-base text-[#D4D6DC] leading-relaxed max-w-xl">
          {{
            lang === 'es'
              ? 'Ingeniero en Sistemas (UNAB 2026) · SARA Robotics · IRSI CERT · 6 publicaciones IEEE.'
              : 'B.S. Systems Engineering (2026) · SARA Robotics · IRSI CERT · 6 IEEE publications.'
          }}
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#D4D6DC]">
          <a :href="`mailto:${LINKS.email}`" class="inline-flex items-center gap-2 hover:text-[#E0B252] transition-colors">
            <Mail class="w-4 h-4 text-[#E0B252]" />
            <span>{{ LINKS.email }}</span>
          </a>
          <span class="inline-flex items-center gap-1.5">
            <MapPin class="w-4 h-4 text-[#E0B252]" />
            El Salvador
          </span>
        </div>

        <div class="mt-9 flex flex-wrap items-center gap-3.5">
          <a
            href="#proyectos"
            class="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#E0B252] px-6 py-3 text-base font-semibold text-[#0A0B0E] hover:bg-[#F2CB78] transition-colors"
          >
            <span>{{ lang === 'es' ? 'Ver proyectos' : 'View projects' }}</span>
            <ArrowDown class="w-4 h-4" />
          </a>
          <a
            :href="LINKS.cv[lang]"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#E0B252]/60 bg-[#0A0B0E]/70 px-6 py-3 text-base font-medium text-[#E0B252] hover:bg-[#E0B252]/15 transition-colors"
          >
            <FileText class="w-4 h-4" />
            <span>{{ lang === 'es' ? 'Ver CV' : 'Resume' }}</span>
          </a>
          <a
            :href="LINKS.dossier[lang]"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-[#0A0B0E]/70 px-5 py-3 text-base font-medium text-[#F5F5F7] hover:border-white/45 transition-colors"
          >
            <span>{{ lang === 'es' ? 'Título y Atestados' : 'Degree & Dossier' }}</span>
            <ExternalLink class="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
