<template lang="pug">
.row
  .col-md-6
    form.row.gx-2(@submit.prevent)
      .col-sm-6.mb-3.mb-sm-0
        .form-border
          .content
            label Date of birth
            date-picker(value-type="format", v-model:value="DOB", :clearable="false", :editable="false")
      .col-sm-6.mb-0
        .form-border
          .content
            label Date to analyze
            date-picker(value-type="format", v-model:value="DTA", :clearable="false", :editable="false")
</template>

<script setup>
import { computed } from "vue";
import DatePicker from "vue-datepicker-next";
import { useBiorhythmStore } from "@/stores/biorhythm";

const store = useBiorhythmStore();

// The picker is not clearable, but ignore empty values so a date is always set.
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
