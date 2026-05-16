<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import { useAuthStore } from "../stores/auth"
import { getErrorMessage } from "@/shared/utils/error-handler"

const router = useRouter()
const authStore = useAuthStore()

const firstName = ref("")
const lastName = ref("")
const email = ref("")
const password = ref("")
const loading = ref(false)
const error = ref("")

async function handleRegister() {
  loading.value = true
  error.value = ""
  try {
    await authStore.register({
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      password: password.value
    })
    router.push("/")
  } catch (e: unknown) {
    error.value = getErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-950 dark:to-slate-900">
    <div class="max-w-md w-full glass-card p-8 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Create Account</h1>
        <p class="text-slate-500 dark:text-slate-400">Join us to experience the best platform</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div v-if="error" class="p-3 text-sm bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg">
          {{ error }}
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-2">
            <label class="text-sm font-medium text-slate-700 dark:text-slate-300">First Name</label>
            <input v-model="firstName" type="text" required class="input-field" placeholder="John" />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Last Name</label>
            <input v-model="lastName" type="text" class="input-field" placeholder="Doe" />
          </div>
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
          <input v-model="email" type="email" required class="input-field" placeholder="you@example.com" />
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
          <input v-model="password" type="password" required class="input-field" placeholder="••••••••" />
          <p class="text-[11px] text-slate-400">Must be at least 8 characters long</p>
        </div>

        <button type="submit" :disabled="loading" class="btn-primary w-full flex items-center justify-center pt-3">
          <span v-if="loading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></span>
          {{ loading ? 'Creating account...' : 'Create Account' }}
        </button>
      </form>

      <div class="mt-8 text-center">
        <p class="text-sm text-slate-500 dark:text-slate-400">
          Already have an account? 
          <router-link to="/login" class="text-indigo-600 hover:text-indigo-500 font-medium transition-colors">Sign in</router-link>
        </p>
      </div>
    </div>
  </div>
</template>
