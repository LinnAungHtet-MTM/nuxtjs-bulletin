<script setup>
definePageMeta({
  middleware: "auth",
  roles: [roles.admin],
});
import { ref } from "vue";
import {
  ArrowLeft,
  ChevronDown,
  CloudUpload,
  Eye,
  EyeOff,
  Loader,
  RefreshCcw,
  Save,
  X,
} from "lucide-vue-next";
import { roles } from "~/constants/constant";
const { showPassword, togglePassword } = useTogglePassword();
const { showConfirmPassword, toggleConfirmPassword } =
  useToggleConfirmPassword();
const { fields, errors, onSubmit, isLoading, resetForm } = useCreateUserForm();
const router = useRouter();

const isDragging = ref(false);
const imagePreview = ref(null);
const fileName = ref("");

const [name] = fields.name;
const [email] = fields.email;
const [password] = fields.password;
const [confirmPassword] = fields.confirm_password;
const [role] = fields.role;
const [phone] = fields.phone;
const [dob] = fields.dob;
const [address] = fields.address;
const [profileValue] = fields.profile;

const handleFileSelect = (e) => {
  const file = e.target.files[0];
  if (file) processFile(file);
};

const handleDrop = (e) => {
  isDragging.value = false;
  const file = e.dataTransfer.files[0];
  if (file) processFile(file);
};

const processFile = (file) => {
  fileName.value = file.name;
  imagePreview.value = URL.createObjectURL(file);
  profileValue.value = file;
};

const removeFile = (e) => {
  e.stopPropagation();
  imagePreview.value = null;
  fileName.value = "";
  profileValue.value = undefined;
};
</script>

