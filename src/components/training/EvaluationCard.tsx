import { CheckCircle2, AlertTriangle, Sparkles, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export interface CriterionScore {
  name: string;
  score: number;
  maxScore: number;
  comment: string;
}

export interface MethodologyStepCheck {
  step: string;
  status: "done" | "partial" | "missed";
  comment: string;
}

export interface EvaluationPreviewData {
  totalScore: number;
  summary: string;
  criteria: CriterionScore[];
  methodologySteps?: MethodologyStepCheck[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  improvedAnswer: string;
}

export function EvaluationCard({ data }: { data: EvaluationPreviewData }) {
  const scoreTone =
    data.totalScore >= 80
      ? "success"
      : data.totalScore >= 60
        ? "warning"
        : "danger";

  return (
    <Card className="border-[var(--border-strong)]">
      <CardHeader className="border-b border-[var(--border-default)] pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge tone="accent">100-балльный разбор</Badge>
              <Badge tone={scoreTone}>
                {data.totalScore >= 80
                  ? "Сильный уровень"
                  : data.totalScore >= 60
                    ? "Нужна доработка"
                    : "Повтор темы"}
              </Badge>
            </div>
            <CardTitle className="text-lg">Итоговая оценка ответа</CardTitle>
            <p className="text-xs text-[var(--text-secondary)]">{data.summary}</p>
          </div>
          <div className="flex items-baseline gap-1 rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] px-4 py-2.5">
            <span className="font-mono text-3xl font-extrabold text-[var(--accent-primary)]">
              {data.totalScore}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">/ 100</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-5">
        {/* Criteria Breakdown */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Разбивка по критериям
          </h4>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.criteria.map((c) => {
              const pct = Math.round((c.score / c.maxScore) * 100);
              return (
                <div
                  key={c.name}
                  className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-3"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{c.name}</span>
                    <span className="font-mono text-[var(--accent-primary)]">
                      {c.score}/{c.maxScore}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-default)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-[var(--text-secondary)]">
                    {c.comment}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Methodology Steps Check (Sales) */}
        {data.methodologySteps && data.methodologySteps.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Чек-лист соблюдения методики
            </h4>
            <div className="space-y-2">
              {data.methodologySteps.map((step) => (
                <div
                  key={step.step}
                  className="flex items-start gap-2.5 rounded-lg border border-[var(--border-default)] p-3"
                >
                  {step.status === "done" && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                  )}
                  {step.status === "partial" && (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]" />
                  )}
                  {step.status === "missed" && (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{step.step}</span>
                      <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {step.status === "done"
                          ? "Выполнено"
                          : step.status === "partial"
                            ? "Частично"
                            : "Пропущено"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {step.comment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Strengths & Weaknesses */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-default)] bg-[var(--success-soft)]/60 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--success)]">
              Сильные стороны
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-primary)]">
              {data.strengths.map((s) => (
                <li key={s} className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--success)]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[var(--border-default)] bg-[var(--danger-soft)]/60 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--danger)]">
              Зоны роста
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-primary)]">
              {data.weaknesses.map((w) => (
                <li key={w} className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--danger)]" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Персональные рекомендации
          </h4>
          <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
            {data.recommendations.map((rec) => (
              <li key={rec}>• {rec}</li>
            ))}
          </ul>
        </div>

        {/* Improved Answer */}
        <div className="rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Улучшенный вариант ответа</span>
          </div>
          <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
            {data.improvedAnswer}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
