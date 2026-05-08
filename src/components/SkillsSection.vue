<script setup>
import SectionHeading from './SectionHeading.vue'
import RevealBlock from './RevealBlock.vue'

const skillGroups = [
  { title: 'Programming', icon: 'bi-code-slash', skills: ['Python', 'PHP', 'C++'] },
  { title: 'Backend', icon: 'bi-hdd-stack', skills: ['Django', 'FastAPI', 'Laravel'] },
  { title: 'Frontend', icon: 'bi-window', skills: ['Vue.js', 'React', 'Bootstrap', 'JavaScript'] },
  { title: 'DevOps', icon: 'bi-server', skills: ['Docker', 'AWS', 'Linux', 'VPS'] }
]
</script>

<template>
  <section id="skills" class="section-block section-dark">
    <div class="container">
      <SectionHeading title="Technical Skills" subtitle="What I build with" />
      <RevealBlock>
        <div class="row g-4">
          <div v-for="group in skillGroups" :key="group.title" class="col-md-6">
            <div class="card surface-card h-100">
              <div class="card-body p-4">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <i :class="`bi ${group.icon} text-info fs-4`"></i>
                  <h3 class="h5 mb-0">{{ group.title }}</h3>
                </div>
                <div class="d-flex flex-wrap gap-2">
                  <span v-for="skill in group.skills" :key="skill" class="badge skill-badge">{{ skill }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
