"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/button";
import { ScreenShell } from "@/components/screen-shell";
import { SessionCard } from "@/components/session-card";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/state-block";
import { useDemoResource } from "@/hooks/use-demo-resource";
import { t } from "@/lib/i18n";
import { useAppState } from "@/providers/app-state-provider";

type FilterKey = "all" | "recent" | "saved";

export default function HistoryPage() {
  const { state, saveFavorite, removeFavorite } = useAppState();
  const copy = t(state.user.language);
  const [filter, setFilter] = useState<FilterKey>("all");
  const resource = useDemoResource(state.sessions);

  const filteredSessions = useMemo(() => {
    const sessions = resource.data ?? [];

    if (filter === "saved") {
      return sessions.filter((session) => state.favoriteSessionIds.includes(session.id));
    }

    if (filter === "recent") {
      return sessions.filter((session) => new Date(session.date).getMonth() === 2);
    }

    return sessions;
  }, [filter, resource.data, state.favoriteSessionIds]);

  return (
    <ScreenShell
      title={copy.historyTitle}
      subtitle={copy.historySubtitle}
    >
      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { key: "all", label: copy.historyFilterAll },
          { key: "recent", label: copy.historyFilterRecent },
          { key: "saved", label: copy.historyFilterSaved },
        ].map((item) => (
          <Button
            key={item.key}
            type="button"
            variant={filter === item.key ? "primary" : "secondary"}
            className="shrink-0 px-4 py-2 text-xs"
            onClick={() => setFilter(item.key as FilterKey)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      {resource.status === "loading" ? <LoadingBlock title={copy.historyLoading} /> : null}

      {resource.status === "error" ? (
        <ErrorBlock
          title={copy.historyErrorTitle}
          body={copy.historyErrorBody}
          onRetry={resource.retry}
        />
      ) : null}

      {resource.status === "ready" && filteredSessions.length === 0 ? (
        <EmptyBlock
          title={copy.historyEmptyTitle}
          body={copy.historyEmptyBody}
        />
      ) : null}

      {resource.status === "ready"
        ? filteredSessions.map((session) => (
            <SessionCard
              key={session.id}
              {...session}
              favorite={state.favoriteSessionIds.includes(session.id)}
              favoriteName={state.favoriteNames[session.id]}
              onSaveFavorite={saveFavorite}
              onRemoveFavorite={removeFavorite}
              detailHref={`/history/${session.id}`}
            />
          ))
        : null}
    </ScreenShell>
  );
}
