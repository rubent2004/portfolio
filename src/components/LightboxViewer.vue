<script setup lang="ts">
import { ref, watch } from 'vue';
import { X } from 'lucide-vue-next';

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  src: string;
  video?: string;
}

const props = defineProps<{
  payload: LightboxPayload | null;
}>();

const emit = defineEmits<{
  close: [];
}>();

const dialogRef = ref<HTMLDialogElement | null>(null);
const videoRef = ref<HTMLVideoElement | null>(null);

watch(
  () => props.payload,
  (val) => {
    const dialog = dialogRef.value;
    if (!dialog) return;
    if (val) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }
);

function handleClose() {
  videoRef.value?.pause();
  emit('close');
}

// Mandatory Safari fallback for <dialog closedby="any"> (modern-web-guidance: light-dismiss-a-dialog)
function handleBackdropClick(e: MouseEvent) {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const dialog = dialogRef.value;
  if (!dialog || e.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  const inside =
    rect.top <= e.clientY &&
    e.clientY <= rect.top + rect.height &&
    rect.left <= e.clientX &&
    e.clientX <= rect.left + rect.width;
  if (!inside) dialog.close();
}
</script>

<template>
  <dialog
    ref="dialogRef"
    class="lightbox-dialog"
    closedby="any"
    aria-labelledby="lightbox-title"
    @close="handleClose"
    @click="handleBackdropClick"
  >
    <div v-if="payload" class="flex flex-col max-h-[94svh]">
      <div class="flex items-center justify-between gap-4 border-b border-white/10 bg-[#12141A] px-6 py-4">
        <div>
          <h3 id="lightbox-title" class="font-serif text-xl sm:text-2xl font-semibold text-white">
            {{ payload.title }}
          </h3>
          <p v-if="payload.subtitle" class="mt-0.5 text-sm text-[#D4D6DC]">
            {{ payload.subtitle }}
          </p>
        </div>
        <form method="dialog">
          <button
            type="submit"
            aria-label="Cerrar vista completa"
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0A0B0E] text-white hover:border-[#E0B252] hover:text-[#E0B252] transition-colors cursor-pointer"
          >
            <X class="w-5 h-5" />
          </button>
        </form>
      </div>

      <div class="flex-1 overflow-auto bg-[#07080A] p-4 sm:p-6 flex items-center justify-center">
        <video
          v-if="payload.video"
          ref="videoRef"
          controls
          loading="lazy"
          preload="none"
          width="1280"
          height="720"
          :poster="payload.src"
          class="w-full max-h-[76svh] rounded-xl aspect-video bg-black"
        >
          <source :src="payload.video.replace(/\.mp4$/, '.webm')" type="video/webm" />
          <source :src="payload.video" type="video/mp4" />
        </video>
        <img
          v-else
          :src="payload.src"
          :alt="payload.title"
          class="max-h-[78svh] w-auto max-w-full rounded-lg object-contain"
        />
      </div>
    </div>
  </dialog>
</template>
