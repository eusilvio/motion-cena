<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
import { AGENTS } from "./agents";
import BrandMark from "./BrandMark.vue";

const { lang } = useData();
const before = computed(() => (lang.value.startsWith("pt") ? "antes" : "formerly"));
</script>

<template>
  <ul class="agent-logos">
    <li v-for="a in AGENTS" :key="a.name">
      <BrandMark :name="a.logo" class="agent" />
      <span class="name">{{ a.name }}</span>
      <span class="company"><BrandMark v-if="a.companyLogo" :name="a.companyLogo" />{{ a.company }}</span>
      <span v-if="a.formerly" class="formerly">{{ before }} {{ a.formerly }}</span>
    </li>
  </ul>
</template>

<style scoped>
.vp-doc .agent-logos {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin: 24px 0;
  padding: 1px;
  list-style: none;
  background: var(--vp-c-divider);
}
.vp-doc .agent-logos li {
  display: grid;
  align-content: start;
  justify-items: start;
  margin: 0;
  padding: 18px 16px;
  background: var(--vp-c-bg);
}
.agent {
  margin-bottom: 14px;
  font-size: 34px;
  color: var(--vp-c-text-1);
}
.name {
  font-weight: 600;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}
.company {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.formerly {
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
@media (max-width: 640px) {
  .vp-doc .agent-logos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
