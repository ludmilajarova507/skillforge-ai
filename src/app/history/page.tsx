"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, ChevronRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";

interface HistoryEntry {
  id: string;
  title: string;
  track: "sales" | "interview";
  format: string;
  source: "Веб" | "Telegram";
  isExam: boolean;
  score: number;
  date: string;
  summary: string;
}

const PREVIEW_HISTORY: HistoryEntry[] = [
  {
    id: "ses-101",
    title: "Отработка возражений • PAS (SaaS)",
    track: "sales",
    format: "Возражения",
    source: "Веб",
    isExam: false,
    score: 88,
    date: "12.12.2026, 14:20",
    summary: "Скептичный клиент. Все 3 шага PAS выполнены, предложено усиление в деньгах.",
  },
  {
    id: "ses-102",
    title: "Frontend Middle • Симуляция собеседования",
    track: "interview",
    format: "Симуляция",
    source: "Веб",
    isExam: true,
    score: 79,
    date: "11.12.2026, 19:05",
    summary: "Режим экзамена (15 мин). Успешный разбор гидрации, слабое место — Web Vitals INP.",
  },
  {
    id: "ses-103",
    title: "Продающий текст • PASTOR (EdTech)",
    track: "sales",
    format: "Текст",
    source: "Telegram",
    isExam: false,
    score: 71,
    date: "10.12.2026, 11:40",
    summary: "Пропущен блок трансформации в цифрах. Добавлено в работу над ошибками.",
  },
];

export default function HistoryPage() {
  const [trackFilter, setTrackFilter] = useState<"all" | "sales" | "interview">("all");
  const [query, setQuery] = useState("");

  const filtered = PREVIEW_HISTORY.filter((item) => {
    const matchesTrack = trackFilter === "all" || item.track === trackFilter;
    const matchesQuery =
      !query.trim() ||
      item.title.toLowerCase().includes(query.trim().toLowerCase());
    return matchesTrack && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            История тренировок
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Все пройденные сессии из веб-тренажёра и Telegram-бота с полным разбором ответов.
          </p>
        </div>
        <Badge tone="neutral">UI-макет • База Neon подключается на Шаге 6</Badge>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          value={trackFilter}
          onChange={setTrackFilter}
          options={[
            { id: "all", label: "Все", count: PREVIEW_HISTORY.length },
            { id: "sales", label: "Продажи" },
            { id: "interview", label: "Собеседования" },
          ]}
        />
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по методике или роли..."
            className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((item) => (
          <Card key={item.id} className="p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={item.track === "sales" ? "accent" : "success"}>
                    {item.track === "sales" ? "Продажи" : "Собеседование"}
                  </Badge>
                  <Badge tone="neutral">{item.source}</Badge>
                  {item.isExam && <Badge tone="warning">Экзамен</Badge>}
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </span>
                </div>
                <h3 className="text-sm font-bold sm:text-base">{item.title}</h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="text-right">
                  <div className="font-mono text-2xl font-extrabold text-[var(--accent-primary)]">
                    {item.score}
                  </div>
                  <div className="font-mono text-[10px] text-[var(--text-muted)]">
                    из 100
                  </div>
                </div>
                <Link
                  href={`/train/${item.id}?track=${item.track}`}
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-[var(--border-default)] px-3 text-xs font-semibold hover:bg-[var(--bg-subtle)]"
                >
                  <span>Открыть</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
