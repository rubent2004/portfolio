<script setup lang="ts">
import { ref, computed, reactive, onMounted, onUnmounted } from 'vue';
import { Motion, AnimatePresence } from 'motion-v';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Play } from 'lucide-vue-next';
import { flagshipProjects, moreProjects, type Lang, type ProjectItem } from '../data/portfolio';
import type { LightboxPayload } from './LightboxViewer.vue';

const props = defineProps<{
  lang: Lang;
}>();

const emit = defineEmits<{
  openLightbox: [payload: LightboxPayload];
}>();

const selectedProjectIdx = ref(0);
const stagePaused = ref(false);
let tabAutoTimer: ReturnType<typeof setInterval> | null = null;

const activeProject = computed(() => flagshipProjects[selectedProjectIdx.value] ?? flagshipProjects[0]);

const activeTabs = reactive<Record<string, number>>(
  Object.fromEntries(flagshipProjects.map((p) => [p.id, 0]))
);

const activeTabIdx = computed(() => activeTabs[activeProject.value.id] ?? 0);

const activeTab = computed(() => {
  const p = activeProject.value;
  return p.tabs[activeTabIdx.value] ?? p.tabs[0];
});

function stepTab(delta: number) {
  const p = activeProject.value;
  if (p.tabs.length <= 1) return;
  const current = activeTabs[p.id] ?? 0;
  activeTabs[p.id] = (current + delta + p.tabs.length) % p.tabs.length;
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  tabAutoTimer = setInterval(() => {
    if (!stagePaused.value && activeProject.value.tabs.length > 1) {
      stepTab(1);
    }
  }, 3800);
});

onUnmounted(() => {
  if (tabAutoTimer) clearInterval(tabAutoTimer);
});

function inspectProject(project: ProjectItem, forceVideo = false) {
  const idx = activeTabs[project.id] ?? 0;
  const tab = project.tabs[idx] ?? project.tabs[0];
  emit('openLightbox', {
    title: project.title,
    subtitle: project.oneLiner[props.lang],
    src: tab.src,
    video: forceVideo ? project.video : undefined,
  });
}
</script>

