interface SkillBar {
  name: string;
  score: number;
  sessions: number;
}

export function SkillBreakdownChart({ items }: { items: SkillBar[] }) {
  return (
    <div className="space-y-3.5">
      {items.map((item) => (
        <div key={item.name} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--text-primary)]">
              {item.name}
            </span>
            <span className="font-mono text-[var(--text-secondary)]">
              {item.score}/100 ({item.sessions} сес.)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
            <div
              className="h-full rounded-full bg-[var(--accent-primary)]"
              style={{ width: `${Math.min(100, Math.max(0, item.score))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
