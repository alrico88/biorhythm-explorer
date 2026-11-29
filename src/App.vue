<template lang="pug">
#app.d-flex.flex-column.vh-100
  main.flex-shrink-0
    app-header
    bio-data
  footer.mt-auto.py-3.bg-white.text-center
    .container
      .row
        .col
          .text-muted Made by #[a(href="https://alrico.es" target="_blank" rel="noopener") Alberto Rico]. Source code available at
            a.ms-2(
              href="https://github.com/alrico88/biorhythm-explorer",
              target="_blank",
              rel="noopener"
            ) #[bi-icon(name="github")] Github
</template>

<script setup>
import { onMounted } from "vue";
import AppHeader from "./components/Header.vue";
import BioData from "./components/Data.vue";
import BiIcon from "./components/BiIcon.vue";
import { useBiorhythmStore } from "./stores/biorhythm";

const store = useBiorhythmStore();

onMounted(() => {
  store.startUp();
});
</script>
