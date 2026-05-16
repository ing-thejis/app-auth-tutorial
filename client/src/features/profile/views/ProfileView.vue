<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../auth/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

function handleLogout() {
  authStore.logout();
  router.push('/login');
}
</script>

<template>
  <div class="max-w-4xl mx-auto p-8">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
      <button @click="handleLogout" class="px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
        Logout
      </button>
    </div>

    <div class="glass-card p-8 rounded-2xl">
      <div class="flex items-center space-x-6">
        <div class="w-24 h-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-3xl font-bold">
          {{ authStore.user?.profile?.firstName?.charAt(0) || 'U' }}
        </div>
        <div>
          <h2 class="text-xl font-semibold text-slate-900 dark:text-white">
            {{ authStore.user?.profile?.firstName }} {{ authStore.user?.profile?.lastName }}
          </h2>
          <p class="text-slate-500 dark:text-slate-400">{{ authStore.user?.email }}</p>
          <span class="inline-block mt-2 px-3 py-1 text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full">
            {{ authStore.user?.role }}
          </span>
        </div>
      </div>
      
      <div class="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-6 text-center">
        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <p class="text-sm text-slate-500 dark:text-slate-400 mb-1">Status</p>
          <p class="font-semibold text-green-500">Active</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <p class="text-sm text-slate-500 dark:text-slate-400 mb-1">ID</p>
          <p class="font-semibold text-slate-900 dark:text-white">#{{ authStore.user?.id?.slice(0, 8) }}</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <p class="text-sm text-slate-500 dark:text-slate-400 mb-1">Created</p>
          <p class="font-semibold text-slate-900 dark:text-white">Today</p>
        </div>
      </div>
    </div>
  </div>
</template>
