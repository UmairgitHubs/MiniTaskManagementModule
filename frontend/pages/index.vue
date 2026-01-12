<script setup lang="ts">
const authStore = useAuthStore()
const router = useRouter()

onMounted(() => {
  if (authStore.isAuthenticated) {
    router.push('/tasks')
  } else {
    router.push('/login')
  }
})
</script>

<template>
  <div>Redirecting...</div>
</template>

