import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { subYears, format, addDays } from "date-fns";
import {
  calculateBiorhythmRange,
  calculateBiorhythm,
  DayFinder,
  BIORHYTHMS
} from "biorhythm-calculator";
import { calcMean } from "math-helper-functions";

export const DATE_FORMAT = "yyyy-MM-dd";
export const STORAGE_KEY = "biorhythm-explorer";
// Key used by vuex-persist in the Vue 2 version of the app
const LEGACY_STORAGE_KEY = "vuex";

/**
 * Copies the dates saved by the old Vuex store (vuex-persist) into the
 * Pinia persisted state key, once, so returning users keep their data.
 */
export function migrateLegacyStorage() {
  try {
    const storage = window.localStorage;
    const legacy = storage.getItem(LEGACY_STORAGE_KEY);
    if (legacy === null) return;

    if (storage.getItem(STORAGE_KEY) === null) {
      const { dateOfBirth, dateToAnalyze } = JSON.parse(legacy) ?? {};
      const seeded = {};
      if (typeof dateOfBirth === "string") seeded.dateOfBirth = dateOfBirth;
      if (typeof dateToAnalyze === "string")
        seeded.dateToAnalyze = dateToAnalyze;
      storage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    }
    storage.removeItem(LEGACY_STORAGE_KEY);
  } catch (err) {
    console.warn("Could not migrate saved biorhythm data", err);
  }
}

export const useBiorhythmStore = defineStore(
  "biorhythm",
  () => {
    const dateOfBirth = ref(format(subYears(new Date(), 18), DATE_FORMAT));
    const dateToAnalyze = ref(format(new Date(), DATE_FORMAT));

    const dob = computed(() => new Date(dateOfBirth.value));
    const dta = computed(() => new Date(dateToAnalyze.value));

    const selectedData = computed(() =>
      calculateBiorhythm(dob.value, dta.value)
    );

    const selectedDataAverage = computed(() =>
      calcMean(Object.values(selectedData.value))
    );

    const selectedDataTrend = computed(() => {
      const nextAverage = calcMean(
        Object.values(calculateBiorhythm(dob.value, addDays(dta.value, 1)))
      );
      return selectedDataAverage.value < nextAverage ? "up" : "down";
    });

    const bioData = computed(() =>
      calculateBiorhythmRange(dob.value, dta.value, 5)
    );

    const nextDays = computed(() => {
      const physical = new DayFinder(dob.value, dta.value, BIORHYTHMS.physical);
      const emotional = new DayFinder(
        dob.value,
        dta.value,
        BIORHYTHMS.emotional
      );
      const intellectual = new DayFinder(
        dob.value,
        dta.value,
        BIORHYTHMS.intellectual
      );
      return {
        best: {
          physical: physical.getNextBestDay(),
          emotional: emotional.getNextBestDay(),
          intellectual: intellectual.getNextBestDay()
        },
        worst: {
          physical: physical.getNextWorstDay(),
          emotional: emotional.getNextWorstDay(),
          intellectual: intellectual.getNextWorstDay()
        }
      };
    });

    function setToToday() {
      dateToAnalyze.value = format(new Date(), DATE_FORMAT);
    }

    function startUp() {
      setToToday();
    }

    return {
      dateOfBirth,
      dateToAnalyze,
      selectedData,
      selectedDataAverage,
      selectedDataTrend,
      bioData,
      nextDays,
      setToToday,
      startUp
    };
  },
  {
    persist: {
      key: STORAGE_KEY,
      pick: ["dateOfBirth", "dateToAnalyze"]
    }
  }
);
