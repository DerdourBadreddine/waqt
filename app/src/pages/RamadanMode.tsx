import { useState } from "react";
import { Card, Countdown } from "@/components/UI";

export default function RamadanMode() {
  const [currentDay] = useState(15);
  const [totalDays] = useState(30);
  const [suhoorTime] = useState("05:32");
  const [iftarTime] = useState("18:32");
  const [juzRead] = useState(15);
  const [juzTotal] = useState(30);

  const progress = (currentDay / totalDays) * 100;
  const juzProgress = (juzRead / juzTotal) * 100;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-tertiary-fixed/20 rounded-full text-tertiary font-bold text-sm">
          🌙 Ramadan 1445
        </div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface">
          Ramadan Mode
        </h1>
        <p className="text-on-surface-variant">
          Sacred month of fasting and reflection
        </p>
      </div>

      {/* Main Countdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Suhoor Countdown */}
        <Card className="bg-gradient-to-br from-primary-fixed/20 to-primary/5 border-l-4 border-primary">
          <div className="text-center space-y-6">
            <div>
              <p className="text-sm font-label text-primary uppercase tracking-widest mb-2">
                Suhoor (Pre-dawn meal)
              </p>
              <p className="text-3xl font-headline text-primary font-bold">
                {suhoorTime}
              </p>
            </div>
            <Countdown hours={4} minutes={32} label="Time remaining" />
            <p className="text-xs text-on-surface-variant italic">
              "Eat suhoor, for there is a blessing in it." - Prophet Muhammad
              (ﷺ)
            </p>
          </div>
        </Card>

        {/* Iftar Countdown */}
        <Card className="bg-gradient-to-br from-secondary-fixed/20 to-secondary/5 border-l-4 border-secondary">
          <div className="text-center space-y-6">
            <div>
              <p className="text-sm font-label text-secondary uppercase tracking-widest mb-2">
                Iftar (Breaking the fast)
              </p>
              <p className="text-3xl font-headline text-secondary font-bold">
                {iftarTime}
              </p>
            </div>
            <Countdown hours={11} minutes={32} label="Time remaining" />
            <p className="text-xs text-on-surface-variant italic">
              "The fasting person's supplication is answered at the time of
              breaking the fast." - Tirmidhi
            </p>
          </div>
        </Card>
      </div>

      {/* Progress Tracking */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fasting Progress */}
        <Card>
          <h3 className="font-bold text-on-surface mb-4 text-lg flex items-center gap-2">
            <span className="material-symbols-outlined">calendar_today</span>
            Fasting Progress
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-on-surface-variant text-sm">
                  Days completed
                </span>
                <span className="font-bold text-on-surface">
                  {currentDay} / {totalDays}
                </span>
              </div>
              <div className="h-3 bg-surface-container-low rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary-fixed transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="bg-surface-container-low p-4 rounded-lg text-center">
                <p className="text-2xl font-headline font-bold text-on-surface">
                  {totalDays - currentDay}
                </p>
                <p className="text-xs text-on-surface-variant mt-1">
                  Days left
                </p>
              </div>
              <div className="bg-primary-fixed/10 p-4 rounded-lg text-center">
                <p className="text-2xl font-headline font-bold text-primary">
                  {currentDay}
                </p>
                <p className="text-xs text-on-surface-variant mt-1">
                  Completed
                </p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg text-center">
                <p className="text-2xl font-headline font-bold text-on-surface">
                  {Math.round(progress)}%
                </p>
                <p className="text-xs text-on-surface-variant mt-1">Progress</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Quran Reading Progress */}
        <Card>
          <h3 className="font-bold text-on-surface mb-4 text-lg flex items-center gap-2">
            <span className="material-symbols-outlined">menu_book</span>
            Quran Reading Challenge
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-on-surface-variant text-sm">
                  Juz (parts) read
                </span>
                <span className="font-bold text-on-surface">
                  {juzRead} / {juzTotal}
                </span>
              </div>
              <div className="h-3 bg-surface-container-low rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-secondary to-secondary-fixed transition-all duration-500"
                  style={{ width: `${juzProgress}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-secondary-fixed/10 p-4 rounded-lg">
              <p className="text-sm text-on-surface-variant mb-2">Goal</p>
              <p className="text-2xl font-headline font-bold text-secondary mb-2">
                Complete the Quran in 30 days
              </p>
              <p className="text-xs text-on-surface-variant">
                Finish 1 Juz per day. You&rsquo;re on track! 📖
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Daily Schedule */}
      <Card className="bg-surface-container-low">
        <h3 className="font-bold text-on-surface mb-4 text-lg">
          Daily Schedule
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">
                wb_twilight
              </span>
              <div>
                <p className="font-bold text-on-surface">Suhoor Stop</p>
                <p className="text-xs text-on-surface-variant">
                  Last meal before dawn
                </p>
              </div>
            </div>
            <span className="font-bold text-primary">{suhoorTime}</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">
                wb_sunny
              </span>
              <div>
                <p className="font-bold text-on-surface">Fajr Begins</p>
                <p className="text-xs text-on-surface-variant">
                  Start of fasting
                </p>
              </div>
            </div>
            <span className="font-bold text-on-surface">05:42</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-tertiary">
                local_dining
              </span>
              <div>
                <p className="font-bold text-on-surface">Iftar (Break Fast)</p>
                <p className="text-xs text-on-surface-variant">
                  End of fasting day
                </p>
              </div>
            </div>
            <span className="font-bold text-tertiary">{iftarTime}</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant">
                nights_stay
              </span>
              <div>
                <p className="font-bold text-on-surface">Taraweeh & Qiyam</p>
                <p className="text-xs text-on-surface-variant">
                  Night prayers and reflection
                </p>
              </div>
            </div>
            <span className="font-bold text-on-surface">After Isha</span>
          </div>
        </div>
      </Card>

      {/* Tips Section */}
      <Card className="bg-primary-fixed/10">
        <h3 className="font-bold text-on-surface mb-4 text-lg flex items-center gap-2">
          <span className="material-symbols-outlined">lightbulb</span>
          Ramadan Tips
        </h3>
        <ul className="space-y-2 text-on-surface-variant text-sm">
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-lg flex-shrink-0 mt-0.5">
              check_circle
            </span>
            Stay hydrated during suhoor and after iftar
          </li>
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-lg flex-shrink-0 mt-0.5">
              check_circle
            </span>
            Make dua during the last hour before iftar - it&rsquo;s often
            answered
          </li>
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-lg flex-shrink-0 mt-0.5">
              check_circle
            </span>
            Recite Quran daily for spiritual growth and blessing
          </li>
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-lg flex-shrink-0 mt-0.5">
              check_circle
            </span>
            Be mindful of your intentions and seek to purify your heart
          </li>
        </ul>
      </Card>
    </div>
  );
}
