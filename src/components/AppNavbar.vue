<script setup>
defineProps({
  theme: {
    type: String,
    required: true
  }
})

defineEmits(['toggle-theme'])
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark fixed-top nav-glass" aria-label="Main navigation">
    <div class="container">
      <a class="navbar-brand fw-semibold" href="#home">Araphat Pial</a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="mainNav" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
          <li class="nav-item"><a class="nav-link" href="#home">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="#about">About</a></li>
          <li class="nav-item"><a class="nav-link" href="#projects">Projects</a></li>
          <li class="nav-item"><a class="nav-link" href="#skills">Skills</a></li>
          <li class="nav-item"><a class="nav-link" href="#experience">Experience</a></li>
          <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
          <li class="nav-item ms-lg-2">
            <button class="btn btn-sm btn-outline-light rounded-pill px-3 mt-2 mt-lg-0" @click="$emit('toggle-theme')">
              <i :class="theme === 'dark' ? 'bi bi-sun me-2' : 'bi bi-moon-stars me-2'"></i>
              {{ theme === 'dark' ? 'Light' : 'Dark' }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
