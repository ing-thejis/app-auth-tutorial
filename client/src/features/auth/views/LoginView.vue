<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import { useAuthStore } from "../stores/auth"
import { getErrorMessage } from "@/shared/utils/error-handler"

const router = useRouter()
const authStore = useAuthStore()

const email = ref("")
const password = ref("")
const loading = ref(false)
const error = ref("")

async function handleLogin() {
  loading.value = true
  error.value = ""
  try {
    await authStore.login({ email: email.value, password: password.value })
    router.push("/")
  } catch (e: unknown) {
    error.value = getErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-950 dark:to-slate-900"
  >
    <div
      class="max-w-md w-full glass-card p-8 rounded-2xl animate-in fade-in zoom-in duration-500"
    >
      <div class="text-center mb-8">
        <h1
          class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2"
        >
          Welcome Back
        </h1>
        <p class="text-slate-500 dark:text-slate-400">
          Please enter your details to sign in
        </p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div
          v-if="error"
          class="p-3 text-sm bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg"
        >
          {{ error }}
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-slate-700 dark:text-slate-300"
            >Email Address</label
          >
          <input
            v-model="email"
            type="email"
            required
            class="input-field"
            placeholder="you@example.com"
          />
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-slate-700 dark:text-slate-300"
            >Password</label
          >
          <input
            v-model="password"
            type="password"
            required
            class="input-field"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="btn-primary w-full flex items-center justify-center"
        >
          <span
            v-if="loading"
            class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"
          ></span>
          {{ loading ? "Signing in..." : "Sign In" }}
        </button>
      </form>

      <div class="mt-8 text-center">
        <p class="text-sm text-slate-500 dark:text-slate-400">
          Don't have an account?
          <router-link
            to="/register"
            class="text-indigo-600 hover:text-indigo-500 font-medium transition-colors"
            >Sign up for free</router-link
          >
        </p>
      </div>
    </div>
  </div>
</template>
