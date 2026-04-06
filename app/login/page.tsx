"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Field } from "@/components/field";
import {
  loginWithMockAuth,
  validateEmail,
  validatePassword,
} from "@/lib/mock-auth";
import { ScreenShell } from "@/components/screen-shell";
import { useAppState } from "@/providers/app-state-provider";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAppState();
  const [email, setEmail] = useState("ayla@example.com");
  const [password, setPassword] = useState("QuietRoom123");
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = {
      email: validateEmail(email) || undefined,
      password: validatePassword(password) || undefined,
    };

    setErrors(nextErrors);
    setSuccessMessage("");

    if (nextErrors.email || nextErrors.password) {
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      await loginWithMockAuth({ email, password });
      login(email);
      setStatus("success");
      setSuccessMessage("Signed in. Taking you to your QR home.");
      setTimeout(() => {
        router.push("/home");
      }, 500);
    } catch (error) {
      setStatus("error");
      setErrors({
        form: error instanceof Error ? error.message : "Unable to sign in right now.",
      });
    }
  };

  return (
    <ScreenShell
      title="Welcome back"
      subtitle="Log in to open your QR pass, revisit your session history, and keep your preferences ready."
      showNav={false}
      compact
    >
      <Card>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {status === "error" && errors.form ? (
            <div className="rounded-2xl border border-warm/25 bg-warm/10 px-4 py-3 text-sm text-white/85">
              {errors.form}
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
                setErrors((current) => ({ ...current, email: undefined, form: undefined }));
              }}
            />
            {errors.email ? <p className="mt-2 text-sm text-warm">{errors.email}</p> : null}
          </div>
          <div>
            <Field
              label="Password"
              type="password"
              required
              minLength={8}
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({ ...current, password: undefined, form: undefined }));
              }}
            />
            {errors.password ? <p className="mt-2 text-sm text-warm">{errors.password}</p> : null}
          </div>
          <div className="flex items-center justify-between gap-3">
            <Link href="/forgot-password" className="text-sm text-tide">
              Forgot password?
            </Link>
            <Button type="submit" disabled={status === "loading"} fullWidth className="max-w-[11rem]">
              {status === "loading" ? "Signing in..." : "Continue"}
            </Button>
          </div>
        </form>
      </Card>
      <Card className="space-y-2 border-tide/20 bg-tide/10">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">Demo access</p>
        <p className="text-sm leading-6 text-white/85">
          Use <span className="text-white">ayla@example.com</span> with password{" "}
          <span className="text-white">QuietRoom123</span>.
        </p>
      </Card>
      <p className="text-center text-sm text-mist">
        New here?{" "}
        <Link href="/register" className="text-tide">
          Create an account
        </Link>
      </p>
    </ScreenShell>
  );
}
