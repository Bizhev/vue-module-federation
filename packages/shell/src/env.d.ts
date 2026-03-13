/// <reference types="vite/client" />

// Type declarations for remote modules loaded via Module Federation
declare module 'remote/ProductCard' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{ title: string; price: string; category: string }>
  export default component
}

declare module 'remote/UserBadge' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{ name: string; role: string }>
  export default component
}
