import { createRouter, createWebHistory } from "vue-router"
import { useAuthStore } from "@/features/auth/stores/auth"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/features/profile/views/ProfileView.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/login",
      name: "login",
      component: () => import("@/features/auth/views/LoginView.vue"),
    },
    {
      path: "/register",
      name: "register",
      component: () => import("@/features/auth/views/RegisterView.vue"),
    },
  ],
})

router.beforeEach((to, _, next) => {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next("/login")
  } else if (
    (to.name === "login" || to.name === "register") &&
    authStore.isAuthenticated
  ) {
    next("/")
  } else {
    next()
  }
})

export default router
