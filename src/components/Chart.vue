<template lang="pug">
.row
  .col
    .card
      .card-body
        highcharts(:options="chartOptions")
</template>

<script setup>
import { computed } from "vue";
import { storeToRefs } from "pinia";
// Highcharts must load before its modules (they attach to the global instance)
import "highcharts";
import "highcharts/modules/accessibility";
import { Chart as Highcharts } from "highcharts-vue";
import { format } from "date-fns";
import { useBiorhythmStore } from "@/stores/biorhythm";

// Highcharts 8 default palette, kept so the chart looks as before
const COLORS = ["#7cb5ec", "#434348", "#90ed7d"];

const { bioData } = storeToRefs(useBiorhythmStore());

/**
 * Gets highcharts compatible serie
 * @param {string} name
 * @param {object[]} array
 * @param {string} prop
 */
function getSerie(name, array, prop) {
  return {
    name,
    data: array.map((d) => d.biorhythm[prop])
  };
}

const chartOptions = computed(() => ({
  colors: COLORS,
  series: [
    getSerie("Physical", bioData.value, "physical"),
    getSerie("Emotional", bioData.value, "emotional"),
    getSerie("Intellectual", bioData.value, "intellectual")
  ],
  chart: {
    height: 250
  },
  credits: {
    enabled: false
  },
  xAxis: {
    categories: bioData.value.map((d) => format(d.day, "EEE dd-MM-yy"))
  },
  yAxis: {
    min: -1,
    max: 1,
    title: { text: null }
  },
  title: { text: null }
}));
</script>
