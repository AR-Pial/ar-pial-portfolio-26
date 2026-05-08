<script setup>
import { computed, ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import RevealBlock from './RevealBlock.vue'

const activeFilter = ref('All')

const projects = [
  {
    title: 'Project Management System (Ministry of Industries)',
    stack: 'Django, Bootstrap, MySQL',
    description: 'Government-grade project tracking and reporting platform with role-based access control.',
    link: '#',
    category: 'Django'
  },
  {
    title: 'Case Management System',
    stack: 'Laravel, Vue.js, MySQL',
    description: 'Workflow-based case monitoring and status management system for operational teams.',
    link: '#',
    category: 'Laravel'
  },
  {
    title: 'Roclo CRM (UK)',
    stack: 'Django, Vue.js, Docker',
    description: 'CRM suite for customer lifecycle, lead tracking, and internal reporting automation.',
    link: '#',
    category: 'Django'
  },
  {
    title: 'Defense Today News',
    stack: 'Django, Bootstrap, PostgreSQL',
    description: 'Modern news publishing platform with category management and SEO-optimized content pages.',
    link: '#',
    category: 'Content'
  },
  {
    title: 'People News BD',
    stack: 'Laravel, Vue.js, MySQL',
    description: 'Dynamic media portal with editorial workflows and responsive public-facing user experience.',
    link: '#',
    category: 'Content'
  },
  {
    title: 'IoT Garments Monitoring System',
    stack: 'FastAPI, Vue.js, Docker',
    description: 'Factory monitoring dashboard for real-time metrics, alerts, and device-driven reporting.',
    link: '#',
    category: 'IoT'
  }
]

const filters = ['All', ...new Set(projects.map((project) => project.category))]

const filteredProjects = computed(() =>
  activeFilter.value === 'All' ? projects : projects.filter((project) => project.category === activeFilter.value)
)
</script>

<template>
  <section id="projects" class="section-block section-dark">
    <div class="container">
      <SectionHeading title="Featured Projects" subtitle="Recent works" />
      <RevealBlock>
        <div class="d-flex flex-wrap justify-content-center gap-2 mb-4">
          <button
            v-for="filter in filters"
            :key="filter"
            class="btn btn-sm rounded-pill px-3"
            :class="activeFilter === filter ? 'btn-info' : 'btn-outline-secondary'"
            @click="activeFilter = filter"
          >
            {{ filter }}
          </button>
        </div>
        <div class="row g-4">
          <div v-for="project in filteredProjects" :key="project.title" class="col-md-6 col-xl-4">
            <article class="card project-card h-100">
              <div class="card-body p-4 d-flex flex-column">
                <span class="badge bg-info-subtle text-info-emphasis mb-3 align-self-start">{{ project.category }}</span>
                <h3 class="h5">{{ project.title }}</h3>
                <p class="small text-info fw-semibold mb-2">{{ project.stack }}</p>
                <p class="text-secondary mb-4">{{ project.description }}</p>
                <a :href="project.link" target="_blank" rel="noopener" class="btn btn-outline-info mt-auto rounded-pill">
                  Live Link <i class="bi bi-arrow-up-right ms-2"></i>
                </a>
              </div>
            </article>
          </div>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
