<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const isMobileMenuOpen = ref(false)
const route = useRoute()

const toggleMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMenu = () => {
  isMobileMenuOpen.value = false
}

// Close menu when route changes
watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
  }
)
</script>

<template>
  <header>
    <div class="nav-container">
      <RouterLink to="/" class="brand-link" @click="closeMenu">
        <img src="/favicon.svg" alt="DM Logo" class="brand-logo" />
        <span class="brand-name">danmccarthy.dev</span>
      </RouterLink>

      <!-- Desktop Nav -->
      <nav class="desktop-nav">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/experience">Experience</RouterLink>
        <RouterLink to="/messages">Message Board</RouterLink>
      </nav>

      <!-- Mobile Hamburger Button -->
      <button
        class="hamburger-btn"
        :class="{ active: isMobileMenuOpen }"
        aria-label="Toggle navigation menu"
        @click="toggleMenu"
      >
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>
    </div>

    <!-- Mobile Drawer / Dropdown Menu -->
    <transition name="slide">
      <div v-if="isMobileMenuOpen" class="mobile-menu">
        <RouterLink to="/" @click="closeMenu">Home</RouterLink>
        <RouterLink to="/about" @click="closeMenu">About</RouterLink>
        <RouterLink to="/experience" @click="closeMenu">Experience</RouterLink>
        <RouterLink to="/messages" @click="closeMenu">Message Board</RouterLink>
      </div>
    </transition>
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
  padding: 0.75rem 1.5rem;
  box-sizing: border-box;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--color-text);
  z-index: 101;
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

/* Desktop Navigation */
.desktop-nav {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.95rem;
}

.desktop-nav a {
  display: inline-block;
  padding: 0.5rem 0.85rem;
  border-radius: 6px;
  color: var(--color-text);
  font-weight: 500;
  transition:
    color 0.2s,
    background-color 0.2s;
}

.desktop-nav a.router-link-exact-active {
  color: hsla(160, 100%, 37%, 1);
  background-color: hsla(160, 100%, 37%, 0.1);
  font-weight: 600;
}

.desktop-nav a:hover {
  background-color: hsla(160, 100%, 37%, 0.15);
}

/* Hamburger button */
.hamburger-btn {
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  flex-direction: column;
  justify-content: space-between;
  width: 38px;
  height: 32px;
  z-index: 101;
}

.hamburger-btn .bar {
  display: block;
  width: 100%;
  height: 2.5px;
  background-color: var(--color-text);
  border-radius: 2px;
  transition: all 0.3s ease;
}

.hamburger-btn.active .bar:nth-child(1) {
  transform: translateY(8.5px) rotate(45deg);
}

.hamburger-btn.active .bar:nth-child(2) {
  opacity: 0;
}

.hamburger-btn.active .bar:nth-child(3) {
  transform: translateY(-8.5px) rotate(-45deg);
}

/* Mobile Dropdown Menu */
.mobile-menu {
  display: flex;
  flex-direction: column;
  background-color: var(--color-background);
  border-top: 1px solid var(--color-border);
  padding: 1rem 1.5rem;
  gap: 0.5rem;
}

.mobile-menu a {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--color-text);
  transition: all 0.2s ease;
}

.mobile-menu a.router-link-exact-active {
  color: hsla(160, 100%, 37%, 1);
  background-color: hsla(160, 100%, 37%, 0.1);
  font-weight: 600;
}

.mobile-menu a:hover {
  background-color: hsla(160, 100%, 37%, 0.15);
}

/* Slide animation */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.25s ease-out;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

main {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
  box-sizing: border-box;
}

/* Responsive Breakpoint */
@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }

  .hamburger-btn {
    display: flex;
  }

  main {
    padding: 1.25rem 1rem;
  }
}
</style>
