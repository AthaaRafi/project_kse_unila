"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { AmbienceTastePicker } from "@/components/ambience-taste-picker";
import { Button, ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { Field, SelectField } from "@/components/field";
import { ScreenShell } from "@/components/screen-shell";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/state-block";
import { useDemoResource } from "@/hooks/use-demo-resource";
import {
  aromaPreferenceOptions,
  audioPreferenceOptions,
  interactionStyleOptions,
  languageOptions,
  lightingPreferenceOptions,
  visualPreferenceOptions,
} from "@/lib/preference-options";
import { useAppState } from "@/providers/app-state-provider";

const steps = [
  "Identitas",
  "Preferensi",
  "Aroma",
  "Selera visual",
  "Tinjau",
] as const;

type FormState = {
  name: string;
  nickname: string;
  birthDate: string;
  language: string;
  visual: string;
  audio: string;
  aroma: string;
  lighting: string;
  interactionStyle: string;
  likedAmbienceIds: string[];
};

function getStepErrors(step: number, form: FormState) {
  if (step === 0) {
    return {
      name: form.name.trim() ? "" : "Nama lengkap wajib diisi.",
      nickname: form.nickname.trim() ? "" : "Nama panggilan wajib diisi.",
      birthDate: form.birthDate ? "" : "Tanggal lahir wajib diisi.",
      language: form.language ? "" : "Bahasa wajib dipilih.",
    };
  }

  if (step === 1) {
    return {
      visual: form.visual ? "" : "Pilih preferensi visual.",
      audio: form.audio ? "" : "Pilih preferensi audio.",
      lighting: form.lighting ? "" : "Pilih preferensi pencahayaan.",
      interactionStyle: form.interactionStyle ? "" : "Pilih gaya interaksi.",
    };
  }

  return {};
}

export default function OnboardingPage() {
  const router = useRouter();
  const { state, completeOnboarding } = useAppState();
  const ambienceResource = useDemoResource(state.ambienceItems, 450);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({
    name: state.user.name,
    nickname: state.user.nickname,
    birthDate: state.user.birthDate,
    language: state.user.language,
    visual: state.preferences.visual,
    audio: state.preferences.audio,
    aroma: state.preferences.aroma || "No aroma",
    lighting: state.preferences.lighting,
    interactionStyle: state.preferences.interactionStyle,
    likedAmbienceIds: state.likedAmbienceIds,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success">("idle");

  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);

  const handleNext = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (step < steps.length - 1) {
      const nextErrors = getStepErrors(step, form);
      setErrors(nextErrors);

      if (Object.values(nextErrors).some(Boolean)) {
        return;
      }

      setStep((current) => current + 1);
      return;
    }

    setSubmitState("loading");

    completeOnboarding({
      user: {
        name: form.name,
        nickname: form.nickname,
        birthDate: form.birthDate,
        language: form.language,
      },
      preferences: {
        visual: form.visual,
        audio: form.audio,
        aroma: form.aroma,
        lighting: form.lighting,
        interactionStyle: form.interactionStyle,
      },
      settings: {
        pushReminders: true,
      },
      likedAmbienceIds: form.likedAmbienceIds,
    });

    setSubmitState("success");
    await new Promise((resolve) => setTimeout(resolve, 450));
    router.push("/home");
  };

  return (
    <ScreenShell
      title="Bangun preferensi dasar"
      subtitle="Onboarding ini hanya membantu aplikasi memahami baseline preferensi Anda, bukan memilih sesi akhir di dalam booth."
      showNav={false}
    >
      <Card className="space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-mist">
            <span>{steps[step]}</span>
            <span>
              {step + 1}/{steps.length}
            </span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-tide transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleNext}>
          {step === 0 ? (
            <>
              <div>
                <Field
                  label="Nama lengkap"
                  required
                  value={form.name}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, name: event.target.value }));
                    setErrors((current) => ({ ...current, name: "" }));
                  }}
                />
                {errors.name ? <p className="mt-2 text-sm text-warm">{errors.name}</p> : null}
              </div>
              <div>
                <Field
                  label="Nama panggilan"
                  required
                  value={form.nickname}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, nickname: event.target.value }));
                    setErrors((current) => ({ ...current, nickname: "" }));
                  }}
                />
                {errors.nickname ? <p className="mt-2 text-sm text-warm">{errors.nickname}</p> : null}
              </div>
              <div>
                <Field
                  label="Tanggal lahir"
                  type="date"
                  required
                  value={form.birthDate}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, birthDate: event.target.value }));
                    setErrors((current) => ({ ...current, birthDate: "" }));
                  }}
                />
                {errors.birthDate ? <p className="mt-2 text-sm text-warm">{errors.birthDate}</p> : null}
              </div>
              <div>
                <SelectField
                  label="Bahasa"
                  value={form.language}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, language: event.target.value }));
                    setErrors((current) => ({ ...current, language: "" }));
                  }}
                >
                  {languageOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </SelectField>
                {errors.language ? <p className="mt-2 text-sm text-warm">{errors.language}</p> : null}
              </div>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <div>
                <SelectField
                  label="Preferensi visual"
                  value={form.visual}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, visual: event.target.value }));
                    setErrors((current) => ({ ...current, visual: "" }));
                  }}
                >
                  {visualPreferenceOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </SelectField>
                {errors.visual ? <p className="mt-2 text-sm text-warm">{errors.visual}</p> : null}
              </div>
              <div>
                <SelectField
                  label="Preferensi audio"
                  value={form.audio}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, audio: event.target.value }));
                    setErrors((current) => ({ ...current, audio: "" }));
                  }}
                >
                  {audioPreferenceOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </SelectField>
                {errors.audio ? <p className="mt-2 text-sm text-warm">{errors.audio}</p> : null}
              </div>
              <div>
                <SelectField
                  label="Preferensi pencahayaan"
                  value={form.lighting}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, lighting: event.target.value }));
                    setErrors((current) => ({ ...current, lighting: "" }));
                  }}
                >
                  {lightingPreferenceOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </SelectField>
                {errors.lighting ? <p className="mt-2 text-sm text-warm">{errors.lighting}</p> : null}
              </div>
              <div>
                <SelectField
                  label="Gaya interaksi"
                  value={form.interactionStyle}
                  onChange={(event) => {
                    setForm((current) => ({ ...current, interactionStyle: event.target.value }));
                    setErrors((current) => ({ ...current, interactionStyle: "" }));
                  }}
                >
                  {interactionStyleOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </SelectField>
                {errors.interactionStyle ? (
                  <p className="mt-2 text-sm text-warm">{errors.interactionStyle}</p>
                ) : null}
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <Card className="border-white/10 bg-white/5">
                <p className="text-xs uppercase tracking-[0.3em] text-mist">Opsional</p>
                <p className="mt-3 text-sm leading-6 text-white/80">
                  Bila Anda nyaman dengan aroma lembut, aplikasi bisa menyimpan preferensi awal Anda.
                  Jika tidak, pilih <span className="text-white">No aroma</span> dan kita tetap lanjut dengan tenang.
                </p>
              </Card>
              <SelectField
                label="Preferensi aroma"
                value={form.aroma}
                onChange={(event) => {
                  setForm((current) => ({ ...current, aroma: event.target.value }));
                }}
              >
                {aromaPreferenceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </SelectField>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-4">
              <Card className="border-white/10 bg-white/5">
                <p className="text-xs uppercase tracking-[0.3em] text-mist">Selera visual</p>
                <p className="mt-3 text-sm leading-6 text-white/80">
                  Pilih ambience yang terasa paling dekat dengan selera Anda. Ini lebih seperti menemukan rasa yang cocok,
                  bukan mengisi survei panjang.
                </p>
              </Card>
              {ambienceResource.status === "loading" ? (
                <LoadingBlock title="Menyiapkan pilihan ambience..." />
              ) : null}
              {ambienceResource.status === "error" ? (
                <ErrorBlock
                  title="Pilihan ambience belum bisa dimuat."
                  body="Coba lagi untuk memuat kartu ambience visual."
                  onRetry={ambienceResource.retry}
                />
              ) : null}
              {ambienceResource.status === "ready" && ambienceResource.data?.length === 0 ? (
                <EmptyBlock
                  title="Belum ada ambience visual"
                  body="Pilihan ambience akan muncul di sini saat data mock tersedia."
                />
              ) : null}
              {ambienceResource.status === "ready" && ambienceResource.data?.length ? (
                <AmbienceTastePicker
                  items={ambienceResource.data}
                  selectedIds={form.likedAmbienceIds}
                  onToggle={(ambienceId) =>
                    setForm((current) => ({
                      ...current,
                      likedAmbienceIds: current.likedAmbienceIds.includes(ambienceId)
                        ? current.likedAmbienceIds.filter((id) => id !== ambienceId)
                        : [...current.likedAmbienceIds, ambienceId],
                    }))
                  }
                />
              ) : null}
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-4">
              <Card className="space-y-4 border-tide/20 bg-slate-950/35">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-mist">Identitas dasar</p>
                  <div className="mt-3 space-y-2 text-sm text-white/85">
                    <p>Nama lengkap: {form.name}</p>
                    <p>Nama panggilan: {form.nickname}</p>
                    <p>Tanggal lahir: {form.birthDate}</p>
                    <p>Bahasa: {form.language}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-mist">Preferensi awal</p>
                  <div className="mt-3 space-y-2 text-sm text-white/85">
                    <p>Visual: {form.visual}</p>
                    <p>Audio: {form.audio}</p>
                    <p>Lighting: {form.lighting}</p>
                    <p>Interaction: {form.interactionStyle}</p>
                    <p>Aroma: {form.aroma}</p>
                    <p>Ambience dipilih: {form.likedAmbienceIds.length || 0}</p>
                  </div>
                </div>
              </Card>
              <Card className="border-tide/20 bg-tide/10">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Tinjau & konfirmasi</p>
                <p className="mt-3 text-sm leading-6 text-white/85">
                  Jika semuanya terasa pas, simpan baseline ini dan Anda bisa mengubahnya lagi nanti dari layar profil
                  dan preferensi.
                </p>
              </Card>
              {submitState === "success" ? (
                <Card className="border-tide/20 bg-tide/10">
                  <p className="text-sm text-white/85">Preferensi awal tersimpan. Membuka beranda Anda...</p>
                </Card>
              ) : null}
            </div>
          ) : null}

          <div className="flex gap-3">
            {step > 0 ? (
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  setErrors({});
                  setStep((current) => current - 1);
                }}
              >
                Kembali
              </Button>
            ) : null}
            {step === 0 ? (
              <ButtonLink href="/login" variant="ghost" className="flex-1">
                Nanti saja
              </ButtonLink>
            ) : null}
            <Button type="submit" className="flex-1" disabled={submitState === "loading"}>
              {step === steps.length - 1
                ? submitState === "loading"
                  ? "Menyimpan..."
                  : "Simpan & lanjut"
                : "Lanjut"}
            </Button>
          </div>
        </form>
      </Card>
    </ScreenShell>
  );
}
