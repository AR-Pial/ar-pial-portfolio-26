<script setup>
import AppNavbar from '../components/AppNavbar.vue'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import SkillsSection from '../components/SkillsSection.vue'
import ExperienceSection from '../components/ExperienceSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import CertificationsSection from '../components/CertificationsSection.vue'
import EducationSection from '../components/EducationSection.vue'
import ContactSection from '../components/ContactSection.vue'
import AppFooter from '../components/AppFooter.vue'

defineProps({
  theme: {
    type: String,
    required: true
  }
})

defineEmits(['toggle-theme'])
</script>

<template>
  <div>
    <AppNavbar :theme="theme" @toggle-theme="$emit('toggle-theme')" />
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificationsSection />
      <EducationSection />
      <ContactSection />
    </main>
    <AppFooter />
  </div>
</template>
