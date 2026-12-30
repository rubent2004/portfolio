import speakerPhoto from '../assets/photos/concapan-speaker.webp';
import speakerPhotoSmall from '../assets/photos/concapan-speaker-1200.webp';
import portraitPhoto from '../assets/photos/conference-portrait.webp';
import executivePhoto from '../assets/photos/foto-estudio.jpeg';
import sectionBgPhoto from '../assets/photos/seccion-bg.webp';

import argosDash1 from '../assets/projects/argos-dash-1.webp';
import argosDash2 from '../assets/projects/argos-dash-2.webp';
import argosDash3 from '../assets/projects/argos-dash-3.webp';
import argosLogin from '../assets/projects/argos-login.webp';
import aafaLive from '../assets/projects/aafa-live.webp';
import firstspotMap from '../assets/projects/firstspot-map.webp';
import genkoHero from '../assets/projects/genko-hero.webp';
import censoActualizado from '../assets/projects/censo-actualizado.webp';
import grafanaMonitoring from '../assets/projects/grafana-monitoring.webp';
import chatbotIa from '../assets/projects/chatbot-ia.webp';
import scaraRobot from '../assets/projects/scara-robot.webp';

import socStellar from '../assets/projects/soc-stellar.webp';
import socSophos from '../assets/projects/soc-sophos.webp';
import socElastic from '../assets/projects/soc-elastic.webp';
import socHunting from '../assets/projects/soc-lab-2.webp';

import googleGenai from '../assets/badges/google-genai.webp';
import googleLlm from '../assets/badges/google-llm.webp';
import googleResponsibleAi from '../assets/badges/google-responsible-ai.webp';
import googleVertexAi from '../assets/badges/google-vertex-ai.webp';
import googleAiPrinciples from '../assets/badges/google-ai-principles.webp';
import irsiCybersecurityGuardian from '../assets/badges/irsi-cybersecurity-guardian.webp';
import irsiCert from '../assets/badges/irsi-cert.webp';
import irsiCiberseguridad from '../assets/badges/irsi-ciberseguridad.webp';
import irsiRedes from '../assets/badges/irsi-redes.webp';
import irsiVirtualizacion from '../assets/badges/irsi-virtualizacion.webp';
import irsiWindowsServer from '../assets/badges/irsi-windows-server.webp';
import irsiLinux from '../assets/badges/irsi-linux.webp';
import irsiScripting from '../assets/badges/irsi-scripting.webp';
import irsiSeguridadInfo from '../assets/badges/irsi-seguridad-info.webp';
import irsiAdminProyectos from '../assets/badges/irsi-admin-proyectos.webp';
import irsiCloud from '../assets/badges/irsi-cloud.webp';

import certIrsiGuardian from '../assets/certs/cert-irsi-guardian.webp';
import certCllmse from '../assets/certs/cert-cllmse.webp';
import certClaudeCode from '../assets/certs/cert-claude-code.webp';
import certCapacitate from '../assets/certs/cert-capacitate.webp';
import certIso27001 from '../assets/certs/cert-iso27001.webp';
import certForenseCsi from '../assets/certs/cert-forense-csi.webp';
import certGoogleCloudFoundations from '../assets/certs/cert-google-cloud-foundations.webp';

export type Lang = 'es' | 'en';

export const PHOTOS = {
  // Served from /public so index.html can preload the LCP image
  hero: '/img/hero.webp',
  heroSmall: '/img/hero-1200.webp',
  heroXs: '/img/hero-800.webp',
  speaker: speakerPhoto,
  speakerSmall: speakerPhotoSmall,
  portrait: portraitPhoto,
  executive: executivePhoto,
  sectionBg: sectionBgPhoto,
};

