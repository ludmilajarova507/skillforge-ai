# SPEC — Техническая спецификация и архитектура SkillForge AI

> **Версия:** 1.0  
> **База данных:** Neon PostgreSQL (`@neondatabase/serverless` + Drizzle ORM)  
> **Целевой хостинг:** Vercel (Web + Serverless API + Telegram Webhook) и локальный запуск

---

## 1. Технологический стек

| Слой | Технология | Назначение и обоснование |
|---|---|---|
| **Фреймворк** | Next.js 16 (App Router, `--webpack`), React 19, TypeScript 5 | Единый full-stack проект: SSR/Client UI + Serverless Route Handlers для AI, БД, API и Telegram Webhook на Vercel. |
| **Стилизация и UI** | Tailwind CSS v4, `lucide-react`, `clsx`, `tailwind-merge` | Адаптивная дизайн-система **Editorial Atelier** со светлой и тёмной темой (`data-theme` / класс `.dark`), без тяжёлых UI-фреймворков. |
| **Графики** | Кастомные доступные SVG-компоненты (линейный прогресс, радар/столбцы по навыкам) | Нулевой вес бандла, мгновенный SSR/CSR рендер, полное соответствие палитре тем. |
| **База данных** | **Neon PostgreSQL** + `@neondatabase/serverless` + `drizzle-orm` + `drizzle-kit` | Бесплатный облачный Postgres, совместимый с Serverless-функциями Vercel (HTTP/WebSocket без переполнения пула соединений). |
| **Основной AI** | `@google/genai` (`>= 3.5.0`), Interactions API, модель `gemini-4-hydrogen` | Контекстные диалоги, генерация заданий, структурированный JSON-разбор и оценка по критериям. |
| **Голосовой STT** | Браузерный Web Speech API + серверный fallback (`gemini-3.5-transcribe` / Groq `whisper-large-v3-turbo`) | Мгновенная диктовка в поддерживаемых браузерах + гарантированное распознавание аудио из любых браузеров и голосовых `.ogg` из Telegram. |
| **Резервный AI (Fallback)** | **Groq API** (Free Tier, `llama-3.3-70b-versatile`) | Автоматическое переключение на сервере при исчерпании квот или сбое основного провайдера. |
| **Валидация** | `zod` | Строгая типизация всех входящих запросов API и JSON-ответов AI-моделей. |
| **Аутентификация** | Собственная сессионная аутентификация (`crypto.scrypt` + HMAC-signed HTTP-only cookie + таблица `sessions`) | Без сторонних платных провайдеров; поддержка гостевого входа по `/start/[code]` и привязки к аккаунту + привязки Telegram. |
| **Тестирование** | ESLint 9, `tsc --noEmit`, `next build --webpack`, Playwright E2E | Проверка линтера, типов и сборки после каждого этапа; E2E-проверки на финальном этапе. |

---

## 2. Дизайн-система: Editorial Atelier

Отход от шаблонного AI-дизайна (фиолетовых градиентов, пустых стеклянных карточек и однотипных иконок):
- **Светлая тема (`light`):** тёплая бумага `#F8F7F4`, карточки `#FFFFFF`, тонкие границы `#E4E2DC`, основной текст `#14171F`, вторичный `#525866`, акцент — глубокий кобальт `#1E40AF`, успех — изумруд `#047857`, предупреждение/ошибки — терракота `#C2410C`.
- **Тёмная тема (`dark`):** глубокий графит `#0D1117`, поверхности `#161B22`, границы `#262C36`, текст `#F0F2F5`, вторичный `#94A3B8`, акцент `#60A5FA`, успех `#34D399`, ошибки `#FB923C`.
- **Типографика:** локально подключаемые через `@fontsource` шрифты **Manrope** (кириллица, чёткий интерфейс) и **JetBrains Mono** (цифры оценок, таймеры, фрагменты кода в `bug_fix`, коды ссылок).
- **Компоновка:** единый каркас `AppShell` — компактный левый сайдбар на десктопе (сворачиваемый) + верхняя панель статуса (текущий адаптивный уровень, тема, профиль) + нижняя навигация на мобильных экранах.

---

## 3. Структура проекта

