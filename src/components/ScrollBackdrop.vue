<script setup lang="ts">
/*
  Section backdrop that cross-fades to the image of the item currently in view,
  blurred and darkened so it reads as atmosphere, never as content.
  The parent section must use `overflow-clip` (not `overflow-hidden`) so the sticky layer works.
*/
defineProps<{
  images: string[];
  active: number;
}>();
</script>

<template>
  <div class="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
    <div class="sticky top-0 h-[100svh] overflow-hidden">
      <img
        v-for="(src, idx) in images"
        :key="`${idx}-${src}`"
        :src="src"
        alt=""
        loading="lazy"
        decoding="async"
        class="absolute inset-0 h-full w-full scale-125 object-cover blur-[48px] brightness-[0.5] saturate-[1.3] transition-opacity duration-[900ms] ease-out motion-reduce:transition-none"
        :class="idx === active ? 'opacity-70' : 'opacity-0'"
      />
      <div class="absolute inset-0 bg-[#0A0B0E]/50"></div>
    </div>
    <!-- Seamless hand-off to the neighbouring sections -->
    <div class="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0A0B0E] to-transparent"></div>
    <div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0A0B0E] to-transparent"></div>
  </div>
</template>
