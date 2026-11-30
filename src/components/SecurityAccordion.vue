<script setup lang="ts">
import { ref } from 'vue';
import { Motion } from 'motion-v';
import { ArrowUpRight, ShieldCheck } from 'lucide-vue-next';
import { socLabs, type Lang } from '../data/portfolio';
import type { LightboxPayload } from './LightboxViewer.vue';
import ScrollBackdrop from './ScrollBackdrop.vue';
import { useScrollSpy } from '../composables/useScrollSpy';

const props = defineProps<{
  lang: Lang;
}>();

const emit = defineEmits<{
  openLightbox: [payload: LightboxPayload];
}>();

const sectionRef = ref<HTMLElement | null>(null);
const activeIdx = useScrollSpy(sectionRef);
const labImages = socLabs.map((lab) => lab.src);

function scrollToLab(idx: number) {
  sectionRef.value
    ?.querySelector(`[data-spy-index="${idx}"]`)
    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function openLab(idx: number) {
  const lab = socLabs[idx];
  emit('openLightbox', {
    title: `${lab.tool} — ${lab.title[props.lang]}`,
    subtitle: lab.desc[props.lang],
    src: lab.src,
  });
}
</script>

<template>
  <section id="ciberseguridad" ref="sectionRef" class="relative overflow-clip border-y border-white/10 py-24 lg:py-32">
    <ScrollBackdrop :images="labImages" :active="activeIdx" />
    <div class="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
      <div class="grid gap-14 lg:grid-cols-12 lg:items-start">
        <!-- Left 4 cols: Sticky Editorial Context (calm, zero clutter) -->
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :in-view-options="{ once: true, amount: 0.2 }"
          :transition="{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }"
          class="lg:col-span-4 lg:sticky lg:top-28 space-y-6"
        >
          <span class="inline-flex items-center gap-2 text-sm font-medium text-[#E0B252]">
            <ShieldCheck class="w-4 h-4" />
            IRSI CERT · CLLMSE
          </span>

          <h2 class="font-serif text-[2.1rem] sm:text-5xl font-semibold text-[#F5F5F7] tracking-[-0.02em] leading-[1.08]">
            {{ lang === 'es' ? 'Ciberseguridad práctica' : 'Hands-on cybersecurity' }}
          </h2>

          <p class="text-base sm:text-lg text-[#D4D6DC] leading-relaxed">
            {{
              lang === 'es'
                ? 'Operaciones reales en laboratorios SOC/CERT del IRSI: correlación XDR, contención EDR, threat hunting y análisis de persistencia.'
                : 'Real IRSI SOC/CERT lab operations: XDR correlation, EDR containment, threat hunting, and persistence analysis.'
            }}
          </p>

          <!-- Scroll index: highlights the lab in view -->
          <ol class="hidden lg:block pt-4 border-t border-white/10 space-y-1 text-sm">
            <li v-for="(lab, idx) in socLabs" :key="lab.id">
              <button
                type="button"
                @click="scrollToLab(idx)"
                :aria-current="activeIdx === idx ? 'true' : undefined"
                class="group flex w-full items-baseline gap-3 rounded-lg py-1.5 text-left cursor-pointer"
              >
                <span
                  class="font-mono text-xs transition-colors"
                  :class="activeIdx === idx ? 'text-[#E0B252]' : 'text-[#A9ADB8]'"
                >0{{ idx + 1 }}</span>
                <span
                  class="font-medium transition-colors"
                  :class="activeIdx === idx ? 'text-[#F5F5F7]' : 'text-[#A9ADB8] group-hover:text-[#F5F5F7]'"
                >{{ lab.title[lang] }}</span>
              </button>
            </li>
          </ol>

          <p class="pt-4 border-t border-white/10 font-mono text-xs text-[#D4D6DC]/80 leading-relaxed">
            MITRE ATT&amp;CK · ISO/IEC 27001 · NIST SP 800-88 · OWASP LLM Top 10 · Top 10 OEA 2026
          </p>
        </Motion>

        <!-- Right 8 cols: Progressive Scroll-Unfurling Lab Showcase -->
        <div class="lg:col-span-8 space-y-8 sm:space-y-12">
          <Motion
            v-for="(lab, idx) in socLabs"
            :key="lab.id"
            :data-spy-index="idx"
            :initial="{ opacity: 0, y: 40, scale: 0.97 }"
            :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
            :in-view-options="{ once: true, amount: 0.18 }"
            :transition="{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }"
            class="group scroll-mt-28"
          >
            <article
              class="overflow-hidden rounded-2xl border bg-[#12141A]/95 shadow-[0_22px_60px_rgba(0,0,0,0.5)] transition-colors duration-500 hover:border-[#E0B252]/55"
              :class="activeIdx === idx ? 'border-[#E0B252]/45' : 'border-white/12'"
            >
              <!-- Uncropped Real Lab Capture -->
              <button
                type="button"
                @click="openLab(idx)"
                class="relative block w-full aspect-[16/9] bg-[#07080A] overflow-hidden p-2 sm:p-4 cursor-pointer text-left"
              >
                <img
                  :src="lab.src"
                  :alt="`${lab.tool} — ${lab.title[lang]}`"
                  loading="lazy"
                  class="h-full w-full object-contain rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span class="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#E0B252]/60 bg-[#0A0B0E]/90 px-3.5 py-1.5 text-xs font-medium text-[#E0B252] backdrop-blur-md group-hover:bg-[#E0B252] group-hover:text-[#0A0B0E] transition-colors">
                  <span>{{ lang === 'es' ? 'Ampliar' : 'Inspect' }}</span>
                  <ArrowUpRight class="w-3.5 h-3.5" />
                </span>
              </button>

              <!-- Minimal Editorial Caption -->
              <div class="border-t border-white/10 px-5 py-4 sm:px-7 sm:py-6 space-y-1.5">
                <div class="flex items-center gap-2.5 font-mono text-xs text-[#E0B252]">
                  <span>0{{ idx + 1 }}</span>
                  <span class="text-white/25">·</span>
                  <span>{{ lab.tool }}</span>
                </div>
                <h3 class="font-serif text-xl sm:text-2xl font-semibold text-[#F5F5F7]">
                  {{ lab.title[lang] }}
                </h3>
                <p class="text-[0.95rem] sm:text-base text-[#D4D6DC] leading-relaxed">
                  {{ lab.desc[lang] }}
                </p>
              </div>
            </article>
          </Motion>
        </div>
      </div>
    </div>
  </section>
</template>