<template>
  <div class="max-w-4xl mx-auto flex justify-end mb-6">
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
    class="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-10 shadow-2xl transition-all duration-500"
  >
    <h2
      class="text-2xl font-black text-white/80 mb-12 tracking-widest uppercase text-center drop-shadow-lg"
    >
      User Create
    </h2>

    <form @submit.prevent="onSubmit" class="space-y-10">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        <!-- Name -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Name
          </label>

          <div class="relative group">
            <input
              type="text"
              v-model="name"
              placeholder="Enter Username"
              class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg transition-all duration-300 group-hover:bg-white/10"
            />
            <p
              v-if="errors.name"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.name }}
            </p>
          </div>
        </div>

        <!-- Email -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Email
          </label>

          <div class="relative group">
            <input
              type="text"
              v-model="email"
              placeholder="user@example.com"
              class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg transition-all duration-300 group-hover:bg-white/10"
            />
            <p
              v-if="errors.email"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.email }}
            </p>
          </div>
        </div>

        <!-- Password -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Password
          </label>

          <div class="relative group">
            <input
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
              placeholder="••••••••"
              class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg transition-all duration-300 group-hover:bg-white/10"
            />
            <span
              @click="togglePassword"
              class="absolute right-4 top-3 flex items-center pl-1 cursor-pointer"
            >
              <Eye v-if="!showPassword" class="w-5 h-5 text-white/60" />
              <EyeOff v-else class="w-5 h-5 text-white/60" />
            </span>
            <p
              v-if="errors.password"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.password }}
            </p>
          </div>
        </div>

        <!-- Confirm Password -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Confirm Password
          </label>

          <div class="relative group">
            <input
              :type="showConfirmPassword ? 'text' : 'password'"
              v-model="confirmPassword"
              placeholder="••••••••"
              class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg transition-all duration-300 group-hover:bg-white/10"
            />
            <span
              @click="toggleConfirmPassword"
              class="absolute right-4 top-3 flex items-center pl-1 cursor-pointer"
            >
              <Eye v-if="!showConfirmPassword" class="w-5 h-5 text-white/60" />
              <EyeOff v-else class="w-5 h-5 text-white/60" />
            </span>
            <p
              v-if="errors.confirm_password"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.confirm_password }}
            </p>
          </div>
        </div>

        <!-- Phone -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Phone Number
          </label>

          <div class="relative group">
            <input
              type="text"
              v-model="phone"
              placeholder="09xxxxxxxxx"
              class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg transition-all duration-300 group-hover:bg-white/10"
            />
            <p
              v-if="errors.phone"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.phone }}
            </p>
          </div>
        </div>

        <!-- Address -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Address
          </label>

          <div class="relative group">
            <input
              type="text"
              v-model="address"
              placeholder="Address"
              class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg transition-all duration-300 group-hover:bg-white/10"
            />
            <p
              v-if="errors.address"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.address }}
            </p>
          </div>
        </div>

        <!-- Date Of Birth -->
        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Date Of Birth
          </label>
          <div class="relative group">
            <input
              type="date"
              v-model="dob"
              ref="startDateInput"
              @click="$refs.startDateInput.showPicker()"
              class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg transition-all duration-300 group-hover:bg-white/10 cursor-pointer scheme-dark"
            />
            <p
              v-if="errors.dob"
              class="mt-1 ml-1 text-sm font-bold text-red-400"
            >
              {{ errors.dob }}
            </p>
            <div
              class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/10 group-hover:text-indigo-400 transition-all duration-300"
            ></div>
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <label
            class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >
            Role
          </label>

          <div class="relative group">
            <select
              v-model="role"
              class="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 shadow-lg transition-all duration-300 group-hover:bg-white/10 appearance-none cursor-pointer scheme-dark"
            >
              <option value="" class="bg-[#2d2438] text-white/40">
                Select Role
              </option>
              <option value="0" class="bg-[#2d2438] text-white">Admin</option>
              <option value="1" class="bg-[#2d2438] text-white">User</option>
            </select>

            <div
              class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/60 group-hover:text-indigo-400 transition-colors"
            >
              <ChevronDown class="w-5 h-5" />
            </div>
          </div>
          <p v-if="errors.role" class="ml-1 text-sm font-bold text-red-400">
            {{ errors.role }}
          </p>
        </div>
      </div>

      <!-- Profile -->
      <div class="flex flex-col gap-4">
        <label
          class="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-1"
          >Profile Image</label
        >
        <div
          @dragover.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleDrop"
          :class="[
            'relative min-h-[180px] rounded-4xl border-2 border-dashed transition-all duration-500 flex flex-col items-center justify-center p-6 shadow-lg',
            isDragging
              ? 'border-indigo-400 bg-indigo-500/10'
              : 'border-white/10 bg-white/5 hover:bg-white/10',
          ]"
        >
          <input
            type="file"
            ref="fileInput"
            class="hidden"
            @change="handleFileSelect"
            accept="image/*"
          />

          <div
            v-if="imagePreview"
            class="flex flex-col items-center gap-4 animate-in fade-in zoom-in duration-300"
          >
            <div class="relative">
              <img
                :src="imagePreview"
                class="w-24 h-24 rounded-full object-cover border-4 border-indigo-500/30 shadow-2xl"
              />
              <button
                @click="removeFile"
                class="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
              >
                <X class="w-4 h-4 cursor-pointer" />
              </button>
            </div>
            <p class="text-xs text-white/60 font-medium tracking-wide">
              {{ fileName }}
            </p>
            <p v-if="errors.profile" class="text-sm font-bold text-red-400">
              {{ errors.profile }}
            </p>
          </div>

          <div
            v-else
            class="text-center space-y-3 cursor-pointer"
            @click="$refs.fileInput.click()"
          >
            <div
              class="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mx-auto mb-2 text-indigo-400 group-hover:scale-110 transition-transform"
            >
              <CloudUpload class="w-7 h-7" />
            </div>
            <p
              class="text-white/40 text-xs font-medium uppercase tracking-widest"
            >
              Drag & Drop or
              <span class="text-indigo-400 font-bold hover:text-indigo-300"
                >Browse Image</span
              >
            </p>
          </div>
        </div>
      </div>

      <div class="flex gap-4 justify-end pt-8 border-t border-white/5">
        <button
          type="button"
          @click="resetForm"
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
            isLoading ? "Saving..." : "Save"
          }}</span>
        </button>
      </div>
    </form>
  </div>
</template>
