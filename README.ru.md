# Simplify

**English:** [README.md](README.md)

> Кроссплатформенное приложение для учёта подписок (Netflix, Spotify, облачные сервисы и т.д.) с аналитикой расходов, фильтрацией и загрузкой медиа.

**Стек:** Expo · React Native · TypeScript · GraphQL · Supabase · Feature-Sliced Design

---

## Оглавление

- [О проекте](#о-проекте)
- [Основные возможности](#основные-возможности)
- [Стек технологий](#стек-технологий)
- [Архитектура](#архитектура)
- [Структура проекта](#структура-проекта)
- [С чего начать ревью](#-с-чего-начать-ревью)
- [Быстрый старт](#быстрый-старт)
- [Скрипты](#скрипты)
- [Качество кода и DX](#качество-кода-и-dx)

---

## О проекте

**Simplify** — менеджер подписок в одном месте: добавление, редактирование, поиск и фильтрация, визуализация трат и управление профилем. Приложение собрано как **production-like** демо: строгая типизация, слоистая архитектура, собственная UI-библиотека, codegen для GraphQL и pre-commit проверки.

Целевые платформы: **iOS**, **Android**, **Web** (Expo + React Native Web).

---

## Основные возможности

| Раздел | Что реализовано |
|--------|-----------------|
| **Аутентификация** | Регистрация и вход через Supabase Auth, защищённые маршруты, гидратация сессии при старте |
| **Подписки** | CRUD через GraphQL, cursor-пагинация, бесконечная прокрутка, поиск и фильтры через URL-параметры |
| **Медиа** | Загрузка обложек подписок и аватаров в Supabase Storage с валидацией через Zod |
| **Аналитика** | Area, Bar и Donut charts на базе `react-native-chart-kit` |
| **UI/UX** | Тёмная / светлая / системная тема, кастомные drawer-меню, карусель на Reanimated, toast-ошибки |
| **Формы** | React Hook Form + Zod, контролируемые поля (`FormControlC*`), маски ввода |

---

## Стек технологий

### Ядро

| Категория | Технологии |
|-----------|------------|
| **Framework** | [Expo 54](https://expo.dev), [React Native 0.81](https://reactnative.dev), [React 19](https://react.dev) |
| **Язык** | TypeScript (strict) |
| **Навигация** | [Expo Router 6](https://docs.expo.dev/router/introduction/) — file-based routing, typed routes, `Stack.Protected` |
| **Стили** | [NativeWind 4](https://www.nativewind.dev) + Tailwind CSS, [tailwind-variants](https://www.tailwind-variants.org) |
| **UI-примитивы** | [Gluestack UI](https://gluestack.io), Lucide Icons |

### Данные и состояние

| Категория | Технологии |
|-----------|------------|
| **API** | [Apollo Client 4](https://www.apollographql.com/docs/react/) + GraphQL |
| **Codegen** | [GraphQL Code Generator](https://the-guild.dev/graphql/codegen) — near-operation-file preset, typed document nodes |
| **Auth & Storage** | [Supabase JS](https://supabase.com/docs/reference/javascript) |
| **Server state** | [TanStack Query 5](https://tanstack.com/query) — загрузка файлов |
| **Client state** | [Zustand 5](https://zustand.docs.pmnd.rs) — auth, theme (persist в AsyncStorage) |

### Формы и валидация

| Категория | Технологии |
|-----------|------------|
| **Forms** | [React Hook Form 7](https://react-hook-form.com) |
| **Validation** | [Zod 4](https://zod.dev), `@hookform/resolvers` |

### Анимации и UX

| Категория | Технологии |
|-----------|------------|
| **Animations** | [Reanimated 4](https://docs.swmansion.com/react-native-reanimated/), [Legend App Motion](https://legendapp.com/open-source/motion/) |
| **Carousel** | `react-native-reanimated-carousel` |
| **Infinite scroll** | `rn-scroll-viewport-tracker` |
| **Debounce** | `use-debounce` |

### Инструменты разработки

ESLint 9 (flat config) · TypeScript ESLint strict · Prettier · Husky · lint-staged · React Compiler (experimental)

---

## Архитектура

Проект организован по методологии **[Feature-Sliced Design (FSD)](https://feature-sliced.design/)**. Слои изолированы: верхние импортируют только из нижних.

```mermaid
flowchart TB
    subgraph routes["routes/ — Expo Router"]
        R["_layout.tsx, (auth), (tabs)"]
    end

    subgraph app["app/ — провайдеры"]
        P["Apollo, QueryClient, Gluestack, ChartKit"]
    end

    subgraph pages["pages/ — композиция экранов"]
        PG["home, charts, profile, subscription страницы для crud операций"]
    end

    subgraph widgets["widgets/ — крупные блоки UI"]
        W["header, layouts, subscription-carousel"]
    end

    subgraph features["features/ — пользовательские сценарии"]
        F["auth, subscription crud operations, profile update operations"]
    end

    subgraph entities["entities/ — бизнес-сущности"]
        E["profile, subscription"]
    end

    subgraph shared["shared/ — инфраструктура"]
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

### Поток данных (упрощённо)

```mermaid
sequenceDiagram
    participant UI as Expo app
    participant TQ as Tanstack Query Client
    participant Apollo as Apollo Client
    participant SB as Supabase Auth
    participant Nest as NestJS API

    UI->>TQ: useSignIn (mutation)
    TQ->>SB: HTTP
    SB->>TQ: Response with session data
    TQ-->>UI: set session data to store (zustand)
    UI->>Apollo: useQuery / useMutation (.gql → codegen)
    Apollo->>Nest: HTTP + Bearer token
    Nest-->>Apollo: typed response
    Apollo-->>UI: cache update (optimistic / manual)
```

### Ключевые архитектурные решения

- **Разделение ответственности:** GraphQL для CRUD сущностей, TanStack Query — для side-effect операций со Storage.
- **URL как источник фильтров:** поиск и фильтры подписок синхронизированы с query-параметрами роутера ([`QueryFilter`](src/shared/ui/query-filter/ui/query-filter.tsx)).
- **Ручное управление Apollo Cache** после мутаций create/update/delete — без лишних refetch.
- **Собственный UI-kit** в `shared/ui` — переиспользуемые примитивы поверх Gluestack + NativeWind.

---

## Структура проекта

```
simplify-expo/
├── routes/                  # Точки входа Expo Router (тонкие обёртки над pages)
│   ├── _layout.tsx          # Root layout, провайдеры, auth guard
│   ├── (auth)/              # sign-in, sign-up
│   └── (tabs)/              # home, subscription/*, charts, profile
│
├── src/
│   ├── app/providers/       # Apollo, Gluestack, ChartKit
│   ├── pages/               # Экраны (композиция features + widgets)
│   ├── widgets/             # Header, layouts, carousel
│   ├── features/            # Бизнес-сценарии (sign-in, subscription-create, …)
│   ├── entities/            # profile, subscription (+ .gql, api, hooks)
│   └── shared/
│       ├── api/             # Apollo, Supabase, auth store, query client
│       ├── ui/              # UI-kit (~30 компонентов)
│       ├── lib/             # utils, zod helpers
│       └── hooks/
│
├── assets/                  # Шрифты Roboto, иконки, splash
├── codegen.ts               # GraphQL Code Generator config
├── tailwind.config.js       # Design tokens (light/dark)
└── eslint.config.cjs        # Strict lint rules
```

---

## 🔍 С чего начать ревью

Ниже — файлы, которые лучше всего показывают подход к архитектуре, типизации и UX. Ссылки ведут прямо в репозиторий.

### Точка входа и инфраструктура

| Файл | Почему интересен |
|------|------------------|
| [`routes/_layout.tsx`](routes/_layout.tsx) | Root layout: провайдеры, splash screen, `Stack.Protected` для auth |
| [`src/shared/api/apollo-client.ts`](src/shared/api/apollo-client.ts) | Apollo + auth link с Bearer-токеном Supabase |
| [`src/shared/api/auth/hooks/useHydration.ts`](src/shared/api/auth/hooks/useHydration.ts) | Гидратация сессии и подписка на `onAuthStateChange` |
| [`codegen.ts`](codegen.ts) | GraphQL codegen: near-operation-file, typed document nodes |

### Сущности и API-слой

| Файл | Почему интересен |
|------|------------------|
| [`src/entities/subscription/api/queries.gql`](src/entities/subscription/api/queries.gql) | GraphQL-операции с cursor-пагинацией |
| [`src/entities/subscription/hooks/useSubscriptionListOptions.ts`](src/entities/subscription/hooks/useSubscriptionListOptions.ts) | Связка URL-фильтров и GraphQL variables |
| [`src/entities/subscription/api/api.ts`](src/entities/subscription/api/api.ts) | Upload/delete изображений в Storage с Zod-валидацией |
| [`src/entities/profile/model/store.ts`](src/entities/profile/model/store.ts) | Zustand-store профиля |

### Features — бизнес-логика

| Файл | Почему интересен |
|------|------------------|
| [`src/features/subscription-list/hooks/useSubscriptionList.ts`](src/features/subscription-list/hooks/useSubscriptionList.ts) | Cursor pagination + `fetchMore` + merge в cache |
| [`src/features/subscription-list/ui/subscription-list.tsx`](src/features/subscription-list/ui/subscription-list.tsx) | Список: поиск, фильтры, infinite scroll через viewport tracker |
| [`src/features/subscription-create/hooks/useSubscriptionCreate.ts`](src/features/subscription-create/hooks/useSubscriptionCreate.ts) | Форма + мутация + upload изображения + cache update |
| [`src/features/profile-update/hooks/useProfileUpdate.ts`](src/features/profile-update/hooks/useProfileUpdate.ts) | Обновление профиля и аватара (upload / delete) |
| [`src/features/sign-in/ui/sign-in.tsx`](src/features/sign-in/ui/sign-in.tsx) | Типичный auth-flow: RHF + Zod + TanStack mutation |

### UI-kit (кастомные компоненты)

| Файл | Почему интересен |
|------|------------------|
| [`src/shared/ui/index.ts`](src/shared/ui/index.ts) | Публичный API UI-библиотеки |
| [`src/shared/ui/form-control/ui/form-control-c-text-field.tsx`](src/shared/ui/form-control/ui/form-control-c-text-field.tsx) | Интеграция FormControl + React Hook Form |
| [`src/shared/ui/query-filter/ui/query-filter.tsx`](src/shared/ui/query-filter/ui/query-filter.tsx) | Фильтры через URL + debounce |
| [`src/shared/ui/theme-switcher/lib/theme-store.ts`](src/shared/ui/theme-switcher/lib/theme-store.ts) | Persist темы в AsyncStorage |
| [`src/shared/ui/file-uploader/hooks/useImagePicker.ts`](src/shared/ui/file-uploader/hooks/useImagePicker.ts) | Image picker + Zod type guard |

### Widgets и pages

| Файл | Почему интересен |
|------|------------------|
| [`src/widgets/layouts/default/ui/default.tsx`](src/widgets/layouts/default/ui/default.tsx) | Tab-навигация через Expo Router UI + аватар в tab bar |
| [`src/widgets/subscription-carousel/ui/subscription-carousel.tsx`](src/widgets/subscription-carousel/ui/subscription-carousel.tsx) | Reanimated carousel с адаптивными размерами |
| [`src/widgets/header/ui/header-drawer.tsx`](src/widgets/header/ui/header-drawer.tsx) | Drawer-меню, theme switcher, logout |
| [`src/pages/charts/ui/charts.tsx`](src/pages/charts/ui/charts.tsx) | Аналитика: responsive charts |

### Конфигурация и качество

| Файл | Почему интересен |
|------|------------------|
| [`eslint.config.cjs`](eslint.config.cjs) | Strict TS, React Compiler, perfectionist sort |
| [`tailwind.config.js`](tailwind.config.js) | Design tokens, dark mode, chart colors |
| [`.husky/pre-commit`](.husky/pre-commit) | lint-staged + `tsc` перед коммитом |

---

## Быстрый старт

### Требования

- Node.js 20+
- npm
- Expo Go (мобильные устройства) или эмулятор iOS / Android

### Установка

```bash
git clone <repository-url>
cd simplify-expo
npm install
```

### Переменные окружения

Создайте файл `.env` в корне проекта:

```env
EXPO_PUBLIC_GRAPHQL_URL=<your-graphql-endpoint>
EXPO_PUBLIC_SUPABASE_API_URL=<supabase-project-url>
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<supabase-anon-key>
EXPO_PUBLIC_SUPABASE_BUCKET_ID=<storage-bucket-id>
```

> Backend (GraphQL API + Supabase) в этом репозитории не включён — приложение рассчитано на подключение к внешнему API.

### GraphQL codegen

После поднятия GraphQL-сервера на `localhost:8080`:

```bash
npm run codegen
```

Сгенерированные типы появятся рядом с `.gql`-файлами в папках `__generated__/`.

### Запуск

```bash
# Metro bundler (iOS / Android / Web)
npm start

# Только Web на порту 3000
npm run start:web
```

---

## Скрипты

| Команда | Описание |
|---------|----------|
| `npm start` | Запуск Expo dev server |
| `npm run start:web` | Web-версия на `localhost:3000` |
| `npm run codegen` | Генерация TypeScript-типов из GraphQL |
| `npm run lint:fix` | ESLint + Prettier с автоисправлением |
| `npm run tsc` | Проверка типов без emit |
| `npm run prebuild` | Expo prebuild для нативных проектов |

---

## Качество кода и DX

- **TypeScript strict** — без `any` по умолчанию, typed routes Expo Router.
- **React Compiler** — включён в `app.json` experiments.
- **ESLint strict + Prettier** — consistent type imports/exports, сортировка импортов (perfectionist).
- **Pre-commit hook** — `lint-staged` + полная проверка `tsc`.
- **Path aliases** — `~/` → `src/` ([`tsconfig.json`](tsconfig.json)).
- **FSD-сегменты** — внутри слайсов: `ui/`, `hooks/`, `model/`, `config/`, `api/`.
