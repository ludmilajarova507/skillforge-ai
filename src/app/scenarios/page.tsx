"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { CLIENT_PERSONAS } from "@/lib/training/methodologies";

interface CustomScenario {
  id: string;
  track: "sales" | "interview";
  title: string;
  productOrRole: string;
  targetAudience: string;
  uspOrContext: string;
  persona: string;
}

const INITIAL_SCENARIOS: CustomScenario[] = [
  {
    id: "sc-1",
    track: "sales",
    title: "Продажа SaaS-аналитики сети клиник",
    productOrRole: "Платформа сквозной аналитики и коллтрекинга",
    targetAudience: "Собственники и коммерческие директора сетей клиник (5+ филиалов)",
    uspOrContext: "Показывает реальный ROI каждого врача и рекламного канала за 1 день.",
    persona: "skeptical",
  },
];

export default function ScenariosPage() {
  const [scenarios, setScenarios] = useState<CustomScenario[]>(INITIAL_SCENARIOS);
  const [track, setTrack] = useState<"sales" | "interview">("sales");
  const [title, setTitle] = useState("");
  const [productOrRole, setProductOrRole] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [uspOrContext, setUspOrContext] = useState("");
  const [persona, setPersona] = useState("skeptical");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !productOrRole.trim()) return;
    setScenarios((prev) => [
      {
        id: `sc-${Date.now()}`,
        track,
        title: title.trim(),
        productOrRole: productOrRole.trim(),
        targetAudience: targetAudience.trim() || "Не указана",
        uspOrContext: uspOrContext.trim() || "Стандартный контекст",
        persona,
      },
      ...prev,
    ]);
    setTitle("");
    setProductOrRole("");
    setTargetAudience("");
    setUspOrContext("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
          Собственные тренировочные сценарии
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Опишите свой продукт, услугу, целевую аудиторию или узкую специализацию для персональных симуляций.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Создать новый сценарий</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="space-y-4">
              <Tabs
                value={track}
                onChange={setTrack}
                options={[
                  { id: "sales", label: "Продажи" },
                  { id: "interview", label: "Собеседование" },
                ]}
              />

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Название сценария
                </label>
                <input
                  required
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Например: Холодный питч HR-платформы"
                  className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {track === "sales" ? "Продукт или услуга" : "Целевая роль / стек"}
                </label>
                <input
                  required
                  type="text"
                  value={productOrRole}
                  onChange={(e) => setProductOrRole(e.target.value)}
                  placeholder={
                    track === "sales"
                      ? "Корпоративный тренажёр онбординга"
                      : "Senior Backend Engineer (Go + Kafka)"
                  }
                  className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {track === "sales" ? "Целевая аудитория" : "Ожидания команды / компании"}
                </label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="HRD компаний от 100 сотрудников"
                  className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  {track === "sales" ? "УТП и частые возражения" : "Контекст и требования"}
                </label>
                <textarea
                  rows={3}
                  value={uspOrContext}
                  onChange={(e) => setUspOrContext(e.target.value)}
                  placeholder="Сокращает время адаптации на 40%. Возражение: «у нас уже есть Notion»."
                  className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-3 text-sm"
                />
              </div>

              {track === "sales" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Характер клиента
                  </label>
                  <select
                    value={persona}
                    onChange={(e) => setPersona(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 text-sm"
                  >
                    {CLIENT_PERSONAS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <Button type="submit" className="w-full">
                <Plus className="h-4 w-4" />
                <span>Сохранить сценарий</span>
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-3 lg:col-span-3">
          {scenarios.map((sc) => (
            <Card key={sc.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <Badge tone={sc.track === "sales" ? "accent" : "success"}>
                    {sc.track === "sales" ? "Продажи" : "Собеседование"}
                  </Badge>
                  <h3 className="text-base font-bold">{sc.title}</h3>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {sc.productOrRole}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    ЦА / Контекст: {sc.targetAudience} — {sc.uspOrContext}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setScenarios((prev) => prev.filter((item) => item.id !== sc.id))
                  }
                  aria-label="Удалить сценарий"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--danger-soft)] hover:text-[var(--danger)] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 flex justify-end border-t border-[var(--border-default)] pt-3">
                <Link
                  href={`/train/${sc.id}?track=${sc.track}&persona=${sc.persona}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 text-xs font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-primary-hover)]"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Запустить тренировку</span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
