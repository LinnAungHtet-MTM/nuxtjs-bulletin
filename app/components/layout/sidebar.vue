<script lang="ts" setup>
import dayjs from "dayjs";
const { isSidebarOpen } = useSidebar();
import {
  CalendarClock,
  ChevronsUpDown,
  LogOut,
  StickyNote,
  User,
  UserRoundPen,
} from "lucide-vue-next";
import { computed, type CSSProperties } from "vue";
import Logoutdialog from "../logoutdialog.vue";

const { $api, $getAccessToken } = useNuxtApp();

const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);
const loginUser = useState<any>("login_user", () => null);
const showLogoutModal = ref(false);

const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
};

const windowWidth = ref(0);

const updateWidth = () => {
  windowWidth.value = window.innerWidth;
};

onMounted(async () => {
  document.addEventListener("click", handleClickOutside);
  loginUser.value = await $api("/api/login_user");

  windowWidth.value = window.innerWidth;
  window.addEventListener("resize", updateWidth);
});

onUnmounted(() => {
  window.removeEventListener("resize", updateWidth);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

const desktopStyle = computed<CSSProperties>(() => {
  if (windowWidth.value >= 1024) {
    return {
      left: isSidebarOpen.value ? "264px" : "88px",
      position: "fixed",
    };
  }
  return {};
});
</script>

<template>
  <aside
    :class="[
      'h-screen fixed top-0 bg-white/5 backdrop-blur-md border-r border-white/10 transition-all duration-300 ease-in-out z-40',
      isSidebarOpen ? 'lg:w-64 w-20' : 'w-0 border-none',
      isOpen ? 'overflow-visible' : 'overflow-hidden',
    ]"
  >
    <div
      :class="['flex flex-col h-full', isSidebarOpen ? 'lg:w-64 w-20' : 'w-0']"
    >
      <div
        class="p-6 flex items-center justify-center lg:justify-start overflow-hidden"
      >
        <h1
          class="text-[23px] font-bold text-white/80 tracking-widest hidden lg:block"
        >
          Bulletin Board
        </h1>
        <div
          class="lg:hidden bg-indigo-500 w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
        >
          B
        </div>
      </div>

      <nav class="flex-1 px-4 space-y-3">
        <NuxtLink
          to="/posts"
          class="flex items-center justify-center lg:justify-start px-4 py-2 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all group"
        >
          <StickyNote
            class="w-5 h-5 lg:mr-3 text-white/70 group-hover:text-indigo-400"
          />
          <span class="hidden lg:block">Post List</span>
        </NuxtLink>

        <NuxtLink
          to="/posts/create"
          class="flex items-center justify-center lg:justify-start px-4 py-2 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all group"
        >
          <StickyNote
            class="w-5 h-5 lg:mr-3 text-white/70 group-hover:text-indigo-400"
          />
          <span class="hidden lg:block">Post Create</span>
        </NuxtLink>

        <NuxtLink
          v-if="!loginUser?.data?.role"
          to="/users"
          class="flex items-center justify-center lg:justify-start px-4 py-2 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all group"
        >
          <User
            class="w-5 h-5 lg:mr-3 text-white/70 group-hover:text-indigo-400"
          />
          <span class="hidden lg:block">User List</span>
        </NuxtLink>

        <NuxtLink
          v-if="!loginUser?.data?.role"
          to="/users/create"
          class="flex items-center justify-center lg:justify-start px-4 py-2 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all group"
        >
          <User
            class="w-5 h-5 lg:mr-3 text-white/70 group-hover:text-indigo-400"
          />
          <span class="hidden lg:block">User Create</span>
        </NuxtLink>
      </nav>

      <div
        ref="dropdownRef"
        class="mt-auto border-t border-white/20 p-4 relative"
      >
        <Teleport v-if="$getAccessToken()" to="body">
          <transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-2 lg:translate-x-2 lg:scale-95"
            enter-to-class="opacity-100 translate-y-0 lg:translate-x-0 lg:scale-100"
          >
            <div
              v-show="isOpen"
              :class="[
                'z-100 transition-all duration-300',
                'fixed left-4 bottom-16 w-52 lg:inset-x-auto',
                'lg:absolute lg:bottom-4 lg:w-56',
              ]"
              :style="desktopStyle"
            >
              <div
                class="bg-[#1a1625]/95 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              >
                <div class="p-1.5 space-y-0.5">
                  <NuxtLink
                    to="/users/profile"
                    class="flex items-center cursor-pointer px-4 py-2.5 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all group"
                  >
                    <UserRoundPen class="w-4 h-4 mr-3 text-indigo-400" />
                    <span class="text-sm font-medium">My Profile</span>
                  </NuxtLink>

                  <p
                    @click="showLogoutModal = true"
                    class="flex items-center cursor-pointer px-4 py-2.5 text-red-400 hover:bg-red-500/10 rounded-xl transition-all group"
                  >
                    <LogOut class="w-4 h-4 mr-3" />
                    <span class="text-sm font-medium">Sign Out</span>
                  </p>

                  <div class="h-px bg-white/10 mx-2 my-1.5"></div>

                  <div
                    class="px-4 py-1.5 flex items-center text-[10px] font-bold uppercase tracking-widest text-white/30"
                  >
                    <CalendarClock class="w-3.5 h-3.5 mr-2" />
                    Last Login:
                    {{
                      dayjs(loginUser?.data?.last_login_at).format("DD/MM/YYYY")
                    }}
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </Teleport>

        <button
          @click="toggleMenu"
          class="w-full flex items-center justify-between p-2 hover:bg-white/5 rounded-xl transition-all"
        >
          <div class="flex items-center min-w-0">
            <img
              :src="loginUser?.data?.profile_path || '/user.jpg'"
              class="w-9 h-9 rounded-full border border-white/20 object-cover shrink-0"
            />
            <span
              v-show="isSidebarOpen"
              class="ml-3 text-sm font-medium text-white/80 truncate hidden lg:block"
            >
              {{ loginUser?.data?.name ?? "Guest" }}
            </span>
          </div>
          <ChevronsUpDown
            v-if="$getAccessToken()"
            v-show="isSidebarOpen"
            class="w-4 h-4 text-white/40 hidden lg:block"
          />
        </button>
      </div>
    </div>
  </aside>
  <Logoutdialog v-model="showLogoutModal" />
</template>

<style></style>
