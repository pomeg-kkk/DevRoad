import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/themeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={
        isDark
          ? "라이트 모드로 전환"
          : "다크 모드로 전환"
      }
    >
      {isDark ? (
        <Sun size={20} aria-hidden="true" />
      ) : (
        <Moon size={20} aria-hidden="true" />
      )}

      <span>
        {isDark ? "라이트 모드" : "다크 모드"}
      </span>
    </button>
  );
}