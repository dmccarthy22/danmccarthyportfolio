<script setup lang="ts">
interface CapabilityCard {
  title: string
  icon: string
  subtitle: string
  highlights: string[]
  tags: string[]
}

const capabilities: CapabilityCard[] = [
  {
    title: 'Backend & Architecture',
    icon: '⚙️',
    subtitle: 'Distributed systems & business-critical flows',
    highlights: [
      'Architecting and scaling intertwined microservices for high-reliability environments',
      'Daily backend development in Groovy (Micronaut), Java, and Go',
      'Designing core business domains: payment processing, hotel inventory allocation, contracting, and invoicing',
    ],
    tags: ['Groovy', 'Java', 'Micronaut', 'Go', 'Microservices', 'REST APIs'],
  },
  {
    title: 'Data & Cloud Infrastructure',
    icon: '🗄️',
    subtitle: 'Relational, document, and event-driven pipelines',
    highlights: [
      'Designing robust data objects and schemas across PostgreSQL and MongoDB',
      'Querying, debugging, and optimizing complex SQL queries in production databases',
      'Deploying services on Google Cloud Platform using Cloud Run, Cloud Storage, and event-driven Pub/Sub',
    ],
    tags: ['PostgreSQL', 'MongoDB', 'GCP', 'Pub/Sub', 'Cloud Run', 'SQL'],
  },
  {
    title: 'Frontend & Testing',
    icon: '🧪',
    subtitle: 'User interfaces & end-to-end quality assurance',
    highlights: [
      'Crafting clean, reactive web applications using Vue 3 and TypeScript',
      'Writing rigorous unit and integration tests to ensure business logic never regresses',
      'Building automated end-to-end and regression test suites with Playwright',
    ],
    tags: ['Vue 3', 'TypeScript', 'Playwright', 'Unit Testing', 'E2E Testing'],
  },
  {
    title: 'Modern AI-Augmented Workflow',
    icon: '⚡',
    subtitle: 'Spec-first engineering & rapid delivery',
    highlights: [
      'Leveraging Claude Code and Gemini for spec-driven, test-driven development',
      'Moving rapidly from architectural requirements to production-grade implementations',
      'Safely migrating legacy services and monoliths with continuous cutover verification',
    ],
    tags: ['Spec-Driven Dev', 'Claude Code', 'Gemini', 'TDD', 'Rapid Prototyping'],
  },
]
</script>

<template>
  <div class="about-view">
    <div class="about-header">
      <h1 class="section-title">About Dan McCarthy</h1>
      <p class="lead-bio">
        I am a backend-leaning full-stack software engineer based in Boston, MA. Working full-time
        since June 2022, I handle the full development lifecycle—from gathering initial
        requirements and designing architectures to deploying resilient systems to production.
      </p>
    </div>

    <section class="capabilities-section">
      <h2 class="subheading">Core Capabilities & What I Do</h2>

      <div class="cards-grid">
        <div
          v-for="(card, index) in capabilities"
          :key="index"
          class="capability-card"
        >
          <div class="card-top">
            <div class="icon-bubble">{{ card.icon }}</div>
            <div class="card-titles">
              <h3 class="card-title">{{ card.title }}</h3>
              <p class="card-subtitle">{{ card.subtitle }}</p>
            </div>
          </div>

          <ul class="highlights-list">
            <li
              v-for="(point, pIdx) in card.highlights"
              :key="pIdx"
              class="highlight-item"
            >
              <span class="bullet-marker">▸</span>
              <span class="highlight-text">{{ point }}</span>
            </li>
          </ul>

          <div class="tags-container">
            <span
              v-for="(tag, tIdx) in card.tags"
              :key="tIdx"
              class="tag"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="education-section">
      <h2 class="subheading">Education</h2>

      <div class="education-card">
        <div class="education-icon-bubble">🎓</div>
        <div class="education-content">
          <div class="education-header">
            <div class="institution-group">
              <h3 class="institution-name">University of New Hampshire</h3>
              <span class="institution-location">Durham, NH</span>
            </div>
            <span class="education-period">September 2018 – May 2022</span>
          </div>
          <p class="degree-title">Bachelor's Degree in Computer Science</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-view {
  max-width: 960px;
  margin: 0 auto;
  padding: 1.5rem 1rem 4rem;
}

.about-header {
  margin-bottom: 2.5rem;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1.5rem;
}

.section-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--color-heading);
  letter-spacing: -0.02em;
}

.lead-bio {
  color: var(--color-text);
  font-size: 1.1rem;
  line-height: 1.65;
  margin-top: 1rem;
  opacity: 0.9;
}

.capabilities-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.subheading {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--color-heading);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.capability-card {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.25rem;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.capability-card:hover {
  transform: translateY(-2px);
  border-color: hsla(160, 100%, 37%, 0.4);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.card-top {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.icon-bubble {
  font-size: 1.5rem;
  line-height: 1;
  background: var(--color-background-mute, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--color-border);
  padding: 0.5rem;
  border-radius: 8px;
  flex-shrink: 0;
}

.card-titles {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.card-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.card-subtitle {
  font-size: 0.85rem;
  color: hsla(160, 100%, 37%, 1);
  font-weight: 500;
  margin: 0;
}

.highlights-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  flex-grow: 1;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--color-text);
}

.bullet-marker {
  color: hsla(160, 100%, 37%, 1);
  font-size: 0.85rem;
  line-height: 1.6;
  flex-shrink: 0;
}

.highlight-text {
  flex: 1;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding-top: 0.75rem;
  border-top: 1px dashed var(--color-border);
}

.tag {
  font-size: 0.78rem;
  font-weight: 500;
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
  background: var(--color-background-mute, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--color-border);
  color: var(--color-text);
  opacity: 0.85;
}

.education-section {
  margin-top: 3rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.education-card {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.education-card:hover {
  transform: translateY(-2px);
  border-color: hsla(160, 100%, 37%, 0.4);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.education-icon-bubble {
  font-size: 1.6rem;
  line-height: 1;
  background: var(--color-background-mute, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--color-border);
  padding: 0.6rem;
  border-radius: 8px;
  flex-shrink: 0;
}

.education-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.education-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
}

.institution-group {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem;
}

.institution-name {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
}

.institution-location {
  font-size: 0.875rem;
  color: var(--color-text);
  opacity: 0.75;
}

.education-period {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--color-text);
  background: var(--color-background-mute, rgba(0, 0, 0, 0.04));
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
}

.degree-title {
  font-size: 1rem;
  font-weight: 600;
  color: hsla(160, 100%, 37%, 1);
  margin: 0;
}

@media (max-width: 768px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }

  .about-view {
    padding: 1.25rem 1rem 3rem;
  }

  .education-card {
    align-items: flex-start;
  }

  .education-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
}
</style>