<template>
  <div class="flex min-h-screen bg-background-gradient relative">
    <Sidebar />

    <main
      :class="[
        'flex-1 flex flex-col transition-all duration-300 min-w-0',
        isSidebarOpen ? 'lg:ml-64 ml-20' : 'ml-0'
      ]"
    >
      <header class="p-6 flex items-center gap-4">
        <button
          @click="toggleSidebar"
          class="p-2 bg-white/10 backdrop-blur-md border cursor-pointer border-white/20 rounded-lg text-white/80 hover:bg-white/20 transition-all"
        >
          <PanelRightOpen class="w-6 h-6" />
        </button>
      </header>

      <div class="flex-1 p-6 pt-0">
         <slot />
      </div>
    </main>
  </div>
</template>

<script lang="ts" setup>
import { PanelRightOpen } from 'lucide-vue-next';
import Sidebar from '~/components/layout/sidebar.vue';
const { isSidebarOpen, toggleSidebar } = useSidebar()
</script>