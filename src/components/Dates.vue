<template lang="pug">
.row
  .col-md-6
    form.row.gx-2(@submit.prevent)
      .col-sm-6.mb-3.mb-sm-0
        .form-border
          .content
            label(for="date-of-birth") Date of birth
            input#date-of-birth.form-control(type="date", v-model="DOB", required)
      .col-sm-6.mb-0
        .form-border
          .content
            label(for="date-to-analyze") Date to analyze
            input#date-to-analyze.form-control(type="date", v-model="DTA", required)
</template>

<script setup>
import { computed } from "vue";
import { useBiorhythmStore } from "@/stores/biorhythm";

const store = useBiorhythmStore();

// Native date inputs emit "" when cleared; ignore that so a date is always set
// (the old datepicker was not clearable).
const DOB = computed({
  get: () => store.dateOfBirth,
  set: (value) => {
    if (value) store.dateOfBirth = value;
  }
});

const DTA = computed({
  get: () => store.dateToAnalyze,
  set: (value) => {
    if (value) store.dateToAnalyze = value;
  }
});
</script>

<style lang="scss" scoped>
$intense: #072050;
$bg: #b3dbdf;

.form-border {
  border: 2px solid $intense;
  border-radius: 5px;
  padding: 10px;
  .content {
    margin-top: -23px;
    label {
      padding-left: 6px;
      padding-right: 6px;
      background-color: $bg;
      margin-bottom: 0;
      font-weight: bold;
    }
  }
}
</style>
