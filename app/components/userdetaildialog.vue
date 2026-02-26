<script setup lang="ts">
import dayjs from "dayjs";
import { Undo2 } from "lucide-vue-next";
import { computed } from "vue";

const props = defineProps({
  modelValue: Boolean,
  userDetail: {
    type: Object,
    default: () => ({}),
  },
});

const emits = defineEmits(["update:modelValue"]);

const close = () => {
  emits("update:modelValue", false);
};

const userDetails = computed(() => ({
  Name: props.userDetail?.name ?? "",
  Role: props.userDetail?.role ? "User" : "Admin",
  Email: props.userDetail?.email ?? "",
  Phone: props.userDetail?.phone ?? "",
  "Date of Birth": props.userDetail?.dob
    ? dayjs(props.userDetail?.dob).format("DD/MM/YYYY")
    : "",
  Address: props.userDetail?.address ?? "",
  "Created Date": props.userDetail?.created_at
    ? dayjs(props.userDetail?.created_at).format("DD/MM/YYYY")
    : "",
  "Created User": props.userDetail?.created_user ?? "",
  "Updated Date": props.userDetail?.updated_at
    ? dayjs(props.userDetail?.updated_at).format("DD/MM/YYYY")
    : "",
  "Updated User": props.userDetail?.updated_user ?? "",
}));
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
      <div class="text-center mb-5">
        <h3
          class="text-xl font-bold text-white mb-5 uppercase tracking-[0.3em]"
        >
          User Detail
        </h3>

        <div class="relative inline-block">
          <img
            :src="props.userDetail.profile_path || '/user.jpg'"
            class="w-24 h-24 rounded-full border border-white/20 object-cover shrink-0"
          />
        </div>
      </div>

      <div class="space-y-4 px-4 mb-5">
        <div
          v-for="(val, label) in userDetails"
          :key="label"
          class="grid grid-cols-[140px_1fr] items-baseline gap-5"
        >
          <span
            class="text-[11px] font-bold text-white/80 uppercase tracking-[0.15em] text-right"
          >
            {{ label }}
          </span>

          <span class="text-sm font-medium text-white/80 truncate">
            {{ val || "-" }}
          </span>
        </div>
      </div>

      <div class="flex justify-center border-t border-white/5 pt-6">
        <button
          @click="close"
          class="group flex items-center justify-center px-5 py-2 rounded-lg bg-white/5 border border-white/5 text-white/80 hover:text-white hover:bg-white/10 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
        >
          <Undo2
            class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-500"
          />
          <span class="text-[11px] font-bold uppercase tracking-[0.2em]"
            >Close</span
          >
        </button>
      </div>
    </div>
  </div>
</template>
