"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RefreshCw, Sparkles, Target } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";

const PREVIEW_MISTAKES = [
  {
    id: "m1",
    topic: "Усиление боли в цифрах (PASTOR / PAS)",
    track: "sales",
    lastScore: 62,
    streak: 1,
    summary: "Слишком быстрый переход к офферу до расчёта потерь клиента.",
    nextReview: "Сегодня",
    href: "/train/drill-pas?track=sales&methodology=PAS",
  },
  {
    id: "m2",
    topic: "Инвалидация кэша и Core Web Vitals (INP)",
    track: "interview",
    lastScore: 68,
    streak: 0,
    summary: "Не упомянуты оптимистичные обновления и разбиение длинных задач.",
    nextReview: "Завтра",
    href: "/train/drill-inp?track=interview&format=live_interview&skill=Web+Vitals",
  },
];

const PREVIEW_PLAN = [
  {
    step: 1,
    title: "Отработка ценовых возражений по PAS",
    rationale: "Закрывает 2 повторяющиеся ошибки на этапе усиления.",
    targetScore: 85,
    href: "/sales?methodology=PAS",
    done: false,
  },
  {
    step: 2,
    title: "Поиск ошибок в серверном API (Bug Fix)",
    rationale: "Тренирует внимательность к SQLi, утечкам ключей и edge-кейсам.",
    targetScore: 82,
    href: "/interview?format=bug_fix",
    done: false,
  },
  {
    step: 3,
    title: "Контрольный экзамен по B2B-презентации (FAB)",
    rationale: "Проверка закрепления навыка без подсказок за 15 минут.",
    targetScore: 80,
    href: "/sales?methodology=FAB",
    done: true,
  },
];

export default function MistakesAndPlanPage() {
  const [tab, setTab] = useState<"mistakes" | "plan">("mistakes");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            Работа над ошибками и AI-план обучения
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Темы с оценкой ниже 75 попадают в интервальное повторение (закрытие после 2 успешных попыток ≥ 80).
          </p>
        </div>
        <Tabs
          value={tab}
          onChange={setTab}
          options={[
            { id: "mistakes", label: "Слабые темы", count: PREVIEW_MISTAKES.length },
            { id: "plan", label: "Персональный AI-план", count: PREVIEW_PLAN.length },
          ]}
        />
      </div>

      {tab === "mistakes" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {PREVIEW_MISTAKES.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={item.track === "sales" ? "accent" : "success"}>
                    {item.track === "sales" ? "Продажи" : "Собеседование"}
                  </Badge>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    Закрепление: {item.streak}/2 • Повтор: {item.nextReview}
                  </span>
                </div>
                <h3 className="text-base font-bold">{item.topic}</h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-default)] pt-4">
                <span className="font-mono text-xs font-bold text-[var(--danger)]">
                  Прошлый балл: {item.lastScore}/100
                </span>
                <Link
                  href={item.href}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 text-xs font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-primary-hover)]"
                >
                  <Target className="h-3.5 w-3.5" />
                  <span>Отработать сейчас</span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
                <CardTitle>Недельный AI-план развития</CardTitle>
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Формируется автоматически на основе истории баллов и пробелов из резюме.
              </p>
            </div>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Обновить AI-план</span>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {PREVIEW_PLAN.map((mod) => (
              <div
                key={mod.step}
                className="flex flex-col gap-3 rounded-xl border border-[var(--border-default)] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                      Модуль 0{mod.step}
                    </span>
                    <Badge tone={mod.done ? "success" : "neutral"}>
                      {mod.done ? "Выполнено" : `Цель: ${mod.targetScore}+ баллов`}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-bold">{mod.title}</h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {mod.rationale}
                  </p>
                </div>
                <Link
                  href={mod.href}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-default)] px-3.5 text-xs font-semibold hover:bg-[var(--bg-subtle)]"
                >
                  {mod.done ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                      <span>Повторить</span>
                    </>
                  ) : (
                    <>
                      <span>Перейти</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
