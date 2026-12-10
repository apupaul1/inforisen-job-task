"use client";

import { useSyncExternalStore } from "react";
import { Switch } from "@heroui/react";
import { Moon, Sun } from "@gravity-ui/icons";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

export function ThemeToggler() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const { resolvedTheme, setTheme, theme } = useTheme();

  if (!mounted) return null;

  const activeTheme = theme === "system" ? resolvedTheme : theme;
  const isDark = activeTheme === "dark";

  return (
    <div className="flex items-center gap-2">
      <Switch
        aria-label="Toggle dark mode"
        isSelected={isDark}
        size="lg"
        onChange={(selected) => setTheme(selected ? "dark" : "light")}
      >
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb>
              <Switch.Icon>
                {isDark ? (
                  <Sun className="size-3 text-inherit opacity-100" />
                ) : (
                  <Moon className="size-3 text-inherit opacity-70" />
                )}
              </Switch.Icon>
            </Switch.Thumb>
          </Switch.Control>
        </Switch.Content>
      </Switch>
    </div>
  );
}
