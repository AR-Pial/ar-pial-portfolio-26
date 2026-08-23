<script setup>
import AiPipeline from './ai/AiPipeline.vue'
import RevealBlock from './RevealBlock.vue'
import SectionAi from './SectionAi.vue'

const learningPath = [
  { label: 'CS theory', sub: 'algorithms' },
  { label: 'Systems', sub: 'backend' },
  { label: 'Applied', sub: 'AI APIs' }
]
</script>

<template>
  <SectionAi id="education" glow-side="right" compact variant="education">
    <RevealBlock stagger>
      <header class="section-header">
        <p class="section-eyebrow">Education</p>
        <h2 class="section-title section-title-sm">Academic background</h2>
      </header>

      <div class="edu-ai-path surface ai-subtle-card hover-glow" style="padding: 1.25rem; margin-bottom: 1rem">
        <AiPipeline label="Path into software & AI integration" :steps="learningPath" />
      </div>

      <div class="edu-grid">
        <div class="surface edu-card hover-glow">
          <h3>BSc Computer Science & Engineering</h3>
          <p class="school">United International University</p>
          <p>Software engineering, data structures, algorithms, and system design.</p>
        </div>
        <div class="surface edu-card hover-glow">
          <h3>HSC & SSC</h3>
          <p class="school">Science stream</p>
          <p>Mathematics-focused secondary education.</p>
        </div>
      </div>
    </RevealBlock>
  </SectionAi>
</template>
