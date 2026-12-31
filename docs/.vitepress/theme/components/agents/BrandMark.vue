<script setup lang="ts">
/** Decorative brand mark, always next to its written name. Inline so mono logos follow the theme. */
const files = import.meta.glob<string>("../../assets/agents/*.svg", { query: "?raw", import: "default", eager: true });
const props = defineProps<{ name: string }>();
</script>

<template>
  <span class="brand-mark" aria-hidden="true" v-html="files[`../../assets/agents/${props.name}.svg`]" />
</template>

<style scoped>
.brand-mark {
  display: inline-flex;
  flex: none;
}
</style>