export const LINKS = {
  email: 'rtorres.plus25@gmail.com',
  github: 'https://github.com/rubent2004',
  linkedin: 'https://www.linkedin.com/in/rubent2004',
  cv: {
    es: 'https://drive.google.com/file/d/1SjvBUmwe_JDKsAl0dqNEa3ki5umaY6jU/view?usp=sharing',
    en: 'https://drive.google.com/file/d/1Ppphk0VE3VoYL9IJfGaMTEHvt0ub1wQq/view?usp=sharing',
  },
  dossier: {
    es: 'https://drive.google.com/file/d/1Y1eqKkMgTRgxs7yIpxJ-PBU4opq2wlk9/view?usp=sharing',
    en: 'https://drive.google.com/file/d/1LxncmeIFhqyjX3gS0xP7HIF7hNK82ga-/view?usp=sharing',
  },
};

export interface ProjectTab {
  label: Record<Lang, string>;
  url: string;
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  tag: Record<Lang, string>;
  badge?: Record<Lang, string>;
  title: Record<Lang, string>;
  oneLiner: Record<Lang, string>;
  stack: string[];
  tabs: ProjectTab[];
  video?: string;
}

export const flagshipProjects: ProjectItem[] = [
  {
    id: 'argos',
    tag: { es: 'Ciberseguridad & IA', en: 'Cybersecurity & AI' },
    badge: { es: '4 Pantallas Reales', en: '4 Live Screens' },
    title: { es: 'ArGos — EASM & Pentest Autónomo', en: 'ArGos — EASM & Autonomous Pentesting' },
    oneLiner: {
      es: 'Plataforma en Go que audita superficies expuestas con 15 oráculos DAST, diagramas Sankey, cumplimiento OWASP/NIST y copiloto IA.',
      en: 'Go platform auditing attack surfaces with 15 DAST oracles, Sankey flow maps, OWASP/NIST compliance, and an AI copilot.',
    },
    stack: ['Go', 'PostgreSQL', 'pgvector', 'MCP RBAC', 'Nuclei'],
    tabs: [
      { label: { es: 'Resumen SOC', en: 'SOC Overview' }, url: 'argos.rubentorres.dev/soc', src: argosDash1, alt: 'Panel SOC de ArGos' },
      { label: { es: 'Flujo Sankey', en: 'Sankey Flow' }, url: 'argos.rubentorres.dev/surface', src: argosDash2, alt: 'Diagrama Sankey en ArGos' },
      { label: { es: 'OWASP / NIST', en: 'OWASP / NIST' }, url: 'argos.rubentorres.dev/compliance', src: argosDash3, alt: 'Cumplimiento OWASP y NIST en ArGos' },
      { label: { es: 'Acceso', en: 'Access' }, url: 'argos.rubentorres.dev/login', src: argosLogin, alt: 'Login seguro de ArGos' },
    ],
  },
  {
    id: 'firstspot',
    tag: { es: '1er Lugar · Rally Latam 2026', en: '1st Place · Latam Rally 2026' },
    badge: { es: 'Video Tour HD', en: 'HD Video Tour' },
    title: { es: 'FirstSpot — Mapas de Emergencia', en: 'FirstSpot — Emergency Response Maps' },
    oneLiner: {
      es: 'Plataforma geoespacial con PostGIS y Leaflet que prioriza zonas vulnerables en tiempo real para coordinación de emergencias.',
      en: 'Geospatial PostGIS + Leaflet platform prioritizing vulnerable areas in real time for emergency response.',
    },
    stack: ['FastAPI', 'PostGIS', 'Vue 3', 'Leaflet'],
    video: '/media/firstspot-demo.mp4',
    tabs: [
      { label: { es: 'Mapa de Calor', en: 'Heatmap' }, url: 'firstspot.rubentorres.dev/sonsonate', src: firstspotMap, alt: 'Mapa de calor geoespacial FirstSpot' },
    ],
  },
  {
    id: 'aafa',
    tag: { es: 'IEEE CONCAPAN XLIV 2026 · Autor Principal', en: 'IEEE CONCAPAN XLIV 2026 · First Author' },
    badge: { es: 'Demo en Video', en: 'Video Demo' },
    title: { es: 'AAFA — Privacidad Facial en Navegador', en: 'AAFA — In-Browser Facial Privacy' },
    oneLiner: {
      es: 'IA open source en TensorFlow.js que estima edad y difumina rostros de menores localmente sin subir video a servidores.',
      en: 'Open-source TensorFlow.js AI estimating age and blurring minors’ faces locally without uploading video.',
    },
    stack: ['Vue 3', 'TensorFlow.js', 'Edge AI', 'TypeScript'],
    video: '/media/aafa-demo.mp4',
    tabs: [
      { label: { es: 'Modo en Vivo', en: 'Live Mode' }, url: 'aafa.rubentorres.dev/live', src: aafaLive, alt: 'Interfaz en vivo de AAFA' },
    ],
  },
  {
    id: 'genko',
    tag: { es: 'Cursor Buildathon 2026', en: 'Cursor Buildathon 2026' },
    title: { es: 'Genko — MCP Gateway & UCP SDK', en: 'Genko — MCP Gateway & UCP SDK' },
    oneLiner: {
      es: 'Puente multi-tenant que conecta comercios UCP con agentes de IA mediante protocolo MCP y pagos exactos.',
      en: 'Multi-tenant gateway connecting UCP merchants with AI agents over MCP with exact minor-unit settlement.',
    },
    stack: ['MCP', 'UCP', 'Python SDK', 'TypeScript'],
    tabs: [
      { label: { es: 'Arquitectura', en: 'Architecture' }, url: 'genko.rubentorres.dev', src: genkoHero, alt: 'Plataforma Genko MCP Gateway' },
    ],
  },
];

