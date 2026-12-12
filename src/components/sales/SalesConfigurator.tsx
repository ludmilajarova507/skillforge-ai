"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Play,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import {
  CLIENT_PERSONAS,
  DIFFICULTY_LEVELS,
  getMethodologyByCode,
  SALES_FORMATS,
  SALES_INDUSTRIES,
  SALES_METHODOLOGIES,
  type MethodologyCode,
} from "@/lib/training/methodologies";

export function SalesConfigurator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("methodology") ?? "PAS";
  const initialMethod = getMethodologyByCode(initialCode).code;

  const [methodology, setMethodology] = useState<MethodologyCode>(initialMethod);
  const [industry, setIndustry] = useState<string>(SALES_INDUSTRIES[0]);
  const [customIndustry, setCustomIndustry] = useState("");
  const [useCustomIndustry, setUseCustomIndustry] = useState(false);
  const [format, setFormat] = useState<string>(SALES_FORMATS[0].id);
  const [persona, setPersona] = useState<string>(CLIENT_PERSONAS[0].id);
  const [difficulty, setDifficulty] = useState<string>("auto");
  const [examMode, setExamMode] = useState(false);
  const [examMinutes, setExamMinutes] = useState(15);

  const selectedMethod = getMethodologyByCode(methodology);
  const selectedFormat =
    SALES_FORMATS.find((f) => f.id === format) ?? SALES_FORMATS[0];
  const selectedPersona =
    CLIENT_PERSONAS.find((p) => p.id === persona) ?? CLIENT_PERSONAS[0];
  const effectiveIndustry = useCustomIndustry
    ? customIndustry.trim() || "Своя сфера бизнеса"
    : industry;

  const handleStart = () => {
    const params = new URLSearchParams({
      track: "sales",
      methodology,
      industry: effectiveIndustry,
      format,
      persona,
      difficulty,
      exam: examMode ? "1" : "0",
      minutes: String(examMinutes),
    });
    router.push(`/train/sales-preview?${params.toString()}`);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Left 2 Columns: Controls */}
      <div className="space-y-6 lg:col-span-2">
        {/* 12 Methodologies */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>1. Методика продаж или маркетинга (12)</CardTitle>
              <Badge tone="accent">{selectedMethod.code}</Badge>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              AI проверит соблюдение каждого этапа методики и покажет улучшенный ответ.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {SALES_METHODOLOGIES.map((item) => {
                const active = item.code === methodology;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setMethodology(item.code)}
                    className={cn(
                      "flex flex-col items-start rounded-lg border p-3 text-left transition-colors cursor-pointer",
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                        : "border-[var(--border-default)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]",
                    )}
                  >
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      {item.code}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-secondary)]">
                      {item.tagline}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Methodology Steps Preview */}
            <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold">{selectedMethod.name}</span>
                <span className="text-xs text-[var(--text-muted)]">
                  {selectedMethod.bestFor}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                {selectedMethod.summary}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {selectedMethod.steps.map((step, index) => (
                  <div
                    key={step.name}
                    className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-2.5"
                  >
                    <div className="font-mono text-[11px] font-bold text-[var(--accent-primary)]">
                      0{index + 1}. {step.name}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Format & Persona */}
        <Card>
          <CardHeader>
            <CardTitle>2. Формат тренировки и характер клиента</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Формат тренировки
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {SALES_FORMATS.map((item) => {
                  const active = item.id === format;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormat(item.id)}
                      className={cn(
                        "rounded-xl border p-3.5 text-left transition-colors cursor-pointer",
                        active
                          ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                          : "border-[var(--border-default)] hover:bg-[var(--bg-subtle)]",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{item.title}</span>
                        <Badge tone={active ? "accent" : "neutral"}>
                          {item.badge}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                <UserCheck className="h-3.5 w-3.5" />
                <span>Характер клиента</span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {CLIENT_PERSONAS.map((item) => {
                  const active = item.id === persona;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPersona(item.id)}
                      className={cn(
                        "rounded-xl border p-3.5 text-left transition-colors cursor-pointer",
                        active
                          ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                          : "border-[var(--border-default)] hover:bg-[var(--bg-subtle)]",
                      )}
                    >
                      <div className="text-sm font-bold">{item.title}</div>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {item.traits}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Industry & Difficulty */}
        <Card>
          <CardHeader>
            <CardTitle>3. Сфера бизнеса и сложность</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label
                htmlFor="sales-industry"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
              >
                Сфера бизнеса
              </label>
              <div className="flex flex-wrap gap-2">
                <select
                  id="sales-industry"
                  value={useCustomIndustry ? "__custom__" : industry}
                  onChange={(e) => {
                    if (e.target.value === "__custom__") {
                      setUseCustomIndustry(true);
                    } else {
                      setUseCustomIndustry(false);
                      setIndustry(e.target.value);
                    }
                  }}
                  className="h-10 flex-1 min-w-[220px] rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] focus:outline-2 focus:outline-[var(--accent-primary)]"
                >
                  {SALES_INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                  <option value="__custom__">Ввести свою сферу...</option>
                </select>
                {useCustomIndustry && (
                  <input
                    type="text"
                    value={customIndustry}
                    onChange={(e) => setCustomIndustry(e.target.value)}
                    placeholder="Например: Промышленная робототехника"
                    className="h-10 flex-1 min-w-[220px] rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--accent-primary)]"
                  />
                )}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Уровень сложности</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-5">
                {DIFFICULTY_LEVELS.map((lvl) => {
                  const active = lvl.id === difficulty;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setDifficulty(lvl.id)}
                      title={lvl.hint}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                        active
                          ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                          : "border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]",
                      )}
                    >
                      {lvl.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sticky Summary Card */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <Card className="border-[var(--border-strong)]">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
              <CardTitle>Параметры сессии</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--text-muted)]">Методика:</dt>
                <dd className="font-mono font-bold">{selectedMethod.code}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--text-muted)]">Формат:</dt>
                <dd className="font-semibold text-right">{selectedFormat.title}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--text-muted)]">Характер:</dt>
                <dd className="font-semibold">{selectedPersona.title}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--text-muted)]">Сфера:</dt>
                <dd className="font-semibold text-right">{effectiveIndustry}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--text-muted)]">Сложность:</dt>
                <dd className="font-semibold">
                  {DIFFICULTY_LEVELS.find((d) => d.id === difficulty)?.label}
                </dd>
              </div>
            </dl>

            <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-3 space-y-2">
              <label className="flex items-center justify-between gap-2 cursor-pointer">
                <span className="flex items-center gap-1.5 text-xs font-bold">
                  <Clock className="h-3.5 w-3.5 text-[var(--warning)]" />
                  Режим экзамена
                </span>
                <input
                  type="checkbox"
                  checked={examMode}
                  onChange={(e) => setExamMode(e.target.checked)}
                  className="h-4 w-4 accent-[var(--accent-primary)]"
                />
              </label>
              <p className="text-[11px] text-[var(--text-muted)]">
                Без подсказок и промежуточных разборов, со строгим таймером.
              </p>
              {examMode && (
                <div className="flex gap-1.5 pt-1">
                  {[10, 15, 20].map((min) => (
                    <button
                      key={min}
                      type="button"
                      onClick={() => setExamMinutes(min)}
                      className={cn(
                        "flex-1 rounded-md border py-1 font-mono text-xs font-semibold cursor-pointer",
                        examMinutes === min
                          ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                          : "border-[var(--border-default)] bg-[var(--bg-surface)]",
                      )}
                    >
                      {min} мин
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1.5 text-[11px] text-[var(--text-secondary)]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                <span>Подсказка для тактики: {selectedPersona.tip}</span>
              </div>
            </div>

            <Button size="lg" className="w-full" onClick={handleStart}>
              <Play className="h-4 w-4" />
              <span>Начать тренировку</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
