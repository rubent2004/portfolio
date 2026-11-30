import { onMounted, onUnmounted, ref, type Ref } from 'vue';

/**
 * Tracks which element of a list is crossing the middle band of the viewport.
 * Elements must carry a `data-spy-index` attribute with their list index.
 */
export function useScrollSpy(container: Ref<HTMLElement | null>, selector = '[data-spy-index]') {
  const activeIndex = ref(0);
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    if (!container.value) return;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number((entry.target as HTMLElement).dataset.spyIndex);
          if (!Number.isNaN(idx)) activeIndex.value = idx;
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    container.value.querySelectorAll(selector).forEach((el) => observer?.observe(el));
  });

  onUnmounted(() => observer?.disconnect());

  return activeIndex;
}
