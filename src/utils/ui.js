import { ref } from 'vue'

export const sidebarOpen = ref(false)
export const searchOpen = ref(false)

export function closeSidebar() { sidebarOpen.value = false }
