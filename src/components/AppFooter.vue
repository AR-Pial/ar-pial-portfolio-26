<script setup>
const contacts = [
  { label: 'Email', value: 'arpialcodes@gmail.com', href: 'mailto:arpialcodes@gmail.com', icon: 'bi-envelope' },
  { label: 'Phone', value: '01758334834', href: 'tel:+8801758334834', icon: 'bi-telephone' },
  { label: 'GitHub', href: 'https://github.com/', icon: 'bi-github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'bi-linkedin' }
]
</script>

<template>
  <footer class="footer section-ai-footer">
    <div class="container footer-inner">
      <p>© {{ new Date().getFullYear() }} Md. Araphat Rahman Pial</p>

      <ul class="footer-contacts">
        <li v-for="c in contacts" :key="c.label">
          <a :href="c.href" target="_blank" rel="noopener">
            <i :class="['bi', c.icon]" aria-hidden="true"></i>
            <span v-if="c.value">{{ c.value }}</span>
            <span v-else>{{ c.label }}</span>
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>