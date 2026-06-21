import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
import isBrowser from "@utils/isBrowser";
import ChevronRight from "@icons/ChevronRight.vue";

async function bootstrap() {
  if (import.meta.env.DEV && isBrowser()) {
    await import("./mock/browser"); // patch de fetch ativo ANTES do mount
  }
  createApp(App).component("ChevronRight", ChevronRight).mount("#app");
}

bootstrap();