```text
skillforge-ai/
├── PRD.md
├── SPEC.md
├── TASKS.md
├── package.json
├── next.config.ts
├── drizzle.config.ts
├── vercel.json
├── .env.example
├── scripts/
│   ├── seed.ts                     # Сидирование базы знаний (12 методик + гайды интервью)
│   ├── telegram-polling.ts         # Локальный запуск Telegram-бота (long polling)
│   └── set-telegram-webhook.ts     # Регистрация webhook на Vercel URL
├── tests/
│   └── e2e/                        # Playwright E2E-тесты
└── src/
    ├── app/
    │   ├── layout.tsx              # Шрифты, ThemeProvider, метаданные
    │   ├── globals.css             # Токены Editorial Atelier (light/dark)
    │   ├── page.tsx                # Обзор / Главная точка входа в тренажёр
    │   ├── sales/page.tsx          # Конфигуратор тренажёра продаж и маркетинга
    │   ├── interview/page.tsx      # Конфигуратор подготовки к собеседованиям + разбор вакансии
    │   ├── train/[id]/page.tsx     # Рабочая арена тренировки (чат/кейс/тест/bug_fix/экзамен)
    │   ├── dashboard/page.tsx      # Дашборд со статистикой и SVG-графиками прогресса
    │   ├── history/page.tsx        # История тренировок + детальный просмотр (/history/[id])
    │   ├── mistakes/page.tsx       # Работа над ошибками + AI-план обучения
    │   ├── knowledge/page.tsx      # База знаний (12 методик + гайды)
    │   ├── scenarios/page.tsx      # Конструктор собственных сценариев
    │   ├── profile/page.tsx        # Личный кабинет, вход/регистрация, привязка Telegram
    │   ├── start/[code]/page.tsx   # Персональный старт по короткой ссылке из конструктора резюме
    │   └── api/
    │       ├── health/route.ts
    │       ├── auth/{register,login,logout,me,telegram-link}/route.ts
    │       ├── training/sessions/route.ts
    │       ├── training/sessions/[id]/route.ts
    │       ├── training/sessions/[id]/{respond,hint,complete}/route.ts
    │       ├── training/vacancy-analyze/route.ts
    │       ├── ai/transcribe/route.ts
    │       ├── scenarios/route.ts
    │       ├── scenarios/[id]/route.ts
    │       ├── mistakes/route.ts
    │       ├── learning-plan/route.ts
    │       ├── knowledge/route.ts
    │       ├── dashboard/stats/route.ts
    │       ├── integrations/resume/route.ts
    │       ├── integrations/resume/[code]/route.ts
    │       └── telegram/webhook/route.ts
    ├── components/
    │   ├── layout/                 # AppShell, Sidebar, MobileNav, ThemeToggle
    │   ├── training/               # ArenaChat, VoiceRecorder, EvaluationCard, MethodologyChecklist, ExamTimer, MultipleChoiceCard, BugFixPane
    │   ├── dashboard/              # ProgressLineChart, SkillBreakdownChart, MetricCard
    │   └── ui/                     # Button, Card, Badge, Select, Modal, Tabs
    └── lib/
        ├── db/
        │   ├── index.ts            # Подключение Neon (@neondatabase/serverless + drizzle)
        │   ├── schema.ts           # Полная схема таблиц PostgreSQL
        │   └── seed-data.ts        # Контент 12 методик и 5 форматов интервью
        ├── auth/
        │   ├── password.ts         # scrypt hash/verify
        │   └── session.ts          # Подписанные cookies + гостевые токены
        ├── ai/
        │   ├── gemini.ts           # @google/genai (gemini-4-hydrogen, gemini-3.5-transcribe)
        │   ├── groq.ts             # Groq REST fallback (llama-3.3-70b, whisper-large-v3-turbo)
        │   ├── router.ts           # Единый роутер + логирование + retry/fallback
        │   ├── schemas.ts          # Zod-схемы ответов, оценок, вакансии и плана
        │   └── prompts.ts          # Системные промпты для продаж, интервью, оценок, планов
        ├── training/
        │   ├── methodologies.ts    # Метаданные 12 методик (PAS..HSO), 4 характеров, 4 форматов
        │   ├── interview-catalog.ts# Направления, специализации, 5 форматов интервью
        │   ├── adaptive.ts         # Алгоритм расчёта адаптивной сложности
        │   ├── mistakes.ts         # Логика создания и закрытия mistake_items
        │   └── engine.ts           # Оркестратор сессии (веб и Telegram переиспользуют его!)
        └── telegram/
            ├── api.ts              # Типизированный клиент Telegram Bot API (sendMessage, editMessageText, answerCallbackQuery, getFile)
            ├── keyboards.ts        # Фабрика inline-клавиатур и callback_data
            └── bot.ts              # Stateless state-machine обработки update (webhook + polling)
```

