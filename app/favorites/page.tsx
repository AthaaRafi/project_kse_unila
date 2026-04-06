"use client";

import { ButtonLink } from "@/components/button";
import { ScreenShell } from "@/components/screen-shell";
import { SessionCard } from "@/components/session-card";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/state-block";
import { useDemoResource } from "@/hooks/use-demo-resource";
import { t } from "@/lib/i18n";
import { useAppState } from "@/providers/app-state-provider";

export default function FavoritesPage() {
  const { state, removeFavorite, renameFavorite, saveFavorite } = useAppState();
  const copy = t(state.user.language);
  const resource = useDemoResource(
    state.sessions.filter((session) => state.favoriteSessionIds.includes(session.id)),
  );

  return (
    <ScreenShell
      title={copy.favoritesTitle}
      subtitle={copy.favoritesSubtitle}
    >
      {resource.status === "loading" ? <LoadingBlock title={copy.favoritesLoading} /> : null}

      {resource.status === "error" ? (
        <ErrorBlock
          title={copy.favoritesErrorTitle}
          body={copy.favoritesErrorBody}
          onRetry={resource.retry}
        />
      ) : null}

      {resource.status === "ready" && resource.data?.length === 0 ? (
        <EmptyBlock
          title={copy.favoritesEmptyTitle}
          body={copy.favoritesEmptyBody}
          action={
            <ButtonLink href="/history" variant="secondary">
              {copy.favoritesBrowseAction}
            </ButtonLink>
          }
        />
      ) : null}

      {resource.status === "ready"
        ? resource.data?.map((session) => (
            <SessionCard
              key={session.id}
              {...session}
              favorite={state.favoriteSessionIds.includes(session.id)}
              favoriteName={state.favoriteNames[session.id]}
              onSaveFavorite={saveFavorite}
              onRemoveFavorite={removeFavorite}
              onRenameFavorite={renameFavorite}
              detailHref={`/history/${session.id}`}
            />
          ))
        : null}
    </ScreenShell>
  );
}
