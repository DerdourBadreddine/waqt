import { useNavigate } from "react-router-dom";
import { useAppStore } from "@/store/appStore";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const navigate = useNavigate();
  const { selectedWilaya, theme, setTheme } = useAppStore();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-3 pt-3 md:px-6">
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between rounded-3xl border border-outline-variant/20 glass-panel px-3 shadow-editorial md:px-5">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={onMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-2xl hover:bg-surface-container md:hidden"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>

          <h1
            onClick={() => navigate("/")}
            className="cursor-pointer font-headline text-xl font-bold tracking-tight text-primary transition-opacity hover:opacity-80 md:text-2xl"
          >
            Waqt (وقت)
          </h1>

          <div className="hidden border-l border-outline-variant/30 pl-4 md:flex md:flex-col">
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-on-surface-variant">
              Today
            </span>
            <span className="text-sm font-medium text-on-surface">{today}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 md:gap-2">
          <button
            onClick={() => navigate("/wilaya")}
            className="hidden items-center gap-2 rounded-2xl bg-surface-container-low px-3 py-2 text-sm font-semibold text-primary transition-colors hover:bg-surface-container sm:flex"
          >
            <span className="material-symbols-outlined text-base">
              location_on
            </span>
            <span className="font-medium truncate max-w-[100px]">
              {selectedWilaya}
            </span>
          </button>

          <button
            onClick={() => navigate("/settings")}
            className="flex h-10 w-10 items-center justify-center rounded-2xl hover:bg-surface-container"
            aria-label="Open settings"
          >
            <span className="material-symbols-outlined">settings</span>
          </button>

          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="flex h-10 w-10 items-center justify-center rounded-2xl hover:bg-surface-container"
            aria-label="Toggle theme"
          >
            <span className="material-symbols-outlined">
              {theme === "light" ? "light_mode" : "dark_mode"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
