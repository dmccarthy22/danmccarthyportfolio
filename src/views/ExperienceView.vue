<script setup lang="ts">
interface Role {
  title: string
  period: string
}

interface ExperienceItem {
  id: string
  company: string
  location: string
  roles: Role[]
  summary: string
  bullets: string[]
}

const experiences: ExperienceItem[] = [
  {
    id: 'eventpipe',
    company: 'EventPipe',
    location: 'Boston, MA / Portsmouth, NH (Remote)',
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'January 2025 – Present',
      },
      {
        title: 'Software Engineer',
        period: 'November 2022 – January 2025',
      },
    ],
    summary:
      'Full-stack leaning backend engineer working on a microservices architecture in a startup environment',
    bullets: [
      'Built and maintained 5+ backend services in Groovy (Micronaut) and Go supporting core business operations across multiple interconnected services',
      'Design and support APIs backed by PostgreSQL and MongoDB',
      'Design and implement features supporting user payments, hotel inventory management, contracting workflows, invoicing systems, and more',
      'Contribute to frontend UI development with Vue',
      'Lead feature development end-to-end, from requirements gathering and implementation to testing, deployment, and ongoing maintenance',
      'Collaborate on a small team to ship quickly and improve system reliability',
      'Use Claude Code and Gemini for spec-first, test-driven development',
      'Move features from a legacy Go Buffalo monolith into Micronaut microservices, keeping them working on both stacks during the cutover',
      'Build event-driven flows between services with GCP Pub/Sub, and removed unneeded event traffic by switching to direct service calls where that was more reliable',
    ],
  },
  {
    id: 'turbocam',
    company: 'Turbocam International',
    location: 'Barrington, NH',
    roles: [
      {
        title: 'Software Engineer',
        period: 'June 2022 – November 2022',
      },
    ],
    summary:
      'Full-stack engineer on a small team developing internal software for an aerospace manufacturing organization',
    bullets: [
      'Developed, tested, and debugged custom software solutions supporting manufacturing and engineering operations',
      'Queried, maintained, and optimized large SQL databases using SQL Server Management Studio (SSMS) and ORM technologies',
    ],
  },
  {
    id: 'unh-ecenter',
    company: 'UNH Entrepreneurship Center (ECenter)',
    location: 'Durham, NH',
    roles: [
      {
        title: 'Application Developer',
        period: 'January 2020 – June 2022',
      },
    ],
    summary:
      'Collaborated with undergraduate and graduate students to develop university-funded startup initiatives',
    bullets: [
      'Create UI templates in React Native',
      'Developed starter applications and enhanced existing Python codebases',
    ],
  },
]
</script>

<template>
  <div class="experience-view">
    <div class="resume-header">
      <h1 class="section-title">Experience</h1>
      <p class="section-subtitle">Career history & engineering impact</p>
    </div>

    <div class="timeline">
      <div
        v-for="item in experiences"
        :key="item.id"
        class="timeline-item"
      >
        <div class="timeline-marker"></div>
        <div class="experience-card">
          <div class="card-header">
            <div class="header-main">
              <h2 class="company-name">{{ item.company }}</h2>
              <span class="location">{{ item.location }}</span>
            </div>

            <div class="roles-container">
              <div
                v-for="(role, idx) in item.roles"
                :key="idx"
                class="role-row"
              >
                <span class="role-title">{{ role.title }}</span>
                <span class="role-period">{{ role.period }}</span>
              </div>
            </div>
          </div>

          <p class="summary">{{ item.summary }}</p>

          <ul class="bullet-list">
            <li
              v-for="(bullet, bIdx) in item.bullets"
              :key="bIdx"
              class="bullet-item"
            >
              <span class="bullet-point">▸</span>
              <span class="bullet-text">{{ bullet }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.experience-view {
  max-width: 900px;
  margin: 0 auto;
  padding: 1.5rem 1rem 4rem;
}

.resume-header {
  margin-bottom: 2.5rem;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1rem;
}

.section-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--color-heading);
  letter-spacing: -0.02em;
}

.section-subtitle {
  color: var(--color-text);
  opacity: 0.75;
  font-size: 0.95rem;
  margin-top: 0.25rem;
}

.timeline {
  position: relative;
  border-left: 2px solid var(--color-border);
  margin-left: 0.5rem;
  padding-left: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.timeline-item {
  position: relative;
}

.timeline-marker {
  position: absolute;
  left: -2.4rem;
  top: 0.4rem;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: hsla(160, 100%, 37%, 1);
  border: 3px solid var(--color-background);
  box-shadow: 0 0 0 2px hsla(160, 100%, 37%, 0.3);
}

.experience-card {
  background: var(--color-background-soft, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.5rem 1.75rem;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.experience-card:hover {
  transform: translateY(-2px);
  border-color: hsla(160, 100%, 37%, 0.4);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.card-header {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.header-main {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
}

.company-name {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0;
}

.location {
  font-size: 0.875rem;
  color: var(--color-text);
  opacity: 0.75;
}

.roles-container {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  border-top: 1px dashed var(--color-border);
  padding-top: 0.5rem;
}

.role-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.role-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: hsla(160, 100%, 37%, 1);
}

.role-period {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--color-text);
  background: var(--color-background-mute, rgba(0, 0, 0, 0.04));
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid var(--color-border);
}

.summary {
  font-size: 0.95rem;
  font-style: italic;
  color: var(--color-text);
  opacity: 0.9;
  line-height: 1.5;
  margin: 0.5rem 0 1.25rem;
}

.bullet-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.bullet-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  line-height: 1.55;
  font-size: 0.93rem;
  color: var(--color-text);
}

.bullet-point {
  color: hsla(160, 100%, 37%, 1);
  font-size: 0.85rem;
  line-height: 1.6;
  flex-shrink: 0;
}

.bullet-text {
  flex: 1;
}

@media (max-width: 640px) {
  .timeline {
    padding-left: 1.25rem;
    margin-left: 0.25rem;
  }

  .timeline-marker {
    left: -1.65rem;
  }

  .experience-card {
    padding: 1.25rem 1.25rem;
  }

  .header-main,
  .role-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.2rem;
  }

  .role-period {
    margin-top: 0.2rem;
  }
}
</style>