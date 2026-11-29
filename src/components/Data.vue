<template lang="pug">
.container-fluid
  .row.py-3
    .col
      .row
        .col-md-7
          .row
            .col
              h4.mb-2 Your stats
          .row.row-cols-1.row-cols-md-3.mb-2
            .col.mb-1.mb-md-0
              stats(title="Physical", :value="selectedData.physical")
                template(#icon)
                  bi-icon(name="person-check-fill")
            .col.mb-1.mb-md-0
              stats(title="Emotional", :value="selectedData.emotional")
                template(#icon)
                  bi-icon(name="heart-fill")
            .col.mb-1.mb-md-0
              stats(title="Intellectual", :value="selectedData.intellectual")
                template(#icon)
                  bi-icon(name="award-fill")
        .col-md-5
          .row
            .col
              h4.mb-2 Summary
          .row.row-cols-1.row-cols-md-2
            .col.mb-1.mb-md-0
              stats(title="Overall", :value="selectedDataAverage")
                template(#icon)
                  bi-icon(name="calculator-fill")
            .col.mb-1.mb-md-0
              base-stat(title="Trend", :value="trend.text", :border-color="trend.color")
                template(#icon)
                  bi-icon(name="graph-down", v-if="selectedDataTrend === 'down'")
                  bi-icon(name="graph-up", v-else)
  .row.pb-3
    .col
      .row
        .col
          h4.mb-2 Trend
      chart.mb-3
      .row
        .col
          .card
            .card-body.p-0
              .table-responsive.mb-0
                table.table.table-bordered.table-sm.mb-1
                  thead.table-light
                    tr
                      th Date
                      th.text-center(v-for="item of bioData", :class="getClass(item.day)") {{ niceDate(item.day) }}
                  tbody
                    tr
                      td Physical
                      td.text-center.font-monospace(v-for="item of bioData", :style="getStyle(item.biorhythm.physical)") {{ item.biorhythm.physical }}
                    tr
                      td Emotional
                      td.text-center.font-monospace(v-for="item of bioData", :style="getStyle(item.biorhythm.emotional)") {{ item.biorhythm.emotional }}
                    tr
                      td Intellectual
                      td.text-center.font-monospace(v-for="item of bioData", :style="getStyle(item.biorhythm.intellectual)") {{ item.biorhythm.intellectual }}
                p.small.mb-0.ps-2.pb-1 Ranges go from -1 (worst) to 1 (best)
  .row.pb-3
    .col
      .row
        .col
          h4.mb-2 Highlights
      .row
        .col-md-6
          h5 Next best days:
          best-worst(:values="nextDays.best")
        .col-md-6
          h5 Next worst days:
          best-worst(:values="nextDays.worst")
</template>

<script setup>
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { format } from "date-fns";
import { createLinearScale } from "scale-helper-functions";
import BestWorst from "./BestWorst.vue";
import Chart from "./Chart.vue";
import Stats from "./Stats.vue";
import BaseStat from "./BaseStat.vue";
import BiIcon from "./BiIcon.vue";
import { useBiorhythmStore } from "@/stores/biorhythm";

const scale = createLinearScale([-1, 0, 1], ["red", "yellow", "green"]);

const {
  selectedData,
  selectedDataAverage,
  selectedDataTrend,
  bioData,
  nextDays
} = storeToRefs(useBiorhythmStore());

const trend = computed(() => {
  const goingUp = selectedDataTrend.value === "up";
  return {
    text: goingUp ? "Getting better" : "Getting worse",
    color: goingUp ? "green" : "red"
  };
});

function niceDate(date) {
  return format(date, "EEE dd MM yy");
}

function isToday(date) {
  return format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
}

function getClass(day) {
  return isToday(day) ? "text-primary" : "";
}

/**
 * Turns the "rgb(r, g, b)" colour from the scale into a 30% opaque rgba,
 * matching the old Color(...).fade(0.7)
 * @param {number} value
 */
function getStyle(value) {
  const color = String(scale(value));
  return {
    backgroundColor: color.replace(/^rgb\((.*)\)$/, "rgba($1, 0.3)")
  };
}
</script>

<style lang="scss" scoped>
table {
  th {
    min-width: 100px;
  }

  tr {
    .font-monospace {
      border-color: transparent;
    }
  }
}
</style>