<template>
  <section id="proyectos" class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
    <div class="max-w-2xl mb-14">
      <h2 class="font-serif text-4xl sm:text-5xl font-semibold text-[#F5F5F7] tracking-[-0.02em]">
        {{ lang === 'es' ? 'Proyectos seleccionados' : 'Selected work' }}
      </h2>
      <p class="mt-3 text-lg text-[#D4D6DC] leading-relaxed">
        {{
          lang === 'es'
            ? 'Seleccioná un proyecto para explorar sus pantallas o ver el demo.'
            : 'Select a project to inspect live screens or play the demo.'
        }}
      </p>
    </div>

    <!-- PART A: Low-cognitive-load Editorial Selector + Clean Preview Stage -->
    <Motion
      :initial="{ opacity: 0, y: 24 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.12 }"
      :transition="{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }"
      class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
    >
      <!-- Left 4 cols: Calm Editorial Index (no heavy boxes) -->
      <div class="min-w-0 lg:col-span-4 divide-y divide-white/10 border-y border-white/10" role="tablist" aria-label="Proyectos destacados">
        <button
          v-for="(project, idx) in flagshipProjects"
          :key="project.id"
          type="button"
          role="tab"
          :aria-selected="selectedProjectIdx === idx"
          @click="selectedProjectIdx = idx"
          class="group w-full text-left py-5 transition-all duration-200 cursor-pointer"
          :class="
            selectedProjectIdx === idx
              ? 'border-l-2 border-l-[#E0B252] pl-5'
              : 'pl-2 opacity-70 hover:opacity-100'
          "
        >
          <span
            class="block text-xs font-medium tracking-wide"
            :class="selectedProjectIdx === idx ? 'text-[#E0B252]' : 'text-[#D4D6DC]'"
          >
            {{ project.tag[lang] }}
          </span>
          <h3 class="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#F5F5F7] leading-snug">
            {{ project.title }}
          </h3>
          <p
            v-if="selectedProjectIdx === idx"
            class="mt-2.5 text-sm sm:text-base text-[#D4D6DC] leading-relaxed"
          >
            {{ project.oneLiner[lang] }}
          </p>
        </button>
      </div>

      <!-- Right 8 cols: Clean Frameless Preview Stage -->
      <div
        class="min-w-0 lg:col-span-8"
        @pointerenter="stagePaused = true"
        @pointerleave="stagePaused = false"
        @focusin="stagePaused = true"
        @focusout="stagePaused = false"
      >
        <div class="overflow-hidden rounded-2xl border border-white/12 bg-[#111319] shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
          <!-- Intuitive Auto-Cycling View Tabs (e.g. ArGos 4 live views) -->
          <div
            v-if="activeProject.tabs.length > 1"
            class="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0D0F14] px-4 py-3"
          >
            <div class="flex items-center gap-1.5 overflow-x-auto">
              <button
                v-for="(tab, tIdx) in activeProject.tabs"
                :key="tab.label"
                type="button"
                @click="activeTabs[activeProject.id] = tIdx"
                class="shrink-0 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer"
                :class="
                  activeTabIdx === tIdx
                    ? 'bg-[#E0B252] text-[#0A0B0E] font-semibold'
                    : 'text-[#D4D6DC] hover:text-white hover:bg-white/5'
                "
              >
                {{ tab.label }}
              </button>
            </div>

            <div class="hidden sm:flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                @click="stepTab(-1)"
                :aria-label="lang === 'es' ? 'Vista anterior' : 'Previous view'"
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-[#D4D6DC] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
              >
                <ChevronLeft class="w-4 h-4" />
              </button>
              <span class="min-w-[2.75rem] text-center font-mono text-xs text-[#E0B252] tabular-nums">
                {{ activeTabIdx + 1 }} / {{ activeProject.tabs.length }}
              </span>
              <button
                type="button"
                @click="stepTab(1)"
                :aria-label="lang === 'es' ? 'Vista siguiente' : 'Next view'"
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-[#D4D6DC] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
              >
                <ChevronRight class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- Clean Uncropped Viewport -->
          <div
            class="group relative aspect-[16/10] w-full overflow-hidden bg-[#07080A] cursor-pointer"
            @click="inspectProject(activeProject, Boolean(activeProject.video))"
          >
            <AnimatePresence mode="wait">
              <Motion
                :key="activeTab.src"
                :initial="{ opacity: 0 }"
                :animate="{ opacity: 1 }"
                :exit="{ opacity: 0 }"
                :transition="{ duration: 0.22 }"
                class="h-full w-full flex items-center justify-center"
              >
                <img
                  :src="activeTab.src"
                  :alt="activeTab.alt"
                  loading="lazy"
                  class="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </Motion>
            </AnimatePresence>

            <div
              v-if="activeProject.video"
              class="absolute inset-0 flex items-center justify-center bg-[#0A0B0E]/20 group-hover:bg-[#0A0B0E]/5 transition-colors"
            >
              <span class="inline-flex items-center gap-2.5 rounded-full border border-[#E0B252] bg-[#0A0B0E]/92 px-6 py-3 text-sm font-semibold text-[#E0B252] backdrop-blur-md group-hover:scale-105 transition-transform">
                <Play class="w-4 h-4 fill-current" />
                {{ lang === 'es' ? 'Reproducir demo' : 'Play demo' }}
              </span>
            </div>
          </div>

          <!-- Calm Single-Action Footer (plain mono stack + 1 action) -->
          <div class="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#0D0F14] px-5 py-4">
            <p class="font-mono text-xs sm:text-sm text-[#D4D6DC]">
              {{ activeProject.stack.join(' · ') }}
            </p>

            <button
              v-if="activeProject.video"
              type="button"
              @click="inspectProject(activeProject, true)"
              class="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#E0B252] px-4 py-2 text-sm font-semibold text-[#0A0B0E] hover:bg-[#F2CB78] transition-colors cursor-pointer"
            >
              <Play class="w-4 h-4 fill-current" />
              {{ lang === 'es' ? 'Ver video' : 'Watch video' }}
            </button>
            <button
              v-else
              type="button"
              @click="inspectProject(activeProject, false)"
              class="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-[#F5F5F7] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
            >
              <Maximize2 class="w-4 h-4" />
              {{ lang === 'es' ? 'Ampliar' : 'Expand' }}
            </button>
          </div>
        </div>
      </div>
    </Motion>

    <!-- PART B: Secondary systems, framed like the security labs and revealed card by card -->
    <div class="mt-28 pt-20 border-t border-white/10">
      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :in-view-options="{ once: true, amount: 0.6 }"
        :transition="{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }"
        class="max-w-2xl mb-14"
      >
        <h3 class="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F5F7] tracking-[-0.02em]">
          {{ lang === 'es' ? 'Más sistemas en producción' : 'More shipped systems' }}
        </h3>
        <p class="mt-2.5 text-base sm:text-lg text-[#D4D6DC]">
          {{ lang === 'es' ? 'Hacé clic en cualquier sistema para verlo a pantalla completa.' : 'Click any system to inspect it full screen.' }}
        </p>
      </Motion>

      <div class="grid grid-cols-1 gap-8 lg:gap-10 md:grid-cols-2">
        <Motion
          v-for="(project, idx) in moreProjects"
          :key="project.id"
          :initial="{ opacity: 0, y: 48, scale: 0.97 }"
          :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
          :in-view-options="{ once: true, amount: 0.25 }"
          :transition="{ duration: 0.7, delay: (idx % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }"
          class="group h-full"
        >
          <article class="flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#12141A] shadow-[0_22px_60px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-[#E0B252]/55">
            <!-- Uncropped capture on a dark stage (same framing as the SOC labs) -->
            <button
              type="button"
              @click="inspectProject(project, false)"
              :aria-label="`${lang === 'es' ? 'Ampliar' : 'Inspect'}: ${project.title}`"
              class="relative block w-full aspect-[16/10] overflow-hidden bg-[#07080A] p-3 sm:p-4 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E0B252]"
            >
              <img
                :src="project.tabs[0].src"
                :alt="project.tabs[0].alt"
                loading="lazy"
                class="h-full w-full rounded-lg object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <span class="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#E0B252]/60 bg-[#0A0B0E]/90 px-3.5 py-1.5 text-xs font-medium text-[#E0B252] transition-colors group-hover:bg-[#E0B252] group-hover:text-[#0A0B0E]">
                <span>{{ lang === 'es' ? 'Ampliar' : 'Inspect' }}</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </span>
            </button>

            <!-- Editorial caption -->
            <div class="flex flex-1 flex-col gap-2 border-t border-white/10 px-6 py-5 sm:px-7 sm:py-6">
              <p class="text-sm font-medium text-[#E0B252]">{{ project.tag[lang] }}</p>
              <h4 class="font-serif text-2xl font-semibold text-[#F5F5F7] text-balance">
                {{ project.title }}
              </h4>
              <p class="text-base text-[#D4D6DC] leading-relaxed">
                {{ project.oneLiner[lang] }}
              </p>
              <p class="mt-auto pt-3 font-mono text-xs text-[#A9ADB8]">
                {{ project.stack.join(' · ') }}
              </p>
            </div>
          </article>
        </Motion>
      </div>
    </div>
  </section>
</template>
