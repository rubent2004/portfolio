<script setup lang="ts">
import { computed } from 'vue';
import {
  siPython,
  siPytorch,
  siTensorflow,
  siLangchain,
  siAnthropic,
  siOpencv,
  siPandas,
  siCursor,
  siFastapi,
  siDjango,
  siGo,
  siPostgresql,
  siVuedotjs,
  siTypescript,
  siAstro,
  siTailwindcss,
  siGooglecloud,
  siCloudflare,
  siDocker,
  siLinux,
  siGithubactions,
  siGrafana,
  siN8n,
  siMqtt,
  siGnubash,
  siGit,
  siElastic,
  siKalilinux,
  siWireshark,
  siOwasp,
  siStellar,
  siTryhackme,
  siLetsencrypt,
} from 'simple-icons';

const CUSTOM_ICONS: Record<string, { path: string; hex: string }> = {
  // Wazuh SIEM shield monogram
  wazuh: {
    hex: '00A9E5',
    path: 'M12 1.5L3 5.2v6.1c0 5.4 3.8 10.2 9 11.2 5.2-1 9-5.8 9-11.2V5.2L12 1.5zm-4.9 6.6h2l1.2 5.1 1.3-4.3h1.6l1.3 4.3 1.2-5.1h2l-2.3 8.1h-1.8l-1.2-4.1-1.2 4.1H9.4L7.1 8.1z',
  },
  // Sophos Intercept X EDR shield
  sophos: {
    hex: '3B82F6',
    path: 'M12 1.8L3.5 5.3v6.2c0 5.1 3.6 9.8 8.5 10.7 4.9-.9 8.5-5.6 8.5-10.7V5.3L12 1.8zm3.7 7.6l-4.5 4.8-2.9-2.8 1.3-1.4 1.6 1.5 3.2-3.4 1.3 1.3z',
  },
};

const ICONS: Record<string, { path: string; hex: string }> = {
  python: siPython,
  pytorch: siPytorch,
  tensorflow: siTensorflow,
  langchain: siLangchain,
  anthropic: siAnthropic,
  opencv: siOpencv,
  pandas: siPandas,
  cursor: siCursor,
  fastapi: siFastapi,
  django: siDjango,
  go: siGo,
  postgresql: siPostgresql,
  vuedotjs: siVuedotjs,
  typescript: siTypescript,
  astro: siAstro,
  tailwindcss: siTailwindcss,
  googlecloud: siGooglecloud,
  cloudflare: siCloudflare,
  docker: siDocker,
  linux: siLinux,
  githubactions: siGithubactions,
  grafana: siGrafana,
  n8n: siN8n,
  mqtt: siMqtt,
  gnubash: siGnubash,
  git: siGit,
  elastic: siElastic,
  wazuh: CUSTOM_ICONS.wazuh,
  stellarcyber: { path: siStellar.path, hex: '38BDF8' },
  sophos: CUSTOM_ICONS.sophos,
  kalilinux: siKalilinux,
  wireshark: siWireshark,
  owasp: siOwasp,
  tryhackme: siTryhackme,
  letsencrypt: siLetsencrypt,
};

const props = defineProps<{
  slug: string;
}>();

const iconData = computed(() => {
  const icon = ICONS[props.slug];
  if (!icon) return null;
  const r = parseInt(icon.hex.slice(0, 2), 16);
  const g = parseInt(icon.hex.slice(2, 4), 16);
  const b = parseInt(icon.hex.slice(4, 6), 16);
  const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
  return {
    path: icon.path,
    color: luminance < 105 ? '#F5F5F7' : `#${icon.hex}`,
  };
});
</script>

<template>
  <svg
    v-if="iconData"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    :style="{ color: iconData.color }"
  >
    <path :d="iconData.path" />
  </svg>
</template>
