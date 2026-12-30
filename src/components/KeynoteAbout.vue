<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { FileText, Github, Linkedin } from 'lucide-vue-next';
import { LINKS, PHOTOS, type Lang } from '../data/portfolio';

defineProps<{
  lang: Lang;
}>();

const stageRef = ref<HTMLElement | null>(null);
const expand = ref(1);

function onScroll() {
  if (!stageRef.value) return;
  const rect = stageRef.value.getBoundingClientRect();
  const vh = window.innerHeight || 900;
  expand.value = 1 - Math.max(0, Math.min(1, (rect.top - vh * 0.14) / (vh * 0.6)));
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <section id="sobre-mi" ref="stageRef" class="py-12 lg:py-20">
    <div
      class="relative mx-auto overflow-hidden border-y border-white/10 min-h-[620px] lg:min-h-[720px] flex items-center transition-[transform,border-radius] duration-150 ease-out will-change-transform"
      :style="{
        transform: `scale(${0.92 + expand * 0.08})`,
        borderRadius: `${Math.round((1 - expand) * 28)}px`,
      }"
    >
      <!-- Full-bleed IEEE CONCAPAN keynote photo framed so Rubén is 100% visible & uncropped on the left -->
      <div class="pointer-events-none absolute inset-0">
        <img
          :src="PHOTOS.speaker"
          :srcset="`${PHOTOS.speakerSmall} 1200w, ${PHOTOS.speaker} 2400w`"
          sizes="100vw"
          alt="Rubén Torres presentando su ponencia técnica en IEEE CONCAPAN XLIV 2026"
          loading="lazy"
          class="h-full w-full object-cover object-[20%_68%] lg:object-[16%_62%] opacity-40 lg:opacity-85"
        />
        <!-- Soft top/bottom vignette; keep left third clear so Rubén stands out cleanly -->
        <div class="absolute inset-0 bg-gradient-to-b from-[#0A0B0E]/75 via-transparent to-[#0A0B0E]/85"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-transparent via-[#0A0B0E]/35 to-[#0A0B0E]/82"></div>
      </div>

      <div class="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div class="grid lg:grid-cols-12 gap-10 items-center">
          <!-- Left 4 columns stay completely open so Rubén presenting on stage is framed cleanly -->
          <div class="hidden lg:flex lg:col-span-4 items-end min-h-[500px]">
            <p class="rounded-full bg-[#0A0B0E]/80 px-4 py-2 text-sm font-medium text-[#E0B252] backdrop-blur-md border border-[#E0B252]/35">
              IEEE CONCAPAN XLIV · Ponencia 2026
            </p>
          </div>

          <!-- Right 8 columns: Generous, breathable Keynote Canvas aligned over the projector screen -->
          <div class="lg:col-span-8 rounded-3xl border border-[#E0B252]/30 bg-[#0A0B0E]/84 p-8 sm:p-12 backdrop-blur-md space-y-10">
            <div class="space-y-5 max-w-2xl">
              <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F5F7] leading-[1.12] tracking-[-0.02em]">
                {{
                  lang === 'es'
                    ? 'Ingeniería de IA con mentalidad de seguridad.'
                    : 'AI engineering with a security mindset.'
                }}
              </h2>
              <p class="text-base sm:text-lg text-[#E2E4EA] leading-relaxed">
                {{
                  lang === 'es'
                    ? 'En SARA Robotics diseño pipelines RAG, visión por computadora y APIs seguras en Python y Docker. A la par, publico en IEEE y cuento con la certificación en ciberseguridad SOC/CERT de IRSI (660 h).'
                    : 'At SARA Robotics I build RAG pipelines, computer vision, and secure Python/Docker APIs — alongside 6 IEEE papers and an IRSI SOC/CERT cybersecurity certification (660 h).'
                }}
              </p>
              <p class="text-sm sm:text-base text-[#E0B252] font-medium pt-1">
                {{
                  lang === 'es'
                    ? '6 publicaciones IEEE  ·  Top 10 OEA Cyber Challenge 2026'
                    : '6 IEEE publications  ·  Top 10 OAS Cyber Challenge 2026'
                }}
              </p>
            </div>

            <!-- Direct, labelled links: what a recruiter looks for next -->
            <div class="pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
              <a
                :href="LINKS.cv[lang]"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E0B252] px-5 py-2.5 text-sm font-semibold text-[#0A0B0E] transition-colors hover:bg-[#F2CB78]"
              >
                <FileText class="w-4 h-4" />
                {{ lang === 'es' ? 'Ver CV' : 'View resume' }}
              </a>
              <a
                :href="LINKS.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#E0B252] hover:text-[#E0B252]"
              >
                <Linkedin class="w-4 h-4" />
                LinkedIn
              </a>
              <a
                :href="LINKS.github"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#E0B252] hover:text-[#E0B252]"
              >
                <Github class="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
