import { Suspense } from "react";
import { TrainingArena } from "@/components/training/TrainingArena";

export default async function TrainPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-muted)]">
          Загрузка рабочей арены...
        </div>
      }
    >
      <TrainingArena sessionId={id} />
    </Suspense>
  );
}