export const moreProjects: ProjectItem[] = [
  {
    id: 'censo',
    tag: { es: 'Civic Tech · Datos Censurados', en: 'Civic Tech · Redacted Demo' },
    title: { es: 'Sistema de Censo Comunitario', en: 'Community Census System' },
    oneLiner: {
      es: 'Dashboard ejecutivo con pirámide poblacional, gestión de hogares y alertas automáticas de vencimiento de DUI.',
      en: 'Executive dashboard with population pyramid, household registry, and automated ID expiration alerts.',
    },
    stack: ['Full-Stack', 'PostgreSQL', 'Analytics'],
    tabs: [{ label: { es: 'Resumen', en: 'Overview' }, url: 'censo.local/resumen', src: censoActualizado, alt: 'Dashboard del Sistema de Censo Comunitario' }],
  },
  {
    id: 'grafana',
    tag: { es: 'IA Industrial · IIoT', en: 'Industrial AI · IIoT' },
    title: { es: 'Telemetría Industrial en Grafana', en: 'Industrial Telemetry in Grafana' },
    oneLiner: {
      es: 'Monitoreo en vivo de sensores de manufactura sobre MQTT/Modbus con detección de anomalías.',
      en: 'Live monitoring of manufacturing sensors over MQTT/Modbus with anomaly detection.',
    },
    stack: ['Grafana', 'Python', 'MQTT', 'Docker'],
    tabs: [{ label: { es: 'Grafana', en: 'Grafana' }, url: 'telemetry.industrial', src: grafanaMonitoring, alt: 'Tablero industrial en Grafana' }],
  },
  {
    id: 'chatbot',
    tag: { es: 'Agentes LLM · RAG', en: 'LLM Agents · RAG' },
    title: { es: 'Asistente Conversacional Industrial', en: 'Industrial Conversational Assistant' },
    oneLiner: {
      es: 'Chatbot conectado a pipelines RAG y n8n para consultar registros operativos en lenguaje natural.',
      en: 'Chatbot wired to RAG pipelines and n8n to query operational logs in natural language.',
    },
    stack: ['LangChain', 'FastAPI', 'n8n', 'pgvector'],
    tabs: [{ label: { es: 'Chat', en: 'Chat' }, url: 'assistant.industrial', src: chatbotIa, alt: 'Interfaz de chatbot industrial con IA' }],
  },
  {
    id: 'scara',
    tag: { es: 'Robótica · IEEE CONESCAPAN 2025', en: 'Robotics · IEEE CONESCAPAN 2025' },
    title: { es: 'Control para Robot SCARA', en: 'SCARA Robot Control System' },
    oneLiner: {
      es: 'Interfaz de cinemática y control de ejes para ensamblaje automatizado (Autor Principal IEEE).',
      en: 'Kinematics and axis-control UI for automated assembly (IEEE First Author).',
    },
    stack: ['Robotics', 'Python', 'Kinematics'],
    tabs: [{ label: { es: 'Control SCARA', en: 'SCARA Control' }, url: 'scara.ieee-2025', src: scaraRobot, alt: 'Sistema de control del robot SCARA' }],
  },
];

