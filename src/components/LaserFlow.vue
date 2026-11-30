<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// Vue Bits LaserFlow inspired: volumetric gold laser energy stream with off-screen pause
const canvasRef = ref<HTMLCanvasElement | null>(null);
let rafId: number | null = null;
let observer: IntersectionObserver | null = null;
let isVisible = true;
let t = 0;

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    if (!canvas) return;
    canvas.width = canvas.offsetWidth || 1200;
    canvas.height = canvas.offsetHeight || 420;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function render() {
    if (!canvas || !ctx) return;
    const { width: w, height: h } = canvas;
    ctx.clearRect(0, 0, w, h);

    // Volumetric vertical gold laser beam + flowing horizontal wisps
    const beamX = w * 0.5 + Math.sin(t * 0.6) * (w * 0.06);
    const grad = ctx.createLinearGradient(beamX, 0, beamX, h);
    grad.addColorStop(0, 'rgba(224, 178, 82, 0)');
    grad.addColorStop(0.45, 'rgba(224, 178, 82, 0.24)');
    grad.addColorStop(0.75, 'rgba(242, 203, 120, 0.42)');
    grad.addColorStop(1, 'rgba(224, 178, 82, 0)');

    // Soft outer glow
    ctx.save();
    ctx.filter = 'blur(34px)';
    ctx.fillStyle = grad;
    ctx.fillRect(beamX - 90, 0, 180, h);
    ctx.restore();

    // Crisp laser core
    ctx.save();
    ctx.filter = 'blur(4px)';
    ctx.fillStyle = 'rgba(245, 224, 166, 0.42)';
    ctx.fillRect(beamX - 2, 0, 4, h);
    ctx.restore();

    // Flowing horizontal energy pool at bottom
    const poolGrad = ctx.createRadialGradient(beamX, h * 0.88, 12, beamX, h * 0.88, w * 0.42);
    poolGrad.addColorStop(0, 'rgba(224, 178, 82, 0.34)');
    poolGrad.addColorStop(0.5, 'rgba(224, 178, 82, 0.08)');
    poolGrad.addColorStop(1, 'rgba(224, 178, 82, 0)');
    ctx.fillStyle = poolGrad;
    ctx.fillRect(0, h * 0.45, w, h * 0.55);
  }

  render();
  if (reduced) return;

  // Pause canvas loop when off-screen (modern-web-guidance: efficient-background-processing)
  observer = new IntersectionObserver((entries) => {
    isVisible = entries[0]?.isIntersecting ?? true;
  });
  observer.observe(canvas);

  const loop = () => {
    if (isVisible) {
      t += 0.02;
      render();
    }
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  onUnmounted(() => {
    window.removeEventListener('resize', resize);
    observer?.disconnect();
    if (rafId) cancelAnimationFrame(rafId);
  });
});
</script>

<template>
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 h-full w-full"
  ></canvas>
</template>
