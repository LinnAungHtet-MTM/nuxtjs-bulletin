import { onMounted } from "vue";

export const useSidebar = () => {
  const isSidebarOpen = useState("isSidebarOpen", () => true);

  const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value;
  };

  onMounted(() => {
    if (window.innerWidth < 1024) {
      isSidebarOpen.value = false;
    }
  });

  return { isSidebarOpen, toggleSidebar };
};
