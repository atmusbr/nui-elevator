<script setup>
import { ref, onMounted } from "vue";
import registerTheme from "@utils/registerTheme";
import fetchNui from "@utils/fetchNui";
import { theme } from "@stores/theme";
import { useNuiEvent } from "@composables/useNuiEvent";
import { useKeyboard } from "@composables/useKeyboard";
import Scribble from "@icons/Scribble.vue";

const display = ref(false);
const loading = ref(false);
const id = ref(0);
const floors = ref([]);

useNuiEvent("Open", ({ Id, Floors }) => {
  id.value = Id;
  floors.value = Floors;
  display.value = true;
});

useNuiEvent("Close", () => {
  display.value = false;
});

useKeyboard("Escape", () => {
  if (display.value) {
    fetchNui("Close");
    display.value = false;
  }
});

function select(index) {
  if (loading.value) return;
  loading.value = true;
  display.value = false;
  fetchNui("Select", { Id: id.value, Floor: index + 1 }).finally(
    () => (loading.value = false),
  );
}

onMounted(() => {
  registerTheme({
    main: {
      rgb: true,
      fromTo: true,
      hover: true,
      grayscaleCheck: true,
      default: "#5865f2",
    },
    mainText: { rgb: true, default: "#ffffff" },
  });
});
</script>

<template>
  <div class="size-full flex items-center justify-center">
    <Transition name="fade">
      <div
        v-if="display"
        class="absolute z-0 top-0 left-0 size-full bg-default pointer-events-none"
      >
        <div class="opacity-50">
          <Scribble
            :class="[
              'absolute -top-[25rem] -left-[17.5rem] w-[50rem] h-[50rem] opacity-5',
              theme.grayscale ? 'text-white' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -top-[34.5rem] -left-[30rem] w-[60rem] h-[60rem] opacity-40',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
          <Scribble
            :class="[
              'absolute -top-[29.5rem] -left-[25rem] w-[50rem] h-[50rem]',
              theme.grayscale ? 'text-white opacity-50' : 'text-main',
            ]"
          />
          <div
            :class="[
              'absolute -top-[17.5rem] -left-[15.5rem] w-[60rem] h-[60rem] opacity-20',
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle',
            ]"
          ></div>
        </div>
      </div>
    </Transition>
    <Transition name="fade-left">
      <div
        v-if="display"
        class="absolute top-1/2 -translate-y-1/2 left-16 z-50 w-96 flex flex-col gap-6 max-h-[80%] overflow-hidden"
      >
        <div>
          <h1 class="font-extrabold text-4xl">ELEVADOR</h1>
          <p class="text-white/50">Selecione o andar para qual deseja ir</p>
        </div>
        <div
          class="flex-1 space-y-2 overflow-hidden overflow-y-auto scrollbar-hide"
        >
          <button
            v-for="(floor, index) in floors"
            :key="index"
            :class="[
              'bg-from/40 rounded-md w-full flex items-center justify-between gap-2 py-4 px-6 transition-colors',
              theme.grayscale
                ? 'hover:bg-white hover:text-from'
                : 'hover:bg-main hover:text-mainText',
            ]"
            @click="select(index)"
          >
            <p class="truncate">{{ floor.Name }}</p>
            <ChevronRight class="w-4 h-4 min-w-4" />
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>
