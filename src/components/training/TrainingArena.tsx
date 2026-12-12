"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckSquare,
  Lightbulb,
  Mic,
  Send,
  Square,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { ExamTimer } from "@/components/training/ExamTimer";
import {
  EvaluationCard,
  type EvaluationPreviewData,
} from "@/components/training/EvaluationCard";
import {
  CLIENT_PERSONAS,
  getMethodologyByCode,
} from "@/lib/training/methodologies";
import { getInterviewFormatById } from "@/lib/training/interview-catalog";
import { cn } from "@/lib/utils";

interface ArenaMessage {
  id: string;
  role: "assistant" | "user" | "hint";
  content: string;
}

const SAMPLE_MCQ_OPTIONS = [
  "Использовать `Cache-Control: no-store` на каждом статическом маршруте",
  "Привязать инвалидацию тегов через `revalidateTag` при мутации и отдавать `ETag`",
  "Отключить сжатие gzip и перенести весь рендер на клиент",
  "Хранить HTML-ответы в localStorage без проверки версии",
];

const SAMPLE_BUGGY_CODE = `1  export async function POST(req: Request) {
2    const body = await req.json();
3    const user = await db.query("SELECT * FROM users WHERE email = '" + body.email + "'");
4    if (!user) return Response.json({ ok: false });
5    const total = body.items.reduce((acc, item) => acc + item.price, 0);
6    return Response.json({ ok: true, total, apiKey: process.env.GEMINI_API_KEY });
7  }`;

