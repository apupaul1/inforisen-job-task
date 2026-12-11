"use client";

import { Switch } from "@heroui/react";
import { Moon, Sun } from "@gravity-ui/icons";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggler() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;


  return (
    <Switch
      aria-label="Toggle dark mode"
      isSelected={isDark}
      size="lg"
      onChange={(selected) => setTheme(selected ? "dark" : "light")}
    >
      <Switch.Content>
        <Switch.Control
          className={
            isDark
              ? "bg-[url('/day-mode.png')] bg-cover bg-center border border-slate-600"
              : "bg-[url('/night-mode.jpg')] bg-cover bg-center border border-amber-300 "
          }
        >
          <Switch.Thumb
            className={
              isDark
                ? "bg-white text-amber-600"
                : "bg-slate-800 text-yellow-300"
            }
          >
            <Switch.Icon>
              {isDark ? (
                <Sun className="size-3 text-amber-600" />
              ) : (
                <Moon className="size-3 text-amber-600" />
              )}
            </Switch.Icon>
          </Switch.Thumb>
        </Switch.Control>
      </Switch.Content>
    </Switch>
  );
}
