import { useNavigate } from "react-router-dom";
import { useAppStore } from "@/store/appStore";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const navigate = useNavigate();
  const { selectedWilaya, theme, setTheme } = useAppStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10 shadow-editorial">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Menu button and logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-surface-container rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>

          <h1
            onClick={() => navigate("/")}
            className="text-2xl font-headline font-bold text-primary cursor-pointer hover:opacity-75 transition-opacity"
          >
            Waqt (وقت)
          </h1>

          {/* Wilaya and date info - hidden on small screens */}
          <div className="hidden md:flex flex-col border-l border-outline-variant/30 pl-4">
            <span className="text-xs uppercase tracking-widest text-on-surface-variant font-bold">
              Today
            </span>
            <span className="text-sm font-medium text-on-surface">
              {selectedWilaya}
            </span>
          </div>
        </div>

        {/* Wilaya selector and settings */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Wilaya quick access */}
          <button
            onClick={() => navigate("/wilaya")}
            className="hidden sm:flex items-center gap-2 px-3 py-2 bg-surface-container rounded-lg hover:bg-surface-container-high transition-colors text-sm"
          >
            <span className="material-symbols-outlined text-base">
              location_on
            </span>
            <span className="font-medium truncate max-w-[100px]">
              {selectedWilaya}
            </span>
          </button>

          {/* Settings button */}
          <button
            onClick={() => navigate("/settings")}
            className="p-2 hover:bg-surface-container rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">settings</span>
          </button>

          {/* Theme toggle - mobile and desktop */}
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="p-2 hover:bg-surface-container rounded-lg transition-colors"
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
