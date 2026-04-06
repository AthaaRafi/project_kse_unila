"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Field } from "@/components/field";
import {
  registerWithMockAuth,
  validateEmail,
  validateName,
  validatePassword,
} from "@/lib/mock-auth";
import { ScreenShell } from "@/components/screen-shell";
import { useAppState } from "@/providers/app-state-provider";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAppState();
  const [name, setName] = useState("Ayla Morgan");
  const [email, setEmail] = useState("newmember@example.com");
  const [password, setPassword] = useState("QuietRoom123");
  const [confirmPassword, setConfirmPassword] = useState("QuietRoom123");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    form?: string;
  }>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = {
      name: validateName(name) || undefined,
      email: validateEmail(email) || undefined,
      password: validatePassword(password) || undefined,
      confirmPassword:
        password === confirmPassword ? undefined : "Passwords do not match.",
    };

    setErrors(nextErrors);
    setSuccessMessage("");

    if (
      nextErrors.name ||
      nextErrors.email ||
      nextErrors.password ||
      nextErrors.confirmPassword
    ) {
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      await registerWithMockAuth({ name, email, password });
      register(name, email);
      setStatus("success");
      setSuccessMessage("Account created. Starting onboarding now.");
      setTimeout(() => {
        router.push("/onboarding");
      }, 500);
    } catch (error) {
      setStatus("error");
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : "Unable to create your account right now.",
      });
    }
  };

  return (
    <ScreenShell
      title="Create your account"
      subtitle="A simple profile unlocks your personal QR, saved preferences, and session memory."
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
              label="Full name"
              required
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setErrors((current) => ({ ...current, name: undefined, form: undefined }));
              }}
            />
            {errors.name ? <p className="mt-2 text-sm text-warm">{errors.name}</p> : null}
          </div>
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
              autoComplete="new-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({
                  ...current,
                  password: undefined,
                  confirmPassword: undefined,
                  form: undefined,
                }));
              }}
            />
            {errors.password ? <p className="mt-2 text-sm text-warm">{errors.password}</p> : null}
          </div>
          <div>
            <Field
              label="Confirm password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setErrors((current) => ({
                  ...current,
                  confirmPassword: undefined,
                  form: undefined,
                }));
              }}
            />
            {errors.confirmPassword ? (
              <p className="mt-2 text-sm text-warm">{errors.confirmPassword}</p>
            ) : null}
          </div>
          <Button type="submit" disabled={status === "loading"} fullWidth>
            {status === "loading" ? "Creating account..." : "Start onboarding"}
          </Button>
        </form>
      </Card>
      <Card className="space-y-2 border-white/10 bg-white/5">
        <p className="text-xs uppercase tracking-[0.3em] text-mist">Demo note</p>
        <p className="text-sm leading-6 text-white/80">
          Registration uses mock auth. For the smoothest demo, use any email that is not already reserved by the seeded
          demo account.
        </p>
      </Card>
      <p className="text-center text-sm text-mist">
        Already have an account?{" "}
        <Link href="/login" className="text-tide">
          Log in
        </Link>
      </p>
    </ScreenShell>
  );
}
