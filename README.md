# vue-module-federation

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vue 3](https://img.shields.io/badge/Vue-3-42b883?logo=vue.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Module Federation](https://img.shields.io/badge/Module_Federation-vite--plugin-f97316)

**[Live demo](https://bizhev.github.io/vue-module-federation/)**

Monorepo with two independent Vue 3 apps communicating via **Module Federation** — the same architecture used in production at МС ДИАС.

---

## Architecture

```
Browser
├── shell (port 3000)   — host app, loads remote components at runtime
└── remote (port 3001)  — exposes ProductCard and UserBadge
```

```
                    ┌─────────────────────┐
                    │      shell app      │
                    │                     │
  user visits ───▶  │  ProductsPage.vue   │──── fetch ────▶  remoteEntry.js
                    │  UsersPage.vue      │                       │
                    │                     │              resolve components
                    └─────────────────────┘                       │
                                                    ┌─────────────┴──────────┐
                                                    │       remote app       │
                                                    │  ProductCard.vue       │
                                                    │  UserBadge.vue         │
                                                    └────────────────────────┘
```

**Key point:** shell does not contain remote component code. It fetches `remoteEntry.js` from the remote URL at runtime — remote can be redeployed independently without rebuilding shell.

---

## What this demonstrates

| Concept | Implementation |
|---------|---------------|
| Module Federation | `@originjs/vite-plugin-federation` — `exposes` in remote, `remotes` in shell |
| Independent deploy | Remote URL configured via `VITE_REMOTE_URL` env var — swap without rebuild |
| Lazy loading | `defineAsyncComponent(() => import('remote/ProductCard'))` |
| Shared dependencies | `shared: ['vue']` — single Vue instance across both apps |
| TypeScript | `declare module 'remote/ProductCard'` — typed remote imports |
| `<Suspense>` | Async boundary while remote component loads |

---

## Why Module Federation

In a standard monorepo, all teams build together and deploy together. With Module Federation:

- **Remote** team ships `ProductCard` independently — no shell rebuild required
- **Shell** always gets the latest remote version on next page load
- Each app has its own CI/CD pipeline, its own release cycle

This is the pattern used when МС ДИАС split the platform into independently deployable feature modules.

---

## Project structure

```
packages/
├── remote/
│   ├── src/components/
│   │   ├── ProductCard.vue    ← exposed via federation
│   │   └── UserBadge.vue      ← exposed via federation
│   └── vite.config.ts         ← federation({ exposes: {...} })
└── shell/
    ├── src/pages/
    │   ├── ProductsPage.vue   ← loads ProductCard from remote
    │   └── UsersPage.vue      ← loads UserBadge from remote
    └── vite.config.ts         ← federation({ remotes: { remote: VITE_REMOTE_URL } })
```

---

## Getting started

```bash
npm install

# run both apps in separate terminals
npm run dev:remote   # http://localhost:3001
npm run dev:shell    # http://localhost:3000
```

Shell fetches `remoteEntry.js` from `http://localhost:3001` in dev mode.

---

## Deploy

Both apps are built into a single GitHub Pages artifact:

```
dist/                ← shell app (site root)
dist/remote/         ← remote app assets including remoteEntry.js
```

Shell's production config points to `https://bizhev.github.io/vue-module-federation/remote/assets/remoteEntry.js`.