---

## 4. Схема базы данных Neon PostgreSQL (Drizzle ORM)

Все таблицы создаются в `src/lib/db/schema.ts` и мигрируются в Neon через `drizzle-kit`:

1. **`users`**
   - `id` (uuid PK), `email` (text unique nullable для гостей), `passwordHash` (text nullable), `name` (text), `isGuest` (boolean default false), `guestToken` (text unique nullable), `preferredTheme` (`'light' | 'dark'`), `telegramChatId` (text unique nullable), `telegramUsername` (text nullable), `telegramLinkCode` (text nullable), `telegramLinkExpiresAt` (timestamp nullable), `createdAt` (timestamp).
2. **`sessions`** (веб-сессии авторизации)
   - `id` (uuid PK), `userId` (uuid FK → `users.id`), `tokenHash` (text unique), `expiresAt` (timestamp), `createdAt` (timestamp).
3. **`user_skill_stats`** (адаптивная сложность и агрегаты по навыкам)
   - `id` (uuid PK), `userId` (uuid FK → `users.id`), `track` (`'sales' | 'interview'`), `skillKey` (text — например `'PAS'` или `'frontend'`), `currentLevel` (`'beginner' | 'intermediate' | 'advanced' | 'expert'`), `avgScore` (integer), `sessionsCount` (integer), `updatedAt` (timestamp). Уникальный индекс `(userId, track, skillKey)`.
4. **`custom_scenarios`** (собственные сценарии)
   - `id` (uuid PK), `userId` (uuid FK → `users.id`), `track` (`'sales' | 'interview'`), `title` (text), `industryOrRole` (text), `productOrContext` (text), `targetAudience` (text), `uspOrRequirements` (text), `clientPersonality` (text nullable), `initialObjection` (text nullable), `createdAt` (timestamp), `updatedAt` (timestamp).
5. **`resume_handoffs`** (данные из внешнего конструктора резюме)
   - `id` (uuid PK), `shortCode` (varchar(12) unique), `role` (text), `matchPercent` (integer), `missingSkills` (jsonb `string[]`), `vacancyText` (text), `candidateName` (text nullable), `externalUserId` (text nullable), `recommendedTrack` (`'sales' | 'interview'`), `claimedByUserId` (uuid nullable FK → `users.id`), `expiresAt` (timestamp), `createdAt` (timestamp).
6. **`training_sessions`** (основные сессии тренировок — единые для Web и Telegram)
   - `id` (uuid PK), `userId` (uuid FK → `users.id`), `source` (`'web' | 'telegram'`), `track` (`'sales' | 'interview'`), `format` (text), `methodologyOrSpecialization` (text), `industryOrDomain` (text), `difficulty` (text), `clientPersonality` (text nullable), `isExamMode` (boolean default false), `examDurationSec` (integer nullable), `examEndsAt` (timestamp nullable), `customScenarioId` (uuid nullable FK), `resumeHandoffId` (uuid nullable FK), `vacancyContext` (jsonb nullable), `status` (`'active' | 'completed' | 'expired'`), `currentQuestionIndex` (integer default 1), `hintsUsed` (integer default 0), `finalScore` (integer nullable), `startedAt` (timestamp), `completedAt` (timestamp nullable).
7. **`training_messages`** (полный контекст диалога и заданий)
   - `id` (uuid PK), `sessionId` (uuid FK → `training_sessions.id` cascade), `role` (`'system' | 'assistant' | 'user'`), `messageType` (`'task' | 'reply' | 'followup' | 'hint' | 'mcq' | 'bug_fix'`), `content` (text), `structuredPayload` (jsonb nullable — варианты MCQ, код с ошибками, шаги методики), `audioTranscribed` (boolean default false), `turnEvaluation` (jsonb nullable — промежуточная оценка реплики), `createdAt` (timestamp).
