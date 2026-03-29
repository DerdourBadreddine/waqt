interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-surface-container-low border border-outline-variant/10 p-6 ${
        hover
          ? "hover:bg-surface-container transition-colors cursor-default"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface PrayerCardProps {
  name: string;
  arabicName: string;
  time: string;
  icon: string;
  active?: boolean;
  englishName: string;
}

export function PrayerCard({
  name,
  arabicName,
  time,
  icon,
  active = false,
  englishName,
}: PrayerCardProps) {
  return (
    <Card
      className={`flex items-center justify-between ${
        active ? "bg-primary-container/10 border-l-4 border-secondary" : ""
      }`}
      hover
    >
      <div className="flex items-center gap-4 md:gap-6">
        <span
          className={`material-symbols-outlined text-2xl ${
            active ? "text-secondary" : "text-outline-variant"
          }`}
          style={active ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          {icon}
        </span>
        <div>
          <p
            className={`text-lg font-bold ${active ? "text-on-surface" : "text-on-surface"}`}
          >
            {name}{" "}
            <span className="font-noto-serif font-normal text-on-surface-variant opacity-60">
              ({arabicName})
            </span>
          </p>
          <p className="text-xs text-outline-variant font-label uppercase">
            {englishName}
          </p>
        </div>
      </div>
      <div className="text-right">
        <span
          className={`text-2xl font-headline ${active ? "text-secondary" : "text-on-surface"}`}
        >
          {time}
        </span>
      </div>
    </Card>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary";
  size?: "sm" | "md" | "lg";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses =
    "font-medium rounded-lg transition-colors active:scale-95";
  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2.5 text-base",
    lg: "px-6 py-3 text-lg",
  };
  const variantClasses = {
    primary: "bg-primary text-on-primary hover:bg-primary-container",
    secondary: "bg-secondary text-on-secondary hover:bg-secondary-container",
    tertiary:
      "bg-surface-container text-on-surface hover:bg-surface-container-high",
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface CountdownProps {
  hours: number;
  minutes: number;
  seconds?: number;
  label?: string;
}

export function Countdown({
  hours,
  minutes,
  seconds = 0,
  label,
}: CountdownProps) {
  return (
    <div className="text-center">
      {label && (
        <p className="text-sm font-label text-outline-variant uppercase tracking-tighter mb-2">
          {label}
        </p>
      )}
      <div className="flex items-baseline gap-2 justify-center">
        <span className="text-5xl font-headline text-on-surface">
          {hours.toString().padStart(2, "0")}
        </span>
        <span className="text-2xl text-outline-variant uppercase font-label">
          h
        </span>
        <span className="text-5xl font-headline text-on-surface">
          {minutes.toString().padStart(2, "0")}
        </span>
        <span className="text-2xl text-outline-variant uppercase font-label">
          m
        </span>
        {seconds > 0 && (
          <>
            <span className="text-5xl font-headline text-on-surface">
              {seconds.toString().padStart(2, "0")}
            </span>
            <span className="text-2xl text-outline-variant uppercase font-label">
              s
            </span>
          </>
        )}
      </div>
    </div>
  );
}
