<script setup>
import SectionHeading from './SectionHeading.vue'
import RevealBlock from './RevealBlock.vue'

const experiences = [
  {
    company: 'Entrance Logic Systems',
    period: 'Sep 2022 - Present',
    role: 'Full Stack Developer',
    description: 'Delivering end-to-end business software with scalable backend APIs and modern frontend interfaces.'
  },
  {
    company: 'Softtech Bangladesh',
    period: 'Jul 2024 - Dec 2025',
    role: 'Platform & Tech Specialist',
    description: 'Developed internal platforms and optimized deployment pipelines for faster and stable delivery.'
  },
  {
    company: 'CoNexus AI',
    period: 'Apr 2026 - Present (Part-time)',
    role: 'Full Stack Developer',
    description: 'Contributing to AI-powered product workflows, automation features, and service integrations.'
  }
]
</script>

<template>
  <section id="experience" class="section-block section-light">
    <div class="container">
      <SectionHeading title="Experience" subtitle="Career timeline" />
      <RevealBlock>
        <div class="timeline mx-auto">
          <article v-for="item in experiences" :key="item.company" class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="card surface-card">
              <div class="card-body p-4">
                <div class="d-flex flex-wrap justify-content-between align-items-center mb-2 gap-2">
                  <h3 class="h5 mb-0">{{ item.company }}</h3>
                  <span class="badge text-bg-secondary">{{ item.period }}</span>
                </div>
                <p class="fw-semibold text-info mb-2">{{ item.role }}</p>
                <p class="mb-0 text-secondary">{{ item.description }}</p>
              </div>
            </div>
          </article>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
