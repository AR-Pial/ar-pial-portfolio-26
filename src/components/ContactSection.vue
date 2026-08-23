<script setup>
import { computed, reactive, ref } from 'vue'
import AiTerminal from './ai/AiTerminal.vue'
import RevealBlock from './RevealBlock.vue'
import SectionAi from './SectionAi.vue'

const inquiryTypes = ['Full-time', 'Freelance', 'AI / LLM build', 'API / backend', 'Consulting', 'Other']

const form = reactive({
  name: '',
  email: '',
  company: '',
  subject: '',
  message: '',
  inquiry: 'Freelance'
})

const errors = reactive({})
const submitted = ref(false)
const sending = ref(false)

const contacts = [
  { label: 'Email', value: 'pial@example.com', href: 'mailto:pial@example.com' },
  { label: 'Phone', value: '+880 1XXX-XXXXXX', href: 'tel:+8801000000000' },
  { label: 'Location', value: 'Dhaka, Bangladesh', href: null }
]

const socials = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://linkedin.com/' }
]

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const validate = () => {
  errors.name = form.name.trim() ? '' : 'Name required'
  errors.email = !form.email.trim()
    ? 'Email required'
    : !isValidEmail(form.email)
      ? 'Invalid email'
      : ''
  errors.subject = form.subject.trim() ? '' : 'Subject required'
  errors.message = form.message.trim().length < 20 ? 'At least 20 characters' : ''
  return !Object.values(errors).some(Boolean)
}

const mailtoLink = computed(() => {
  const body = [
    `Type: ${form.inquiry}`,
    form.company ? `Company: ${form.company}` : '',
    '',
    form.message
  ]
    .filter(Boolean)
    .join('\n')
  const params = new URLSearchParams({
    subject: `[Portfolio] ${form.subject}`,
    body
  })
  return `mailto:pial@example.com?${params.toString()}`
})

const selectInquiry = (type) => {
  form.inquiry = type
}

const handleSubmit = async () => {
  submitted.value = false
  if (!validate()) return

  sending.value = true
  await new Promise((r) => setTimeout(r, 500))
  window.location.href = mailtoLink.value
  submitted.value = true
  sending.value = false
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.company = ''
  form.subject = ''
  form.message = ''
  form.inquiry = 'Freelance'
  submitted.value = false
  Object.keys(errors).forEach((k) => (errors[k] = ''))
}
</script>

<template>
  <SectionAi id="contact" glow-side="left" variant="contact">
    <RevealBlock stagger>
      <header class="section-header wide">
        <p class="section-eyebrow">05 / Contact</p>
        <h2 class="section-title">Tell me about the work</h2>
        <p class="section-lead">
          Role, freelance build, or API problem — share stack and timeline. I reply within a couple of days.
        </p>
      </header>

      <AiTerminal
        class="contact-ai-status"
        :lines="[
          '> inbox.status — open for new projects',
          '> specialty — Django · Laravel · AI APIs',
          '> response.time — 24–48 hours',
          '> send.message — form below'
        ]"
      />

      <div class="contact-layout">
          <aside class="contact-aside contact-info-panel ai-glow-border hover-glow">
            <div class="contact-info-panel-head">
              <h3>Direct channels</h3>
              <p>Email works best for detail. Phone for quick alignment.</p>
            </div>

            <div class="contact-info-panel-body">
            <div class="contact-links">
              <a
                v-for="c in contacts"
                :key="c.label"
                :href="c.href || undefined"
                class="contact-link"
                :class="{ 'pe-none': !c.href }"
              >
                <span class="contact-link-label">{{ c.label }}</span>
                <span class="contact-link-value">{{ c.value }}</span>
              </a>
            </div>

            <div class="social-links">
              <a v-for="s in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
            </div>
            </div>
          </aside>

          <div class="contact-form-panel contact-form-glow">
            <div class="contact-form-panel-head">
              <h3>Message</h3>
              <p>Required fields marked. Submit opens your mail client.</p>
            </div>

            <div v-if="submitted" class="form-success" role="status">
              Mail client should open with your message. If not, use the email link on the left.
            </div>

            <form class="contact-form" novalidate @submit.prevent="handleSubmit">
              <div class="form-group" role="group" aria-labelledby="inquiry-label">
                <span id="inquiry-label" class="form-group-label">Inquiry type</span>
                <div class="inquiry-row">
                  <button
                    v-for="type in inquiryTypes"
                    :key="type"
                    type="button"
                  class="inquiry-opt"
                  :class="{
                    selected: form.inquiry === type,
                    'inquiry-ai': type.includes('AI')
                  }"
                    @click="selectInquiry(type)"
                  >
                    {{ type }}
                  </button>
                </div>
              </div>

              <div class="form-grid">
                <div class="form-field" :class="{ 'has-error': errors.name }">
                  <label for="contact-name">Name</label>
                  <input id="contact-name" v-model="form.name" type="text" autocomplete="name" placeholder="Your name" />
                  <p v-if="errors.name" class="form-error">{{ errors.name }}</p>
                </div>

                <div class="form-field" :class="{ 'has-error': errors.email }">
                  <label for="contact-email">Email</label>
                  <input
                    id="contact-email"
                    v-model="form.email"
                    type="email"
                    autocomplete="email"
                    placeholder="you@company.com"
                  />
                  <p v-if="errors.email" class="form-error">{{ errors.email }}</p>
                </div>

                <div class="form-field">
                  <label for="contact-company">Company (optional)</label>
                  <input id="contact-company" v-model="form.company" type="text" placeholder="Company name" />
                </div>

                <div class="form-field" :class="{ 'has-error': errors.subject }">
                  <label for="contact-subject">Subject</label>
                  <input id="contact-subject" v-model="form.subject" type="text" placeholder="Project or role title" />
                  <p v-if="errors.subject" class="form-error">{{ errors.subject }}</p>
                </div>

                <div class="form-field span-full" :class="{ 'has-error': errors.message }">
                  <label for="contact-message">Details</label>
                  <textarea
                    id="contact-message"
                    v-model="form.message"
                    rows="5"
                    placeholder="Goals, stack, timeline, budget range…"
                  />
                  <p v-if="errors.message" class="form-error">{{ errors.message }}</p>
                </div>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-primary" :disabled="sending">
                  {{ sending ? 'Opening…' : 'Send via email' }}
                </button>
                <button type="button" class="btn-secondary" @click="resetForm">Reset</button>
                <p class="form-note">Replace placeholder email in ContactSection.vue with your real address.</p>
              </div>
            </form>
          </div>
        </div>
    </RevealBlock>
  </SectionAi>
</template>
