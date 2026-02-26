<script lang="ts" setup>
definePageMeta({
  layout: "auth",
  middleware: "guest",
});
import { Eye, EyeOff, Loader, Lock, LockIcon } from "lucide-vue-next";
const { fields, errors, onSubmit, isLoading } = useResetPasswordForm();
const { showPassword, togglePassword } = useTogglePassword();
const { showConfirmPassword, toggleConfirmPassword } =
  useToggleConfirmPassword();
const [password] = fields.password;
const [confirm_password] = fields.confirm_password;
const route = useRoute();
const token = route.query.token;
const { $api } = useNuxtApp();

if (!token) {
  navigateTo("/");
}

try {
  await $api("/auth/verify-reset-token", {
    params: { token },
  });
} catch (err) {
  navigateTo("/");
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center">
    <!-- Glass Card -->
    <div
      class="card-bg w-[380px] rounded-[28px] px-10 py-12 backdrop-blur-[20px] border border-white/20 shadow-2xl"
    >
      <!-- Avatar -->
      <div class="flex justify-center mb-4">
        <div
          class="icon-bg w-20 h-20 rounded-full flex items-center justify-center"
        >
          <LockIcon class="w-10 h-10 text-white/60" />
        </div>
      </div>
      <p
        class="text-white/90 text-xl font-medium tracking-wide text-center mb-6 uppercase"
      >
        Reset Password
      </p>

      <form @submit.prevent="onSubmit" class="space-y-6">
        <!-- Password -->
        <div class="relative group">
          <div class="relative flex items-center">
            <span
              class="absolute left-0 flex items-center pl-1 pointer-events-none"
            >
              <Lock class="w-5 h-5 text-white/60" />
            </span>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Password"
              class="w-full bg-transparent border-b border-white/40 py-2 pl-8 text-white/80 placeholder-white/50 focus:outline-none focus:border-white transition-all duration-300"
            />
            <span
              @click="togglePassword"
              class="absolute right-0 flex items-center pl-1 cursor-pointer"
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

        <!-- Confirm Password -->
        <div class="relative group">
          <div class="relative flex items-center">
            <span
              class="absolute left-0 flex items-center pl-1 pointer-events-none"
            >
              <Lock class="w-5 h-5 text-white/60" />
            </span>
            <input
              v-model="confirm_password"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="Confirm Password"
              class="w-full bg-transparent border-b border-white/40 py-2 pl-8 text-white/80 placeholder-white/50 focus:outline-none focus:border-white transition-all duration-300"
            />
            <span
              @click="toggleConfirmPassword"
              class="absolute right-0 flex items-center pl-1 cursor-pointer"
            >
              <Eye v-if="!showConfirmPassword" class="w-5 h-5 text-white/60" />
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

        <!-- Button -->
        <button
          :disabled="isLoading"
          class="icon-bg w-full mt-6 py-3 rounded-xl text-sm tracking-widest text-white cursor-pointer hover:bg-red-500 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition"
        >
          <Loader v-if="isLoading" class="h-4 w-4 animate-spin" />
          <span>
            {{ isLoading ? "Processing..." : "Update" }}
          </span>
        </button>
      </form>
    </div>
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
