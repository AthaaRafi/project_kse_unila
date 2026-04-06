"use client";

import Link from "next/link";

import { Card } from "@/components/card";
import { LanguageToggle } from "@/components/language-toggle";
import { ScreenShell } from "@/components/screen-shell";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/state-block";
import { useDemoResource } from "@/hooks/use-demo-resource";
import { t } from "@/lib/i18n";
import { formatSessionDate } from "@/lib/utils";
import { useAppState } from "@/providers/app-state-provider";

export default function HomePage() {
  const { state, toggleAmbienceLike } = useAppState();
  const displayName =
    state.user.nickname?.trim() || state.user.name?.trim()?.split(" ")[0] || "Ayla";
  const copy = t(state.user.language);
  const ambienceItems = Array.isArray(state.ambienceItems) ? state.ambienceItems : [];
  const likedAmbienceIds = Array.isArray(state.likedAmbienceIds) ? state.likedAmbienceIds : [];
  const resource = useDemoResource(
    {
      displayName,
      preferences: {
        visual: state.preferences.visual,
        audio: state.preferences.audio,
        aroma: state.preferences.aroma,
        lighting: state.preferences.lighting,
        interactionStyle: state.preferences.interactionStyle,
      },
      ambienceItems,
      likedAmbienceIds,
      recentSession: state.sessions[0] ?? null,
    },
    450,
  );

  const shortcuts = [
    {
      href: "/book",
      label: copy.homeQuickBook,
      body: copy.homeBookBody,
    },
    {
      href: "/qr",
      label: copy.homeQuickQr,
      body: copy.homeQrBody,
    },
    {
      href: "/history",
      label: copy.homeQuickHistory,
      body: copy.homeHistoryBody,
    },
    {
      href: "/favorites",
      label: copy.homeQuickSaved,
      body: copy.homeSavedBody,
    },
    {
      href: "/profile",
      label: copy.homeQuickProfile,
      body: copy.homeProfileBody,
    },
  ];
  const dashboard = resource.status === "ready" ? resource.data : null;

  return (
    <ScreenShell
      title={copy.homeTitle}
      subtitle={copy.homeSubtitle}
      rightAction={<LanguageToggle />}
    >
      {resource.status === "loading" ? (
        <LoadingBlock title={copy.homeLoading} />
      ) : null}

      {resource.status === "error" ? (
        <ErrorBlock
          title={copy.homeErrorTitle}
          body={copy.homeErrorBody}
          onRetry={resource.retry}
        />
      ) : null}

      {dashboard ? (
        <>
          <Card className="space-y-4 bg-gradient-to-br from-tide/18 via-white/5 to-white/5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Quiet Room by Bymax</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  {copy.homeGreeting}, {dashboard.displayName}
                </h2>
              </div>
              <Link
                href="/settings"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
              >
                {copy.commonSettings}
              </Link>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-slate-950/35 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.homeStatusLabel}</p>
              <p className="mt-3 text-sm leading-6 text-white/80">{copy.homeStatusReady}</p>
            </div>
          </Card>

          <Link href="/profile">
            <Card className="space-y-4 transition hover:border-white/20 hover:bg-white/10">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.homePreferencesLabel}</p>
                  <h2 className="mt-2 text-xl font-medium text-white">{copy.homePreferencesAction}</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
                  {copy.commonOpen}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[20px] border border-white/10 bg-slate-950/35 p-3">
                  <p className="text-xs text-mist">{copy.commonVisual}</p>
                  <p className="mt-2 text-sm text-white">{dashboard.preferences.visual}</p>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-slate-950/35 p-3">
                  <p className="text-xs text-mist">{copy.commonAudio}</p>
                  <p className="mt-2 text-sm text-white">{dashboard.preferences.audio}</p>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-slate-950/35 p-3">
                  <p className="text-xs text-mist">{copy.commonAroma}</p>
                  <p className="mt-2 text-sm text-white">{dashboard.preferences.aroma}</p>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-slate-950/35 p-3">
                  <p className="text-xs text-mist">{copy.commonLighting}</p>
                  <p className="mt-2 text-sm text-white">{dashboard.preferences.lighting}</p>
                </div>
              </div>
              <div className="rounded-[20px] border border-white/10 bg-slate-950/35 p-3">
                <p className="text-xs text-mist">{copy.commonInteraction}</p>
                <p className="mt-2 text-sm text-white">{dashboard.preferences.interactionStyle}</p>
              </div>
            </Card>
          </Link>

          <div className="space-y-3">
            <p className="px-1 text-xs uppercase tracking-[0.3em] text-mist">{copy.homeAmbienceLabel}</p>
            {dashboard.ambienceItems.length === 0 ? (
              <EmptyBlock title={copy.homeAmbienceLabel} body={copy.homeAmbienceEmpty} />
            ) : (
              <div className="-mx-4 overflow-x-auto px-4 pb-1">
                <div className="flex gap-3">
                  {dashboard.ambienceItems.map((item) => {
                    const liked = dashboard.likedAmbienceIds.includes(item.id);

                    return (
                      <Card
                        key={item.id}
                        className="w-[16rem] shrink-0 space-y-4 bg-gradient-to-b from-white/8 to-slate-950/30"
                      >
                        <div>
                          <p className="text-xs uppercase tracking-[0.3em] text-mist">{item.mood}</p>
                          <h3 className="mt-2 text-lg font-medium text-white">{item.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-white/75">{item.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleAmbienceLike(item.id)}
                          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                            liked
                              ? "bg-tide text-slate-950"
                              : "border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                          }`}
                        >
                          {liked ? copy.homeLiked : copy.homeLike}
                        </button>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <p className="px-1 text-xs uppercase tracking-[0.3em] text-mist">{copy.homeRecentLabel}</p>
            {dashboard.recentSession ? (
              <Link href={`/history/${dashboard.recentSession.id}`}>
                <Card className="space-y-4 transition hover:border-white/20 hover:bg-white/10">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-mist">
                        {formatSessionDate(dashboard.recentSession.date)}
                      </p>
                      <h3 className="mt-2 text-xl font-medium text-white">{dashboard.recentSession.title}</h3>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
                      {dashboard.recentSession.status}
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-white/80">{dashboard.recentSession.feedbackResult}</p>
                  <div className="grid grid-cols-2 gap-3 rounded-[22px] border border-white/10 bg-slate-950/35 p-4 text-sm text-white/75">
                    <p>
                      <span className="text-mist">{copy.commonType}:</span> {dashboard.recentSession.sessionType}
                    </p>
                    <p>
                      <span className="text-mist">{copy.commonDuration}:</span> {dashboard.recentSession.durationMinutes} min
                    </p>
                  </div>
                </Card>
              </Link>
            ) : (
              <EmptyBlock title={copy.homeRecentLabel} body={copy.homeRecentEmpty} />
            )}
          </div>

          <div className="space-y-3">
            <p className="px-1 text-xs uppercase tracking-[0.3em] text-mist">{copy.homeQuickAccessLabel}</p>
            <div className="grid grid-cols-2 gap-3">
              {shortcuts.map((shortcut) => (
                <Link key={shortcut.href} href={shortcut.href}>
                  <Card className="h-full space-y-3 transition hover:border-white/20 hover:bg-white/10">
                    <h3 className="text-base font-medium text-white">{shortcut.label}</h3>
                    <p className="text-sm leading-6 text-white/70">{shortcut.body}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </ScreenShell>
  );
}
