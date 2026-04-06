import { useState } from "react";
import Navigation from "./Navigation";
import Header from "./Header";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen text-on-surface relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <div className="absolute left-[-8rem] top-[-6rem] h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute right-[-4rem] top-24 h-72 w-72 rounded-full bg-tertiary/10 blur-3xl" />
      </div>

      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="mx-auto flex w-full max-w-[1320px] gap-6 px-4 pt-24 md:px-6 lg:gap-8">
        <Navigation open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="w-full flex-1 pb-28 md:pb-16 lg:pl-72">
          {children}
        </main>
      </div>
    </div>
  );
}
