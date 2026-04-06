"use client";

import { useEffect, useState } from "react";

type ResourceStatus = "loading" | "ready" | "error";

export function useDemoResource<T>(value: T, delayMs = 700) {
  const [status, setStatus] = useState<ResourceStatus>("loading");
  const [data, setData] = useState<T | null>(null);
  const [attempt, setAttempt] = useState(0);
  const serializedValue = JSON.stringify(value);

  useEffect(() => {
    const demoState = new URLSearchParams(window.location.search).get("demo");

    setStatus("loading");
    setData(null);
    const timer = window.setTimeout(() => {
      if (demoState === "error") {
        setStatus("error");
        return;
      }

      setData(value);
      setStatus("ready");
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [attempt, delayMs, serializedValue]);

  return {
    data,
    status,
    retry: () => setAttempt((value) => value + 1),
  };
}
