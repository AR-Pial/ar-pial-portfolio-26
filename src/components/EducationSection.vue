<script setup>
import SectionHeading from './SectionHeading.vue'
import RevealBlock from './RevealBlock.vue'
</script>

<template>
  <section id="education" class="section-block section-dark">
    <div class="container">
      <SectionHeading title="Education" subtitle="Academic background" />
      <RevealBlock>
        <div class="row g-4">
          <div class="col-lg-7">
            <div class="card surface-card h-100">
              <div class="card-body p-4 p-lg-5">
                <h3 class="h4 mb-2">BSc in CSE</h3>
                <p class="text-info fw-semibold mb-2">United International University</p>
                <p class="mb-0 text-secondary">
                  Focused on software engineering, data structures, algorithmic thinking, and practical system design.
                </p>
              </div>
            </div>
          </div>
          <div class="col-lg-5">
            <div class="card surface-card h-100">
              <div class="card-body p-4 p-lg-5">
                <h3 class="h5 mb-3">HSC & SSC</h3>
                <p class="mb-0 text-secondary">
                  Completed higher secondary and secondary education with a strong foundation in science and mathematics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
