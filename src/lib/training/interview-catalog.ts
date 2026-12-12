export interface InterviewDirection {
  id: string;
  title: string;
  specializations: string[];
}

export const INTERVIEW_DIRECTIONS: InterviewDirection[] = [
  {
    id: "software",
    title: "Разработка ПО",
    specializations: [
      "Frontend (React / Next.js / TypeScript)",
      "Backend (Node.js / Go / Python)",
      "Fullstack-разработка",
      "QA / Автоматизация тестирования",
      "DevOps / SRE / Cloud",
      "Data Science / ML Engineer",
      "System Design & Архитектура",
    ],
  },
  {
    id: "product",
    title: "Продукт, аналитика и дизайн",
    specializations: [
      "Product Manager",
      "Project Manager / Scrum Master",
      "Бизнес-аналитик",
      "Системный аналитик",
      "UX/UI-дизайнер",
    ],
  },
  {
    id: "growth",
    title: "Маркетинг и коммерция",
    specializations: [
      "B2B Sales / Account Executive",
      "Performance-маркетолог",
      "Growth / CRM-маркетолог",
      "Копирайтер / Контент-лид",
    ],
  },
  {
    id: "leadership",
    title: "Менеджмент и Soft Skills",
    specializations: [
      "Team Lead / Tech Lead",
      "Engineering Manager",
      "HR / Behavioral (STAR-интервью)",
    ],
  },
];

export type InterviewFormatId =
  | "open_ended"
  | "multiple_choice"
  | "live_interview"
  | "practical_case"
  | "bug_fix";

export interface InterviewFormatOption {
  id: InterviewFormatId;
  title: string;
  shortLabel: string;
  description: string;
  evaluates: string;
  examplePrompt: string;
}

export const INTERVIEW_FORMATS: InterviewFormatOption[] = [
  {
    id: "open_ended",
    title: "Свободный ответ",
    shortLabel: "Свободный ответ",
    description:
      "Развёрнутый теоретический, архитектурный или поведенческий вопрос с проверкой полноты аргументации.",
    evaluates: "Глубина понимания, точность терминов, структурированность речи.",
    examplePrompt:
      "Объясните разницу между SSR, SSG и Streaming SSR в Next.js и когда каждый подход оправдан.",
  },
  {
    id: "multiple_choice",
    title: "Тестирование с вариантами ответов",
    shortLabel: "Тест (MCQ)",
    description:
      "Серия целевых вопросов с 4 вариантами ответа и подробным AI-разбором каждого дистрактора.",
    evaluates: "Скорость и точность базовых знаний, выявление пробелов в деталях.",
    examplePrompt:
      "Какой HTTP-код и поведение кэша корректны при условном запросе с совпадающим ETag?",
  },
  {
    id: "live_interview",
    title: "Симуляция реального собеседования",
    shortLabel: "Симуляция с уточнениями",
    description:
      "Живой диалог с интервьюером, который удерживает контекст и задаёт углубляющие follow-up вопросы.",
    evaluates: "Умение защищать решения, реагировать на наводящие вопросы, коммуникация.",
    examplePrompt:
      "Расскажите о самом сложном инциденте в продакшене и как вы предотвратили его повторение.",
  },
  {
    id: "practical_case",
    title: "Решение практических кейсов",
    shortLabel: "Практический кейс",
    description:
      "Прикладная задача с бизнес-ограничениями, нагрузкой или метриками, требующая выбора компромиссов.",
    evaluates: "Системное мышление, оценка trade-offs, приоритизация решений.",
    examplePrompt:
      "Конверсия на шаге оплаты упала на 18% после редизайна. Опишите план диагностики за первые 24 часа.",
  },
  {
    id: "bug_fix",
    title: "Поиск и исправление ошибок",
    shortLabel: "Поиск ошибок",
    description:
      "Анализ предложенного кода, SQL-запроса, конфигурации или воронки с несколькими скрытыми дефектами.",
    evaluates: "Внимательность к edge-кейсам, понимание причин сбоев, качество исправления.",
    examplePrompt:
      "Найдите утечку состояния, race condition и проблему безопасности в серверном обработчике.",
  },
];

export const INTERVIEW_GRADES = [
  { id: "auto", label: "Авто (адаптивно)" },
  { id: "junior", label: "Junior" },
  { id: "middle", label: "Middle" },
  { id: "senior", label: "Senior" },
  { id: "lead", label: "Lead / Staff" },
] as const;

export function getInterviewFormatById(
  id: string | null | undefined,
): InterviewFormatOption {
  return INTERVIEW_FORMATS.find((f) => f.id === id) ?? INTERVIEW_FORMATS[0];
}
