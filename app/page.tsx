import { ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { LogoMark } from "@/components/logo-mark";

const highlights = [
  "Personal identity and access in one place",
  "Fast QR entry for each booth visit",
  "Preferences, favorites, and session history synced to your profile",
];

export default function WelcomePage() {
  return (
    <main className="min-h-screen bg-screen-glow px-4 py-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-md flex-col justify-between">
        <div>
          <LogoMark />
          <div className="mt-10 rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-calm backdrop-blur">
            <p className="text-xs uppercase tracking-[0.35em] text-mist">Quiet Room + Bymax</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-white">
              A calmer way to arrive, scan in, and keep your rituals close.
            </h1>
            <p className="mt-4 text-sm leading-7 text-mist">
              This mobile-first MVP keeps the app focused on identity, preferences,
              QR access, and a clean record of every restorative session.
            </p>
          </div>
          <div className="mt-6 space-y-3">
            {highlights.map((highlight) => (
              <Card key={highlight} className="flex items-center gap-4 py-4">
                <div className="h-3 w-3 rounded-full bg-tide" />
                <p className="text-sm text-white/85">{highlight}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-3 pb-6">
          <ButtonLink href="/register" fullWidth>
            Create your account
          </ButtonLink>
          <ButtonLink href="/login" variant="secondary" fullWidth>
            Log in
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
