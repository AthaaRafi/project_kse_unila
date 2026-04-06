import { initialAppState } from "@/lib/mock-data";

import { SessionDetailClient } from "./session-detail-client";

export function generateStaticParams() {
  return initialAppState.sessions.map((session) => ({
    sessionId: session.id,
  }));
}

export default async function SessionDetailPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;

  return <SessionDetailClient sessionId={sessionId} />;
}
