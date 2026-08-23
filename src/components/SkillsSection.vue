<script setup>
import AiInsightCard from './ai/AiInsightCard.vue'
import AiPipeline from './ai/AiPipeline.vue'
import AiTerminal from './ai/AiTerminal.vue'
import RevealBlock from './RevealBlock.vue'
import SectionAi from './SectionAi.vue'

const pipelineSteps = [
  { label: 'App', sub: 'Vue / mobile' },
  { label: 'API', sub: 'Django · DRF' },
  { label: 'LLM', sub: 'provider' },
  { label: 'Output', sub: 'JSON stream' }
]

const areas = [
  {
    title: 'AI & automation',
    featured: true,
    items: [
      'LLM API integration for product features',
      'AI workflow backends & async job pipelines',
      'Third-party AI service hooks and webhooks'
    ]
  },
  {
    title: 'APIs & auth',
    items: ['Versioned REST, OpenAPI', 'JWT, RBAC, session flows', 'Webhooks & third-party sync']
  },
  {
    title: 'Databases',
    items: ['PostgreSQL & MySQL modeling', 'Migrations, indexing, reporting queries', 'Redis caching layers']
  },
  {
    title: 'Async & jobs',
    items: ['Celery workers & cron', 'Email/SMS notification pipelines', 'Heavy exports off the request path']
  },
  {
    title: 'Frontend',
    items: ['Vue.js & React SPAs', 'Admin dashboards consuming DRF/Laravel APIs', 'Bootstrap and custom CSS']
  },
  {
    title: 'DevOps',
    items: ['Docker Compose on VPS', 'Nginx, SSL, Linux hardening', 'AWS, DigitalOcean & CI/CD pipelines']
  },
  {
    title: 'Quality',
    items: ['Git flow & code review', 'Postman collections for APIs', 'Pytest / PHPUnit on critical paths']
  }
]

const aiTags = [
  'LLM APIs',
  'AI workflows',
  'Prompt pipelines',
  'RAG-ready APIs',
  'Automation',
  'Webhooks',
  'CoNexus AI'
]

const stackTags = [
  'Python',
  'Django',
  'DRF',
  'Laravel',
  'FastAPI',
  'PHP',
  'JavaScript',
  'Vue.js',
  'React',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'Docker',
  'AWS',
  'DigitalOcean',
  'Nginx',
  'CI/CD',
  'Celery',
  'Git',
  'Linux'
]
</script>

<template>
  <SectionAi id="skills" glow-side="right" variant="skills">
    <RevealBlock stagger>
      <header class="section-header wide">
        <p class="section-eyebrow">02 / Skills</p>
        <h2 class="section-title">What I work with day to day</h2>
        <p class="section-lead">
          Backend systems, APIs, and AI-powered product features — frameworks, data stores, and the tooling to ship
          production software.
        </p>
      </header>

      <div class="skills-ai-layout">
        <div class="skills-ai-panel ai-glow-border">
          <div class="skills-ai-panel-inner">
            <p class="skills-ai-eyebrow">
              <span class="ai-dot" aria-hidden="true"></span>
              AI integration · backend layer
            </p>
            <p class="skills-ai-desc">
              I wire LLM and automation services into Django, Laravel, and FastAPI apps — secure endpoints, job queues,
              and reliable handoffs between your product UI and AI providers.
            </p>
            <div class="tag-row">
              <span v-for="tag in aiTags" :key="tag" class="tag tag-ai tag-animated">{{ tag }}</span>
            </div>
            <AiPipeline label="Typical request flow" :steps="pipelineSteps" />
          </div>
        </div>
        <AiTerminal
          :lines="[
            '> provider.connect() — OpenAI-compatible',
            '> embed.store() — vector context ready',
            '> celery.task — async inference job',
            '> stream.chunk() — SSE to client'
          ]"
        />
      </div>

      <div class="skills-grid">
        <div
          v-for="area in areas"
          :key="area.title"
          class="skill-cell hover-glow"
          :class="{ 'skill-cell-featured': area.featured }"
        >
          <h3>
            <span v-if="area.featured" class="skill-ai-badge" aria-hidden="true">AI</span>
            {{ area.title }}
          </h3>
          <ul>
            <li v-for="item in area.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>

      <div class="skills-stack-bar">
        <h3>Full stack</h3>
        <div class="tag-row">
          <span v-for="tag in stackTags" :key="tag" class="tag tag-animated">{{ tag }}</span>
        </div>
      </div>
    </RevealBlock>
  </SectionAi>
</template>
