<script setup>
import SectionHeading from './SectionHeading.vue'
import RevealBlock from './RevealBlock.vue'

const contacts = [
  { icon: 'bi-envelope', label: 'Email', value: 'pial@example.com', href: 'mailto:pial@example.com' },
  { icon: 'bi-telephone', label: 'Phone', value: '+880 1XXX-XXXXXX', href: 'tel:+8801000000000' },
  { icon: 'bi-github', label: 'GitHub', value: 'github.com/pial-dev', href: 'https://github.com/' },
  { icon: 'bi-linkedin', label: 'LinkedIn', value: 'linkedin.com/in/pial', href: 'https://linkedin.com/' }
]
</script>

<template>
  <section id="contact" class="section-block section-light">
    <div class="container">
      <SectionHeading title="Contact" subtitle="Let's build something great" />
      <RevealBlock>
        <div class="row g-4">
          <div class="col-lg-5">
            <div class="card surface-card h-100">
              <div class="card-body p-4">
                <h3 class="h5 mb-4">Reach me directly</h3>
                <ul class="list-unstyled d-flex flex-column gap-3 mb-0">
                  <li v-for="item in contacts" :key="item.label">
                    <a class="contact-link" :href="item.href" target="_blank" rel="noopener">
                      <i :class="`bi ${item.icon} text-info`"></i>
                      <span>{{ item.value }}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="col-lg-7">
            <form class="card surface-card" aria-label="Contact form">
              <div class="card-body p-4">
                <div class="row g-3">
                  <div class="col-md-6">
                    <label for="name" class="form-label">Name</label>
                    <input id="name" type="text" class="form-control" placeholder="Your name" />
                  </div>
                  <div class="col-md-6">
                    <label for="email" class="form-label">Email</label>
                    <input id="email" type="email" class="form-control" placeholder="you@example.com" />
                  </div>
                  <div class="col-12">
                    <label for="subject" class="form-label">Subject</label>
                    <input id="subject" type="text" class="form-control" placeholder="Project inquiry" />
                  </div>
                  <div class="col-12">
                    <label for="message" class="form-label">Message</label>
                    <textarea id="message" rows="5" class="form-control" placeholder="Tell me about your project"></textarea>
                  </div>
                </div>
                <button type="button" class="btn btn-info rounded-pill px-4 mt-4">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </RevealBlock>
    </div>
  </section>
</template>
