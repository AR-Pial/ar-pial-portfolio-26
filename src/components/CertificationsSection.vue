<script setup>
import AiInsightCard from './ai/AiInsightCard.vue'
import RevealBlock from './RevealBlock.vue'
import SectionAi from './SectionAi.vue'

const certs = [
  { title: 'DBMS For Software Engineers', org: 'Ostad' },
  { title: 'DevOps Beginner to Advanced', org: 'Ostad' }
]
</script>

<template>
  <SectionAi id="certifications" glow-side="left" compact variant="certs">
    <RevealBlock stagger>
      <header class="section-header">
        <p class="section-eyebrow">Learning</p>
        <h2 class="section-title section-title-sm">Certifications</h2>
      </header>

      <AiInsightCard
        class="certs-ai-card"
        compact
        eyebrow="Continuous learning"
        title="Foundations for AI-ready systems"
        description="Database design and DevOps training support the infrastructure side of LLM integrations — reliable data, deploys, and monitoring."
        :tags="['DBMS', 'DevOps', 'Production ops']"
      />

      <div class="certs-row">
        <div v-for="c in certs" :key="c.title" class="surface cert-item hover-glow">
          <strong>{{ c.title }}</strong>
          <span>{{ c.org }}</span>
        </div>
      </div>
    </RevealBlock>
  </SectionAi>
</template>
