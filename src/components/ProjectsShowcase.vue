<script setup lang="ts">
import { computed, reactive, ref, watch, onMounted, onUnmounted } from 'vue';
import { Motion, AnimatePresence } from 'motion-v';
import { ChevronLeft, ChevronRight, Maximize2, Play } from 'lucide-vue-next';
import { flagshipProjects, moreProjects, type Lang, type ProjectItem } from '../data/portfolio';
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

const allProjects = [...flagshipProjects, ...moreProjects];

const groups = computed(() => [
  {
    id: 'featured',
    title: props.lang === 'es' ? 'Proyectos seleccionados' : 'Selected work',
    intro:
      props.lang === 'es'
        ? 'Sistemas que diseñé y construí de punta a punta. Hacé clic en cualquier pantalla para ampliarla o ver el demo.'
        : 'Systems I designed and built end to end. Click any screen to enlarge it or play the demo.',
    items: flagshipProjects,
    offset: 0,
  },
  {
    id: 'more',
    title: props.lang === 'es' ? 'Más sistemas en producción' : 'More shipped systems',
    intro:
      props.lang === 'es'
        ? 'Dashboards, IA industrial y robótica. Hacé clic en cualquier sistema para verlo a pantalla completa.'
        : 'Dashboards, industrial AI and robotics. Click any system to inspect it full screen.',
    items: moreProjects,
    offset: flagshipProjects.length,
  },
]);

const activeTabs = reactive<Record<string, number>>(
  Object.fromEntries(allProjects.map((p) => [p.id, 0]))
);
const pausedId = ref<string | null>(null);

function tabOf(project: ProjectItem) {
  return project.tabs[activeTabs[project.id] ?? 0] ?? project.tabs[0];
}

function stepTab(project: ProjectItem, delta: number) {
  if (project.tabs.length <= 1) return;
  const current = activeTabs[project.id] ?? 0;
  activeTabs[project.id] = (current + delta + project.tabs.length) % project.tabs.length;
}

// Backdrop follows the card in view, including the screen currently shown in multi-view projects
const backdropImages = computed(() => allProjects.map((p) => tabOf(p).src));

// Multi-view projects (e.g. ArGos) cycle their screens only while they are the card in view
let tabTimer: ReturnType<typeof setInterval> | null = null;
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  tabTimer = setInterval(() => {
    const project = allProjects[activeIdx.value];
    if (project && project.tabs.length > 1 && pausedId.value !== project.id) stepTab(project, 1);
  }, 3800);
});
onUnmounted(() => {
  if (tabTimer) clearInterval(tabTimer);
});

