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
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`fixed left-0 top-20 h-[calc(100vh-80px)] w-64 bg-surface-container-low border-r border-outline-variant/20 transform transition-transform duration-300 z-50 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 space-y-6">
          {/* Logo in sidebar for mobile only */}
          <div className="md:hidden mb-8">
            <h2 className="text-2xl font-headline font-bold text-primary">
              Waqt
            </h2>
          </div>

          {/* Navigation items */}
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary text-on-primary"
                      : "text-on-surface hover:bg-surface-container"
                  }`}
                >
                  <span className="material-symbols-outlined text-5">
                    {item.icon}
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Theme toggle */}
          <div className="border-t border-outline-variant/20 pt-4 mt-4">
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined">
                {theme === "light" ? "light_mode" : "dark_mode"}
              </span>
              <span className="text-sm font-medium">
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
