<script setup lang="ts">
import { ref } from 'vue';
import { Pause, Play } from 'lucide-vue-next';
import { techGroups, type Lang } from '../data/portfolio';
import TechIcon from './TechIcon.vue';

defineProps<{
  lang: Lang;
}>();

const paused = ref(false);
const allLogos = techGroups.flatMap((g) => g.items);
</script>

<template>
  <div class="relative border-y border-white/10 bg-[#0D0E13] py-5">
    <div class="mx-auto max-w-7xl px-5 sm:px-8 flex items-center gap-4">
      <div
        class="logo-loop-viewport flex-1 overflow-hidden"
        :data-paused="paused"
      >
        <div class="logo-loop-track flex items-center gap-10 w-max">
          <div
            v-for="tech in allLogos"
            :key="`a-${tech.name}`"
            class="inline-flex items-center gap-2.5 text-[#D4D6DC] hover:text-white transition-colors shrink-0"
          >
            <TechIcon :slug="tech.slug" class="w-5 h-5" />
            <span class="text-sm font-medium tracking-wide whitespace-nowrap">{{ tech.name }}</span>
          </div>
          <!-- Seamless loop duplicate (hidden from screen readers) -->
          <div
            v-for="tech in allLogos"
            :key="`b-${tech.name}`"
            aria-hidden="true"
            class="logo-loop-clone inline-flex items-center gap-2.5 text-[#D4D6DC] hover:text-white transition-colors shrink-0"
          >
            <TechIcon :slug="tech.slug" class="w-5 h-5" />
            <span class="text-sm font-medium tracking-wide whitespace-nowrap">{{ tech.name }}</span>
          </div>
        </div>
      </div>

      <!-- Accessible Pause/Play control (WCAG 2.2.2 / modern-web-guidance: motion) -->
      <button
        type="button"
        @click="paused = !paused"
        :aria-label="paused ? (lang === 'es' ? 'Reanudar cinta de logos' : 'Play logo loop') : (lang === 'es' ? 'Pausar cinta de logos' : 'Pause logo loop')"
        class="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#12141A] text-[#D4D6DC] hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
      >
        <Play v-if="paused" class="w-3.5 h-3.5" />
        <Pause v-else class="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.logo-loop-viewport {
  mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
}

@media (prefers-reduced-motion: no-preference) {
  .logo-loop-track {
    animation: logo-loop-scroll 34s linear infinite;
  }
  .logo-loop-viewport:hover .logo-loop-track,
  .logo-loop-viewport[data-paused="true"] .logo-loop-track {
    animation-play-state: paused;
  }
  @keyframes logo-loop-scroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
}

@media (prefers-reduced-motion: reduce) {
  .logo-loop-viewport {
    overflow-x: auto;
    mask-image: none;
    -webkit-mask-image: none;
  }
  .logo-loop-clone {
    display: none;
  }
}
</style>
