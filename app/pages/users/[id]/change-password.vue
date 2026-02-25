<script lang="ts" setup>
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader,
  RefreshCcw,
  Save,
} from "lucide-vue-next";
const { showPassword, togglePassword } = useTogglePassword();
const { showConfirmPassword, toggleConfirmPassword } =
  useToggleConfirmPassword();

const router = useRouter();
const route = useRoute();
const userId = computed(() => Number(route.params.id));

const { fields, errors, onSubmit, isLoading, resetForm } =
  useChangePasswordForm(userId);
const [password] = fields.password;
const [confirm_password] = fields.confirm_password;
</script>

<template>
  <div class="max-w-lg mx-auto flex justify-end mb-6">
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
    class="max-w-lg mx-auto bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-10 shadow-2xl transition-all duration-500"
  >
    <h2
      class="text-2xl font-black text-white/80 mb-12 tracking-widest uppercase text-center drop-shadow-lg"
    >
      Change Password
    </h2>

    <form @submit.prevent="onSubmit" class="space-y-10">
      <div class="flex flex-col gap-6">
        <!-- Title -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Password
          </label>

          <div class="relative group">
            <div class="relative flex items-center">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter Title"
                class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:bg-white/10"
              />
              <span
                @click="togglePassword"
                class="absolute right-5 flex items-center pl-1 cursor-pointer"
              >
                <Eye v-if="!showPassword" class="w-5 h-5 text-white/60" />
                <EyeOff v-else class="w-5 h-5 text-white/60" />
              </span>
            </div>
            <p
              v-if="errors.password"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.password }}
            </p>
          </div>
        </div>

        <!-- Description -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Confirm Password
          </label>

          <div class="relative group">
            <div class="relative flex items-center">
              <input
                v-model="confirm_password"
                :type="showConfirmPassword ? 'text' : 'password'"
                placeholder="Enter Title"
                class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:bg-white/10"
              />
              <span
                @click="toggleConfirmPassword"
                class="absolute right-5 flex items-center pl-1 cursor-pointer"
              >
                <Eye
                  v-if="!showConfirmPassword"
                  class="w-5 h-5 text-white/60"
                />
                <EyeOff v-else class="w-5 h-5 text-white/60" />
              </span>
            </div>
            <p
              v-if="errors.confirm_password"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.confirm_password }}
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
          <Save
            v-if="!isLoading"
            class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300"
          />
          <span class="text-[11px] font-bold uppercase tracking-[0.2em]">{{
            isLoading ? "Updating..." : "Update"
          }}</span>
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.icon-bg {
  background: rgba(255, 255, 255, 0.15);
  transition: background-color 0.3s ease;
}

.icon-bg:hover {
  background: rgba(255, 255, 255, 0.1);
}
</style>
