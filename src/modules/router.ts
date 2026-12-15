import { routes, handleHotUpdate } from 'vue-router/auto-routes'
import { createRouter, createWebHashHistory } from 'vue-router'
import { Plugin } from 'vue'

export const install: Plugin = (app) => {
  const router = createRouter({
    history: createWebHashHistory(),
    routes,
  })

  if (import.meta.hot) {
    handleHotUpdate(router)
  }

  app.use(router)
}
