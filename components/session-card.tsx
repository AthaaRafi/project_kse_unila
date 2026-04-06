"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { t } from "@/lib/i18n";
import { formatSessionDate } from "@/lib/utils";
import { useAppState } from "@/providers/app-state-provider";

type SessionCardProps = {
  id: string;
  title: string;
  date: string;
  location: string;
  sessionType: string;
  durationMinutes: number;
  status: string;
  favorite: boolean;
  favoriteName?: string;
  onSaveFavorite: (sessionId: string, customName: string) => void;
  onRemoveFavorite: (sessionId: string) => void;
  onRenameFavorite?: (sessionId: string, customName: string) => void;
  detailHref: string;
};

export function SessionCard({
  id,
  title,
  date,
  location,
  sessionType,
  durationMinutes,
  status,
  favorite,
  favoriteName,
  onSaveFavorite,
  onRemoveFavorite,
  onRenameFavorite,
  detailHref,
}: SessionCardProps) {
  const { state } = useAppState();
  const copy = t(state.user.language);
  const [isNaming, setIsNaming] = useState(false);
  const [draftName, setDraftName] = useState(favoriteName || title);
  const statusLabel =
    status === "Completed"
      ? copy.sessionStatusCompleted
      : status === "Ended early"
        ? copy.sessionStatusEndedEarly
        : status;

  const statusClasses =
    status === "Completed"
      ? "border-tide/20 bg-tide/10 text-tide"
      : "border-warm/20 bg-warm/10 text-warm";

  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-mist">{formatSessionDate(date)}</p>
          <h3 className="mt-2 text-lg font-medium text-white">{title}</h3>
          <p className="mt-1 text-sm text-mist">{location}</p>
        </div>
        <div className="rounded-full border px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-center min-w-[6.75rem]">
          <span className={statusClasses + " rounded-full px-2 py-1"}>{statusLabel}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-[20px] border border-white/10 bg-slate-950/35 p-4 text-sm text-white/80">
        <p>
          <span className="text-mist">{copy.commonType}:</span> {sessionType}
        </p>
        <p>
          <span className="text-mist">{copy.commonDuration}:</span> {durationMinutes} min
        </p>
      </div>

      {favorite ? (
        <div className="rounded-[20px] border border-tide/20 bg-tide/10 p-4 text-sm text-white/85">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">{copy.sessionFavoriteName}</p>
          <p className="mt-2 font-medium">{favoriteName}</p>
          {onRenameFavorite ? (
            <div className="mt-4 space-y-3">
              <input
                value={draftName}
                onChange={(event) => setDraftName(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-tide focus:outline-none focus:ring-2 focus:ring-tide/30"
                placeholder={copy.sessionRenamePlaceholder}
              />
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => onRenameFavorite(id, draftName || title)}
                >
                  {copy.sessionUpdateName}
                </Button>
                <Button type="button" variant="ghost" className="flex-1" onClick={() => onRemoveFavorite(id)}>
                  {copy.sessionRemove}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {!favorite && isNaming ? (
        <div className="space-y-3 rounded-[20px] border border-white/10 bg-slate-950/35 p-4">
          <p className="text-sm text-white/80">{copy.sessionChooseFavoriteName}</p>
          <input
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-tide focus:outline-none focus:ring-2 focus:ring-tide/30"
            placeholder={copy.sessionFavoritePlaceholder}
          />
          <div className="flex gap-3">
            <Button
              type="button"
              className="flex-1"
              onClick={() => {
                onSaveFavorite(id, draftName.trim() || title);
                setIsNaming(false);
              }}
            >
              {copy.sessionSaveFavorite}
            </Button>
            <Button type="button" variant="secondary" className="flex-1" onClick={() => setIsNaming(false)}>
              {copy.commonCancel}
            </Button>
          </div>
        </div>
      ) : null}

      <div className="flex gap-3">
        <Link
          href={detailHref}
          className="inline-flex flex-1 items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10"
        >
          {copy.sessionViewDetails}
        </Link>
        {!favorite ? (
          <Button type="button" variant="secondary" className="flex-1" onClick={() => setIsNaming(true)}>
            {copy.commonSave}
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
