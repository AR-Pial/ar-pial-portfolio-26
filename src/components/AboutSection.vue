<script setup>
import AiInsightCard from './ai/AiInsightCard.vue'
import AiPipeline from './ai/AiPipeline.vue'
import RevealBlock from './RevealBlock.vue'
import SectionAi from './SectionAi.vue'

const points = [
  {
    title: 'Backend-first',
    text: 'API contracts, data models, and auth before UI polish — foundations that hold up in production.'
  },
  {
    title: 'Full stack when needed',
    text: 'Django, Laravel, or FastAPI on the server; Vue on the client. One engineer, end-to-end delivery.'
  },
  {
    title: 'Shipped in the real world',
    text: 'Government portals, CRMs, media platforms, IoT — Docker on Linux VPS and AWS, not localhost demos.'
  }
]

const aiFlow = [
  { label: 'Product', sub: 'UI event' },
  { label: 'Backend', sub: 'your API' },
  { label: 'Model', sub: 'LLM call' },
  { label: 'User', sub: 'response' }
]
</script>

<template>
  <SectionAi id="about" glow-side="left" variant="about">
    <RevealBlock stagger>
      <header class="section-header">
        <p class="section-eyebrow">01 / About</p>
        <h2 class="section-title">Engineer focused on systems that last</h2>
        <p class="section-lead">
          Based in Bangladesh, building dependable backends for products that need to scale beyond a prototype.
        </p>
      </header>

      <AiInsightCard
        class="about-ai-strip"
        eyebrow="AI-ready backends"
        title="I connect products to intelligence — safely"
        description="Not just calling an API key from the frontend. I build the server layer that handles auth, rate limits, logging, queues, and structured responses so AI features stay maintainable in production."
        :tags="['LLM APIs', 'Async jobs', 'Secure proxies']"
        compact
      >
        <AiPipeline label="How features reach a model" :steps="aiFlow" />
      </AiInsightCard>

      <div class="about-layout">
        <div class="about-copy surface ai-subtle-card hover-glow">
          <p>
            I'm <strong>Md. Araphat Rahman Pial</strong> — three years in production software for government,
            media, CRM, and IoT clients. Most of my time goes into REST APIs, relational databases, permissions,
            and deployment pipelines.
          </p>
          <p>
            On the data side I work with PostgreSQL, MySQL, and Redis — modeling, migrations, and caching. On the
            ops side I ship with Docker on Linux VPS, Nginx, and AWS with CI/CD so systems stay reliable after
            launch.
          </p>
        </div>
        <div class="about-points">
          <article v-for="item in points" :key="item.title" class="about-point surface hover-glow">
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </div>
    </RevealBlock>
  </SectionAi>
</template>
