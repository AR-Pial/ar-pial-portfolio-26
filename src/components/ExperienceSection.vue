<script setup>
import AiOrbit from './ai/AiOrbit.vue'
import AiTerminal from './ai/AiTerminal.vue'
import RevealBlock from './RevealBlock.vue'
import SectionAi from './SectionAi.vue'

const experiences = [
  {
    company: 'Entrance Logic Systems',
    period: 'Sep 2022 — Present',
    role: 'Full Stack Developer',
    bullets: [
      'Django REST APIs for business software with RBAC and reporting modules',
      'MySQL schema design, migrations, and query optimization',
      'Vue.js admin panels integrated with authenticated API layers'
    ]
  },
  {
    company: 'Softtech Bangladesh',
    period: 'Jul 2024 — Dec 2025',
    role: 'Platform & Tech Specialist',
    bullets: [
      'Docker & CI pipelines for faster, stable production releases',
      'API troubleshooting and environment configuration on Linux VPS',
      'Internal platform tools with secure data handling'
    ]
  },
  {
    company: 'CoNexus AI',
    period: 'Apr 2026 — Present · Part-time',
    role: 'Full Stack Developer',
    ai: true,
    bullets: [
      'API endpoints for AI-powered product workflows',
      'Third-party service integrations and automation features',
      'Maintainable server-side logic for full-stack features'
    ]
  }
]
</script>

<template>
  <SectionAi id="experience" glow-side="right" variant="experience">
    <RevealBlock stagger>
      <header class="section-header">
        <p class="section-eyebrow">04 / Experience</p>
        <h2 class="section-title">Where I've built</h2>
        <p class="section-lead">Roles and companies behind the projects above.</p>
      </header>

      <div class="exp-ai-highlight">
        <AiTerminal
          :lines="[
            '> conexus.worker — inference pipeline online',
            '> hooks.register() — third-party AI connected',
            '> api/v1/generate — endpoint active',
            '> monitor.health — all systems nominal'
          ]"
        />
      </div>

      <div class="exp-list">
        <article
          v-for="job in experiences"
          :key="job.company"
          class="exp-item surface hover-glow"
          :class="{ 'exp-item-ai': job.ai }"
        >
          <AiOrbit v-if="job.ai" size="sm" />
          <div class="exp-header">
            <h3>
              <span v-if="job.ai" class="skill-ai-badge">AI</span>
              {{ job.company }}
            </h3>
            <span class="exp-period">{{ job.period }}</span>
          </div>
          <p class="exp-role">{{ job.role }}</p>
          <ul>
            <li v-for="b in job.bullets" :key="b">{{ b }}</li>
          </ul>
        </article>
      </div>
    </RevealBlock>
  </SectionAi>
</template>
