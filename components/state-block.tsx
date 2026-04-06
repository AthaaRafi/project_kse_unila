"use client";

import { ReactNode } from "react";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { t } from "@/lib/i18n";
import { useAppState } from "@/providers/app-state-provider";

export function LoadingBlock({ title }: { title?: string }) {
  const { state } = useAppState();
  const copy = t(state.user.language);

  return (
    <Card className="space-y-3">
      <div className="h-4 w-28 animate-pulse rounded-full bg-white/10" />
      <div className="h-20 animate-pulse rounded-[20px] bg-white/10" />
      <p className="text-sm text-mist">{title || copy.homeLoading}</p>
    </Card>
  );
}

export function EmptyBlock({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <Card className="space-y-3 text-center">
      <div className="mx-auto h-12 w-12 rounded-full border border-white/10 bg-white/5" />
      <h2 className="text-lg font-medium text-white">{title}</h2>
      <p className="text-sm leading-6 text-mist">{body}</p>
      {action}
    </Card>
  );
}

export function ErrorBlock({
  title,
  body,
  onRetry,
}: {
  title: string;
  body: string;
  onRetry?: () => void;
}) {
  const { state } = useAppState();
  const copy = t(state.user.language);

  return (
    <Card className="space-y-3">
      <p className="text-xs uppercase tracking-[0.3em] text-warm">{copy.commonTemporaryIssue}</p>
      <h2 className="text-lg font-medium text-white">{title}</h2>
      <p className="text-sm leading-6 text-mist">{body}</p>
      {onRetry ? (
        <Button type="button" variant="secondary" onClick={onRetry}>
          {copy.commonTryAgain}
        </Button>
      ) : null}
    </Card>
  );
}