8. **`evaluations`** (детальные 100-балльные оценки)
   - `id` (uuid PK), `sessionId` (uuid FK → `training_sessions.id` cascade), `userId` (uuid FK → `users.id`), `totalScore` (integer `0–100`), `criteriaBreakdown` (jsonb `Array<{ name, score, maxScore, comment }>`), `methodologyStepsCheck` (jsonb nullable `Array<{ step, status: 'done' | 'partial' | 'missed', comment }>`), `strengths` (jsonb `string[]`), `weaknesses` (jsonb `string[]`), `recommendations` (jsonb `string[]`), `improvedAnswer` (text), `weakTopics` (jsonb `string[]`), `aiProvider` (`'gemini' | 'groq'`), `createdAt` (timestamp).
9. **`mistake_items`** (работа над ошибками и повторение слабых тем)
   - `id` (uuid PK), `userId` (uuid FK → `users.id`), `sessionId` (uuid FK → `training_sessions.id`), `track` (`'sales' | 'interview'`), `topic` (text), `skillKey` (text), `mistakeSummary` (text), `recommendedExample` (text), `lastScore` (integer), `successStreak` (integer default 0), `status` (`'open' | 'reviewing' | 'resolved'`), `nextReviewAt` (timestamp), `createdAt` (timestamp), `updatedAt` (timestamp).
10. **`learning_plans`** (персональные AI-планы обучения)
    - `id` (uuid PK), `userId` (uuid FK → `users.id`), `goalSummary` (text), `targetRole` (text nullable), `modules` (jsonb `Array<{ id, title, track, skillKey, format, difficulty, rationale, targetScore, completed }>`), `createdAt` (timestamp), `updatedAt` (timestamp).
11. **`knowledge_articles`** (база знаний: 12 методик + гайды собеседований)
    - `id` (uuid PK), `slug` (text unique), `category` (`'sales_methodology' | 'interview_guide'`), `title` (text), `shortCode` (text), `summary` (text), `steps` (jsonb `Array<{ name, description, exampleGood, exampleBad }>`), `commonMistakes` (jsonb `string[]`), `practiceTrack` (`'sales' | 'interview'`), `practiceKey` (text).
12. **`telegram_sessions`** (состояние диалога Telegram-бота для Serverless Vercel)
    - `chatId` (text PK), `userId` (uuid FK → `users.id`), `state` (`'idle' | 'choosing_track' | 'choosing_skill' | 'awaiting_custom_topic' | 'in_session'`), `pendingTrack` (text nullable), `pendingSkill` (text nullable), `activeTrainingSessionId` (uuid nullable FK → `training_sessions.id`), `handoffCode` (text nullable), `lastMessageId` (integer nullable), `updatedAt` (timestamp).
13. **`api_audit_logs`** (лог интеграций конструктора резюме и AI-вызовов для отладки и лимитов)
    - `id` (uuid PK), `endpoint` (text), `statusCode` (integer), `meta` (jsonb), `createdAt` (timestamp).

---

## 5. Архитектура AI-движка и ключевые алгоритмы

### 5.1 Серверный AI-роутер (`src/lib/ai/router.ts`)
- **Основной провайдер:** `@google/genai` (`new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })`), метод `client.interactions.create({ model: process.env.GEMINI_MODEL || "gemini-4-hydrogen", input, system_instruction, response_format })`.
- **Fallback-провайдер:** при ошибке 429 / 5xx / таймауте от Gemini роутер прозрачно повторяет запрос через Groq REST API (`https://api.groq.com/openai/v1/chat/completions`, модель `llama-3.3-70b-versatile`) с тем же системным промптом и Zod-валидацией.
- **Распознавание речи (`/api/ai/transcribe`):**
  1. На клиенте: Web Speech API (`SpeechRecognition`) для мгновенной транскрибации там, где поддерживается; параллельно/альтернативно запись аудио (`MediaRecorder` `audio/webm` или `.ogg` из Telegram).
  2. На сервере: отправка аудио в Gemini (`gemini-3.5-transcribe`) с fallback на Groq Whisper (`POST /openai/v1/audio/transcriptions`, `whisper-large-v3-turbo`). Возвращает `{ text, provider }`.

