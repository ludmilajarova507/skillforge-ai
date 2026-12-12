import { Suspense } from "react";
import { InterviewConfigurator } from "@/components/interview/InterviewConfigurator";

export default function InterviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
          Подготовка к собеседованиям
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Выберите 1 из 5 форматов оценки или вставьте описание реальной вакансии для персонального интервью.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-muted)]">
            Загрузка конфигуратора интервью...
          </div>
        }
      >
        <InterviewConfigurator />
      </Suspense>
    </div>
  );
}
