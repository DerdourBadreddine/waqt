import { useNavigate, useLocation } from "react-router-dom";
import { useAppStore } from "@/store/appStore";

interface NavigationProps {
  open: boolean;
  onClose: () => void;
}

export default function Navigation({ open, onClose }: NavigationProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, setTheme } = useAppStore();

  const navItems = [
    { path: "/", label: "Home", icon: "home" },
    { path: "/prayer-times", label: "Prayer Times", icon: "schedule" },
    { path: "/quran", label: "Quran", icon: "book" },
    { path: "/dhikr", label: "Dhikr", icon: "spa" },
    { path: "/calendar", label: "Calendar", icon: "calendar_month" },
    { path: "/ramadan", label: "Ramadan", icon: "nightlife" },
    { path: "/settings", label: "Settings", icon: "settings" },
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <nav
        className={`fixed left-3 top-24 z-50 h-[calc(100vh-7.5rem)] w-64 rounded-3xl border border-outline-variant/20 bg-surface-container-low/90 p-3 backdrop-blur-xl transition-transform duration-300 md:left-6 md:block md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="mb-6 px-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-on-surface-variant">
              Navigation
            </p>
            <h2 className="font-headline text-2xl font-bold text-primary">
              Waqt
            </h2>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`w-full rounded-2xl px-4 py-3 text-left transition-colors ${
                    isActive
                      ? "sacred-gradient text-on-primary"
                      : "text-on-surface hover:bg-surface-container"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px]">
                      {item.icon}
                    </span>
                    <span className="text-sm font-semibold tracking-wide">
                      {item.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-auto border-t border-outline-variant/20 pt-4">
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-on-surface transition-colors hover:bg-surface-container"
            >
              <span className="material-symbols-outlined">
                {theme === "light" ? "light_mode" : "dark_mode"}
              </span>
              <span className="text-sm font-semibold">
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </span>
            </button>
          </div>
        </div>
      </nav>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-outline-variant/20 bg-surface/85 px-2 pb-3 pt-2 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-1">
          {navItems.slice(0, 5).map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`flex min-w-[62px] flex-col items-center rounded-2xl px-2 py-2 text-[11px] font-semibold ${
                  isActive
                    ? "bg-primary-fixed text-primary"
                    : "text-on-surface-variant"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${isActive ? "fill" : ""}`}
                >
                  {item.icon}
                </span>
                {item.label.split(" ")[0]}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
