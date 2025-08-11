<script setup lang="ts">
import { useFetch } from 'nuxt/app'
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id as string


type ApiResponse = {
  message: {
    userId: string
    messageId: string
    category: string
    text: string
    active: boolean
    weight: number
  }
}

const { data, error, pending } = useFetch<ApiResponse>(
  `https://v039kqbli0.execute-api.eu-west-1.amazonaws.com/prod/${id}`,
  { key: `message-${id}`, server: false }
)

const message = computed(() => data.value?.message)
</script>

<template>
  <main class="container">
    <div v-if="pending" class="status">Cargando…</div>
    <div v-else-if="error" class="status">Error al cargar</div>
    <div v-else-if="message" class="content">
      <div class="text">{{ message.text }}</div>
      <div class="meta">
        <span class="meta-item">{{ message.category }}</span>
        <span class="separator">·</span>
        <NuxtLink class="meta-item" :to="`/profile/${message.userId}`">
          user: {{ message.userId }}
        </NuxtLink>
        <span class="separator">·</span>
        <span class="meta-item">msg: {{ message.messageId }}</span>
      </div>
    </div>
  </main>
  
</template>

<style scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
}
.content {
  text-align: center;
}
.text {
  font-size: 3rem;
  line-height: 1.2;
  font-weight: 700;
  margin-bottom: 12px;
}
.meta {
  font-size: 0.9rem;
  color: #555;
}
.separator {
  margin: 0 6px;
  color: #aaa;
}
.status {
  font-size: 1rem;
  color: #666;
}
</style>