### 5.2 Контекст тренировки и уточняющие вопросы
Перед каждым шагом AI получает:
1. Паспорт сессии (`track`, `format`, `methodologyOrSpecialization`, `difficulty`, `clientPersonality`, `vacancyContext` или `customScenario`).
2. Полную историю `training_messages` текущей сессии.
3. Инструкцию поведения:
   - В `sales` (`simulation`, `objection`): играть роль клиента с заданным характером, реагировать на аргументы, не выходить из роли до завершения, ставить встречные возражения.
   - В `interview` (`live_interview`): задавать уточняющие вопросы (follow-up) по деталям предыдущего ответа кандидата (например, если кандидат упомянул кэширование — спросить про инвалидацию и race conditions).
   - В `bug_fix`: генерировать реалистичный фрагмент кода/конфига/воронки с 2–4 скрытыми ошибками и проверять, все ли ошибки найдены и верно ли исправлены.
   - В `multiple_choice`: генерировать вопрос + 4 варианта + правильный индекс + разбор каждого варианта.

### 5.3 Адаптивная сложность (`src/lib/training/adaptive.ts`)
- После каждой завершённой не-экзаменационной или экзаменационной сессии обновляется `user_skill_stats`:
  - Берётся скользящее окно последних **3 завершённых сессий** по `(userId, track, skillKey)`.
  - Если `sessionsCount >= 3` и `avgScore >= 85` → повышение на 1 ступень (`beginner → intermediate → advanced → expert`).
  - Если `sessionsCount >= 2` и `avgScore <= 55` → понижение на 1 ступень (если не минимальная) и флаг рекомендации повторения базы.

### 5.4 Работа над ошибками (`src/lib/training/mistakes.ts`)
- Если итоговый `totalScore < 75` (или балл шага `< 75`), темы из `weakTopics` записываются в `mistake_items` со статусом `'open'` и `nextReviewAt = now + 24h`.
- При запуске тренировки из раздела «Работа над ошибками» в промпт передаётся `mistakeSummary` для прицельной проверки именно этой проблемы.
- Если повторная тренировка набирает `>= 80`: `successStreak += 1`; при `successStreak >= 2` статус меняется на `'resolved'`, иначе `nextReviewAt = now + 3 days`.

### 5.5 Режим экзамена
- При старте с `isExamMode: true` сервер вычисляет `examEndsAt = startedAt + examDurationSec`.
- Эндпоинт `POST /api/training/sessions/[id]/hint` возвращает `403 EXAM_HINTS_DISABLED`.
- Эндпоинт `/respond` проверяет `Date.now() <= examEndsAt`: если время вышло, автоматически финализирует сессию и возвращает итоговую оценку. Промежуточные `improvedAnswer` не возвращаются до завершения экзамена.

---

## 6. Контракты API (Route Handlers)

### 6.1 Интеграция с внешним конструктором резюме
- **`POST /api/integrations/resume`** (публичный CORS-открытый endpoint, опциональная проверка `x-api-key`, если задан `RESUME_API_KEY`, и rate-limit по IP):
  - **Body (Zod):**
    ```json
    {
      "role": "Frontend Developer",
      "matchPercent": 64,
      "missingSkills": ["Next.js App Router", "Оптимизация Web Vitals", "SQL-оптимизация"],
      "vacancyText": "Ищем Middle Frontend разработчика...",
      "candidateName": "Алексей"
    }
    ```
  - **Response (`201`):**
    ```json
    {
      "shortCode": "a9x4k2",
      "webUrl": "https://skillforge.vercel.app/start/a9x4k2",
      "telegramUrl": "https://t.me/SkillForgeAIBot?start=a9x4k2",
      "recommendedTrack": "interview",
      "prioritySkills": ["Next.js App Router", "Оптимизация Web Vitals", "SQL-оптимизация"],
      "expiresAt": "2027-01-11T12:00:00.000Z"
    }
    ```
- **`GET /api/integrations/resume/[code]`** — возвращает сохранённый профиль пробелов для страницы `/start/[code]`.

