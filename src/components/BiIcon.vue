<template lang="pug">
span.bi-icon(v-html="svg", aria-hidden="true")
</template>

<script setup>
// Small replacement for bootstrap-vue's <b-icon-*>: inlines only the
// Bootstrap Icons SVGs the app uses, instead of the whole icon font.
import { computed } from "vue";
import github from "bootstrap-icons/icons/github.svg?raw";
import personCheckFill from "bootstrap-icons/icons/person-check-fill.svg?raw";
import heartFill from "bootstrap-icons/icons/heart-fill.svg?raw";
import awardFill from "bootstrap-icons/icons/award-fill.svg?raw";
import calculatorFill from "bootstrap-icons/icons/calculator-fill.svg?raw";
import graphUp from "bootstrap-icons/icons/graph-up.svg?raw";
import graphDown from "bootstrap-icons/icons/graph-down.svg?raw";

const ICONS = {
  github,
  "person-check-fill": personCheckFill,
  "heart-fill": heartFill,
  "award-fill": awardFill,
  "calculator-fill": calculatorFill,
  "graph-up": graphUp,
  "graph-down": graphDown
};

const props = defineProps({
  name: {
    type: String,
    required: true
  }
});

const svg = computed(() => ICONS[props.name]);
</script>

<style scoped>
.bi-icon :deep(svg) {
  width: 1em;
  height: 1em;
  vertical-align: -0.125em;
}
</style>
