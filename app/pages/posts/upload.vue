<script lang="ts" setup>
definePageMeta({
  middleware: "auth",
});
import {
  ArrowLeft,
  FolderPlus,
  Loader,
  RefreshCcw,
  Undo2,
  UploadCloud,
} from "lucide-vue-next";
const { fields, errors, onSubmit, resetForm, isLoading } = useUploadPostCsv();
const [fileValue] = fields.file;
const router = useRouter();

const fileName = computed(() => {
  return fileValue.value?.[0]?.name || "";
});

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files) {
    fileValue.value = Array.from(target.files);
  }
};
</script>

<template>
  <div class="max-w-xl mx-auto flex justify-end mb-6">
    <button
      @click="router.back()"
      class="group relative flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer text-white/50 hover:text-white transition-all duration-300 hover:bg-white/5"
    >
      <div class="relative overflow-hidden">
        <ArrowLeft
          class="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"
        />
      </div>

      <div class="flex flex-col items-start">
        <span
          class="text-[10px] font-black uppercase tracking-[0.3em] leading-none"
        >
          Go Back
        </span>
      </div>
    </button>
  </div>
  <div
    class="max-w-xl mx-auto bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-10 shadow-2xl transition-all duration-500"
  >
    <h2
      class="text-2xl font-black text-white/80 mb-12 tracking-widest uppercase text-center drop-shadow-lg"
    >
      Post Upload
    </h2>

    <form @submit.prevent="onSubmit" class="space-y-8">
      <div class="flex flex-col gap-6">
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            CSV File
          </label>

          <div class="relative group">
            <div
              class="relative w-full min-h-[160px] flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 hover:border-indigo-500/40 shadow-lg transition-all duration-500 cursor-pointer overflow-hidden group"
            >
              <input
                type="file"
                accept=".csv"
                @change="handleFileChange"
                class="absolute inset-0 opacity-0 cursor-pointer z-10"
              />

              <div
                class="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              ></div>

              <div
                class="flex flex-col items-center gap-3 text-center transition-transform duration-500 group-hover:-translate-y-1"
              >
                <div
                  class="p-3 rounded-xl bg-white/5 border border-white/10 text-white/40 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all duration-500"
                >
                  <UploadCloud class="w-8 h-8" />
                </div>

                <div class="space-y-1">
                  <p class="text-sm font-medium text-white/80">
                    Click to upload or
                    <span class="text-indigo-400">drag and drop</span>
                  </p>
                  <p
                    class="text-[10px] text-white/40 uppercase tracking-tighter"
                  >
                    Only .csv files are supported
                  </p>
                </div>
              </div>

              <div
                v-if="fileName"
                class="mt-4 px-4 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-[11px] text-indigo-200"
              >
                {{ fileName }}
              </div>
            </div>

            <p
              v-if="errors.file"
              class="mt-2 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.file }}
            </p>
          </div>
        </div>
      </div>

      <div class="flex gap-4 justify-end pt-8 border-t border-white/5">
        <button
          type="button"
          @click="resetForm()"
          class="group flex items-center justify-center px-5 py-2 rounded-lg bg-white/5 border border-white/5 text-white hover:text-white hover:bg-white/10 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
        >
          <RefreshCcw
            class="w-4 h-4 mr-2 group-hover:-rotate-45 transition-transform duration-500"
          />
          <span class="text-[11px] font-bold uppercase tracking-[0.2em]"
            >Reset</span
          >
        </button>

        <button
          :disabled="isLoading"
          type="submit"
          class="group flex items-center justify-center px-8 py-2 rounded-lg bg-emerald-500/30 border border-emerald-500/30 text-white hover:text-white hover:bg-emerald-500/20 hover:border-emerald-500/50 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
        >
          <Loader v-if="isLoading" class="h-4 w-4 mr-2 animate-spin" />
          <FolderPlus
            v-if="!isLoading"
            class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300"
          />
          <span class="text-[11px] font-bold uppercase tracking-[0.2em]">{{
            isLoading ? "Uploading..." : "Upload"
          }}</span>
        </button>
      </div>
    </form>
  </div>
</template>
