<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface ArchitectureNode {
  title: string
  icon: string
  layer: string
  description: string
  status: string
}

const architectureNodes: ArchitectureNode[] = [
  {
    title: 'Client Layer',
    icon: '💻',
    layer: 'Vue 3 + TypeScript',
    description: 'Single-page app with Vue Router, reactive state, and semantic styling.',
    status: 'Client Active',
  },
  {
    title: 'API Gateway',
    icon: '⚡',
    layer: 'REST & Service Endpoints',
    description: 'Contract-first API interfaces connecting UI events to backend workers.',
    status: 'GCP Cloud Run',
  },
  {
    title: 'Backend Core',
    icon: '⚙️',
    layer: 'Java (Micronaut)',
    description: 'Lightweight microservices handling domain rules and workflows.',
    status: 'Backend Service',
  },
  {
    title: 'Data & Events',
    icon: '🗄️',
    layer: 'PostgreSQL, Pub/Sub',
    description: 'Production schemas, analytical queries, and asynchronous messaging.',
    status: 'Cloud SQL & Pub/Sub',
  },
]
</script>

<template>
  <div class="home-view">
    <!-- Hero Section -->
    <header class="hero">
      <div class="badge-pill">
        <span class="pulse-dot"></span>
        <span>Intentionally Over-Engineered</span>
      </div>

      <h1 class="hero-title">Dan McCarthy</h1>
      <p class="hero-role">Backend-Leaning Full-Stack Software Engineer</p>

      <p class="hero-tagline">
        Most developer portfolios are static single-page sites. But as a backend engineer, a static
        page doesn't showcase what I actually build day-to-day.
      </p>

      <p class="hero-description">
        This portfolio is designed as an active full-stack playground: a
        <strong>Vue 3</strong> frontend powered by a dedicated <strong>Micronaut</strong> backend
        service, real <strong>PostgreSQL</strong> databases, and <strong>Google Cloud</strong> event
        pipelines.
      </p>

      <div class="cta-actions">
        <RouterLink to="/about" class="btn btn-secondary"> Explore Skills & Stack </RouterLink>
        <RouterLink to="/experience" class="btn btn-primary">
          View Experience <span class="arrow">→</span>
        </RouterLink>
      </div>
    </header>

    <!-- Architecture Blueprint Section -->
    <section class="blueprint-section">
      <div class="section-title-wrap">
        <h2 class="subheading">Live System Blueprint</h2>
        <span class="subheading-hint">How this portfolio architecture is wired</span>
      </div>

      <div class="blueprint-grid">
        <div v-for="(node, idx) in architectureNodes" :key="idx" class="blueprint-card">
          <div class="card-header">
            <span class="node-icon">{{ node.icon }}</span>
            <span class="status-badge">{{ node.status }}</span>
          </div>

          <h3 class="node-title">{{ node.title }}</h3>
          <p class="node-layer">{{ node.layer }}</p>
          <p class="node-desc">{{ node.description }}</p>
        </div>
      </div>
    </section>

    <!-- Why Over-Engineered Section -->
    <section class="rationale-section">
      <h2 class="subheading">Why build it this way?</h2>

      <div class="rationale-grid">
        <div class="rationale-card">
          <div class="rationale-icon">🔌</div>
          <h3>Real APIs, Real Latency</h3>
          <p>
            Instead of hardcoding static JSON strings in components, pages fetch live data through
            real microservice endpoints with authentic database persistence.
          </p>
        </div>

        <div class="rationale-card">
          <div class="rationale-icon">🛡️</div>
          <h3>True Backend Isolation</h3>
          <p>
            Clean architectural separation between UI, business domain rules, and data layers—just
            like the enterprise software I develop on the job.
          </p>
        </div>

        <div class="rationale-card">
          <div class="rationale-icon">🚀</div>
          <h3>Modern Cloud Native</h3>
          <p>
            Containerized services orchestrated with Docker, deployed on Google Cloud Run, and
            monitored with automated CI/CD pipelines.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-view {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1rem 5rem;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

/* Hero Section */
.hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid var(--color-border);
}

.badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 500;
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid hsla(160, 100%, 37%, 0.4);
  color: hsla(160, 100%, 37%, 1);
  margin-bottom: 0.5rem;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: hsla(160, 100%, 37%, 1);
  box-shadow: 0 0 0 2px hsla(160, 100%, 37%, 0.25);
}

.hero-title {
  font-size: 2.8rem;
  font-weight: 800;
  color: var(--color-heading);
  letter-spacing: -0.03em;
  line-height: 1.15;
  margin: 0;
}

.hero-role {
  font-size: 1.25rem;
  font-weight: 600;
  color: hsla(160, 100%, 37%, 1);
  margin: 0 0 0.5rem;
}

.hero-tagline {
  font-size: 1.15rem;
  line-height: 1.6;
  color: var(--color-heading);
  font-weight: 500;
  max-width: 780px;
  margin: 0;
}

.hero-description {
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--color-text);
  opacity: 0.88;
  max-width: 780px;
  margin: 0;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.4rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  text-decoration: none;
}

.btn-primary {
  background: hsla(160, 100%, 37%, 1);
  color: #fff;
  border: 1px solid hsla(160, 100%, 37%, 1);
}

.btn-primary:hover {
  background: hsla(160, 100%, 32%, 1);
  transform: translateY(-1px);
}

.btn-secondary {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.btn-secondary:hover {
  border-color: hsla(160, 100%, 37%, 0.5);
  color: hsla(160, 100%, 37%, 1);
  transform: translateY(-1px);
}

.arrow {
  transition: transform 0.2s ease;
}

.btn-primary:hover .arrow {
  transform: translateX(3px);
}

/* Blueprint Section */
.blueprint-section,
.rationale-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.section-title-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}

.subheading {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0;
}

.subheading-hint {
  font-size: 0.85rem;
  color: var(--color-text);
  opacity: 0.7;
}

.blueprint-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 1.25rem;
}

.blueprint-card {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  transition: all 0.2s ease;
}

.blueprint-card:hover {
  transform: translateY(-2px);
  border-color: hsla(160, 100%, 37%, 0.4);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.25rem;
}

.node-icon {
  font-size: 1.4rem;
}

.status-badge {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
  background: var(--color-background-mute, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--color-border);
  color: hsla(160, 100%, 37%, 1);
}

.node-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.node-layer {
  font-size: 0.85rem;
  font-weight: 600;
  color: hsla(160, 100%, 37%, 1);
  margin: 0;
}

.node-desc {
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--color-text);
  opacity: 0.8;
  margin: 0;
}

/* Rationale Grid */
.rationale-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}

.rationale-card {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transition: all 0.2s ease;
}

.rationale-card:hover {
  border-color: hsla(160, 100%, 37%, 0.4);
}

.rationale-icon {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.rationale-card h3 {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.rationale-card p {
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--color-text);
  opacity: 0.82;
  margin: 0;
}

@media (max-width: 640px) {
  .hero-title {
    font-size: 2.2rem;
  }

  .cta-actions {
    flex-direction: column;
    width: 100%;
  }

  .btn {
    justify-content: center;
  }
}
</style>
