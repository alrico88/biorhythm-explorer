<template lang="pug">
base-stat(:title="title", :border-color="dataColor", :value="valueCalc")
  template(#icon)
    slot(name="icon")
</template>

<script setup>
import { computed } from "vue";
import { createLinearScale } from "scale-helper-functions";
import { processNumber } from "number-helper-functions";
import BaseStat from "@/components/BaseStat.vue";

const scale = createLinearScale([-1, 1], [-100, 100]);
const colorScale = createLinearScale([-1, 0, 1], ["red", "#fde24f", "green"]);

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  }
});

const dataColor = computed(() => colorScale(props.value));

const valueCalc = computed(
  () => `${processNumber(scale(processNumber(props.value)))}%`
);
</script>
