<script setup lang="ts">
import { ref } from 'vue';
import { Motion } from 'motion-v';
import { ArrowUp, Check, Copy, ExternalLink, FileText, Mail, MapPin } from 'lucide-vue-next';
import { LINKS, PHOTOS, type Lang } from '../data/portfolio';
import LaserFlow from './LaserFlow.vue';

defineProps<{
  lang: Lang;
}>();

const copied = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(LINKS.email);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2400);
  } catch {
    window.location.href = `mailto:${LINKS.email}`;
  }
}
</script>

<template>
  <section id="contacto" class="relative overflow-hidden py-28 lg:py-36">
    <!-- Proportional conference backdrop + Vue Bits LaserFlow -->
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute inset-y-0 right-0 w-full lg:w-[56%]">
        <img
          :src="PHOTOS.portrait"
          alt=""
          loading="lazy"
          class="h-full w-full object-cover object-[center_22%] opacity-42"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-[#0A0B0E] via-[#0A0B0E]/50 to-transparent"></div>
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-transparent to-[#0A0B0E]"></div>
      <LaserFlow />
    </div>

    <Motion
      :initial="{ opacity: 0, y: 24 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.15 }"
      :transition="{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }"
      class="relative z-10 mx-auto max-w-6xl px-5 sm:px-8"
    >
      <div class="grid gap-10 lg:grid-cols-12 items-center rounded-3xl border border-white/12 bg-[#0A0B0E]/75 p-6 sm:p-12 backdrop-blur-md">
        <!-- Executive Portrait (Rubén's crisp headshot) -->
        <div class="lg:col-span-4 flex justify-center">
          <div class="relative w-56 sm:w-64 aspect-[4/5] overflow-hidden rounded-2xl border border-[#E0B252]/45 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
            <img
              :src="PHOTOS.executive"
              alt="Rubén Alejandro Torres Sánchez — Retrato ejecutivo"
              loading="lazy"
              class="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <!-- Direct Contact Actions -->
        <div class="lg:col-span-8 space-y-6 text-center lg:text-left">
          <h2 class="font-serif text-4xl sm:text-5xl font-semibold text-[#F5F5F7] tracking-[-0.02em]">
            {{ lang === 'es' ? '¿Trabajamos juntos?' : 'Let’s build something solid.' }}
          </h2>
          <p class="text-lg text-[#D4D6DC] leading-relaxed max-w-2xl">
            {{
              lang === 'es'
                ? 'Abierto a proyectos de Ingeniería de IA, Backend Python/Go, Ciberseguridad y colaboraciones de investigación.'
                : 'Open to AI Engineering, Python/Go Backend, Cybersecurity projects, and applied research collaborations.'
            }}
          </p>

          <div class="grid grid-cols-2 gap-2.5 pt-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3.5 lg:justify-start">
            <a
              :href="`mailto:${LINKS.email}`"
              class="col-span-2 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#E0B252] px-5 py-3 text-[0.95rem] sm:text-base font-semibold text-[#0A0B0E] hover:bg-[#F2CB78] transition-colors"
            >
              <Mail class="w-4 h-4" />
              {{ LINKS.email }}
            </a>

            <button
              type="button"
              @click="copyEmail"
              class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#0A0B0E]/80 px-4 py-3 text-[0.95rem] sm:text-base font-medium text-[#F5F5F7] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
            >
              <Check v-if="copied" class="w-4 h-4 text-emerald-400" />
              <Copy v-else class="w-4 h-4" />
              <span class="whitespace-nowrap">{{ copied ? (lang === 'es' ? 'Copiado' : 'Copied') : (lang === 'es' ? 'Copiar' : 'Copy') }}<span v-if="!copied" class="hidden sm:inline">{{ lang === 'es' ? ' correo' : ' email' }}</span></span>
            </button>

            <a
              :href="LINKS.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#0A0B0E]/80 px-4 py-3 text-[0.95rem] sm:text-base font-medium text-[#F5F5F7] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors"
            >
              LinkedIn
              <ExternalLink class="w-4 h-4" />
            </a>

            <a
              :href="LINKS.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#0A0B0E]/80 px-4 py-3 text-[0.95rem] sm:text-base font-medium text-[#F5F5F7] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors"
            >
              GitHub
              <ExternalLink class="w-4 h-4" />
            </a>

            <a
              :href="LINKS.cv[lang]"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#E0B252]/55 bg-[#0A0B0E]/80 px-4 py-3 text-[0.95rem] sm:text-base font-medium text-[#E0B252] hover:bg-[#E0B252]/15 transition-colors"
            >
              <FileText class="w-4 h-4" />
              {{ lang === 'es' ? 'CV' : 'Resume' }}
            </a>
          </div>
        </div>
      </div>
    </Motion>
  </section>

  <footer class="border-t border-white/10 bg-[#08090C]">
    <div class="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <div class="grid gap-12 md:grid-cols-12">
        <!-- Brand & Location -->
        <div class="md:col-span-5 space-y-4">
          <a href="#inicio" class="font-serif text-2xl font-semibold text-[#E0B252]">
            Rubén Torres
          </a>
          <p class="text-base text-[#D4D6DC] leading-relaxed max-w-sm">
            {{
              lang === 'es'
                ? 'Ingeniero en Sistemas y Computación enfocado en Inteligencia Artificial, Backend y Ciberseguridad.'
                : 'Systems & Computer Engineer focused on Artificial Intelligence, Backend, and Cybersecurity.'
            }}
          </p>
          <p class="inline-flex items-center gap-2 text-sm text-[#D4D6DC]">
            <MapPin class="w-4 h-4 text-[#E0B252]" />
            El Salvador
          </p>
        </div>

        <!-- Navigation (the header menu covers this on phones) -->
        <div class="hidden md:block md:col-span-3 space-y-3">
          <h3 class="text-sm font-semibold uppercase tracking-wider text-[#F5F5F7]">
            {{ lang === 'es' ? 'Navegación' : 'Navigation' }}
          </h3>
          <ul class="space-y-2.5 text-sm text-[#D4D6DC]">
            <li><a href="#sobre-mi" class="hover:text-[#E0B252] transition-colors">{{ lang === 'es' ? 'Sobre mí' : 'About' }}</a></li>
            <li><a href="#proyectos" class="hover:text-[#E0B252] transition-colors">{{ lang === 'es' ? 'Proyectos' : 'Projects' }}</a></li>
            <li><a href="#ciberseguridad" class="hover:text-[#E0B252] transition-colors">{{ lang === 'es' ? 'Ciberseguridad' : 'Cybersecurity' }}</a></li>
            <li><a href="#stack" class="hover:text-[#E0B252] transition-colors">{{ lang === 'es' ? 'Herramientas' : 'Tools' }}</a></li>
            <li><a href="#investigacion" class="hover:text-[#E0B252] transition-colors">{{ lang === 'es' ? 'Experiencia e IEEE' : 'Experience & IEEE' }}</a></li>
            <li><a href="#credenciales" class="hover:text-[#E0B252] transition-colors">{{ lang === 'es' ? 'Insignias' : 'Badges' }}</a></li>
          </ul>
        </div>

        <!-- Direct Links & Credentials -->
        <div class="md:col-span-4 space-y-3">
          <h3 class="text-sm font-semibold uppercase tracking-wider text-[#F5F5F7]">
            {{ lang === 'es' ? 'Recursos y contacto' : 'Resources & contact' }}
          </h3>
          <ul class="space-y-2.5 text-sm text-[#D4D6DC]">
            <li>
              <a :href="`mailto:${LINKS.email}`" class="hover:text-[#E0B252] transition-colors">
                {{ LINKS.email }}
              </a>
            </li>
            <li>
              <a :href="LINKS.linkedin" target="_blank" rel="noopener noreferrer" class="hover:text-[#E0B252] transition-colors">
                LinkedIn — /in/rubent2004
              </a>
            </li>
            <li>
              <a :href="LINKS.github" target="_blank" rel="noopener noreferrer" class="hover:text-[#E0B252] transition-colors">
                GitHub — /rubent2004
              </a>
            </li>
            <li>
              <a :href="LINKS.cv[lang]" target="_blank" rel="noopener noreferrer" class="hover:text-[#E0B252] transition-colors">
                {{ lang === 'es' ? 'Currículum Vitae (PDF en Drive)' : 'Resume (PDF on Drive)' }}
              </a>
            </li>
            <li>
              <a :href="LINKS.dossier[lang]" target="_blank" rel="noopener noreferrer" class="hover:text-[#E0B252] transition-colors">
                {{ lang === 'es' ? 'Título Universitario y Atestados' : 'Engineering Degree & Dossier' }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#D4D6DC]">
        <p>© 2026 Rubén Alejandro Torres Sánchez · <span class="text-[#E0B252]">rubentorres.dev</span></p>
        <a
          href="#inicio"
          class="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-[#F5F5F7] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors"
        >
          <span>{{ lang === 'es' ? 'Volver arriba' : 'Back to top' }}</span>
          <ArrowUp class="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  </footer>
</template>
