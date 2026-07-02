# Simplify

**Русский:** [README.ru.md](README.ru.md)

> Cross-platform subscription tracker (Netflix, Spotify, cloud services, and more) with spending analytics, filtering, and media uploads.

**Stack:** Expo · React Native · TypeScript · GraphQL · Supabase · Feature-Sliced Design

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Where to Start Reviewing](#-where-to-start-reviewing)
- [Quick Start](#quick-start)
- [Scripts](#scripts)
- [Code Quality & DX](#code-quality--dx)

---

## About

**Simplify** is a subscription manager in one place: add, edit, search and filter subscriptions, visualize spending, and manage your profile. Built as a **production-like** demo with strict typing, layered architecture, a custom UI library, GraphQL codegen, and pre-commit checks.

Target platforms: **iOS**, **Android**, **Web** (Expo + React Native Web).

---

## Features

| Area | What's implemented |
|------|-------------------|
| **Authentication** | Sign up and sign in via Supabase Auth, protected routes, session hydration on startup |
| **Subscriptions** | CRUD via GraphQL, cursor pagination, infinite scroll, search and filters via URL params |
| **Media** | Upload subscription covers and avatars to Supabase Storage with Zod validation |
| **Analytics** | Area, Bar, and Donut charts powered by `react-native-chart-kit` |
| **UI/UX** | Dark / light / system theme, custom drawer menus, Reanimated carousel, toast errors |
| **Forms** | React Hook Form + Zod, controlled fields (`FormControlC*`), input masks |

---

## Tech Stack

### Core

| Category | Technologies |
|----------|-------------|
| **Framework** | [Expo 54](https://expo.dev), [React Native 0.81](https://reactnative.dev), [React 19](https://react.dev) |
| **Language** | TypeScript (strict) |
| **Navigation** | [Expo Router 6](https://docs.expo.dev/router/introduction/) — file-based routing, typed routes, `Stack.Protected` |
| **Styling** | [NativeWind 4](https://www.nativewind.dev) + Tailwind CSS, [tailwind-variants](https://www.tailwind-variants.org) |
| **UI primitives** | [Gluestack UI](https://gluestack.io), Lucide Icons |

### Data & State

| Category | Technologies |
|----------|-------------|
| **API** | [Apollo Client 4](https://www.apollographql.com/docs/react/) + GraphQL |
| **Codegen** | [GraphQL Code Generator](https://the-guild.dev/graphql/codegen) — near-operation-file preset, typed document nodes |
| **Auth & Storage** | [Supabase JS](https://supabase.com/docs/reference/javascript) |
| **Server state** | [TanStack Query 5](https://tanstack.com/query) — file uploads |
| **Client state** | [Zustand 5](https://zustand.docs.pmnd.rs) — auth, theme (persisted in AsyncStorage) |

### Forms & Validation

| Category | Technologies |
|----------|-------------|
| **Forms** | [React Hook Form 7](https://react-hook-form.com) |
| **Validation** | [Zod 4](https://zod.dev), `@hookform/resolvers` |

### Animations & UX

| Category | Technologies |
|----------|-------------|
| **Animations** | [Reanimated 4](https://docs.swmansion.com/react-native-reanimated/), [Legend App Motion](https://legendapp.com/open-source/motion/) |
| **Carousel** | `react-native-reanimated-carousel` |
| **Infinite scroll** | `rn-scroll-viewport-tracker` |
| **Debounce** | `use-debounce` |

### Developer Tooling

ESLint 9 (flat config) · TypeScript ESLint strict · Prettier · Husky · lint-staged · React Compiler (experimental)

---

## Architecture

The project follows **[Feature-Sliced Design (FSD)](https://feature-sliced.design/)**. Layers are isolated: upper layers import only from lower ones.

```mermaid
flowchart TB
    subgraph routes["routes/ — Expo Router"]
        R["_layout.tsx, (auth), (tabs)"]
    end

    subgraph app["app/ — providers"]
        P["Apollo, QueryClient, Gluestack, ChartKit"]
    end

    subgraph pages["pages/ — screen composition"]
        PG["home, charts, profile, subscription/*"]
    end

    subgraph widgets["widgets/ — large UI blocks"]
        W["header, layouts, subscription-carousel"]
    end

    subgraph features["features/ — user scenarios"]
        F["sign-in, sign-up, subscription-*, profile-update"]
    end

    subgraph entities["entities/ — business entities"]
        E["profile, subscription"]
    end

    subgraph shared["shared/ — infrastructure"]
        S["ui-kit, api, lib, hooks"]
    end

    routes --> pages
    pages --> widgets
    pages --> features
    widgets --> features
    widgets --> entities
    features --> entities
    features --> shared
    entities --> shared
    app --> shared
    routes --> app
```

### Data Flow (simplified)

```mermaid
sequenceDiagram
    participant UI as Feature / Page
    participant Apollo as Apollo Client
    participant GQL as GraphQL API
    participant SB as Supabase Auth / Storage

    UI->>Apollo: useQuery / useMutation (.gql → codegen)
    Apollo->>GQL: HTTP + Bearer token
    GQL-->>Apollo: typed response
    Apollo-->>UI: cache update (optimistic / manual)

    UI->>SB: upload avatar / subscription image
    SB-->>UI: public URL → mutation update
```

### Key Architectural Decisions

- **Separation of concerns:** GraphQL for entity CRUD, TanStack Query for Storage side effects.
- **URL as filter source:** subscription search and filters sync with router query params ([`QueryFilter`](src/shared/ui/query-filter/ui/query-filter.tsx)).
- **Manual Apollo Cache updates** after create/update/delete mutations — no unnecessary refetches.
- **Custom UI kit** in `shared/ui` — reusable primitives built on Gluestack + NativeWind.

---

## Project Structure

```
simplify-expo/
├── routes/                  # Expo Router entry points (thin wrappers over pages)
│   ├── _layout.tsx          # Root layout, providers, auth guard
│   ├── (auth)/              # sign-in, sign-up
│   └── (tabs)/              # home, subscription/*, charts, profile
│
├── src/
│   ├── app/providers/       # Apollo, Gluestack, ChartKit
│   ├── pages/               # Screens (features + widgets composition)
│   ├── widgets/             # Header, layouts, carousel
│   ├── features/            # User scenarios (sign-in, subscription-create, …)
│   ├── entities/            # profile, subscription (+ .gql, api, hooks)
│   └── shared/
│       ├── api/             # Apollo, Supabase, auth store, query client
│       ├── ui/              # UI kit (~30 components)
│       ├── lib/             # utils, zod helpers
│       └── hooks/
│
├── assets/                  # Roboto fonts, icons, splash
├── codegen.ts               # GraphQL Code Generator config
├── tailwind.config.js       # Design tokens (light/dark)
└── eslint.config.cjs        # Strict lint rules
```

---

## 🔍 Where to Start Reviewing

Below are files that best showcase the approach to architecture, typing, and UX. Links point directly into the repository.

### Entry Point & Infrastructure

| File | Why it's worth reading |
|------|------------------------|
| [`routes/_layout.tsx`](routes/_layout.tsx) | Root layout: providers, splash screen, `Stack.Protected` for auth |
| [`src/shared/api/apollo-client.ts`](src/shared/api/apollo-client.ts) | Apollo + auth link with Supabase Bearer token |
| [`src/shared/api/auth/hooks/useHydration.ts`](src/shared/api/auth/hooks/useHydration.ts) | Session hydration and `onAuthStateChange` subscription |
| [`codegen.ts`](codegen.ts) | GraphQL codegen: near-operation-file, typed document nodes |

### Entities & API Layer

| File | Why it's worth reading |
|------|------------------------|
| [`src/entities/subscription/api/queries.gql`](src/entities/subscription/api/queries.gql) | GraphQL operations with cursor pagination |
| [`src/entities/subscription/hooks/useSubscriptionListOptions.ts`](src/entities/subscription/hooks/useSubscriptionListOptions.ts) | Wiring URL filters to GraphQL variables |
| [`src/entities/subscription/api/api.ts`](src/entities/subscription/api/api.ts) | Upload/delete images in Storage with Zod validation |
| [`src/entities/profile/model/store.ts`](src/entities/profile/model/store.ts) | Profile Zustand store |

### Features — Business Logic

| File | Why it's worth reading |
|------|------------------------|
| [`src/features/subscription-list/hooks/useSubscriptionList.ts`](src/features/subscription-list/hooks/useSubscriptionList.ts) | Cursor pagination + `fetchMore` + cache merge |
| [`src/features/subscription-list/ui/subscription-list.tsx`](src/features/subscription-list/ui/subscription-list.tsx) | List: search, filters, infinite scroll via viewport tracker |
| [`src/features/subscription-create/hooks/useSubscriptionCreate.ts`](src/features/subscription-create/hooks/useSubscriptionCreate.ts) | Form + mutation + image upload + cache update |
| [`src/features/profile-update/hooks/useProfileUpdate.ts`](src/features/profile-update/hooks/useProfileUpdate.ts) | Profile and avatar update (upload / delete) |
| [`src/features/sign-in/ui/sign-in.tsx`](src/features/sign-in/ui/sign-in.tsx) | Typical auth flow: RHF + Zod + TanStack mutation |

### UI Kit (Custom Components)

| File | Why it's worth reading |
|------|------------------------|
| [`src/shared/ui/index.ts`](src/shared/ui/index.ts) | Public API of the UI library |
| [`src/shared/ui/form-control/ui/form-control-c-text-field.tsx`](src/shared/ui/form-control/ui/form-control-c-text-field.tsx) | FormControl + React Hook Form integration |
| [`src/shared/ui/query-filter/ui/query-filter.tsx`](src/shared/ui/query-filter/ui/query-filter.tsx) | URL-based filters + debounce |
| [`src/shared/ui/theme-switcher/lib/theme-store.ts`](src/shared/ui/theme-switcher/lib/theme-store.ts) | Theme persistence in AsyncStorage |
| [`src/shared/ui/file-uploader/hooks/useImagePicker.ts`](src/shared/ui/file-uploader/hooks/useImagePicker.ts) | Image picker + Zod type guard |

### Widgets & Pages

| File | Why it's worth reading |
|------|------------------------|
| [`src/widgets/layouts/default/ui/default.tsx`](src/widgets/layouts/default/ui/default.tsx) | Tab navigation via Expo Router UI + avatar in tab bar |
| [`src/widgets/subscription-carousel/ui/subscription-carousel.tsx`](src/widgets/subscription-carousel/ui/subscription-carousel.tsx) | Reanimated carousel with adaptive sizing |
| [`src/widgets/header/ui/header-drawer.tsx`](src/widgets/header/ui/header-drawer.tsx) | Drawer menu, theme switcher, logout |
| [`src/pages/charts/ui/charts.tsx`](src/pages/charts/ui/charts.tsx) | Analytics: responsive charts |

### Configuration & Quality

| File | Why it's worth reading |
|------|------------------------|
| [`eslint.config.cjs`](eslint.config.cjs) | Strict TS, React Compiler, perfectionist sort |
| [`tailwind.config.js`](tailwind.config.js) | Design tokens, dark mode, chart colors |
| [`.husky/pre-commit`](.husky/pre-commit) | lint-staged + `tsc` before commit |

---

## Quick Start

### Requirements

- Node.js 20+
- npm
- Expo Go (mobile devices) or iOS / Android emulator

### Installation

```bash
git clone <repository-url>
cd simplify-expo
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_GRAPHQL_URL=<your-graphql-endpoint>
EXPO_PUBLIC_SUPABASE_API_URL=<supabase-project-url>
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<supabase-anon-key>
EXPO_PUBLIC_SUPABASE_BUCKET_ID=<storage-bucket-id>
```

> The backend (GraphQL API + Supabase) is not included in this repository — the app is designed to connect to an external API.

### GraphQL Codegen

After starting the GraphQL server at `localhost:8080`:

```bash
npm run codegen
```

Generated types appear next to `.gql` files in `__generated__/` folders.

### Running the App

```bash
# Metro bundler (iOS / Android / Web)
npm start

# Web only on port 3000
npm run start:web
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run start:web` | Web version at `localhost:3000` |
| `npm run codegen` | Generate TypeScript types from GraphQL |
| `npm run lint:fix` | ESLint + Prettier with auto-fix |
| `npm run tsc` | Type check without emit |
| `npm run prebuild` | Expo prebuild for native projects |

---

## Code Quality & DX

- **TypeScript strict** — no `any` by default, Expo Router typed routes.
- **React Compiler** — enabled in `app.json` experiments.
- **ESLint strict + Prettier** — consistent type imports/exports, import sorting (perfectionist).
- **Pre-commit hook** — `lint-staged` + full `tsc` check.
- **Path aliases** — `~/` → `src/` ([`tsconfig.json`](tsconfig.json)).
- **FSD segments** — inside slices: `ui/`, `hooks/`, `model/`, `config/`, `api/`.

---

## Contact

This pet project demonstrates skills in **React Native / Expo**, **TypeScript**, **GraphQL**, and **frontend architecture**. Feedback on the code is welcome.
