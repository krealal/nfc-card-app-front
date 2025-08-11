<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id as string

type ProfileUser = {
  id: string
  name: string
  response: string
  messagesCreated: string[]
}

type ProfileMessage = {
  _id: string
  userId: string
  category: string
  text: string
  active: boolean
  weight: number
}

type ProfileResponse = {
  user: ProfileUser
  messages: ProfileMessage[]
}

const { data, error, pending } = useFetch<ProfileResponse>(
  `https://v039kqbli0.execute-api.eu-west-1.amazonaws.com/prod/profile/${id}`,
  { key: `profile-${id}`, server: false }
)

const user = computed(() => data.value?.user)
const messages = computed(() => data.value?.messages ?? [])

</script>

<template>
  <main class="container">
    <div v-if="pending" class="status">Cargando…</div>
    <div v-else-if="error" class="status">Error al cargar</div>
    <div v-else-if="user" class="content">
      <div class="text">{{ user.name }}</div>
      <div class="meta">
        <span class="meta-item">user: {{ user.id }}</span>
        <span class="separator">·</span>
        <span class="meta-item">response: {{ user.response }}</span>
        <span class="separator">·</span>
        <span class="meta-item">creados: {{ user.messagesCreated.length }}</span>
      </div>

      <div class="messages">
      <div v-for="m in messages" :key="m._id">
        <div class="message-item">
          <div class="message-item-content">
              <div class="message-item-content-text">{{ m.text }}</div>
              <div class="message-item-content-meta cards">
                <span class="message-item-content-meta-item">ID: {{ m._id }}</span>
                <span class="message-item-content-meta-item">Peso: {{ m.weight }}</span>
                <span class="message-item-content-meta-item">Activo: {{ m.active ? 'Sí' : 'No' }}</span>
              </div>
              
        </div>
        </div>
      </div>
    </div>
    </div>
  </main>
</template>

<style scoped>
.container {
  min-height: 100vh;
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.content {
  width: 100%;
  max-width: 900px;
}
.text {
  font-size: 2.25rem;
  line-height: 1.2;
  font-weight: 700;
  margin-bottom: 12px;
  text-align: center;
}
.meta {
  font-size: 0.95rem;
  color: #555;
  text-align: center;
}
.meta-item { }
.separator {
  margin: 0 6px;
  color: #aaa;
}
.status {
  font-size: 1rem;
  color: #666;
}
.cards {
    display: flex;
    flex-direction: column;
}

.messages {
    display: flex;
    justify-content: space-around;
}
</style>


