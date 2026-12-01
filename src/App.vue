<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="nav-container">
      <RouterLink to="/" class="brand-link">
        <img src="/favicon.svg" alt="DM Logo" class="brand-logo" />
        <span class="brand-name">danmccarthy.dev</span>
      </RouterLink>
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/experience">Experience</RouterLink>
        <RouterLink to="/messages">Message Board</RouterLink>
      </nav>
    </div>
  </header>

  <main>
    <RouterView />
  </main>
</template>

<style scoped>
header {
  position: sticky;
  top: 0;
  width: 100%;
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-border);
  z-index: 100;
}

.nav-container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 2rem;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--color-text);
}

.brand-logo {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  transition: transform 0.2s ease;
}

.brand-link:hover .brand-logo {
  transform: scale(1.08);
}

.brand-name {
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: -0.5px;
  font-family: var(--font-mono, monospace);
  color: var(--color-heading);
}

nav {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1rem;
  font-size: 0.95rem;
}

nav a {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  color: var(--color-text);
  font-weight: 500;
  transition:
    color 0.3s,
    background-color 0.3s;
}

nav a.router-link-exact-active {
  color: hsla(160, 100%, 37%, 1);
  font-weight: 600;
}

nav a:hover {
  background-color: hsla(160, 100%, 37%, 0.1);
}

main {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
}
</style>
