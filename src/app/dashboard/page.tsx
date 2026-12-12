import { Award, CheckCircle2, Flame, Layers } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ProgressLineChart } from "@/components/dashboard/ProgressLineChart";
import { SkillBreakdownChart } from "@/components/dashboard/SkillBreakdownChart";

const PREVIEW_POINTS = [
  { label: "С1", score: 58 },
  { label: "С2", score: 64 },
  { label: "С3", score: 71 },
  { label: "С4", score: 69 },
  { label: "С5", score: 78 },
  { label: "С6", score: 83 },
  { label: "С7", score: 87 },
];

const PREVIEW_SKILLS = [
  { name: "PAS (Отработка возражений)", score: 88, sessions: 5 },
  { name: "PASTOR (Продающий текст)", score: 79, sessions: 3 },
  { name: "Live Interview (System Design)", score: 74, sessions: 4 },
  { name: "Bug Fix (Поиск дефектов)", score: 66, sessions: 2 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            Дашборд прогресса
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Сводная статистика, динамика 100-балльных оценок и распределение по навыкам.
          </p>
        </div>
        <Badge tone="neutral">UI-макет • Neon-метрики подключаются на Шаге 6</Badge>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Завершено тренировок", value: "14", icon: Layers },
          { label: "Средний балл", value: "79 / 100", icon: Award },
          { label: "Серия активности", value: "5 дн.", icon: Flame },
          { label: "Закрыто ошибок", value: "4 из 6", icon: CheckCircle2 },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="p-5">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="font-semibold">{kpi.label}</span>
                <Icon className="h-4 w-4 text-[var(--accent-primary)]" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold">
                {kpi.value}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Динамика оценок по последним сессиям</CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressLineChart points={PREVIEW_POINTS} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Профиль методик и навыков</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillBreakdownChart items={PREVIEW_SKILLS} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
