<script setup lang="ts">
import { Motion } from 'motion-v';
import { timeline, publications, type Lang } from '../data/portfolio';

defineProps<{
  lang: Lang;
}>();
</script>

<template>
  <section id="investigacion" class="relative overflow-hidden py-24 lg:py-32">
    <!-- Clean subtle architectural backdrop (keeps Experience & 6 IEEE Papers razor-sharp and readable) -->
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(224,178,82,0.08),transparent_60%)]"></div>

    <Motion
      :initial="{ opacity: 0, y: 24 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :in-view-options="{ once: true, amount: 0.15 }"
      :transition="{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }"
      class="relative z-10 mx-auto max-w-7xl px-5 sm:px-8"
    >
    <div class="grid gap-16 lg:grid-cols-12">
      <!-- Experience -->
      <div class="lg:col-span-5 space-y-8">
        <h2 class="font-serif text-4xl font-semibold text-[#F5F5F7] tracking-[-0.02em]">
          {{ lang === 'es' ? 'Experiencia' : 'Experience' }}
        </h2>

        <ol class="space-y-8 border-l border-white/15 pl-6">
          <li v-for="item in timeline" :key="item.org" class="relative">
            <span class="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-[#E0B252] ring-4 ring-[#0A0B0E]" aria-hidden="true"></span>
            <p class="font-mono text-xs text-[#E0B252]">{{ item.period }}</p>
            <h3 class="mt-1.5 text-xl font-semibold text-[#F5F5F7]">{{ item.role[lang] }}</h3>
            <p class="text-sm font-medium text-[#D4D6DC]">{{ item.org }}</p>
            <p class="mt-2 text-base text-[#D4D6DC] leading-relaxed">{{ item.note[lang] }}</p>
          </li>
        </ol>
      </div>

      <!-- IEEE Publications -->
      <div class="lg:col-span-7 space-y-8">
        <h2 class="font-serif text-4xl font-semibold text-[#F5F5F7] tracking-[-0.02em]">
          {{ lang === 'es' ? 'Publicaciones IEEE (6)' : 'IEEE Publications (6)' }}
        </h2>

        <ul class="divide-y divide-white/10 border-y border-white/10">
          <li v-for="pub in publications" :key="pub.title" class="py-5 space-y-1.5">
            <div class="flex flex-wrap items-center gap-2.5 text-sm">
              <span class="font-mono font-semibold text-[#E0B252]">{{ pub.year }}</span>
              <span class="text-[#F5F5F7] font-medium">{{ pub.role[lang] }}</span>
              <span class="text-white/30">·</span>
              <span class="text-[#D4D6DC]">{{ pub.venue }}</span>
            </div>
            <p class="text-base sm:text-lg font-medium text-[#F5F5F7] leading-snug">
              {{ pub.title }}
            </p>
          </li>
        </ul>
      </div>
    </div>
    </Motion>
  </section>
</template>
