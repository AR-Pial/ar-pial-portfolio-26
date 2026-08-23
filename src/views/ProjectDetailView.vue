<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import AppNavbar from '../components/AppNavbar.vue'
import AppFooter from '../components/AppFooter.vue'
import { getProjectBySlug, getRelatedProjects } from '../data/projects'

defineProps({
  theme: { type: String, required: true }
})

defineEmits(['toggle-theme'])

const route = useRoute()
const router = useRouter()

const project = computed(() => getProjectBySlug(route.params.slug))

const related = computed(() => (project.value ? getRelatedProjects(project.value.slug) : []))

const selectedImage = ref('')

const galleryImages = computed(() => project.value?.gallery || [project.value?.image].filter(Boolean))

watch(
  project,
  (p) => {
    if (p) selectedImage.value = p.gallery?.[0] || p.image
  },
  { immediate: true }
)

const goBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/#projects')
  }
}
</script>

<template>
  <div v-if="project">
    <AppNavbar :theme="theme" @toggle-theme="$emit('toggle-theme')" />

    <main class="project-detail-page">
      <div class="container">
        <button type="button" class="back-link" @click="goBack">← Projects</button>

        <header class="project-detail-hero">
          <div class="project-detail-hero-media">
            <img :src="project.image" :alt="`${project.title} preview`" class="project-detail-cover" />
          </div>
          <div class="project-detail-hero-content">
            <p class="project-meta-line">{{ project.category }} · {{ project.year }}</p>
            <h1>{{ project.title }}</h1>
            <p class="project-detail-client">{{ project.client }}</p>
            <p class="project-detail-overview">{{ project.overview }}</p>
            <div class="project-detail-meta-row">
              <div>
                <span class="meta-label">Role</span>
                <strong>{{ project.role }}</strong>
              </div>
              <div>
                <span class="meta-label">Duration</span>
                <strong>{{ project.duration }}</strong>
              </div>
            </div>
            <div class="tag-row" style="margin: 1rem 0">
              <span v-for="t in project.backend" :key="`b-${t}`" class="tag">{{ t }}</span>
              <span v-for="t in project.frontend" :key="`f-${t}`" class="tag">{{ t }}</span>
            </div>
            <div class="project-detail-actions">
              <a v-if="project.liveUrl" :href="project.liveUrl" class="btn-primary" target="_blank" rel="noopener">
                Live site ↗
              </a>
              <a v-if="project.githubUrl" :href="project.githubUrl" class="btn-secondary" target="_blank" rel="noopener">
                Source
              </a>
              <RouterLink to="/#contact" class="btn-secondary">Discuss</RouterLink>
            </div>
          </div>
        </header>

        <section v-if="galleryImages.length > 1" class="project-gallery-section">
          <h2 class="detail-section-title">Screenshots</h2>
          <div class="project-gallery-main">
            <img :src="selectedImage" :alt="project.title" />
          </div>
          <div class="project-gallery-thumbs">
            <button
              v-for="(img, i) in galleryImages"
              :key="img"
              type="button"
              class="gallery-thumb"
              :class="{ active: selectedImage === img }"
              @click="selectedImage = img"
            >
              <img :src="img" :alt="`${project.title} screenshot ${i + 1}`" />
            </button>
          </div>
        </section>

        <div class="project-detail-grid">
          <section class="project-detail-block">
            <h2 class="detail-section-title">Highlights</h2>
            <ul class="project-bullets">
              <li v-for="h in project.highlights" :key="h">{{ h }}</li>
            </ul>
          </section>

          <section class="project-detail-block">
            <h2 class="detail-section-title">Outcomes</h2>
            <ul class="detail-list">
              <li v-for="o in project.outcomes" :key="o">{{ o }}</li>
            </ul>
          </section>

          <section class="project-detail-block full">
            <h2 class="detail-section-title">Challenges</h2>
            <ul class="detail-list">
              <li v-for="c in project.challenges" :key="c">{{ c }}</li>
            </ul>
          </section>

          <section class="project-detail-block full">
            <h2 class="detail-section-title">Solutions</h2>
            <ul class="detail-list">
              <li v-for="s in project.solutions" :key="s">{{ s }}</li>
            </ul>
          </section>
        </div>

        <section v-if="related.length" class="related-projects">
          <h2 class="detail-section-title">Related</h2>
          <div class="related-grid">
            <RouterLink v-for="item in related" :key="item.slug" :to="`/projects/${item.slug}`" class="related-card">
              <img :src="item.image" :alt="item.title" />
              <div class="related-card-body">
                <p class="project-meta-line">{{ item.category }}</p>
                <h3>{{ item.title }}</h3>
                <p>{{ item.client }}</p>
              </div>
            </RouterLink>
          </div>
        </section>
      </div>
    </main>

    <AppFooter />
  </div>

  <div v-else class="project-not-found">
    <AppNavbar :theme="theme" @toggle-theme="$emit('toggle-theme')" />
    <div class="container text-center py-5">
      <h1>Project not found</h1>
      <p style="color: var(--text-secondary); margin-bottom: 1.5rem">This case study doesn't exist or was moved.</p>
      <RouterLink to="/#projects" class="btn-primary">All projects</RouterLink>
    </div>
    <AppFooter />
  </div>
</template>
