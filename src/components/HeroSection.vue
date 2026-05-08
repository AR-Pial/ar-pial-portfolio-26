<script setup>
import RevealBlock from './RevealBlock.vue'
</script>

<template>
  <section id="home" class="hero-section d-flex align-items-center">
    <div class="container py-5">
      <RevealBlock>
        <div class="row align-items-center gy-4">
          <div class="col-lg-8">
            <span class="badge text-bg-info rounded-pill px-3 py-2 mb-3">Software Engineer</span>
            <h1 class="display-4 fw-bold text-white mb-3">Md. Araphat Rahman Pial</h1>
            <h2 class="h4 text-light-emphasis mb-3">Software Engineer | Full Stack Developer</h2>
            <p class="lead text-light mb-4">
              Software Engineer with 3+ years of experience in Django, Laravel, and Vue.js.
            </p>
            <div class="d-flex flex-wrap gap-3">
              <a href="#projects" class="btn btn-info btn-lg px-4 rounded-pill">View Projects</a>
              <a href="#" class="btn btn-outline-light btn-lg px-4 rounded-pill">
                <i class="bi bi-download me-2"></i>Download Resume
              </a>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="hero-card p-4">
              <p class="text-uppercase text-info fw-semibold small mb-2">Core Strength</p>
              <h3 class="h5 mb-3">Building scalable backend products</h3>
              <p class="mb-0 text-secondary">
                Production-ready APIs, maintainable architecture, and deployment-focused engineering.
              </p>
            </div>
          </div>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
