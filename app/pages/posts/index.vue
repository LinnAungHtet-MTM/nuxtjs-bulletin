<script lang="ts" setup>
import dayjs from "dayjs";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardPlus,
  Edit,
  FileDown,
  FolderPlus,
  RefreshCcw,
  Search,
  Trash2,
} from "lucide-vue-next";
import { useToast } from "vue-toastification";
import Deletedialog from "~/components/deletedialog.vue";
import type { ApiResponse, PostResponse, UserResponse } from "~/types/authType";
const { $api, $getAccessToken } = useNuxtApp();

const page = ref(1);
const per_page = ref(10);
const posts = ref<any>(null);
const postName = ref(null);
const description = ref(null);
const status = ref("");
const startDate = ref(null);
const endDate = ref(null);
const filters = ref({});
const startDateInput = ref<HTMLInputElement | null>(null);
const showDeleteModal = ref(false);
const showLockModal = ref(false);
const showDetailModal = ref(false);
const postDetail = ref({});
const toast = useToast();
const selectedIds = ref<number[]>([]);
const loginUser = ref<any>(null);
const isLoading = ref(false);

const openStartDatePicker = () => {
  startDateInput.value?.showPicker();
};

const currentPageIds = computed(
  () => posts.value?.data.map((post: any) => post.id) || [],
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

const handleDeleteAction = async () => {
  try {
    const res = await $api<ApiResponse>("/api/posts/delete", {
      method: "DELETE",
      body: {
        post_ids: selectedIds.value,
      },
    });
    showDeleteModal.value = false;
    toast.success(res.message);
    await fetchPosts();
    selectedIds.value = [];
  } catch (error) {
    console.error(error);
  }
};

const handleDownload = async () => {
  const res = await $api<Blob>("/api/posts/export", {
    method: "POST",
    body: {
      post_ids: selectedIds.value,
    },
    responseType: "blob",
  });
  const blob = new Blob([res], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "posts.csv";
  a.click();

  window.URL.revokeObjectURL(url);
};

const handlePostDetail = async (postId: number) => {
  try {
    showDetailModal.value = true;
    const res = await $api<PostResponse>(`/api/posts/${postId}`);
    postDetail.value = res.data;
  } catch (error) {
    console.error(error);
  }
};

const fetchSearchPosts = async () => {
  posts.value = await $api("/api/posts/search", {
    method: "POST",
    body: filters.value,
    params: {
      page: page.value,
      per_page: per_page.value,
    },
  });
};

const fetchPosts = async () => {
  try {
    isLoading.value = true;
    posts.value = await $api("/api/posts", {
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
  postName.value = null;
  description.value = null;
  status.value = "";
  startDate.value = null;
  endDate.value = null;

  page.value = 1;
  filters.value = {};
  await fetchPosts();
};

const handleSearch = async () => {
  page.value = 1;

  filters.value = {
    title: postName.value || undefined,
    description: description.value || undefined,
    status: status.value ? Number(status.value) : undefined,
    date: startDate.value || undefined,
  };
  await fetchSearchPosts();
};
watch(page, fetchPosts);

onMounted(() => {
  fetchPosts();
  fetchLoginUser();
});
</script>

<template>
  <div class="w-full">
    <div
      v-if="$getAccessToken()"
      class="mb-6 p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl text-white/80"
    >
      <div class="flex items-center mb-6 gap-2">
        <Search class="w-5 h-5" />
        <h2 class="text-lg font-semibold tracking-widest">Search Filters</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="space-y-2">
          <label class="text-sm text-white/80 ml-1">Post Name</label>
          <input
            v-model="postName"
            type="text"
            placeholder="Enter Post Name"
            class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none transition-all placeholder:text-white/40 shadow-lg"
          />
        </div>

        <div class="space-y-2">
          <label class="text-sm text-white/80 ml-1">Post Description</label>
          <input
            v-model="description"
            type="email"
            placeholder="Enter Post Description"
            class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none transition-all placeholder:text-white/40 shadow-lg"
          />
        </div>

        <div class="space-y-2 relative group w-full">
          <label class="text-sm text-white/80 ml-1">Post Status</label>

          <div class="relative">
            <select
              v-model="status"
              class="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none transition-all text-white appearance-none cursor-pointer hover:bg-black/50 shadow-lg"
            >
              <option value="" class="bg-[#1a1625] text-white/60">
                Select Status
              </option>
              <option value="1" class="bg-[#1a1625] text-white">Active</option>
              <option value="0" class="bg-[#1a1625] text-white">
                Inactive
              </option>
            </select>

            <div
              class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/40"
            >
              <ChevronDown class="w-4 h-4" />
            </div>
          </div>
        </div>
        <div>
          <label class="text-sm text-white/80 ml-1">Post Date</label>
          <div class="relative w-full">
            <input
              v-model="startDate"
              type="date"
              ref="startDateInput"
              @click="openStartDatePicker"
              class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white/80 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all cursor-pointer shadow-lg scheme-dark"
            />
            <div
              class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-hover:text-white/40 transition-colors"
            >
              <CalendarIcon class="w-4 h-4" />
            </div>
          </div>
        </div>

        <div class="flex items-end gap-4 mt-4">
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
      <NuxtLink
        to="/posts/create"
        class="group flex items-center px-4 py-2 rounded-xl transition-all duration-300 bg-emerald-500/5 border border-emerald-500/20 text-emerald-400/80 hover:text-white hover:bg-emerald-500/20 hover:border-emerald-500/50 shadow-lg hover:shadow-xl cursor-pointer"
      >
        <ClipboardPlus
          class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform"
        />
        <span class="text-[11px] font-bold uppercase tracking-[0.15em]"
          >Create</span
        >
      </NuxtLink>

      <NuxtLink
        to="/posts/upload"
        type="button"
        @click="showLockModal = true"
        class="group flex items-center px-4 py-2 rounded-xl transition-all duration-300 bg-emerald-500/5 border border-emerald-500/20 text-emerald-400/80 hover:text-white hover:bg-emerald-500/20 hover:border-emerald-500/50 shadow-lg hover:shadow-xl cursor-pointer"
      >
        <FolderPlus
          class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform"
        />
        <span class="text-[11px] font-bold uppercase tracking-[0.15em]"
          >Upload</span
        >
      </NuxtLink>

      <button
        :disabled="!selectedIds.length"
        @click="handleDownload"
        type="button"
        :class="[
          'group flex items-center px-4 py-2 rounded-xl transition-all duration-300',
          selectedIds.length
            ? 'bg-emerald-500/5 border border-emerald-500/20 text-emerald-400/80 hover:text-white hover:bg-emerald-500/20 hover:border-emerald-500/50 shadow-lg hover:shadow-xl cursor-pointer'
            : 'bg-gray-500/10 border border-gray-500 text-gray-300 cursor-not-allowed opacity-60',
        ]"
      >
        <FileDown
          class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform"
        />
        <span class="text-[11px] font-bold uppercase tracking-[0.15em]"
          >Download</span
        >
      </button>

      <button
        v-if="$getAccessToken()"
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
      content="posts"
      @confirm="handleDeleteAction"
    />
    <Postdetaildialog v-model="showDetailModal" :postDetail="postDetail" />

    <h1 class="text-2xl tracking-widest font-bold text-white/80 mb-5">
      Post List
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
          {{ Math.min(page * per_page, posts?.meta?.total ?? 0) }} OF
          {{ posts?.meta?.total }} POSTS</span
        >
        <div class="flex items-center gap-1">
          <button
            :disabled="!posts?.meta?.has_prev"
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
            :disabled="!posts?.meta?.has_next"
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
              Post Title
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Post Description
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Post Status
            </th>
            <th
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Post Date
            </th>
            <th
              v-if="$getAccessToken()"
              class="px-6 py-4 text-[11px] font-bold text-white/80 uppercase tracking-[0.2em]"
            >
              Post Edit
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
            v-else-if="posts?.data?.length > 0"
            v-for="post in posts.data"
            :key="post.id"
            class="group hover:bg-white/4 transition-all duration-300"
          >
            <td class="px-6 py-4">
              <input
                type="checkbox"
                :checked="selectedIds.includes(post.id)"
                @change="handleRowCheck(post.id, $event)"
                class="w-4 h-4 rounded border-white/20 bg-white/5 checked:bg-indigo-500 transition-all cursor-pointer accent-indigo-500"
              />
            </td>
            <td class="px-6 py-4 text-sm font-mono text-white/80">
              {{ post.id }}
            </td>

            <td @click="handlePostDetail(post.id)" class="px-6 py-4">
              <span
                class="text-sm font-medium text-blue-400 cursor-pointer underline"
                >{{ post.title }}</span
              >
            </td>

            <td class="px-6 py-4">
              <span class="text-sm font-medium text-white/80">{{
                post.description
              }}</span>
            </td>

            <td class="px-6 py-4">
              <span
                class="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
              >
                {{ post.status ? "Active" : "Inactive" }}
              </span>
            </td>

            <td class="px-6 py-4 text-sm text-white/80">
              {{ dayjs(post.created_at).format("DD/MM/YYYY") }}
            </td>

            <td v-if="$getAccessToken()" class="px-6 py-4">
              <div class="flex justify-center">
                <NuxtLink
                  :to="`/posts/edit/${post.id}`"
                  class="text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  <Edit class="w-5 h-5" />
                </NuxtLink>
              </div>
            </td>
          </tr>
          <tr v-else>
            <td :colspan="$getAccessToken() ? 7 : 6" class="px-6 py-16">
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
                  No posts available at the moment
                </p>
                <p class="text-white/40 text-xs mt-1">
                  Try creating a new post to see it here.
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
          {{ Math.min(page * per_page, posts?.meta?.total ?? 0) }} OF
          {{ posts?.meta?.total }} POSTS</span
        >
        <div class="flex items-center gap-1">
          <button
            :disabled="!posts?.meta?.has_prev"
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
            :disabled="!posts?.meta?.has_next"
          >
            <ChevronRight class="w-5 h-5 cursor-pointer" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style></style>
