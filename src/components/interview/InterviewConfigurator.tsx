"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Briefcase, Clock, FileSearch, Play, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { cn } from "@/lib/utils";
import {
  getInterviewFormatById,
  INTERVIEW_DIRECTIONS,
  INTERVIEW_FORMATS,
  INTERVIEW_GRADES,
  type InterviewFormatId,
} from "@/lib/training/interview-catalog";

type ModeTab = "specialization" | "vacancy";

export function InterviewConfigurator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialFmt = getInterviewFormatById(searchParams.get("format")).id;

  const [mode, setMode] = useState<ModeTab>("specialization");
  const [directionId, setDirectionId] = useState(INTERVIEW_DIRECTIONS[0].id);
  const [specialization, setSpecialization] = useState(
    INTERVIEW_DIRECTIONS[0].specializations[0],
  );
  const [customRole, setCustomRole] = useState("");
  const [grade, setGrade] = useState<string>("auto");
  const [format, setFormat] = useState<InterviewFormatId>(initialFmt);
  const [vacancyText, setVacancyText] = useState("");
  const [vacancyAnalyzed, setVacancyAnalyzed] = useState(false);
  const [examMode, setExamMode] = useState(false);
  const [examMinutes, setExamMinutes] = useState(15);

  const selectedDirection =
    INTERVIEW_DIRECTIONS.find((d) => d.id === directionId) ??
    INTERVIEW_DIRECTIONS[0];
  const selectedFormat = getInterviewFormatById(format);

  const handleDirectionChange = (nextId: string) => {
    setDirectionId(nextId);
    const dir = INTERVIEW_DIRECTIONS.find((d) => d.id === nextId);
    if (dir && dir.specializations.length > 0) {
      setSpecialization(dir.specializations[0]);
    }
  };

  const handleStart = () => {
    const roleLabel =
      mode === "vacancy"
        ? "Интервью по описанию вакансии"
        : customRole.trim() || specialization;
    const params = new URLSearchParams({
      track: "interview",
      role: roleLabel,
      grade,
      format,
      mode,
      exam: examMode ? "1" : "0",
      minutes: String(examMinutes),
    });
    router.push(`/train/interview-preview?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      <Tabs
        value={mode}
        onChange={setMode}
        options={[
          { id: "specialization", label: "По направлению и специализации" },
          { id: "vacancy", label: "По описанию конкретной вакансии" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {mode === "specialization" ? (
            <Card>
              <CardHeader>
                <CardTitle>1. Профессиональное направление и уровень</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid gap-2 sm:grid-cols-2">
                  {INTERVIEW_DIRECTIONS.map((dir) => {
                    const active = dir.id === directionId;
                    return (
                      <button
                        key={dir.id}
                        type="button"
                        onClick={() => handleDirectionChange(dir.id)}
                        className={cn(
                          "rounded-lg border p-3 text-left text-sm font-semibold transition-colors cursor-pointer",
                          active
                            ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                            : "border-[var(--border-default)] hover:bg-[var(--bg-subtle)]",
                        )}
                      >
                        {dir.title}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label
                    htmlFor="interview-spec"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Специализация
                  </label>
                  <select
                    id="interview-spec"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]"
                  >
                    {selectedDirection.specializations.map((spec) => (
                      <option key={spec} value={spec}>
                        {spec}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="interview-custom-role"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Или своя специализация (опционально)
                  </label>
                  <input
                    id="interview-custom-role"
                    type="text"
                    value={customRole}
                    onChange={(e) => setCustomRole(e.target.value)}
                    placeholder="Например: Go-разработчик высоконагруженных микросервисов"
                    className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </div>

                <div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Уровень сложности (Грейд)
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {INTERVIEW_GRADES.map((item) => {
                      const active = item.id === grade;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setGrade(item.id)}
                          className={cn(
                            "rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer transition-colors",
                            active
                              ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                              : "border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]",
                          )}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>1. Вставьте текст интересующей вакансии</CardTitle>
                  <Badge tone="accent">Индивидуальный разбор AI</Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  AI выделит требования, грейд, стек и сформирует персональное интервью под конкретные ожидания работодателя.
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <textarea
                  rows={7}
                  value={vacancyText}
                  onChange={(e) => {
                    setVacancyText(e.target.value);
                    setVacancyAnalyzed(false);
                  }}
                  placeholder="Вставьте описание вакансии: обязанности, требования, стек технологий, желательные навыки..."
                  className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--accent-primary)]"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (!vacancyText.trim()) {
                        setVacancyText(
                          "Ищем Middle/Senior Frontend-разработчика (React, Next.js App Router, TypeScript). Важно: оптимизация Core Web Vitals, проектирование архитектуры клиентского состояния, опыт работы с REST/Streaming API и менторинг команды.",
                        );
                      }
                      setVacancyAnalyzed(true);
                    }}
                  >
                    <FileSearch className="h-4 w-4" />
                    <span>Разобрать требования вакансии</span>
                  </Button>
                  <span className="text-xs text-[var(--text-muted)]">
                    В Шаге 5 анализ подключается к живому Gemini / Groq роутеру.
                  </span>
                </div>

                {vacancyAnalyzed && (
                  <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                        Предварительный профиль вакансии
                      </span>
                      <Badge tone="success">Готово к интервью</Badge>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Выделены ключевые зоны проверки: архитектура компонентов,
                      производительность рендера, работа с потоковыми API, системный дизайн.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* 5 Formats */}
          <Card>
            <CardHeader>
              <CardTitle>2. Формат собеседования (5 режимов)</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {INTERVIEW_FORMATS.map((item) => {
                const active = item.id === format;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFormat(item.id)}
                    className={cn(
                      "rounded-xl border p-4 text-left transition-colors cursor-pointer",
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                        : "border-[var(--border-default)] hover:bg-[var(--bg-subtle)]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{item.title}</span>
                      <Badge tone={active ? "accent" : "neutral"}>
                        {item.shortLabel}
                      </Badge>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                    <p className="mt-2 text-[11px] text-[var(--text-muted)]">
                      Оценивается: {item.evaluates}
                    </p>
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Summary Sidebar */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Card className="border-[var(--border-strong)]">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
                <CardTitle>Сводка собеседования</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <dl className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">Режим:</dt>
                  <dd className="font-semibold">
                    {mode === "vacancy" ? "По вакансии" : "По специализации"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">Позиция:</dt>
                  <dd className="font-semibold text-right">
                    {mode === "vacancy"
                      ? "Из текста вакансии"
                      : customRole.trim() || specialization}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">Формат:</dt>
                  <dd className="font-semibold text-right">
                    {selectedFormat.title}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--text-muted)]">Грейд:</dt>
                  <dd className="font-semibold">
                    {INTERVIEW_GRADES.find((g) => g.id === grade)?.label}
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
                  Таймер на прохождение и отключение всех подсказок.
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

              <div className="rounded-lg border border-[var(--border-default)] p-3 text-[11px] text-[var(--text-secondary)]">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)] mb-1">
                  <Briefcase className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  Пример задания этого формата
                </div>
                {selectedFormat.examplePrompt}
              </div>

              <Button size="lg" className="w-full" onClick={handleStart}>
                <Play className="h-4 w-4" />
                <span>Начать собеседование</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