export const socLabs = [
  {
    id: 'stellar',
    tool: 'STELLAR CYBER · OPEN XDR',
    title: { es: 'Correlación XDR (Troj/Remcos)', en: 'XDR Alert Correlation (Troj/Remcos)' },
    desc: {
      es: 'Reglas de detección personalizadas y correlación de eventos mapeadas a MITRE ATT&CK.',
      en: 'Custom detection rules and event correlation mapped to MITRE ATT&CK.',
    },
    src: socStellar,
  },
  {
    id: 'sophos',
    tool: 'SOPHOS CENTRAL · EDR',
    title: { es: 'Contención Endpoint (Intercept X)', en: 'Endpoint Containment (Intercept X)' },
    desc: {
      es: 'Análisis de causa raíz y remediación verificada ante malware en laboratorio SOC.',
      en: 'Root-cause analysis and verified malware remediation in SOC lab.',
    },
    src: socSophos,
  },
  {
    id: 'elastic',
    tool: 'ELASTIC SECURITY · SYSMON',
    title: { es: 'Threat Hunting en Discover', en: 'Threat Hunting in Discover' },
    desc: {
      es: 'Rastreo de ataques simulados (Nmap, Hydra, PowerShell ofuscado) mediante telemetría Sysmon.',
      en: 'Hunting simulated attacks (Nmap, Hydra, obfuscated PowerShell) via Sysmon telemetry.',
    },
    src: socElastic,
  },
  {
    id: 'hunting',
    tool: 'SOC · TELEMETRÍA WINDOWS',
    title: { es: 'Correlación de Eventos & Persistencia (T1053)', en: 'Event Correlation & Persistence (T1053)' },
    desc: {
      es: 'Investigación de alertas de persistencia, validación de IOCs (VirusTotal, AbuseIPDB, Talos) y reporte ISO 27001.',
      en: 'Persistence alert investigation, IOC triage (VirusTotal, AbuseIPDB, Talos), and ISO 27001 reporting.',
    },
    src: socHunting,
  },
];

export interface TechItem {
  name: string;
  slug: string;
  desc: Record<Lang, string>;
}

export interface TechGroup {
  id: string;
  label: Record<Lang, string>;
  items: TechItem[];
}

