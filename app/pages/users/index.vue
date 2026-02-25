<script lang="ts" setup>
definePageMeta({
  middleware: "auth",
  roles: [roles.admin],
});
import dayjs from "dayjs";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Edit,
  LockKeyholeOpen,
  RefreshCcw,
  Search,
  Settings,
  Trash2,
  Undo2,
} from "lucide-vue-next";
import { useToast } from "vue-toastification";
import Userdetaildialog from "~/components/userdetaildialog.vue";
import { roles } from "~/constants/constant";
import type { ApiResponse, User, UserResponse } from "~/types/authType";
const { $api } = useNuxtApp();

const page = ref(1);
const per_page = ref(10);
const users = ref<any>(null);
const userName = ref(null);
const email = ref(null);
const role = ref("");
const startDate = ref(null);
const endDate = ref(null);
const filters = ref({});
const startDateInput = ref<HTMLInputElement | null>(null);
const endDateInput = ref<HTMLInputElement | null>(null);
const showDeleteModal = ref(false);
const showLockModal = ref(false);
const showDetailModal = ref(false);
const loginUser = ref<any>(null);
const selectedIds = ref<number[]>([]);
const isLoading = ref(false);
const userDetail = ref({});
const toast = useToast();

const openStartDatePicker = () => {
  startDateInput.value?.showPicker();
};

const openEndDatePicker = () => {
  endDateInput.value?.showPicker();
};

const currentPageIds = computed(
  () =>
    users.value?.data
      ?.filter((user: User) => user.id !== loginUser?.value?.id)
      .map((user: User) => user.id) || [],
);

const isAllChecked = computed(() => {
  if (currentPageIds.value.length === 0) return false;
  return currentPageIds.value.every((id: number) =>
    selectedIds.value.includes(id),
  );
});

const handleCheckAll = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const checked = target.checked;
  if (checked) {
    selectedIds.value = Array.from(
      new Set([...selectedIds.value, ...currentPageIds.value]),
    );
  } else {
    selectedIds.value = selectedIds.value.filter(
      (id) => !currentPageIds.value.includes(id),
    );
  }
};

const handleRowCheck = (id: number, event: Event) => {
  const target = event.target as HTMLInputElement;
  const checked = target.checked;
  if (checked) {
    if (!selectedIds.value.includes(id)) selectedIds.value.push(id);
  } else {
    selectedIds.value = selectedIds.value.filter((item) => item !== id);
  }
};

const selectedUsersData = computed(
  () =>
    users.value?.data?.filter((user: User) =>
      selectedIds.value.includes(user.id),
    ) || [],
);

const isAllLocked = computed(
  () =>
    selectedUsersData.value.length > 0 &&
    selectedUsersData.value.every((user: User) => user.lock_flg),
);

const actionLabel = computed(() => (isAllLocked.value ? "Unlock" : "Lock"));

const lockFlg = computed(() => (isAllLocked.value ? 0 : 1));

const handleLockAction = async () => {
  try {
    const res = await $api<ApiResponse>("/api/users/lock", {
      method: "PUT",
      body: {
        user_ids: selectedIds.value,
        lock_flg: lockFlg.value,
      },
    });
    showLockModal.value = false;
    toast.success(res.message);
    await fetchUsers();
    selectedIds.value = [];
  } catch (error) {
    console.error(error);
  }
};

const handleDeleteAction = async () => {
  try {
    const res = await $api<ApiResponse>("/api/users/delete", {
      method: "DELETE",
      body: {
        user_ids: selectedIds.value,
      },
    });
    showDeleteModal.value = false;
    toast.success(res.message);
    await fetchUsers();
    selectedIds.value = [];
  } catch (error) {
    console.error(error);
  }
};

const handleUserDetail = async (userId: number) => {
  try {
    showDetailModal.value = true;
    const res = await $api<UserResponse>(`/api/users/${userId}`);
    userDetail.value = res.data;
  } catch (error) {
    console.error(error);
  }
};

