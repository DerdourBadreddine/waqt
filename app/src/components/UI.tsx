interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-[2rem] bg-surface-container-low/85 p-6 md:p-7 ${
        hover
          ? "cursor-default transition-colors hover:bg-surface-container"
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
        active ? "bg-primary-fixed/70" : ""
      }`}
      hover
    >
      <div className="flex items-center gap-4 md:gap-6">
        <span
          className={`material-symbols-outlined text-2xl ${
            active ? "text-primary" : "text-outline-variant"
          }`}
          style={active ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          {icon}
        </span>
        <div>
          <p className="text-lg font-bold text-on-surface">
            {name}{" "}
            <span className="font-headline font-normal text-on-surface-variant opacity-70">
              ({arabicName})
            </span>
          </p>
          <p className="font-label text-xs uppercase tracking-widest text-outline-variant">
            {englishName}
          </p>
        </div>
      </div>
      <div className="text-right">
        <span
          className={`font-headline text-2xl ${active ? "text-primary" : "text-on-surface"}`}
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
    "rounded-2xl font-semibold tracking-wide transition-colors active:scale-95";
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3 text-lg",
  };
  const variantClasses = {
    primary: "sacred-gradient text-on-primary hover:brightness-105",
    secondary: "bg-secondary text-on-secondary hover:bg-secondary/90",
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
        <p className="mb-2 font-label text-sm uppercase tracking-widest text-outline-variant">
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
