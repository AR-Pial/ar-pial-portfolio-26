<script setup>
import AmbientCanvas from './AmbientCanvas.vue'
import HeroMetric from './HeroMetric.vue'
import RotatingText from './RotatingText.vue'

const focusAreas = [
  'REST APIs',
  'Python backends',
  'PHP systems',
  'JavaScript frontends',
  'Project management',
  'DevOps',
  'Server deploy & maintain',
  'AI integrations',
  'Full stack delivery'
]
</script>

<template>
  <section id="home" class="hero">
    <div class="hero-ambient" aria-hidden="true">
      <AmbientCanvas :density="100" :link-distance="155" :line-alpha="0.3" />
      <div class="hero-orb hero-orb-1"></div>
      <div class="hero-orb hero-orb-2"></div>
    </div>

    <div class="container hero-content">
      <div class="hero-layout">
        <div class="hero-main">
          <p class="hero-role">
            <span class="status-pulse" aria-hidden="true"></span>
            Software Engineer ·
            <RotatingText :items="focusAreas" />
          </p>
          <h1 class="hero-title">
            <span class="line">Araphat</span>
            <span class="line dim">Rahman Pial</span>
          </h1>
          <p class="hero-intro">
            I turn messy product ideas into clean, scalable backends — APIs, databases, auth, and deploys —
            and wire them to Vue frontends when the job calls for full stack. AI integrations are my edge.
          </p>
          <div class="hero-actions">
            <a href="#projects" class="btn-primary">Selected work</a>
            <a href="#contact" class="btn-secondary">Get in touch</a>
          </div>
          <div class="hero-metrics">
            <HeroMetric :value="4" suffix="+" label="Years" />
            <HeroMetric :value="30" suffix="+" label="Projects" />
            <HeroMetric :value="15" suffix="+" label="Companies / Clients" />
          </div>
        </div>

        <aside class="surface hero-panel hero-code-panel ai-glow-border">
          <div class="hero-code-shine" aria-hidden="true"></div>
          <p class="hero-panel-label">
            <span class="terminal-prompt">&gt;</span> engineer.py<span class="cursor-blink">_</span>
          </p>
          <pre class="hero-code" aria-label="Code sample"><code><span class="code-kw">class</span> <span class="code-class">Engineer</span>:
  <span class="code-name">name</span> = <span class="code-str">"AR Pial"</span>
  <span class="code-name">focus</span> = [
    <span class="code-str">"Python"</span>,
    <span class="code-str">"PHP"</span>,
    <span class="code-str">"JavaScript"</span>,
    <span class="code-str">"DevOps"</span>,
    <span class="code-str">"server deploy"</span>,
  ]
  <span class="code-name">stacks</span> = [
    <span class="code-str">"Django"</span>,
    <span class="code-str">"Laravel"</span>,
    <span class="code-str">"FastAPI"</span>,
    <span class="code-str">"Vue.js"</span>,
    <span class="code-str">"React"</span>,
  ]
  <span class="code-name">ai</span> = [<span class="code-str">"LLM APIs"</span>, <span class="code-str">"automation"</span>]

  <span class="code-kw">def</span> <span class="code-fn">build</span>(<span class="code-param">product</span>):
      <span class="code-kw">return</span> <span class="code-fn">scalable_backend</span>(product)<span class="hero-code-caret" aria-hidden="true"></span></code></pre>
        </aside>
      </div>
    </div>
  </section>
</template>
