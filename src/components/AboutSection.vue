<script setup>
import SectionHeading from './SectionHeading.vue'
import RevealBlock from './RevealBlock.vue'

const highlights = [
  {
    icon: 'bi-database-gear',
    title: 'Backend Specialization',
    description: 'Experienced in Django-based systems, REST API design, and high-reliability backend services.'
  },
  {
    icon: 'bi-cloud-arrow-up',
    title: 'DevOps Delivery',
    description: 'Hands-on with Docker, AWS infrastructure, CI workflows, and Linux VPS deployments.'
  },
  {
    icon: 'bi-lightbulb',
    title: 'Problem Solving',
    description: 'Strong algorithmic mindset sharpened through continuous problem-solving on LeetCode.'
  }
]
</script>

<template>
  <section id="about" class="section-block section-light">
    <div class="container">
      <SectionHeading title="About Me" subtitle="Professional profile" />
      <RevealBlock>
        <div class="row g-4">
          <div class="col-lg-6">
            <div class="card surface-card h-100">
              <div class="card-body p-4 p-lg-5">
                <p class="mb-0 text-secondary">
                  I am a full stack software engineer focused on delivering robust web applications from database design
                  to polished user interfaces. I enjoy building systems that are practical, scalable, and easy to
                  maintain across the full development lifecycle.
                </p>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="row g-3">
              <div v-for="item in highlights" :key="item.title" class="col-12">
                <div class="card surface-card">
                  <div class="card-body p-4 d-flex gap-3">
                    <i :class="`bi ${item.icon} fs-3 text-info`"></i>
                    <div>
                      <h3 class="h6 mb-2">{{ item.title }}</h3>
                      <p class="mb-0 text-secondary">{{ item.description }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
