"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

import { Card } from "@/components/card";

export function QrDisplay({ value }: { value: string }) {
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    QRCode.toString(value, {
      type: "svg",
      width: 280,
      margin: 1,
      color: {
        dark: "#091317",
        light: "#f4fbfa",
      },
    })
      .then((markup) => {
        if (!active) {
          return;
        }

        setSvg(markup);
        setFailed(false);
      })
      .catch(() => {
        if (active) {
          setFailed(true);
        }
      });

    return () => {
      active = false;
    };
  }, [value]);

  if (failed) {
    return (
      <Card>
        <p className="text-sm text-mist">We could not render the QR code right now.</p>
      </Card>
    );
  }

  if (!svg) {
    return (
      <Card>
        <div className="mx-auto h-[280px] w-[280px] animate-pulse rounded-[28px] bg-white/10" />
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden bg-[#f4fbfa] p-4">
      <div
        aria-label="Personal QR code"
        className="mx-auto w-[280px]"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </Card>
  );
}
