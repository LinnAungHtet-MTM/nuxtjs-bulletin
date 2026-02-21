<script lang="ts" setup>
import { Trash2, Undo2 } from "lucide-vue-next";

const props = defineProps({
  modelValue: Boolean,
  actionLabel: String,
});

const emits = defineEmits(["update:modelValue", "confirm"]);

const close = () => {
  emits("update:modelValue", false);
};

const confirmAction = () => {
  emits("confirm");
};
</script>

<template>
  <div
    v-if="modelValue"
    class="fixed inset-0 z-60 flex items-center justify-center p-4"
  >
    <div
      class="absolute inset-0 backdrop-blur-sm bg-white/5"
      @click="close"
    ></div>

    <div
      class="relative bg-white/5 backdrop-blur-2xl border border-white/20 rounded-2xl p-8 w-full max-w-[400px] shadow-2xl"
    >
      <h3
        class="text-xl font-bold text-white/80 mb-3 text-center tracking-wide"
      >
        Account {{ actionLabel }}
      </h3>
      <p class="text-white/60 text-md mb-8 text-center">
        Do you want to {{ actionLabel }} the selected users?
      </p>

      <div class="flex gap-4 justify-center">
        <button
          @click="close"
          class="group flex items-center justify-center px-5 py-2 rounded-lg bg-white/5 border border-white/5 text-white/80 hover:text-white hover:bg-white/10 transition-all duration-300 cursor-pointer"
        >
          <Undo2
            class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-500"
          />
          <span class="text-[11px] font-bold uppercase tracking-[0.2em]"
            >Cancel</span
          >
        </button>

        <button
          @click="confirmAction"
          type="button"
          class="group flex items-center px-4 py-2 rounded-xl bg-red-500/5 border border-red-500/60 text-red-400 hover:text-white hover:bg-red-500/25 hover:border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.05)] hover:shadow-[0_0_20px_rgba(239,68,68,0.15) transition-all duration-300 cursor-pointer"
        >
          <Trash2
            class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform"
          />
          <span class="text-[11px] font-bold uppercase tracking-[0.15em]">{{
            actionLabel
          }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
