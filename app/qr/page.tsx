"use client";

import { useMemo, useState } from "react";

import { Button, ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { LanguageToggle } from "@/components/language-toggle";
import { QrDisplay } from "@/components/qr-display";
import { ScreenShell } from "@/components/screen-shell";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/state-block";
import { useDemoResource } from "@/hooks/use-demo-resource";
import { t } from "@/lib/i18n";
import { useAppState } from "@/providers/app-state-provider";

export default function QrPage() {
  const { state } = useAppState();
  const [refreshSeed, setRefreshSeed] = useState(0);
  const copy = t(state.user.language);
  const qrPayload = useMemo(() => {
    if (!state.onboardingCompleted) {
      return null;
    }

    return {
      token: `${state.user.id}-ACCESS-${String(refreshSeed + 1).padStart(2, "0")}`,
      name: state.user.nickname || state.user.name,
      membership: state.user.membership,
      homeStudio: state.user.homeStudio,
    };
  }, [refreshSeed, state.onboardingCompleted, state.user.homeStudio, state.user.id, state.user.membership, state.user.name, state.user.nickname]);

  const resource = useDemoResource(
    qrPayload,
    450,
  );

  return (
    <ScreenShell
      title={copy.qrTitle}
      subtitle={copy.qrSubtitle}
      rightAction={<LanguageToggle />}
    >
      {resource.status === "loading" ? <LoadingBlock title={copy.qrLoading} /> : null}

      {resource.status === "error" ? (
        <ErrorBlock
          title={copy.qrErrorTitle}
          body={copy.qrErrorBody}
          onRetry={resource.retry}
        />
      ) : null}

      {resource.status === "ready" && !resource.data ? (
        <EmptyBlock
          title={copy.qrIncompleteTitle}
          body={copy.qrIncompleteBody}
          action={
            <ButtonLink href="/onboarding">{copy.qrIncompleteAction}</ButtonLink>
          }
        />
      ) : null}

      {resource.status === "ready" && resource.data ? (
        <>
          <QrDisplay value={resource.data.token} />
          <Card className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.qrReadyLabel}</p>
                <h2 className="mt-2 text-xl font-medium text-white">{resource.data.name}</h2>
              </div>
              <Button type="button" variant="secondary" onClick={() => setRefreshSeed((value) => value + 1)}>
                {copy.qrRefresh}
              </Button>
            </div>
            <p className="text-sm text-white/75">{resource.data.membership}</p>
            <div className="rounded-[20px] border border-white/10 bg-slate-950/40 p-4">
              <p className="text-xs text-mist">{copy.qrTokenLabel}</p>
              <p className="mt-2 break-all text-sm text-white">{resource.data.token}</p>
            </div>
            <p className="text-sm leading-6 text-mist">
              {copy.qrInstruction}
            </p>
            <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
              <p className="text-sm leading-6 text-white/80">
                {copy.qrEntryHint} {resource.data.homeStudio}.
              </p>
            </div>
          </Card>
        </>
      ) : null}
    </ScreenShell>
  );
}
