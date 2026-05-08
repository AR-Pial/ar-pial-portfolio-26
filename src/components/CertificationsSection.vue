<script setup>
import SectionHeading from './SectionHeading.vue'
import RevealBlock from './RevealBlock.vue'

const certifications = ['DBMS For Software Engineers (Ostad)', 'DevOps Beginner to Advanced (Ostad)']
</script>

<template>
  <section id="certifications" class="section-block section-light">
    <div class="container">
      <SectionHeading title="Certifications" subtitle="Continuous learning" />
      <RevealBlock>
        <div class="row g-4 justify-content-center">
          <div v-for="cert in certifications" :key="cert" class="col-md-8">
            <div class="card surface-card">
              <div class="card-body p-4 d-flex align-items-center gap-3">
                <i class="bi bi-patch-check-fill text-info fs-3"></i>
                <p class="mb-0 fw-medium">{{ cert }}</p>
              </div>
            </div>
          </div>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
