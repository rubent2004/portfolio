<script setup lang="ts">
import { ref, computed } from 'vue';
import { Motion, AnimatePresence } from 'motion-v';
import { techGroups, PHOTOS, type Lang, type TechItem } from '../data/portfolio';
import TechIcon from './TechIcon.vue';

defineProps<{
  lang: Lang;
}>();

const activeGroupId = ref(techGroups[0].id);
const activeGroup = computed(
  () => techGroups.find((g) => g.id === activeGroupId.value) ?? techGroups[0]
);
const selected = ref<TechItem>(techGroups[0].items[0]);
const hoveredIdx = ref<number | null>(null);

function selectGroup(groupId: string) {
  activeGroupId.value = groupId;
  const g = techGroups.find((x) => x.id === groupId);
  if (g?.items[0]) {
    selected.value = g.items[0];
  }
  hoveredIdx.value = null;
}

// macOS Dock proximity magnification (Vue Bits Dock inspired)
function dockScale(idx: number) {
  if (hoveredIdx.value === null) return 1;
  const dist = Math.abs(idx - hoveredIdx.value);
  if (dist === 0) return 1.38;
  if (dist === 1) return 1.18;
  if (dist === 2) return 1.06;
  return 1;
}

function dockLift(idx: number) {
  if (hoveredIdx.value === null) return 0;
  const dist = Math.abs(idx - hoveredIdx.value);
  if (dist === 0) return -16;
  if (dist === 1) return -7;
  return 0;
}
</script>

<template>
  <section id="stack" class="relative overflow-hidden py-24 lg:py-32">
    <!-- Proportional right-anchored editorial portrait: completely unobstructed on desktop -->
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute inset-y-0 right-0 w-full lg:w-[44%]">
        <img
          :src="PHOTOS.sectionBg"
          alt=""
          loading="lazy"
          class="h-full w-full object-cover object-[center_36%] opacity-30 lg:opacity-65"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-[#0A0B0E] via-[#0A0B0E]/45 lg:via-[#0A0B0E]/20 to-transparent"></div>
      </div>
      <div class="absolute inset-0 bg-gradient-to-b from-[#0A0B0E] via-transparent to-[#0A0B0E]"></div>
    </div>

    <Motion
      :initial="{ opacity: 0, y: 24 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.15 }"
      :transition="{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }"
      class="relative z-10 mx-auto max-w-7xl px-5 sm:px-8"
    >
    <!-- Content sits cleanly in left 7 columns on desktop so Rubén's portrait on the right is 100% unobstructed -->
    <div class="lg:max-w-[58%] space-y-8">
      <div>
        <h2 class="font-serif text-[2.1rem] sm:text-5xl font-semibold text-[#F5F5F7] tracking-[-0.02em]">
          {{ lang === 'es' ? 'Herramientas que uso' : 'Tools I build with' }}
        </h2>
        <p class="mt-3 text-lg text-[#D4D6DC]">
          {{
            lang === 'es'
              ? 'Elegí una categoría y deslizá el cursor por el dock para ver qué resuelve cada tecnología.'
              : 'Pick a category and glide across the dock to see what each technology solves.'
          }}
        </p>
      </div>

      <!-- Domain Selector Tabs -->
      <div class="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:inline-flex sm:flex-wrap sm:rounded-2xl sm:border sm:border-white/12 sm:bg-[#12141A]/90 sm:p-1.5 sm:backdrop-blur-md" role="tablist">
        <button
          v-for="group in techGroups"
          :key="group.id"
          type="button"
          role="tab"
          :aria-selected="activeGroupId === group.id"
          @click="selectGroup(group.id)"
          class="min-h-[42px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
          :class="
            activeGroupId === group.id
              ? 'bg-[#E0B252] text-[#0A0B0E] font-semibold'
              : 'border border-white/12 text-[#D4D6DC] hover:text-white sm:border-transparent'
          "
        >
          {{ group.label[lang] }}
        </button>
      </div>

      <!-- Interactive Plain-Language Spotlight Card -->
      <div
        aria-live="polite"
        class="min-h-[132px] sm:min-h-[152px] rounded-3xl border border-[#E0B252]/30 bg-[#12141A]/92 p-5 sm:p-8 backdrop-blur-md flex items-center gap-6"
      >
        <AnimatePresence mode="wait">
          <Motion
            :key="selected.name"
            :initial="{ opacity: 0, y: 8 }"
            :animate="{ opacity: 1, y: 0 }"
            :exit="{ opacity: 0, y: -8 }"
            :transition="{ duration: 0.2 }"
            class="flex items-start sm:items-center gap-4 sm:gap-6 w-full"
          >
            <div class="flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E0B252]/40 bg-[#0A0B0E]">
              <TechIcon :slug="selected.slug" class="w-7 h-7 sm:w-9 sm:h-9" />
            </div>
            <div class="space-y-1.5">
              <h3 class="font-serif text-xl sm:text-3xl font-semibold text-[#F5F5F7]">
                {{ selected.name }}
              </h3>
              <p class="text-base sm:text-lg text-[#D4D6DC] leading-relaxed">
                {{ selected.desc[lang] }}
              </p>
            </div>
          </Motion>
        </AnimatePresence>
      </div>

      <!-- Vue Bits macOS Magnification Dock -->
      <div class="pt-2">
        <div
          class="inline-flex flex-wrap items-end gap-3 sm:gap-3.5 rounded-3xl border border-white/15 bg-[#12141A]/92 px-5 py-4 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          @mouseleave="hoveredIdx = null"
        >
          <button
            v-for="(tech, idx) in activeGroup.items"
            :key="tech.name"
            type="button"
            @mouseenter="
              hoveredIdx = idx;
              selected = tech;
            "
            @focus="
              hoveredIdx = idx;
              selected = tech;
            "
            @click="selected = tech"
            :aria-label="tech.name"
            :aria-pressed="selected.name === tech.name"
            class="group relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border bg-[#0A0B0E] transition-all duration-200 ease-out cursor-pointer"
            :class="
              selected.name === tech.name
                ? 'border-[#E0B252] shadow-[0_12px_28px_rgba(224,178,82,0.25)]'
                : 'border-white/12 hover:border-[#E0B252]/70'
            "
            :style="{
              transform: `translateY(${dockLift(idx)}px) scale(${dockScale(idx)})`,
            }"
          >
            <TechIcon :slug="tech.slug" class="w-7 h-7 sm:w-8 sm:h-8" />
            <span
              class="pointer-events-none absolute -bottom-2.5 h-1.5 w-1.5 rounded-full bg-[#E0B252] transition-opacity"
              :class="selected.name === tech.name ? 'opacity-100' : 'opacity-0'"
            ></span>
          </button>
        </div>
      </div>
    </div>
    </Motion>
  </section>
</template>
