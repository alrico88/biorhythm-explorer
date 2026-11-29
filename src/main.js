import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import App from "./App.vue";
import { migrateLegacyStorage } from "./stores/biorhythm";

import "vue-datepicker-next/index.css";
import "./assets/main.scss";

migrateLegacyStorage();

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

createApp(App).use(pinia).mount("#app");
