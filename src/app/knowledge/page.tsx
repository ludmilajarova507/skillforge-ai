"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { SALES_METHODOLOGIES } from "@/lib/training/methodologies";
import { INTERVIEW_FORMATS } from "@/lib/training/interview-catalog";

export default function KnowledgePage() {
  const [category, setCategory] = useState<"all" | "sales" | "interview">("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filteredMethods =
    category === "interview"
      ? []
      : SALES_METHODOLOGIES.filter(
          (m) =>
            !q ||
            m.code.toLowerCase().includes(q) ||
            m.name.toLowerCase().includes(q) ||
            m.summary.toLowerCase().includes(q),
        );

  const filteredInterviews =
    category === "sales"
      ? []
      : INTERVIEW_FORMATS.filter(
          (f) =>
            !q ||
            f.title.toLowerCase().includes(q) ||
            f.description.toLowerCase().includes(q),
        );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
          База знаний: 12 методик и форматы интервью
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Структура каждого фреймворка, примеры сильных и слабых формулировок, а также быстрый переход в практику.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          value={category}
          onChange={setCategory}
          options={[
            { id: "all", label: "Все материалы", count: 17 },
            { id: "sales", label: "12 методик продаж", count: 12 },
            { id: "interview", label: "5 форматов интервью", count: 5 },
          ]}
        />
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск (PAS, PASTOR, кейс...)"
            className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] pl-9 pr-3 text-sm"
          />
        </div>
      </div>

      {filteredMethods.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Методики продаж и маркетинга
          </h3>
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredMethods.map((m) => (
              <Card key={m.code} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="accent" className="font-mono">
                      {m.code}
                    </Badge>
                    <span className="text-xs text-[var(--text-muted)]">
                      {m.steps.length} шага
                    </span>
                  </div>
                  <CardTitle className="mt-1">{m.name}</CardTitle>
                  <p className="text-xs text-[var(--text-secondary)]">{m.summary}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    {m.steps.map((step) => (
                      <div
                        key={step.name}
                        className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-2.5 text-xs"
                      >
                        <div className="font-bold">{step.name}</div>
                        <p className="mt-0.5 text-[var(--text-secondary)]">
                          {step.description}
                        </p>
                        <p className="mt-1 text-[11px] text-[var(--success)]">
                          ✓ Пример: «{step.exampleGood}»
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-[var(--text-muted)]">
                      Лучше всего: {m.bestFor}
                    </span>
                    <Link
                      href={`/sales?methodology=${m.code}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <span>Тренировать</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {filteredInterviews.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Гайды по форматам собеседований
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredInterviews.map((fmt) => (
              <Card key={fmt.id} className="p-5">
                <div className="flex items-center justify-between">
                  <Badge tone="success">{fmt.shortLabel}</Badge>
                  <Link
                    href={`/interview?format=${fmt.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>Открыть режим</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <h4 className="mt-3 text-base font-bold">{fmt.title}</h4>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {fmt.description}
                </p>
                <div className="mt-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-3 text-xs">
                  <span className="font-semibold">Пример задания: </span>
                  <span className="text-[var(--text-secondary)]">
                    {fmt.examplePrompt}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