export function TrainingArena({ sessionId }: { sessionId: string }) {
  const searchParams = useSearchParams();
  const track = searchParams.get("track") === "interview" ? "interview" : "sales";
  const methodologyCode = searchParams.get("methodology") ?? "PAS";
  const industry = searchParams.get("industry") ?? "SaaS / B2B-софт";
  const personaId = searchParams.get("persona") ?? "skeptical";
  const role = searchParams.get("role") ?? "Frontend (React / Next.js / TypeScript)";
  const format = searchParams.get("format") ?? (track === "sales" ? "simulation" : "live_interview");
  const isExam = searchParams.get("exam") === "1";
  const examMinutes = Number(searchParams.get("minutes") ?? "15") || 15;
  const focusSkill = searchParams.get("skill");

  const methodology = getMethodologyByCode(methodologyCode);
  const persona =
    CLIENT_PERSONAS.find((p) => p.id === personaId) ?? CLIENT_PERSONAS[0];
  const interviewFormat = getInterviewFormatById(format);

  const initialPrompt =
    track === "sales"
      ? `Контекст: вы общаетесь с директором компании (${industry}). Характер: ${persona.title}. Используйте методику ${methodology.code} (${methodology.tagline}).\n\nКлиент: «Мы уже смотрели похожие решения. Честно говоря, дорого и непонятно, зачем нам менять текущий процесс прямо сейчас».`
      : focusSkill
        ? `Сфокусированная тренировка по пробелу «${focusSkill}» для позиции ${role}.\n\nИнтервьюер: «Расскажите, с какими узкими местами вы сталкивались при работе с темой "${focusSkill}" в продакшене и как измеряли результат исправлений?»`
        : `Интервью (${interviewFormat.title}) на позицию «${role}».\n\nИнтервьюер: «Опишите архитектуру высоконагруженного сценария из вашего опыта и объясните, почему были выбраны именно такие компромиссы».`;

  const [messages, setMessages] = useState<ArenaMessage[]>([
    { id: "m-1", role: "assistant", content: initialPrompt },
  ]);
  const [draft, setDraft] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [showEvaluation, setShowEvaluation] = useState(false);
  const [examExpired, setExamExpired] = useState(false);

  const handleSend = () => {
    const text =
      format === "multiple_choice" && selectedMcq !== null
        ? `Выбран вариант ${selectedMcq + 1}: ${SAMPLE_MCQ_OPTIONS[selectedMcq]}`
        : draft.trim();
    if (!text) return;

    const userMsg: ArenaMessage = {
      id: `u-${messages.length + 1}`,
      role: "user",
      content: text,
    };
    const followUp: ArenaMessage = {
      id: `a-${messages.length + 2}`,
      role: "assistant",
      content:
        track === "sales"
          ? `Клиент (${persona.title}): «Звучит логично, но мне нужны конкретные цифры окупаемости и понимание, что будет, если команда не начнёт пользоваться инструментом через месяц».`
          : "Интервьюер (уточняющий вопрос): «Хорошо. А как изменится ваше решение при росте трафика в 10 раз и отказе одного из внешних сервисов?»",
    };

    setMessages((prev) => [...prev, userMsg, followUp]);
    setDraft("");
    setSelectedMcq(null);
  };

  const handleHint = () => {
    if (isExam) return;
    const hintText =
      track === "sales"
        ? `Подсказка по ${methodology.code}: сначала усильте цену бездействия на этапе «${methodology.steps[1]?.name ?? methodology.steps[0].name}», а затем предложите безопасный пилот.`
        : "Подсказка: структурируйте ответ через ограничения системы, метрики до/после и явные компромиссы (trade-offs).";
    setMessages((prev) => [
      ...prev,
      { id: `h-${prev.length + 1}`, role: "hint", content: hintText },
    ]);
  };

  const previewEvaluation: EvaluationPreviewData = {
    totalScore: 84,
    summary:
      track === "sales"
        ? `Хорошее удержание инициативы с профилем «${persona.title}». Превью интерфейса оценки (живой AI подключается на Шаге 3–4).`
        : `Уверенный ответ для роли «${role}». Превью интерфейса оценки (живой AI подключается на Шаге 3–5).`,
    criteria: [
      {
        name: track === "sales" ? `Соблюдение ${methodology.code}` : "Техническая глубина",
        score: 21,
        maxScore: 25,
        comment: "Логичная структура и опора на ключевые тезисы.",
      },
      {
        name: "Аргументация и факты",
        score: 22,
        maxScore: 25,
        comment: "Приведены измеримые параметры вместо общих фраз.",
      },
      {
        name: "Работа с контекстом",
        score: 20,
        maxScore: 25,
        comment: "Учтены ограничения собеседника, можно добавить ещё один уточняющий вопрос.",
      },
      {
        name: "Ясность и следующий шаг",
        score: 21,
        maxScore: 25,
        comment: "Ответ сформулирован чётко, есть призыв к конкретному действию.",
      },
    ],
    methodologySteps:
      track === "sales"
        ? methodology.steps.map((s, idx) => ({
            step: s.name,
            status: idx === 1 ? "partial" : "done",
            comment:
              idx === 1
                ? "Этап затронут, но стоит добавить расчёт упущенной выгоды в рублях или часах."
                : "Этап отработан в точном соответствии с формулой.",
          }))
        : undefined,
    strengths: [
      "Спокойный профессиональный тон без оправданий",
      "Связная последовательность аргументов",
    ],
    weaknesses: [
      "Недостаточно количественной конкретики на этапе усиления/проверки",
    ],
    recommendations: [
      "Добавляйте 1–2 твёрдые цифры из кейсов или SLA",
      "Завершайте реплику вопросом, переводящим диалог на следующий шаг",
    ],
    improvedAnswer:
      track === "sales"
        ? "Понимаю ваш скепсис к смене процесса. На практике компании вашей сферы теряют до 25% лидов именно на долгом первом отклике — это около 300 тыс. ₽ выручки в месяц. Давайте без резкого переезда запустим 7-дневный пилот на одном сегменте с фиксацией конверсии в договоре?"
        : "В таком сценарии я бы разделил контуры: ввёл бы идемпотентные ключи, кэширование с инвалидацией по тегам и graceful degradation через circuit breaker при таймаутах внешнего API.",
  };

  return (
    <div className="space-y-5">
      {/* Arena Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={track === "sales" ? "/sales" : "/interview"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            aria-label="Вернуться в конфигуратор"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">
                {track === "sales" ? `Методика ${methodology.code}` : interviewFormat.shortLabel}
              </Badge>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                #{sessionId}
              </span>
            </div>
            <p className="mt-0.5 text-sm font-bold">
              {track === "sales"
                ? `${industry} • Клиент: ${persona.title}`
                : role}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isExam && (
            <ExamTimer
              durationSec={examMinutes * 60}
              onExpire={() => {
                setExamExpired(true);
                setShowEvaluation(true);
              }}
            />
          )}
          <Button
            variant="outline"
            size="sm"
            disabled={isExam}
            onClick={handleHint}
            title={isExam ? "Подсказки отключены в режиме экзамена" : "Получить подсказку"}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>{isExam ? "Подсказки выкл." : "Подсказка"}</span>
          </Button>
          <Button
            size="sm"
            onClick={() => setShowEvaluation((prev) => !prev)}
          >
            <CheckSquare className="h-3.5 w-3.5" />
            <span>{showEvaluation ? "Скрыть разбор" : "Завершить и оценить"}</span>
          </Button>
        </div>
      </div>

      {examExpired && (
        <div className="rounded-xl border border-[var(--danger)] bg-[var(--danger-soft)] p-3 text-xs font-semibold text-[var(--danger)]">
          Время экзамена истекло. Выставлена итоговая оценка по сохранённым ответам.
        </div>
      )}

      {/* Special Bug-Fix Code Pane */}
      {track === "interview" && format === "bug_fix" && (
        <Card>
          <CardContent className="p-4">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <Terminal className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Фрагмент для поиска и исправления ошибок</span>
              </div>
              <Badge tone="warning">Найдите 3 дефекта</Badge>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-3.5 font-mono text-xs leading-relaxed">
              <code>{SAMPLE_BUGGY_CODE}</code>
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Messages Feed */}
      <div className="space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "rounded-xl border p-4 text-sm leading-relaxed",
              msg.role === "assistant" &&
                "border-[var(--border-default)] bg-[var(--bg-surface)]",
              msg.role === "user" &&
                "ml-auto max-w-3xl border-[var(--accent-primary)]/30 bg-[var(--accent-soft)]",
              msg.role === "hint" &&
                "border-[var(--warning)]/40 bg-[var(--warning-soft)] text-xs",
            )}
          >
            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {msg.role === "assistant"
                ? track === "sales"
                  ? "Собеседник / AI-тренажёр"
                  : "AI-интервьюер"
                : msg.role === "hint"
                  ? "Подсказка"
                  : "Ваш ответ"}
            </div>
            <p className="whitespace-pre-line">{msg.content}</p>
          </div>
        ))}
      </div>

      {/* MCQ Options (if multiple_choice) */}
      {track === "interview" && format === "multiple_choice" && (
        <Card>
          <CardContent className="space-y-2.5 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Выберите один вариант ответа
            </div>
            <div className="grid gap-2">
              {SAMPLE_MCQ_OPTIONS.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedMcq(idx)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors cursor-pointer",
                    selectedMcq === idx
                      ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold"
                      : "border-[var(--border-default)] hover:bg-[var(--bg-subtle)]",
                  )}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] font-mono text-xs font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Input Composer */}
      <Card>
        <CardContent className="space-y-3 p-4">
          <textarea
            rows={4}
            value={draft}
            disabled={examExpired}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={
              format === "multiple_choice"
                ? "При желании добавьте пояснение к выбранному варианту..."
                : "Введите ответ или нажмите кнопку микрофона для голосового ввода..."
            }
            className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-2 focus:outline-[var(--accent-primary)]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant={isRecording ? "danger" : "outline"}
                size="sm"
                disabled={examExpired}
                onClick={() => setIsRecording((prev) => !prev)}
              >
                {isRecording ? (
                  <>
                    <Square className="h-3.5 w-3.5" />
                    <span>Остановить запись</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-3.5 w-3.5" />
                    <span>Голосовой ввод</span>
                  </>
                )}
              </Button>
              {isRecording && (
                <span className="font-mono text-xs font-semibold text-[var(--danger)]">
                  ● Запись (STT подключается на Шаге 3)
                </span>
              )}
            </div>

            <Button disabled={examExpired} onClick={handleSend}>
              <Send className="h-4 w-4" />
              <span>Отправить ответ</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Evaluation Preview */}
      {showEvaluation && <EvaluationCard data={previewEvaluation} />}
    </div>
  );
}
