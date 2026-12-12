import { Suspense } from "react";
import Link from "next/link";
import { PlusSquare } from "lucide-react";
import { SalesConfigurator } from "@/components/sales/SalesConfigurator";

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
            Тренажёр продаж и маркетинга
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Выберите методику, формат, характер клиента и сферу бизнеса или запустите собственный сценарий.
          </p>
        </div>
        <Link
          href="/scenarios"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold hover:bg-[var(--bg-subtle)]"
        >
          <PlusSquare className="h-3.5 w-3.5" />
          <span>Создать свой сценарий</span>
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-muted)]">
            Загрузка конфигуратора...
          </div>
        }
      >
        <SalesConfigurator />
      </Suspense>
    </div>
  );
}
