import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  Link2,
  Mic,
  Target,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { SALES_METHODOLOGIES } from "@/lib/training/methodologies";
import { INTERVIEW_FORMATS } from "@/lib/training/interview-catalog";

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Editorial Section */}
      <section className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <Badge tone="accent">Два направления • Оценка 0–100 • Голос и текст</Badge>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Практический AI-тренажёр навыков продаж, маркетинга и собеседований
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Отрабатывайте 12 переговорных методик с живыми профилями клиентов,
              проходите 5 форматов технических и бизнес-интервью, разбирайте реальные
              вакансии и закрывайте пробелы в вебе или кнопочном Telegram-боте.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/sales"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-primary-hover)] transition-colors"
            >
              <TrendingUp className="h-4 w-4" />
              <span>Тренировать продажи</span>
            </Link>
            <Link
              href="/interview"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <Briefcase className="h-4 w-4" />
              <span>К собеседованию</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Two Core Tracks */}
      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge tone="accent">Направление 1</Badge>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                12 методик • 4 характера
              </span>
            </div>
            <CardTitle className="mt-2 text-xl">
              Тренажёр продаж и маркетинга
            </CardTitle>
            <p className="text-sm text-[var(--text-secondary)]">
              Симуляция клиента, отработка возражений, продающие тексты и презентация
              продукта с проверкой соблюдения каждого этапа выбранной методики.
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex flex-wrap gap-1.5">
              {SALES_METHODOLOGIES.map((m) => (
                <Link
                  key={m.code}
                  href={`/sales?methodology=${m.code}`}
                  className="rounded-md border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  {m.code}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Скептичный / Агрессивный</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Улучшенный ответ AI</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Свои сценарии и ЦА</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Чек-лист шагов формулы</span>
              </div>
            </div>
            <Link
              href="/sales"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              <span>Настроить тренировку продаж</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge tone="success">Направление 2</Badge>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                5 форматов • Разбор вакансии
              </span>
            </div>
            <CardTitle className="mt-2 text-xl">
              Подготовка к собеседованиям
            </CardTitle>
            <p className="text-sm text-[var(--text-secondary)]">
              От свободного ответа и тестов до живой симуляции с уточняющими
              вопросами, практических кейсов и поиска ошибок в решении.
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex flex-wrap gap-1.5">
              {INTERVIEW_FORMATS.map((fmt) => (
                <Link
                  key={fmt.id}
                  href={`/interview?format=${fmt.id}`}
                  className="rounded-md border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  {fmt.shortLabel}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Вставка текста вакансии</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Follow-up вопросы AI</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Junior → Lead / Staff</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Поиск дефектов (bug fix)</span>
              </div>
            </div>
            <Link
              href="/interview"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
            >
              <span>Выбрать формат интервью</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Platform Capabilities Grid */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            icon: Mic,
            title: "Голос и текст",
            desc: "Диктуйте ответы с микрофона или отправляйте голосовые в Telegram с серверной транскрибацией.",
            href: "/sales",
            cta: "Проверить в арене",
          },
          {
            icon: Clock,
            title: "Режим экзамена",
            desc: "Строгий таймер без подсказок и промежуточных эталонов — объективный срез готовности.",
            href: "/interview",
            cta: "Настроить экзамен",
          },
          {
            icon: Target,
            title: "Ошибки и AI-план",
            desc: "Темы с баллом ниже 75 попадают в повторение, а AI строит персональный план закрытия пробелов.",
            href: "/mistakes",
            cta: "Открыть план",
          },
          {
            icon: Bot,
            title: "Telegram-бот на кнопках",
            desc: "Полное управление через inline-кнопки в чате: выбор навыка, подсказка, следующий вопрос и итоги.",
            href: "/profile",
            cta: "Привязать Telegram",
          },
          {
            icon: Link2,
            title: "API конструктора резюме",
            desc: "Приём должности, % совпадения и пробелов с выдачей персональной ссылки на быстрый старт.",
            href: "/start/demo-frontend",
            cta: "Превью перехода",
          },
          {
            icon: FileText,
            title: "База знаний",
            desc: "Теория по всем 12 методикам продаж и гайды по 5 форматам интервью с хорошими и плохими примерами.",
            href: "/knowledge",
            cta: "Изучить теорию",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
