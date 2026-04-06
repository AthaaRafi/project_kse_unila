"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/state-block";
import { ScreenShell } from "@/components/screen-shell";
import { useDemoResource } from "@/hooks/use-demo-resource";
import { t } from "@/lib/i18n";
import { formatSessionDateLong } from "@/lib/utils";
import { useAppState } from "@/providers/app-state-provider";

export default function SessionDetailPage() {
  const params = useParams<{ sessionId: string }>();
  const { state } = useAppState();
  const copy = t(state.user.language);
  const session = state.sessions.find((item) => item.id === params.sessionId) ?? null;
  const resource = useDemoResource(session, 450);

  return (
    <ScreenShell
      title={copy.sessionDetailTitle}
      subtitle={copy.sessionDetailSubtitle}
      rightAction={
        <Link
          href="/history"
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
        >
          {copy.sessionDetailBack}
        </Link>
      }
    >
      {resource.status === "loading" ? <LoadingBlock title={copy.sessionDetailLoading} /> : null}

      {resource.status === "error" ? (
        <ErrorBlock
          title={copy.sessionDetailErrorTitle}
          body={copy.sessionDetailErrorBody}
          onRetry={resource.retry}
        />
      ) : null}

      {resource.status === "ready" && !resource.data ? (
        <EmptyBlock
          title={copy.sessionDetailMissingTitle}
          body={copy.sessionDetailMissingBody}
          action={
            <ButtonLink href="/history" variant="secondary">
              {copy.sessionDetailBack}
            </ButtonLink>
          }
        />
      ) : null}

      {resource.status === "ready" && resource.data ? (
        <>
          <Card className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">
                  {formatSessionDateLong(resource.data.date)}
                </p>
                <h2 className="mt-2 text-2xl font-medium text-white">{resource.data.title}</h2>
              </div>
              <div className="rounded-full border border-tide/20 bg-tide/10 px-3 py-2 text-xs font-medium text-tide">
                {resource.data.status}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-[22px] border border-white/10 bg-slate-950/35 p-4 text-sm text-white/80">
              <p>
                <span className="text-mist">{copy.sessionDetailLocation}:</span> {resource.data.location}
              </p>
              <p>
                <span className="text-mist">{copy.commonType}:</span> {resource.data.sessionType}
              </p>
              <p>
                <span className="text-mist">{copy.commonDuration}:</span> {resource.data.durationMinutes} min
              </p>
              <p>
                <span className="text-mist">{copy.sessionDetailGuide}:</span> {resource.data.guide}
              </p>
            </div>
          </Card>

          <Card className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.sessionDetailSensory}</p>
            <div className="space-y-3 text-sm text-white/80">
              <p>
                <span className="text-mist">{copy.sessionDetailScene}:</span> {resource.data.scene}
              </p>
              <p>
                <span className="text-mist">{copy.sessionDetailAudioProfile}:</span> {resource.data.audioProfile}
              </p>
              <p>
                <span className="text-mist">{copy.sessionDetailLightingProfile}:</span> {resource.data.lightingProfile}
              </p>
              <p>
                <span className="text-mist">{copy.sessionDetailAromaProfile}:</span> {resource.data.aromaProfile}
              </p>
            </div>
          </Card>

          <Card className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.sessionDetailFeedback}</p>
            <p className="text-sm leading-6 text-white/80">{resource.data.feedbackResult}</p>
            <div className="rounded-[22px] border border-white/10 bg-slate-950/35 p-4">
              <p className="text-xs text-mist">{copy.sessionDetailNote}</p>
              <p className="mt-2 text-sm leading-6 text-white/80">{resource.data.notes}</p>
            </div>
          </Card>
        </>
      ) : null}
    </ScreenShell>
  );
}
