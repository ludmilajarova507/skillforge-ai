"use client";

import { useState } from "react";
import { Bot, KeyRound, Moon, Sun, User } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function ProfilePage() {
  const { theme, toggleTheme } = useTheme();
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [telegramCode, setTelegramCode] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
          Личный кабинет и настройки
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Управляйте аккаунтом, темой оформления, адаптивной сложностью и привязкой Telegram-бота.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Auth Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-[var(--accent-primary)]" />
                <CardTitle>Аккаунт и синхронизация</CardTitle>
              </div>
              <Badge tone="neutral">Гостевой режим активен</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs
              value={authTab}
              onChange={setAuthTab}
              options={[
                { id: "login", label: "Вход" },
                { id: "register", label: "Регистрация" },
              ]}
            />
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-3"
            >
              {authTab === "register" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold">Имя</label>
                  <input
                    type="text"
                    placeholder="Как к вам обращаться"
                    className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 text-sm"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block text-xs font-semibold">Email</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Пароль</label>
                <input
                  type="password"
                  placeholder="Минимум 8 символов"
                  className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 text-sm"
                />
              </div>
              <Button type="submit" className="w-full">
                {authTab === "login" ? "Войти в аккаунт" : "Создать аккаунт и сохранить прогресс"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Theme & Telegram Linking */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Оформление и адаптивный уровень</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-[var(--border-default)] p-3.5">
                <div>
                  <div className="text-sm font-bold">Тема интерфейса</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Текущая: {theme === "dark" ? "Тёмная" : "Светлая"}
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={toggleTheme}>
                  {theme === "dark" ? (
                    <>
                      <Sun className="h-4 w-4" />
                      <span>Светлая</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4" />
                      <span>Тёмная</span>
                    </>
                  )}
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] p-3">
                  <span className="text-[var(--text-muted)]">Продажи</span>
                  <div className="mt-1 font-mono text-sm font-bold text-[var(--accent-primary)]">
                    Средний
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)] p-3">
                  <span className="text-[var(--text-muted)]">Собеседования</span>
                  <div className="mt-1 font-mono text-sm font-bold text-[var(--success)]">
                    Middle
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-[var(--accent-primary)]" />
                <CardTitle>Привязка Telegram-бота</CardTitle>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Единая история тренировок и дашборд между вебом и кнопочным Telegram-ботом.
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {telegramCode ? (
                <div className="rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] p-3.5">
                  <div className="text-xs text-[var(--text-secondary)]">
                    Одноразовый код привязки (нажмите кнопку «Привязать аккаунт» в боте):
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold tracking-widest text-[var(--accent-primary)]">
                    {telegramCode}
                  </div>
                </div>
              ) : null}
              <Button
                variant="outline"
                onClick={() => setTelegramCode("SF-4829")}
              >
                <KeyRound className="h-4 w-4" />
                <span>Сгенерировать код привязки</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
