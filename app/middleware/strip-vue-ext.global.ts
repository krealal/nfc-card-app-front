import { defineNuxtRouteMiddleware, navigateTo } from "nuxt/app"

export default defineNuxtRouteMiddleware((to) => {
  if (to.path.endsWith('.vue')) {
    const cleanedPath = to.path.replace(/\.vue$/, '') || '/'
    return navigateTo(cleanedPath, { redirectCode: 301 })
  }
})


