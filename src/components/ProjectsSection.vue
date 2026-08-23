<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AiInsightCard from './ai/AiInsightCard.vue'
import RevealBlock from './RevealBlock.vue'
import SectionAi from './SectionAi.vue'
import { projects, getFeaturedProject, getLandingProjects } from '../data/projects'

const activeFilter = ref('All')
const featured = computed(() => getFeaturedProject())
const landingProjects = computed(() => getLandingProjects())

const filters = ['All', ...new Set(projects.map((p) => p.category))]

const filteredProjects = computed(() => {
  if (activeFilter.value === 'All') {
    return projects.filter((p) => !p.featured)
  }
  return projects.filter((p) => p.category === activeFilter.value && !p.featured)
})

const showFeatured = computed(
  () => activeFilter.value === 'All' || featured.value.category === activeFilter.value
)
</script>

<template>
  <SectionAi id="projects" glow-side="left" variant="projects">
    <RevealBlock stagger>
      <header class="section-header wide">
        <p class="section-eyebrow">03 / Work</p>
        <h2 class="section-title">Projects shipped for clients</h2>
        <p class="section-lead">
          {{ projects.length }} products across government, media, CRM, and IoT — open any for stack, scope, and
          outcomes.
        </p>
      </header>

      <AiInsightCard
        class="projects-ai-note"
        eyebrow="Production delivery"
        title="APIs first — including AI-backed features"
        description="Case studies below cover ministry platforms, CRMs, and IoT. Where products need intelligence, I implement the backend bridge: auth, queues, provider calls, and clean responses to the client."
        :tags="['REST APIs', 'Django', 'Integrations']"
        compact
      />

      <div class="showcase-row">
        <RouterLink
          v-for="item in landingProjects"
          :key="item.slug"
          :to="`/projects/${item.slug}`"
          class="showcase-tile hover-glow"
        >
          <img :src="item.image" :alt="item.title" loading="lazy" />
          <div class="showcase-tile-body">
            <p class="showcase-tile-meta">{{ item.category }} · {{ item.year }}</p>
            <h4>{{ item.title }}</h4>
            <p>{{ item.client }}</p>
          </div>
        </RouterLink>
      </div>

      <div class="filter-row">
        <button
          v-for="f in filters"
          :key="f"
          type="button"
          class="filter-btn"
          :class="{ active: activeFilter === f }"
          @click="activeFilter = f"
        >
          {{ f }}
        </button>
      </div>

      <article v-if="showFeatured" class="surface project-featured hover-glow">
        <div class="project-featured-media">
          <img :src="featured.image" :alt="featured.title" loading="lazy" />
        </div>
        <div class="project-featured-body">
          <p class="project-meta-line">{{ featured.category }} · {{ featured.year }}</p>
          <h3>{{ featured.title }}</h3>
          <p class="project-client">{{ featured.client }}</p>
          <p class="project-desc">{{ featured.description }}</p>
          <ul class="project-bullets">
            <li v-for="h in featured.highlights" :key="h">{{ h }}</li>
          </ul>
          <div class="tag-row" style="margin-bottom: 1.25rem">
            <span v-for="t in featured.backend" :key="t" class="tag">{{ t }}</span>
            <span v-for="t in featured.frontend" :key="t" class="tag">{{ t }}</span>
          </div>
          <RouterLink :to="`/projects/${featured.slug}`" class="btn-link">
            Case study <i class="bi bi-arrow-right"></i>
          </RouterLink>
        </div>
      </article>

      <div class="project-grid" style="margin-top: 2.5rem">
        <article v-for="project in filteredProjects" :key="project.slug" class="surface project-card hover-glow">
          <RouterLink :to="`/projects/${project.slug}`" class="project-card-thumb">
            <img :src="project.image" :alt="project.title" loading="lazy" />
          </RouterLink>
          <div class="project-card-content">
            <p class="project-meta-line">{{ project.category }} · {{ project.year }}</p>
            <h3>
              <RouterLink :to="`/projects/${project.slug}`">{{ project.title }}</RouterLink>
            </h3>
            <p class="project-client">{{ project.client }}</p>
            <ul class="project-bullets">
              <li v-for="h in project.highlights.slice(0, 2)" :key="h">{{ h }}</li>
            </ul>
            <div class="tag-row" style="margin-bottom: 1rem">
              <span v-for="t in project.backend.slice(0, 3)" :key="t" class="tag">{{ t }}</span>
            </div>
            <RouterLink :to="`/projects/${project.slug}`" class="btn-link">
              Details <i class="bi bi-arrow-up-right"></i>
            </RouterLink>
          </div>
        </article>
      </div>
    </RevealBlock>
  </SectionAi>
</template>