function scrollToCard(idx: number) {
  sectionRef.value
    ?.querySelector(`[data-spy-index="${idx}"]`)
    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Keep the hint honest: reset paused state when the visitor leaves the card
watch(activeIdx, () => {
  pausedId.value = null;
});

function inspectProject(project: ProjectItem, forceVideo = false) {
  const tab = tabOf(project);
  emit('openLightbox', {
    title: project.title[props.lang],
    subtitle: project.oneLiner[props.lang],
    src: tab.src,
    video: forceVideo ? project.video : undefined,
  });
}
</script>

<template>
  <section id="proyectos" ref="sectionRef" class="relative overflow-clip py-24 lg:py-32">
    <ScrollBackdrop :images="backdropImages" :active="activeIdx" />

    <div class="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
      <div
        v-for="(group, gIdx) in groups"
        :key="group.id"
        class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start"
        :class="gIdx > 0 ? 'mt-28 pt-20 border-t border-white/10' : ''"
      >
        <!-- Left 4 cols: sticky editorial index that follows the scroll -->
        <Motion
          :initial="{ opacity: 0, y: 20 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :in-view-options="{ once: true, amount: 0.2 }"
          :transition="{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }"
          class="min-w-0 lg:col-span-4 lg:sticky lg:top-28 space-y-6"
        >
          <component
            :is="gIdx === 0 ? 'h2' : 'h3'"
            class="font-serif font-semibold text-[#F5F5F7] tracking-[-0.02em] leading-[1.08]"
            :class="gIdx === 0 ? 'text-[2.1rem] sm:text-5xl' : 'text-[1.85rem] sm:text-4xl'"
          >
            {{ group.title }}
          </component>
          <p class="text-base sm:text-lg text-[#D4D6DC] leading-relaxed">{{ group.intro }}</p>

          <ol class="hidden lg:block pt-4 border-t border-white/10 space-y-1">
            <li v-for="(project, idx) in group.items" :key="project.id">
              <button
                type="button"
                @click="scrollToCard(group.offset + idx)"
                :aria-current="activeIdx === group.offset + idx ? 'true' : undefined"
                class="group flex w-full items-baseline gap-3 rounded-lg py-2 text-left transition-colors cursor-pointer"
              >
                <span
                  class="h-px shrink-0 self-center transition-all duration-500"
                  :class="activeIdx === group.offset + idx ? 'w-8 bg-[#E0B252]' : 'w-4 bg-white/25 group-hover:bg-white/50'"
                ></span>
                <span
                  class="font-medium transition-colors"
                  :class="activeIdx === group.offset + idx ? 'text-[#F5F5F7]' : 'text-[#A9ADB8] group-hover:text-[#F5F5F7]'"
                >
                  {{ project.title[lang].split(' — ')[0] }}
                </span>
              </button>
            </li>
          </ol>
        </Motion>

        <!-- Right 8 cols: project cards that unfurl on scroll -->
        <div class="min-w-0 lg:col-span-8 space-y-8 sm:space-y-12">
          <Motion
            v-for="(project, idx) in group.items"
            :key="project.id"
            :data-spy-index="group.offset + idx"
            :initial="{ opacity: 0, y: 40, scale: 0.97 }"
            :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
            :in-view-options="{ once: true, amount: 0.18 }"
            :transition="{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }"
            class="group scroll-mt-28"
          >
            <article
              class="overflow-hidden rounded-2xl border bg-[#12141A]/95 shadow-[0_22px_60px_rgba(0,0,0,0.5)] transition-colors duration-500"
              :class="activeIdx === group.offset + idx ? 'border-[#E0B252]/45' : 'border-white/12'"
              @pointerenter="pausedId = project.id"
              @pointerleave="pausedId = null"
              @focusin="pausedId = project.id"
              @focusout="pausedId = null"
            >
              <!-- View switcher for multi-screen projects -->
              <div
                v-if="project.tabs.length > 1"
                class="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0D0F14] px-3 py-2.5 sm:px-4"
              >
                <div class="flex min-w-0 items-center gap-1 overflow-x-auto" role="tablist" :aria-label="project.title[lang]">
                  <button
                    v-for="(tab, tIdx) in project.tabs"
                    :key="tab.url"
                    type="button"
                    role="tab"
                    :aria-selected="(activeTabs[project.id] ?? 0) === tIdx"
                    @click="activeTabs[project.id] = tIdx"
                    class="shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer"
                    :class="
                      (activeTabs[project.id] ?? 0) === tIdx
                        ? 'bg-[#E0B252] text-[#0A0B0E] font-semibold'
                        : 'text-[#D4D6DC] hover:text-white hover:bg-white/5'
                    "
                  >
                    {{ tab.label[lang] }}
                  </button>
                </div>
                <div class="hidden sm:flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    @click="stepTab(project, -1)"
                    :aria-label="lang === 'es' ? 'Vista anterior' : 'Previous view'"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-[#D4D6DC] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
                  >
                    <ChevronLeft class="w-4 h-4" />
                  </button>
                  <span class="min-w-[2.75rem] text-center font-mono text-xs text-[#E0B252] tabular-nums">
                    {{ (activeTabs[project.id] ?? 0) + 1 }} / {{ project.tabs.length }}
                  </span>
                  <button
                    type="button"
                    @click="stepTab(project, 1)"
                    :aria-label="lang === 'es' ? 'Vista siguiente' : 'Next view'"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-[#D4D6DC] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
                  >
                    <ChevronRight class="w-4 h-4" />
                  </button>
                </div>
              </div>

              <!-- Uncropped screen on a dark stage -->
              <button
                type="button"
                @click="inspectProject(project, Boolean(project.video))"
                :aria-label="`${project.video ? (lang === 'es' ? 'Reproducir demo' : 'Play demo') : (lang === 'es' ? 'Ampliar' : 'Inspect')}: ${project.title[lang]}`"
                class="relative block w-full aspect-[16/10] overflow-hidden bg-[#07080A] p-2 sm:p-4 cursor-pointer text-left"
              >
                <AnimatePresence mode="wait">
                  <Motion
                    :key="tabOf(project).src"
                    :initial="{ opacity: 0 }"
                    :animate="{ opacity: 1 }"
                    :exit="{ opacity: 0 }"
                    :transition="{ duration: 0.25 }"
                    class="h-full w-full"
                  >
                    <img
                      :src="tabOf(project).src"
                      :alt="tabOf(project).alt"
                      loading="lazy"
                      decoding="async"
                      class="h-full w-full object-contain rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </Motion>
                </AnimatePresence>
                <span
                  v-if="project.video"
                  class="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <span class="inline-flex items-center gap-2.5 rounded-full border border-[#E0B252] bg-[#0A0B0E]/92 px-6 py-3 text-sm font-semibold text-[#E0B252] transition-transform group-hover:scale-105">
                    <Play class="w-4 h-4 fill-current" />
                    {{ lang === 'es' ? 'Reproducir demo' : 'Play demo' }}
                  </span>
                </span>
                <span
                  v-else
                  class="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-[#E0B252]/60 bg-[#0A0B0E]/90 px-3.5 py-1.5 text-xs font-medium text-[#E0B252] transition-colors group-hover:bg-[#E0B252] group-hover:text-[#0A0B0E]"
                >
                  <Maximize2 class="w-3.5 h-3.5" />
                  <span>{{ lang === 'es' ? 'Ampliar' : 'Inspect' }}</span>
                </span>
              </button>

              <!-- Editorial caption -->
              <div class="border-t border-white/10 px-5 py-4 sm:px-7 sm:py-6 space-y-2">
                <p class="text-sm font-medium text-[#E0B252]">{{ project.tag[lang] }}</p>
                <h3 class="font-serif text-xl sm:text-[1.75rem] font-semibold text-[#F5F5F7] text-balance">
                  {{ project.title[lang] }}
                </h3>
                <p class="text-[0.95rem] sm:text-base text-[#D4D6DC] leading-relaxed">{{ project.oneLiner[lang] }}</p>
                <p class="pt-2 font-mono text-xs text-[#A9ADB8]">{{ project.stack.join(' · ') }}</p>
              </div>
            </article>
          </Motion>
        </div>
      </div>
    </div>
  </section>
</template>