### 6.2 Тренировки и AI
- `POST /api/training/sessions` — создание и старт сессии (генерация 1-го задания/реплики AI).
- `GET /api/training/sessions` — история тренировок пользователя с фильтрами (`track`, `status`, `limit`).
- `GET /api/training/sessions/[id]` — полная сессия, сообщения, оценка, остаток времени экзамена.
- `POST /api/training/sessions/[id]/respond` — отправка ответа пользователя (текст или расшифрованный голос), получение реакции AI / следующего вопроса + промежуточной обратной связи (если не экзамен).
- `POST /api/training/sessions/[id]/hint` — получение подсказки (запрещено в режиме экзамена).
- `POST /api/training/sessions/[id]/complete` — завершение сессии, запуск финальной 100-балльной оценки, обновление `user_skill_stats` и `mistake_items`.
- `POST /api/training/vacancy-analyze` — парсинг текста вакансии в структурированные требования, грейд и план вопросов.
- `POST /api/ai/transcribe` — серверное распознавание речи из аудиофайла (`multipart/form-data`).

### 6.3 Остальные модули и Telegram Webhook
- `POST /api/auth/{register,login,logout,telegram-link}`, `GET /api/auth/me`
- `GET/POST /api/scenarios`, `PATCH/DELETE /api/scenarios/[id]`
- `GET /api/mistakes`, `GET/POST /api/learning-plan`
- `GET /api/knowledge`
- `GET /api/dashboard/stats`
- `POST /api/telegram/webhook` — приём обновлений от Telegram API, валидация заголовка `x-telegram-bot-api-secret-token`.

---

## 7. Архитектура Telegram-бота (100% Inline-кнопки + Vercel Webhook)

### 7.1 Безтекстовая навигация
Пользователь управляет ботом исключительно через `InlineKeyboardMarkup`. Текст (или голос) вводится только как **ответ на задание** или при выборе режима `✍️ Своя тема`.

### 7.2 Карта `callback_data` (до 64 байт)
- `menu:home` — главное меню (`🎯 Продажи и маркетинг`, `💼 Собеседования`, `✍️ Своя тема`, `🧩 Мои пробелы`, `📊 Мой прогресс`).
- `track:sales` / `track:interview` — переход к выбору навыка/методики.
- `skill:<track>:<key>` — выбор конкретной методики (из 12, с пагинацией `page:sales:0|1`) или специализации собеседования.
- `start:<track>:<key>` — мгновенный запуск сессии по выбранному навыку.
- `handoff:<shortCode>:<skillIndex>` — старт тренировки по конкретному недостающему навыку из конструктора резюме.
- **Кнопки под каждым сообщением активной тренировки:**
  - `act:hint` → `💡 Подсказка`
  - `act:next` → `⏭ Следующий вопрос`
  - `act:switch_skill` → `🎯 Выбрать навык`
  - `act:finish` → `🏁 Завершить с итогами`

### 7.3 Двойной режим запуска (Vercel + Local)
- **Production (Vercel):** Telegram отправляет `Update` на `POST /api/telegram/webhook`. Обработчик `handleTelegramUpdate` читает и сохраняет состояние в таблице `telegram_sessions` в Neon (никакого in-memory state между вызовами!).
- **Local Development:** команда `npm run bot:dev` запускает `scripts/telegram-polling.ts`, который вызывает `getUpdates` и пробрасывает те же `Update` в `handleTelegramUpdate` — поведение на 100% идентично продакшену.

---

## 8. Переменные окружения и деплой на Vercel

Файл `.env.example`:
```env
# Neon PostgreSQL
DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"

# Auth
AUTH_SECRET="replace-with-32-plus-char-random-secret"

# AI Providers (Server-side only)
GEMINI_API_KEY="your-gemini-api-key"
GEMINI_MODEL="gemini-4-hydrogen"
GEMINI_TRANSCRIBE_MODEL="gemini-3.5-transcribe"
GROQ_API_KEY="your-groq-api-key"
GROQ_MODEL="llama-3.3-70b-versatile"

# Telegram Bot
TELEGRAM_BOT_TOKEN="123456789:ABC..."
TELEGRAM_BOT_USERNAME="SkillForgeAIBot"
TELEGRAM_WEBHOOK_SECRET="replace-with-random-webhook-secret"

# App URL & Optional Resume API Key
NEXT_PUBLIC_APP_URL="http://localhost:3000"
RESUME_API_KEY=""
```

`vercel.json`: задаёт `maxDuration: 60` для `src/app/api/training/**`, `src/app/api/ai/**`, `src/app/api/learning-plan/**` и `src/app/api/telegram/webhook/**`, чтобы AI-оценка, транскрибация и генерация планов гарантированно укладывались в лимит Serverless Functions.
