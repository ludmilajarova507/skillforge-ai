import Link from "next/link";
import { Bot, Briefcase, Play, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export default async function ResumeHandoffStartPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const previewData = {
    role: "Middle/Senior Frontend Developer",
    matchPercent: 68,
    missingSkills: [
      "System Design фронтенд-приложений",
      "Оптимизация Core Web Vitals (INP / LCP)",
      "Потоковый SSR и инвалидация кэша",
    ],
    vacancySnippet:
      "Требуется опыт проектирования архитектуры React/Next.js приложений под высокую нагрузку, оптимизации рендеринга и уверенной работы с TypeScript.",
  };

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const dashOffset =
    circumference - (previewData.matchPercent / 100) * circumference;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card className="border-[var(--border-strong)]">
        <CardHeader className="border-b border-[var(--border-default)] pb-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Badge tone="accent">Из конструктора резюме</Badge>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  код: {code}
                </span>
              </div>
              <CardTitle className="text-xl">{previewData.role}</CardTitle>
              <p className="text-xs text-[var(--text-secondary)]">
                Тренировка автоматически сфокусирована на недостающих навыках под вашу вакансию.
              </p>
            </div>

            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg className="h-24 w-24 -rotate-90" viewBox="0 0 88 88">
                <circle
                  cx="44"
                  cy="44"
                  r={radius}
                  fill="none"
                  stroke="var(--border-default)"
                  strokeWidth="7"
                />
                <circle
                  cx="44"
                  cy="44"
                  r={radius}
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="7"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <div className="font-mono text-lg font-extrabold">
                  {previewData.matchPercent}%
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">совпадение</div>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 pt-5">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--warning)]" />
              <span>Недостающие навыки для отработки</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {previewData.missingSkills.map((skill) => (
                <Link
                  key={skill}
                  href={`/train/resume-${code}?track=interview&role=${encodeURIComponent(previewData.role)}&format=live_interview&skill=${encodeURIComponent(skill)}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <span>{skill}</span>
                  <Play className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] p-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-bold">
              <Briefcase className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>Контекст вакансии</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {previewData.vacancySnippet}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/train/resume-${code}?track=interview&role=${encodeURIComponent(previewData.role)}&format=live_interview&skill=${encodeURIComponent(previewData.missingSkills[0])}`}
              className="inline-flex h-11 flex-1 min-w-[220px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-primary-hover)] transition-colors"
            >
              <Play className="h-4 w-4" />
              <span>Начать тренировку по пробелам</span>
            </Link>
            <Link
              href="/profile"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-5 text-sm font-semibold hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <Bot className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>Открыть в Telegram-боте</span>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
