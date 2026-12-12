"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  Compass,
  History,
  LayoutDashboard,
  Menu,
  Moon,
  PlusSquare,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  group: "train" | "progress" | "account";
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Обзор", icon: Compass, group: "train" },
  { href: "/sales", label: "Продажи и маркетинг", icon: TrendingUp, group: "train" },
  { href: "/interview", label: "Собеседования", icon: Briefcase, group: "train" },
  { href: "/scenarios", label: "Свои сценарии", icon: PlusSquare, group: "train" },
  { href: "/dashboard", label: "Дашборд", icon: LayoutDashboard, group: "progress" },
  { href: "/mistakes", label: "Ошибки и AI-план", icon: Target, group: "progress" },
  { href: "/history", label: "История", icon: History, group: "progress" },
  { href: "/knowledge", label: "База знаний", icon: BookOpen, group: "progress" },
  { href: "/profile", label: "Личный кабинет", icon: User, group: "account" },
];

const ROUTE_TITLES: Record<string, string> = {
  "/": "Обзор платформы",
  "/sales": "Тренажёр продаж и маркетинга",
  "/interview": "Подготовка к собеседованиям",
  "/scenarios": "Собственные сценарии",
  "/dashboard": "Дашборд прогресса",
  "/mistakes": "Работа над ошибками и AI-план",
  "/history": "История тренировок",
  "/knowledge": "База знаний",
  "/profile": "Личный кабинет",
};

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/train/")) return "Активная тренировка";
  if (pathname.startsWith("/start/")) return "Старт по пробелам резюме";
  return ROUTE_TITLES[pathname] ?? "SkillForge AI";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pageTitle = getPageTitle(pathname);

  const renderNavGroup = (group: NavItem["group"], heading: string) => {
    const items = NAV_ITEMS.filter((item) => item.group === group);
    return (
      <div className="space-y-1">
        <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
          {heading}
        </div>
        {items.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-[var(--border-default)] lg:bg-[var(--bg-surface)]">
        <div className="flex h-16 items-center gap-3 border-b border-[var(--border-default)] px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                width="28"
                height="28"
                rx="7"
                fill="var(--accent-primary)"
              />
              <path
                d="M8 18.5L13 9.5L16.5 15L20 9.5"
                stroke="var(--accent-contrast)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="20" cy="18.5" r="2" fill="var(--accent-contrast)" />
            </svg>
            <div>
              <span className="block text-sm font-extrabold tracking-tight leading-none">
                SkillForge AI
              </span>
              <span className="block text-[11px] text-[var(--text-muted)] mt-0.5">
                Тренажёр навыков
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {renderNavGroup("train", "Тренировки")}
          {renderNavGroup("progress", "Аналитика и теория")}
          {renderNavGroup("account", "Профиль")}
        </nav>

        <div className="border-t border-[var(--border-default)] p-4">
          <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[var(--text-secondary)]">Адаптивный уровень</span>
              <span className="font-mono text-[var(--accent-primary)]">Средний</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
              Автоматически подстраивается после каждых 3 сессий.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[var(--border-default)] bg-[var(--bg-surface)]/95 px-4 backdrop-blur-xs sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Открыть навигацию"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="truncate text-sm font-bold tracking-tight sm:text-base">
              {pageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/sales"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-primary-hover)] transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Быстрый старт</span>
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Переключить на светлую тему"
                  : "Переключить на тёмную тему"
              }
              title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <Link
              href="/profile"
              aria-label="Личный кабинет"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <User className="h-4 w-4 text-[var(--accent-primary)]" />
              <span className="hidden md:inline">Профиль</span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-[var(--border-default)] bg-[var(--bg-surface)]">
            <div className="flex h-16 items-center justify-between border-b border-[var(--border-default)] px-4">
              <span className="text-sm font-extrabold">SkillForge AI</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Закрыть меню"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 space-y-5 overflow-y-auto p-3">
              {renderNavGroup("train", "Тренировки")}
              {renderNavGroup("progress", "Аналитика и теория")}
              {renderNavGroup("account", "Профиль")}
            </nav>
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Быстрая мобильная навигация"
        className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-[var(--border-default)] bg-[var(--bg-surface)]/95 backdrop-blur-xs lg:hidden"
      >
        {[
          { href: "/", label: "Обзор", icon: Compass },
          { href: "/sales", label: "Продажи", icon: TrendingUp },
          { href: "/interview", label: "Интервью", icon: Briefcase },
          { href: "/dashboard", label: "Дашборд", icon: LayoutDashboard },
          { href: "/mistakes", label: "Ошибки", icon: Target },
        ].map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-semibold",
                active
                  ? "text-[var(--accent-primary)]"
                  : "text-[var(--text-muted)]",
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
