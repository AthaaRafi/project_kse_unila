"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Field } from "@/components/field";
import {
  requestPasswordReset,
  validateEmail,
} from "@/lib/mock-auth";
import { ScreenShell } from "@/components/screen-shell";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("ayla@example.com");
  const [emailError, setEmailError] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextEmailError = validateEmail(email);
    setEmailError(nextEmailError);
    setFormError("");
    setSuccessMessage("");

    if (nextEmailError) {
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      const response = await requestPasswordReset(email);
      setStatus("success");
      setSuccessMessage(response.message);
    } catch (error) {
      setStatus("error");
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to request a password reset right now.",
      );
    }
  };

  return (
    <ScreenShell
      title="Reset your password"
      subtitle="We will use lightweight mock logic for now, while keeping the flow ready for a real API later."
      showNav={false}
      compact
    >
      <Card>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {status === "error" && formError ? (
            <div className="rounded-2xl border border-warm/25 bg-warm/10 px-4 py-3 text-sm text-white/85">
              {formError}
            </div>
          ) : null}
          {status === "success" && successMessage ? (
            <div className="rounded-2xl border border-tide/25 bg-tide/10 px-4 py-3 text-sm text-white/85">
              {successMessage}
            </div>
          ) : null}
          <div>
            <Field
              label="Email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setEmailError("");
                setFormError("");
              }}
            />
            {emailError ? <p className="mt-2 text-sm text-warm">{emailError}</p> : null}
          </div>
          <Button type="submit" disabled={status === "loading"} fullWidth>
            {status === "loading" ? "Sending link..." : "Send reset link"}
          </Button>
        </form>
      </Card>
      <p className="text-center text-sm text-mist">
        Remembered it?{" "}
        <Link href="/login" className="text-tide">
          Back to login
        </Link>
      </p>
    </ScreenShell>
  );
}
