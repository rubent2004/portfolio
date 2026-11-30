<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// Vue Bits TargetCursor inspired: 4 gold corner brackets that snap onto interactive targets
const enabled = ref(false);
const visible = ref(false);
const locked = ref(false);

const pos = ref({ x: -100, y: -100, w: 30, h: 30 });
let targetEl: HTMLElement | null = null;
let rafId: number | null = null;
let pointerX = -100;
let pointerY = -100;

function updateFrame() {
  rafId = null;
  if (targetEl) {
    const r = targetEl.getBoundingClientRect();
    const pad = 8;
    pos.value = {
      x: r.left + r.width / 2,
      y: r.top + r.height / 2,
      w: Math.min(r.width + pad * 2, 420),
      h: Math.min(r.height + pad * 2, 160),
    };
  } else {
    pos.value = { x: pointerX, y: pointerY, w: 28, h: 28 };
  }
}

function schedule() {
  if (!rafId) rafId = requestAnimationFrame(updateFrame);
}

function onPointerMove(e: PointerEvent) {
  visible.value = true;
  pointerX = e.clientX;
  pointerY = e.clientY;
  const match = (e.target as HTMLElement | null)?.closest('a, button, [data-cursor-target]') as HTMLElement | null;
  // Don't snap onto huge full-width image buttons; snap nicely to controls/tabs/cards
  if (match && match.offsetWidth < 460 && match.offsetHeight < 180) {
    targetEl = match;
    locked.value = true;
  } else {
    targetEl = null;
    locked.value = false;
  }
  schedule();
}

function onPointerLeave() {
  visible.value = false;
  targetEl = null;
  locked.value = false;
}

onMounted(() => {
  const isFine = window.matchMedia('(pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFine || reduced) return;
  enabled.value = true;
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('pointerleave', onPointerLeave);
  window.addEventListener('scroll', schedule, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('pointermove', onPointerMove);
  document.removeEventListener('pointerleave', onPointerLeave);
  window.removeEventListener('scroll', schedule);
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<template>
  <div
    v-if="enabled"
    aria-hidden="true"
    class="pointer-events-none fixed top-0 left-0 z-[70] transition-[opacity] duration-200"
    :style="{
      opacity: visible ? 1 : 0,
      transform: `translate3d(${pos.x - pos.w / 2}px, ${pos.y - pos.h / 2}px, 0)`,
      width: `${pos.w}px`,
      height: `${pos.h}px`,
      transition: locked
        ? 'transform 160ms cubic-bezier(0.22,1,0.36,1), width 180ms cubic-bezier(0.22,1,0.36,1), height 180ms cubic-bezier(0.22,1,0.36,1), opacity 200ms ease'
        : 'transform 60ms linear, width 180ms ease, height 180ms ease, opacity 200ms ease',
    }"
  >
    <!-- 4 tactical gold corner brackets -->
    <span class="absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-[#E0B252]"></span>
    <span class="absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-[#E0B252]"></span>
    <span class="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-[#E0B252]"></span>
    <span class="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-[#E0B252]"></span>
    <!-- Center dot when free-moving -->
    <span
      v-if="!locked"
      class="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E0B252]"
    ></span>
  </div>
</template>
