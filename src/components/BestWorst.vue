<template lang="pug">
.card
  .card-body.p-0
    table.table.table-sm.table-striped.mb-0
      thead.table-light
        tr
          th Aspect
          th Day
          th Remaining
      tbody
        tr
          td Physical
          td {{ fullDate(values.physical) }}
          td {{ remainingText(values.physical) }}
        tr
          td Emotional
          td {{ fullDate(values.emotional) }}
          td {{ remainingText(values.emotional) }}
        tr
          td Intellectual
          td {{ fullDate(values.intellectual) }}
          td {{ remainingText(values.intellectual) }}
</template>

<script setup>
import { format, differenceInCalendarDays } from "date-fns";

defineProps({
  values: {
    type: Object,
    required: true
  }
});

function fullDate(date) {
  return format(date, "EEE dd MMMM yyyy");
}

/**
 * Gets nice text depending on remaining days
 * @param {Date} date
 * @returns {string}
 */
function remainingText(date) {
  const remaining = differenceInCalendarDays(date, new Date());
  return remaining > 0 ? `${remaining} days` : `${remaining} days (today)`;
}
</script>
