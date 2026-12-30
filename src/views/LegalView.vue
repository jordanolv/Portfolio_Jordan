<script setup lang="ts">
import { legal, profile } from "@/data/profile";
import SiteHeader from "@/components/SiteHeader.vue";
import ContactSection from "@/components/sections/ContactSection.vue";
</script>

<template>
  <SiteHeader />
  <main>
    <section class="page wrap">
      <h1 class="display title">Mentions<br /><span class="hl">légales</span></h1>
      <p class="mono domain">{{ profile.domain }}</p>
      <dl class="list">
        <div v-for="section in legal" :key="section.title" class="item">
          <dt class="mono item-title">{{ section.title }}</dt>
          <dd>
            <p v-for="line in section.lines" :key="line">{{ line }}</p>
            <a
              v-if="section.link"
              :href="section.link.href"
              class="link"
              v-bind="section.link.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {}"
              >{{ section.link.label }}</a
            >
          </dd>
        </div>
      </dl>
    </section>
    <ContactSection />
  </main>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding-block: clamp(48px, 8vw, 80px) 24px;
}

.title {
  font-size: clamp(44px, 7.2vw, 108px);
}

.domain {
  color: var(--muted);
}

.list {
  margin: 24px 0 0;
  border-top: 2px solid var(--ink);
}

.item {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
  padding-block: 24px;
  border-bottom: 1px solid var(--ink);
}

@media (min-width: 768px) {
  .item {
    grid-template-columns: minmax(200px, 1fr) 2fr;
    gap: 24px;
  }
}

.item-title {
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.item dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.link {
  display: inline-block;
  margin-top: 4px;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.link:hover {
  background: var(--accent);
}
</style>