export const techGroups: TechGroup[] = [
  {
    id: 'ai',
    label: { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
    items: [
      { name: 'Python', slug: 'python', desc: { es: 'Lenguaje base para construir IA, automatizaciones y análisis de datos.', en: 'Core language for AI, automation, and data pipelines.' } },
      { name: 'PyTorch', slug: 'pytorch', desc: { es: 'Entrena modelos de visión artificial para inspeccionar imágenes y detectar fallas.', en: 'Trains computer vision models to inspect imagery and catch defects.' } },
      { name: 'TensorFlow.js', slug: 'tensorflow', desc: { es: 'Corre IA directo en el navegador para proteger la privacidad sin subir archivos.', en: 'Runs AI directly in the browser to preserve privacy locally.' } },
      { name: 'LangChain', slug: 'langchain', desc: { es: 'Conecta modelos de lenguaje con documentos reales para crear asistentes precisos.', en: 'Connects LLMs with real documents for grounded assistants.' } },
      { name: 'Claude / Anthropic', slug: 'anthropic', desc: { es: 'IA agéntica usada para ingeniería asistida, servidores MCP y automatización compleja.', en: 'Agentic AI powering assisted engineering, MCP servers, and workflows.' } },
      { name: 'YOLO / OpenCV', slug: 'opencv', desc: { es: 'Reconoce objetos y personas en tiempo real desde cámaras industriales.', en: 'Detects objects and people in real time from video streams.' } },
      { name: 'Pandas', slug: 'pandas', desc: { es: 'Limpia y transforma miles de registros en tablas claras y series temporales.', en: 'Cleans and transforms datasets into clear insights and time series.' } },
      { name: 'Cursor / IA Agéntica', slug: 'cursor', desc: { es: 'Entornos asistidos por IA y Agent Skills para acelerar entregas con alta calidad.', en: 'AI-assisted engineering environments and Agent Skills for high-velocity delivery.' } },
    ],
  },
  {
    id: 'backend',
    label: { es: 'Backend & Web', en: 'Backend & Web' },
    items: [
      { name: 'FastAPI', slug: 'fastapi', desc: { es: 'Crea servicios web rápidos y seguros (JWT y MFA) que conectan apps, datos e IA.', en: 'Builds fast, secure APIs (JWT & MFA) connecting apps, data, and AI.' } },
      { name: 'Django', slug: 'django', desc: { es: 'Construye sistemas empresariales completos con usuarios, roles y paneles internos.', en: 'Builds full enterprise systems with auth, RBAC, and admin tools.' } },
      { name: 'Go', slug: 'go', desc: { es: 'Lenguaje veloz ideal para herramientas de ciberseguridad y alta concurrencia.', en: 'Fast language ideal for security engines and concurrency.' } },
      { name: 'PostgreSQL', slug: 'postgresql', desc: { es: 'Base de datos robusta con búsqueda semántica (pgvector) y mapas (PostGIS).', en: 'Reliable database with semantic search (pgvector) and PostGIS.' } },
      { name: 'Vue 3', slug: 'vuedotjs', desc: { es: 'Crea interfaces web modernas, mapas interactivos y paneles fluidos.', en: 'Powers modern interactive web apps, maps, and dashboards.' } },
      { name: 'TypeScript', slug: 'typescript', desc: { es: 'Previene errores antes de publicar, haciendo el software mucho más estable.', en: 'Catches bugs before release for rock-solid web apps.' } },
      { name: 'Astro', slug: 'astro', desc: { es: 'Genera sitios web ultraligeros y optimizados para SEO y velocidad instantánea.', en: 'Builds ultra-lightweight websites optimized for SEO and instant load.' } },
      { name: 'Tailwind CSS', slug: 'tailwindcss', desc: { es: 'Sistema de diseño utilitario para interfaces responsivas, limpias y consistentes.', en: 'Utility-first styling for clean, responsive, consistent interfaces.' } },
    ],
  },
  {
    id: 'cloud',
    label: { es: 'Nube, DevOps & IIoT', en: 'Cloud, DevOps & IIoT' },
    items: [
      { name: 'Google Cloud', slug: 'googlecloud', desc: { es: 'Infraestructura en la nube e IA generativa (Vertex AI) a escala global.', en: 'Cloud infrastructure and Vertex AI at global scale.' } },
      { name: 'Cloudflare', slug: 'cloudflare', desc: { es: 'Acelera sitios web, bloquea ataques y despliega aplicaciones en el edge.', en: 'Accelerates sites, blocks attacks, and deploys at the edge.' } },
      { name: 'Docker', slug: 'docker', desc: { es: 'Empaqueta sistemas para que funcionen igual en cualquier servidor del mundo.', en: 'Packages apps so they run identically on any server.' } },
      { name: 'Linux', slug: 'linux', desc: { es: 'Base profesional de servidores, contenedores y laboratorios SOC.', en: 'Professional OS for servers, containers, and SOC labs.' } },
      { name: 'GitHub Actions', slug: 'githubactions', desc: { es: 'Automatiza pruebas y despliegues CI/CD para publicar mejoras sin fallos manuales.', en: 'Automates CI/CD testing and deployments without manual errors.' } },
      { name: 'Grafana', slug: 'grafana', desc: { es: 'Tableros en vivo para monitorear sensores industriales y servidores.', en: 'Live dashboards for industrial sensors and servers.' } },
      { name: 'n8n', slug: 'n8n', desc: { es: 'Orquesta flujos automáticos conectando APIs, alertas y bases de datos.', en: 'Automates workflows connecting APIs, alerts, and databases.' } },
      { name: 'MQTT / Modbus', slug: 'mqtt', desc: { es: 'Protocolos industriales para comunicar sensores de planta y telemetría en tiempo real.', en: 'Industrial protocols connecting plant sensors and real-time telemetry.' } },
      { name: 'Bash / Scripting', slug: 'gnubash', desc: { es: 'Automatiza tareas de administración, respaldos y respuesta rápida en servidores Linux.', en: 'Automates sysadmin tasks, backups, and fast incident response on Linux.' } },
      { name: 'Git', slug: 'git', desc: { es: 'Control de versiones profesional para colaborar y auditar cada cambio del código.', en: 'Professional version control for collaborating and auditing every change.' } },
    ],
  },
  {
    id: 'security',
    label: { es: 'Ciberseguridad & SOC', en: 'Cybersecurity & SOC' },
    items: [
      { name: 'Elastic Security', slug: 'elastic', desc: { es: 'Rastrea eventos sospechosos y amenazas dentro de redes corporativas con Sysmon.', en: 'Hunts suspicious events and threats across networks with Sysmon.' } },
      { name: 'Wazuh SIEM', slug: 'wazuh', desc: { es: 'SIEM y XDR open source para detección de intrusiones, monitoreo de integridad y respuesta.', en: 'Open-source SIEM & XDR for intrusion detection, integrity monitoring, and response.' } },
      { name: 'Stellar Cyber (Open XDR)', slug: 'stellarcyber', desc: { es: 'Reglas de detección y automatización correlacionando telemetría con MITRE ATT&CK.', en: 'Detection rules and automation correlating telemetry with MITRE ATT&CK.' } },
      { name: 'Sophos Intercept X', slug: 'sophos', desc: { es: 'EDR para contención de malware, aislamiento de endpoints y prevención de ransomware.', en: 'EDR for malware containment, endpoint isolation, and ransomware prevention.' } },
      { name: 'Kali Linux', slug: 'kalilinux', desc: { es: 'Evalúa la resistencia de sistemas antes de que un atacante encuentre fallas.', en: 'Tests system resilience before attackers find flaws.' } },
      { name: 'Wireshark', slug: 'wireshark', desc: { es: 'Inspecciona paquetes de red al detalle para diagnosticar anomalías y tráfico malicioso.', en: 'Inspects network packets in depth to diagnose anomalies and malicious traffic.' } },
      { name: 'OWASP LLM Top 10', slug: 'owasp', desc: { es: 'Protege chatbots y agentes de IA contra prompt injection y fuga de datos.', en: 'Secures AI agents against prompt injection and data leaks.' } },
      { name: 'ISO/IEC 27001', slug: 'letsencrypt', desc: { es: 'Estándar internacional de gobernanza y controles para proteger información confidencial.', en: 'Global standard for governance and safeguarding confidential data.' } },
      { name: 'TryHackMe SOC', slug: 'tryhackme', desc: { es: 'Entrenamiento práctico en análisis de malware, threat hunting y operaciones SOC.', en: 'Hands-on training in malware analysis, threat hunting, and SOC operations.' } },
    ],
  },
];

export interface BadgeItem {
  title: string;
  issuer: string;
  category: 'Google Cloud' | 'IRSI';
  src: string;
  verifyUrl?: string;
}

export const badges: BadgeItem[] = [
  { title: 'Prompt Design in Vertex AI', issuer: 'Google Cloud · Skill Badge', category: 'Google Cloud', src: googleVertexAi },
  { title: 'Introduction to Generative AI', issuer: 'Google Cloud', category: 'Google Cloud', src: googleGenai },
  { title: 'Introduction to Large Language Models', issuer: 'Google Cloud', category: 'Google Cloud', src: googleLlm },
  { title: 'Introduction to Responsible AI', issuer: 'Google Cloud', category: 'Google Cloud', src: googleResponsibleAi },
  { title: 'Applying AI Principles with Google Cloud', issuer: 'Google Cloud', category: 'Google Cloud', src: googleAiPrinciples },
  { title: 'Cybersecurity Guardian (660 h)', issuer: 'IRSI & SISAP · Certificación', category: 'IRSI', src: irsiCybersecurityGuardian, verifyUrl: 'https://v.pok.tech/r/7d9a8afb-d46f-48ed-aff8-92fb79e462a8' },
  { title: 'Especialidad CERT', issuer: 'IRSI · Especialidad', category: 'IRSI', src: irsiCert, verifyUrl: 'https://v.pok.tech/r/4846267d-13d2-4fbe-871f-6303b53915be' },
  { title: 'Fundamentos de Ciberseguridad', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiCiberseguridad, verifyUrl: 'https://v.pok.tech/r/c6922560-9c70-4226-b8eb-aede156d6ce7' },
  { title: 'Seguridad de la Información', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiSeguridadInfo, verifyUrl: 'https://v.pok.tech/r/e70d7566-eee5-4e5b-8d97-6107e9cdc3fe' },
  { title: 'Virtualización', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiVirtualizacion, verifyUrl: 'https://v.pok.tech/r/abfee1c3-0e03-47a5-ace0-a1c793b0c5c7' },
  { title: 'Redes', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiRedes, verifyUrl: 'https://v.pok.tech/r/4f12609c-b13c-44df-9f01-c3224964dec4' },
  { title: 'Linux', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiLinux, verifyUrl: 'https://v.pok.tech/r/2e29a78b-37b6-43c4-8342-d85bd6f088c4' },
  { title: 'Windows Server', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiWindowsServer, verifyUrl: 'https://v.pok.tech/r/2e6d8497-59fa-409e-a3ca-468a07678acf' },
  { title: 'Scripting', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiScripting, verifyUrl: 'https://v.pok.tech/r/12b4eadc-9a42-406d-ae09-890b4936edf3' },
  { title: 'Fundamentos Cloud', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiCloud, verifyUrl: 'https://v.pok.tech/r/955c9c34-ec27-40fc-bc7e-9dc69e7fb439' },
  { title: 'Administración de Proyectos', issuer: 'IRSI · CERT', category: 'IRSI', src: irsiAdminProyectos, verifyUrl: 'https://v.pok.tech/r/a49605a8-e534-421a-a01f-67c540a2bda2' },
];

export const timeline = [
  {
    period: { es: 'Ago 2025 — Presente', en: 'Aug 2025 — Present' },
    role: { es: 'Ingeniero de Inteligencia Artificial', en: 'Artificial Intelligence Engineer' },
    org: 'SARA Robotics · San Salvador',
    note: { es: 'RAG (pgvector + RBAC), YOLO/PyTorch, FastAPI/Django, Docker y Grafana.', en: 'RAG (pgvector + RBAC), YOLO/PyTorch, FastAPI/Django, Docker & Grafana.' },
  },
  {
    period: { es: 'Feb 2026 — Nov 2026', en: 'Feb 2026 — Nov 2026' },
    role: { es: 'Certificación en Ciberseguridad (SOC / CERT)', en: 'Cybersecurity Certification (SOC / CERT)' },
    org: 'IRSI — Information Risk & Security Institute',
    note: { es: '660 h sincrónicas: Stellar Cyber XDR, Elastic + Sysmon, Sophos Intercept X e ISO 27001.', en: '660 synchronous hours: Stellar Cyber XDR, Elastic + Sysmon, Sophos Intercept X & ISO 27001.' },
  },
  {
    period: { es: '2025 — Presente', en: '2025 — Present' },
    role: { es: 'Instructor STEAM & Coautor IEEE', en: 'STEAM Instructor & IEEE Co-author' },
    org: 'STEAM Robotics Academy',
    note: { es: 'Formación técnica en robótica e IA aplicada (AIBOT, IEEE LAEDC 2025).', en: 'Technical instruction in robotics & AI (AIBOT, IEEE LAEDC 2025).' },
  },
];

export const publications = [
  { year: '2026', role: { es: 'Autor principal', en: 'First Author' }, venue: 'CONCAPAN XLIV', title: 'AAFA: Age-Aware Face Anonymization for Privacy-Preserving Video Processing' },
  { year: '2026', role: { es: 'Coautor', en: 'Co-author' }, venue: 'IEEE CONESCAPAN', title: 'Prompt Injection Attacks on LLM-Driven Educational Robots: Threat Modeling and Defense Framework' },
  { year: '2026', role: { es: 'Coautor', en: 'Co-author' }, venue: 'TEMSCON Latam', title: 'AI-Driven Decision Support System for Industrial Process Optimization' },
  { year: '2025', role: { es: 'Autor principal', en: 'First Author' }, venue: 'IEEE CONESCAPAN Honduras', title: 'Design and Construction of a SCARA Robot for Automated Assembly Applications' },
  { year: '2025', role: { es: 'Coautor', en: 'Co-author' }, venue: 'IEEE LAEDC Guadalajara', title: 'Personalizing STEAM Education with AI: The AIBOT Agent of STEAM Robotics Academy' },
  { year: '2025', role: { es: 'Coautor', en: 'Co-author' }, venue: 'CONCAPAN XLIII El Salvador', title: 'Real-Time IIoT Cloud-Based Monitoring and Analytics for Extrusion and Cooling Systems' },
];

export const verifiedCerts = [
  { name: { es: 'Certificación en Ciberseguridad — Cybersecurity Guardian (660 h)', en: 'Cybersecurity Certification — Cybersecurity Guardian (660 h)' }, issuer: 'IRSI & SISAP · 2026', url: 'https://v.pok.tech/r/7d9a8afb-d46f-48ed-aff8-92fb79e462a8', preview: certIrsiGuardian },
  { name: { es: 'Certified LLM Security Expert (CLLMSE)', en: 'Certified LLM Security Expert (CLLMSE)' }, issuer: 'Red Team Leaders · 2026', url: 'https://courses.redteamleaders.com/exam-completion/37149d47228604e0', preview: certCllmse },
  { name: { es: 'Claude Code in Action', en: 'Claude Code in Action' }, issuer: 'Anthropic · 2026', url: 'https://verify.skilljar.com/c/8ngd5po6ns2r', preview: certClaudeCode },
  { name: { es: 'Técnico en Seguridad Informática (65 h)', en: 'Information Security Technician (65 h)' }, issuer: 'Capacítate · 2025', url: 'https://capacitateparaelempleo.org/verifica/5ba2a11e-a6a2-456c-bea6-4f7896d5c94f/e8e9f3cb-5cea-4efc-9c6b-3edd8d290c24', preview: certCapacitate },
  { name: { es: 'Curso ISO 27001 (6 h)', en: 'ISO 27001 Course (6 h)' }, issuer: 'Hacker Mentor · Ago 2026', url: LINKS.dossier, preview: certIso27001 },
  { name: { es: 'Peritaje e Informática Forense — CSI (5 h)', en: 'Digital Forensics — CSI (5 h)' }, issuer: 'Hacker Mentor · Abr 2026', url: LINKS.dossier, preview: certForenseCsi },
  { name: { es: 'Google Cloud Computing Foundations (40 h)', en: 'Google Cloud Computing Foundations (40 h)' }, issuer: 'Google Cloud & JA · 2024', url: LINKS.dossier, preview: certGoogleCloudFoundations },
];
