<script lang="ts" setup>
definePageMeta({
  layout: "auth",
  middleware: "guest",
});
import { Eye, EyeOff, Loader, Lock, Mail } from "lucide-vue-next";
const { fields, errors, onSubmit, isLoading } = useLoginForm();
const { showPassword, togglePassword } = useTogglePassword();

const [email] = fields.email;
const [password] = fields.password;
const [remember] = fields.remember;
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
          <svg
            class="w-10 h-10 text-white/60"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8V22h19.2v-2.8c0-3.2-6.4-4.8-9.6-4.8z"
            />
          </svg>
        </div>
      </div>
      <p
        class="text-white/90 text-xl font-medium tracking-wide text-center mb-6 uppercase"
      >
        Login to your bulletin
      </p>

      <form @submit.prevent="onSubmit" class="space-y-6">
        <!-- Email -->
        <div class="relative group">
          <div class="relative flex items-center">
            <span
              class="absolute left-0 flex items-center pl-1 pointer-events-none"
            >
              <Mail class="w-5 h-5 text-white/60" />
            </span>

            <input
              v-model="email"
              type="email"
              placeholder="Email"
              class="w-full bg-transparent border-b border-white/40 py-2 pl-8 text-white/80 placeholder-white/50 focus:outline-none focus:border-white transition-all duration-300"
            />
          </div>
          <p
            v-if="errors.email"
            class="mt-1 ml-1 text-sm font-bold text-red-400"
          >
            {{ errors.email }}
          </p>
        </div>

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

        <!-- Remember -->
        <div class="flex justify-between text-sm text-white/60 mt-4">
          <label class="flex items-center gap-2">
            <input v-model="remember" type="checkbox" class="accent-white/70" />
            Remember me
          </label>

          <NuxtLink
            to="/forgot-password"
            class="cursor-pointer hover:text-white"
          >
            Forgot Password?
          </NuxtLink>
        </div>

        <!-- Button -->
        <button
          :disabled="isLoading"
          class="icon-bg w-full mt-6 py-3 rounded-xl text-sm tracking-widest text-white cursor-pointer hover:bg-red-500 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition"
        >
          <Loader v-if="isLoading" class="h-4 w-4 animate-spin" />
          <span>
            {{ isLoading ? "Processing..." : "Login" }}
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