const fetchUsers = async () => {
  try {
    isLoading.value = true;
    users.value = await $api("/api/users/search", {
      method: "POST",
      body: filters.value,
      params: {
        page: page.value,
        per_page: per_page.value,
      },
    });
  } catch (err) {
    console.error(err);
  } finally {
    isLoading.value = false;
  }
};

const fetchLoginUser = async () => {
  const res = await $api<UserResponse>("/api/login_user");
  loginUser.value = res.data;
};

const handleReset = async () => {
  userName.value = null;
  email.value = null;
  role.value = "";
  startDate.value = null;
  endDate.value = null;

  page.value = 1;
  filters.value = {};
  await fetchUsers();
};

const handleSearch = async () => {
  page.value = 1;

  filters.value = {
    name: userName.value || undefined,
    email: email.value || undefined,
    role: role.value ? Number(role.value) : undefined,
    start_date: startDate.value || undefined,
    end_date: endDate.value || undefined,
  };
  await fetchUsers();
};
watch(page, fetchUsers);

onMounted(() => {
  fetchUsers();
  fetchLoginUser();
});
</script>

<template>
  <div class="w-full">
    <div
      class="mb-6 p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl text-white/80"
    >
      <div class="flex items-center mb-6 gap-2">
        <Search class="w-5 h-5" />
        <h2 class="text-lg font-semibold tracking-widest">Search Filters</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="space-y-2">
          <label class="text-sm text-white/80 ml-1">Name</label>
          <input
            v-model="userName"
            type="text"
            placeholder="Enter Username"
            class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none shadow-lg transition-all placeholder:text-white/40"
          />
        </div>

        <div class="space-y-2">
          <label class="text-sm text-white/80 ml-1">Email Address</label>
          <input
            v-model="email"
            type="email"
            placeholder="Enter Email Address"
            class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none shadow-lg transition-all placeholder:text-white/40"
          />
        </div>

        <div class="space-y-2 relative group w-full">
          <label class="text-sm text-white/80 ml-1">Role</label>

          <div class="relative">
            <select
              v-model="role"
              class="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none shadow-lg transition-all text-white appearance-none cursor-pointer hover:bg-black/50"
            >
              <option value="" class="bg-[#1a1625] text-white/60">
                Select Role
              </option>
              <option value="0" class="bg-[#1a1625] text-white">Admin</option>
              <option value="1" class="bg-[#1a1625] text-white">User</option>
            </select>

            <div
              class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/40"
            >
              <ChevronDown class="w-4 h-4" />
            </div>
          </div>
        </div>

        <div class="md:col-span-2 space-y-2">
          <label class="text-sm text-white/80 ml-1">Created Date</label>
          <div class="flex items-center gap-3">
            <div class="relative flex-1 group">
              <input
                v-model="startDate"
                type="date"
                ref="startDateInput"
                @click="openStartDatePicker"
                class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white/80 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 shadow-lg transition-all cursor-pointer scheme-dark"
              />
              <div
                class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-hover:text-white/40 transition-colors"
              >
                <CalendarIcon class="w-4 h-4" />
              </div>
            </div>

            <span class="text-white font-semibold">~</span>

            <div class="relative flex-1 group">
              <input
                v-model="endDate"
                type="date"
                ref="endDateInput"
                @click="openEndDatePicker"
                class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white/80 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 shadow-lg transition-all cursor-pointer scheme-dark"
              />
              <div
                class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-hover:text-white/40 transition-colors"
              >
                <CalendarIcon class="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-end gap-4 lg:justify-end mt-4">
          <button
            @click="handleReset"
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
            @click="handleSearch"
            class="group flex items-center justify-center px-5 py-2 rounded-lg bg-emerald-500/30 border border-emerald-500/30 text-white hover:text-white hover:bg-emerald-500/20 hover:border-emerald-500/50 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <Search
              class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300"
            />
            <span class="text-[11px] font-bold uppercase tracking-[0.2em]"
              >Search</span
            >
          </button>
        </div>
      </div>
    </div>

    <div class="flex gap-3 mb-6">
      <button
        :disabled="!selectedIds.length"
        type="button"
        @click="showLockModal = true"
        :class="[
          'group flex items-center px-4 py-2 rounded-xl transition-all duration-300',
          selectedIds.length
            ? 'bg-emerald-500/5 border border-emerald-500/20 text-emerald-400/80 hover:text-white hover:bg-emerald-500/20 hover:border-emerald-500/50 shadow-lg hover:shadow-xl cursor-pointer'
            : 'bg-gray-500/10 border border-gray-500 text-gray-300 cursor-not-allowed opacity-60',
        ]"
      >
        <LockKeyholeOpen
          class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform"
        />
        <span class="text-[11px] font-bold uppercase tracking-[0.15em]"
          >{{ actionLabel }} Selected</span
        >
      </button>

      <button
        :disabled="!selectedIds.length"
        type="button"
        @click="showDeleteModal = true"
        :class="[
          'group flex items-center px-4 py-2 rounded-xl transition-all duration-300',
          selectedIds.length
            ? 'bg-red-500/5 border border-red-500/20 text-red-400/80 cursor-pointer hover:text-white hover:bg-red-500/25 hover:border-red-500/50 shadow-lg hover:shadow-xl'
            : 'bg-gray-500/10 border border-gray-500 text-gray-300 cursor-not-allowed opacity-60',
        ]"
      >
        <Trash2
          class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform"
        />
        <span class="text-[11px] font-bold uppercase tracking-[0.15em]"
          >Delete Selected</span
        >
      </button>
    </div>

    <Deletedialog
      v-model="showDeleteModal"
      content="users"
      @confirm="handleDeleteAction"
    />
    <Lockdialog
      v-model="showLockModal"
      :actionLabel="actionLabel"
      @confirm="handleLockAction"
    />
    <Userdetaildialog v-model="showDetailModal" :userDetail="userDetail" />

    <h1 class="text-2xl tracking-widest font-bold text-white/80 mb-5">
      User List
    </h1>
    <div
      class="w-full overflow-x-auto rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl custom-scrollbar"
    >
      <div
        class="px-6 py-4 border-t border-white/10 flex items-center justify-between bg-black/20"
      >
        <span class="text-xs text-white/80 font-bold tracking-widest"
          >SHOWING {{ (page - 1) * per_page + 1 }}
          -
          {{ Math.min(page * per_page, users?.meta?.total ?? 0) }} OF
          {{ users?.meta?.total }} USERS</span
        >
        <div class="flex items-center gap-1">
          <button
            :disabled="!users?.meta?.has_prev"
            @click="page--"
            class="p-2 text-white/40 hover:text-white disabled:opacity-30"
          >
            <ChevronLeft class="w-5 h-5 cursor-pointer" />
          </button>
          <button
            class="px-3 py-1 text-xs font-bold bg-white/10 text-white rounded-md"
          >
            {{ page }}
          </button>
          <button
            class="p-2 text-white hover:text-white disabled:opacity-30"
            @click="page++"
            :disabled="!users?.meta?.has_next"
          >
            <ChevronRight class="w-5 h-5 cursor-pointer" />
          </button>
        </div>
      </div>
      <table class="w-full text-left border-collapse min-w-[900px]">
        <thead>
          <tr class="border-b border-white/10 bg-white/10">
            <th class="px-6 py-4 w-10">
              <input
                type="checkbox"
                :checked="isAllChecked"
                @change="handleCheckAll"
                class="w-4 h-4 rounded border-white/20 bg-white/5 checked:bg-indigo-200 transition-all cursor-pointer accent-indigo-500"
              />
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              ID
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Name
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Email
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Role
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Status
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Created Date
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em] text-center"
            >
              Change Password
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em] text-right"
            >
              Actions
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-white/5">
          <template v-if="isLoading">
            <tr v-for="i in 5" :key="i" class="animate-pulse">
              <td class="px-6 py-4">
                <div
                  class="h-4 w-4 bg-white/10 rounded border border-white/5"
                ></div>
              </td>
              <td class="px-6 py-4">
                <div class="h-3 w-8 bg-white/10 rounded"></div>
              </td>
              <td class="px-6 py-4">
                <div class="h-3 w-40 bg-white/10 rounded"></div>
              </td>
              <td class="px-6 py-4">
                <div class="h-3 w-56 bg-white/10 rounded"></div>
              </td>
              <td class="px-6 py-4">
                <div class="h-6 w-16 bg-white/10 rounded-md"></div>
              </td>
              <td class="px-6 py-4">
                <div class="h-3 w-24 bg-white/10 rounded"></div>
              </td>
              <td v-if="$getAccessToken()" class="px-6 py-4 text-center">
                <div class="flex justify-center">
                  <div class="h-5 w-5 bg-white/10 rounded-full"></div>
                </div>
              </td>
            </tr>
          </template>
          <tr
            v-else-if="users?.data?.length > 0"
            v-for="user in users.data"
            :key="user.id"
            class="group hover:bg-white/4 transition-all duration-300"
          >
            <td class="px-6 py-4">
              <input
                type="checkbox"
                :checked="selectedIds.includes(user.id)"
                :disabled="user.id === loginUser.id"
                @change="handleRowCheck(user.id, $event)"
                class="w-4 h-4 rounded border-white/20 bg-white/5 checked:bg-indigo-500 transition-all cursor-pointer accent-indigo-500"
              />
            </td>
            <td class="px-6 py-4 text-sm font-mono text-white/80">
              {{ user.id }}
            </td>

            <td @click="handleUserDetail(user.id)" class="px-6 py-4">
              <span
                class="text-sm font-medium text-blue-400 cursor-pointer underline"
                >{{ user.name }}</span
              >
            </td>

            <td class="px-6 py-4">
              <span class="text-sm font-medium text-white/80">{{
                user.email
              }}</span>
            </td>

            <td class="px-6 py-4">
              <span
                class="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
              >
                {{ user.role ? "User" : "Admin" }}
              </span>
            </td>

            <td class="px-6 py-4">
              <span
                class="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              >
                {{ user.lock_flg ? "Lock" : "Unlock" }}
              </span>
            </td>

            <td class="px-6 py-4 text-sm text-white/80">
              {{ dayjs(user.created_at).format("DD/MM/YYYY") }}
            </td>

            <td class="px-6 py-4">
              <div class="flex justify-center">
                <NuxtLink
                  :to="`/users/${user.id}/change-password`"
                  class="text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  <Settings class="w-5 h-5" />
                </NuxtLink>
              </div>
            </td>

            <td class="px-6 py-4">
              <div class="flex justify-center">
                <NuxtLink
                  :to="`/users/edit/${user.id}`"
                  class="text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  <Edit class="w-5 h-5" />
                </NuxtLink>
              </div>
            </td>
          </tr>
          <tr v-else>
            <td colspan="9" class="px-6 py-16">
              <div
                class="flex flex-col items-center justify-center text-center"
              >
                <div class="p-4 rounded-full bg-white/5 mb-4">
                  <svg
                    class="w-8 h-8 text-white/20"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                    />
                  </svg>
                </div>
                <p class="text-white/60 text-sm font-medium tracking-wide">
                  No users available at the moment
                </p>
                <p class="text-white/40 text-xs mt-1">
                  Try creating a new user to see it here.
                </p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div
        class="px-6 py-4 border-t border-white/10 flex items-center justify-between bg-black/20"
      >
        <span class="text-xs text-white/80 font-bold tracking-widest"
          >SHOWING {{ (page - 1) * per_page + 1 }}
          -
          {{ Math.min(page * per_page, users?.meta?.total ?? 0) }} OF
          {{ users?.meta?.total }} USERS</span
        >
        <div class="flex items-center gap-1">
          <button
            :disabled="!users?.meta?.has_prev"
            @click="page--"
            class="p-2 text-white/40 hover:text-white disabled:opacity-30"
          >
            <ChevronLeft class="w-5 h-5 cursor-pointer" />
          </button>
          <button
            class="px-3 py-1 text-xs font-bold bg-white/10 text-white rounded-md"
          >
            {{ page }}
          </button>
          <button
            class="p-2 text-white hover:text-white disabled:opacity-30"
            @click="page++"
            :disabled="!users?.meta?.has_next"
          >
            <ChevronRight class="w-5 h-5 cursor-pointer" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style></style>
