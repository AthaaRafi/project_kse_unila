"use client";

import { FormEvent, useEffect, useState } from "react";

import { AmbienceTastePicker } from "@/components/ambience-taste-picker";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Field, SelectField } from "@/components/field";
import { ScreenShell } from "@/components/screen-shell";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/state-block";
import { useDemoResource } from "@/hooks/use-demo-resource";
import { t } from "@/lib/i18n";
import {
  aromaPreferenceOptions,
  audioPreferenceOptions,
  interactionStyleOptions,
  languageOptions,
  lightingPreferenceOptions,
  visualPreferenceOptions,
} from "@/lib/preference-options";
import { useAppState } from "@/providers/app-state-provider";

export default function ProfilePage() {
  const { state, setLikedAmbienceIds, updatePreferences, updateProfile } = useAppState();
  const copy = t(state.user.language);
  const safeLikedAmbienceIds = Array.isArray(state.likedAmbienceIds) ? state.likedAmbienceIds : [];
  const safeAmbienceItems = Array.isArray(state.ambienceItems) ? state.ambienceItems : [];
  const profileResource = useDemoResource(
    {
      nickname: state.user.nickname,
      language: state.user.language,
      visual: state.preferences.visual,
      audio: state.preferences.audio,
      aroma: state.preferences.aroma,
      lighting: state.preferences.lighting,
      interactionStyle: state.preferences.interactionStyle,
      likedAmbienceIds: safeLikedAmbienceIds,
    },
    450,
  );
  const ambienceResource = useDemoResource(safeAmbienceItems, 450);

  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ nickname?: string }>({});
  const [form, setForm] = useState({
    nickname: state.user.nickname,
    language: state.user.language,
    visual: state.preferences.visual,
    audio: state.preferences.audio,
    aroma: state.preferences.aroma,
    lighting: state.preferences.lighting,
    interactionStyle: state.preferences.interactionStyle,
    likedAmbienceIds: safeLikedAmbienceIds,
  });

  useEffect(() => {
    if (profileResource.status === "ready" && profileResource.data) {
      setForm(profileResource.data);
    }
  }, [profileResource.data, profileResource.status]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.nickname.trim()) {
      setErrors({ nickname: copy.profileNicknameRequired });
      setMessage("");
      return;
    }

    updateProfile({
      nickname: form.nickname,
      language: form.language,
    });
    updatePreferences({
      visual: form.visual,
      audio: form.audio,
      aroma: form.aroma,
      lighting: form.lighting,
      interactionStyle: form.interactionStyle,
    });
    setLikedAmbienceIds(Array.isArray(form.likedAmbienceIds) ? form.likedAmbienceIds : []);
    setErrors({});
    setMessage(copy.profileSuccess);
  };

  return (
    <ScreenShell
      title={copy.profileTitle}
      subtitle={copy.profileSubtitle}
    >
      {profileResource.status === "loading" ? <LoadingBlock title={copy.profileLoading} /> : null}

      {profileResource.status === "error" ? (
        <ErrorBlock
          title={copy.profileErrorTitle}
          body={copy.profileErrorBody}
          onRetry={profileResource.retry}
        />
      ) : null}

      {profileResource.status === "ready" && profileResource.data ? (
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Card className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.profileIdentityLabel}</p>
              <h2 className="mt-2 text-xl font-medium text-white">{copy.profileIdentityTitle}</h2>
            </div>
            <div>
              <Field
                label={copy.profileNickname}
                required
                value={form.nickname}
                onChange={(event) => {
                  setForm((current) => ({ ...current, nickname: event.target.value }));
                  setErrors({});
                  setMessage("");
                }}
              />
              {errors.nickname ? <p className="mt-2 text-sm text-warm">{errors.nickname}</p> : null}
            </div>
            <SelectField
              label={copy.profileLanguage}
              value={form.language}
              onChange={(event) => {
                setForm((current) => ({ ...current, language: event.target.value }));
                setMessage("");
              }}
            >
              {languageOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </SelectField>
          </Card>

          <Card className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.profilePreferenceLabel}</p>
              <h2 className="mt-2 text-xl font-medium text-white">{copy.profilePreferenceTitle}</h2>
            </div>
            <SelectField
              label={copy.profileVisualLabel}
              value={form.visual}
              onChange={(event) => {
                setForm((current) => ({ ...current, visual: event.target.value }));
                setMessage("");
              }}
            >
              {visualPreferenceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </SelectField>
            <SelectField
              label={copy.profileAudioLabel}
              value={form.audio}
              onChange={(event) => {
                setForm((current) => ({ ...current, audio: event.target.value }));
                setMessage("");
              }}
            >
              {audioPreferenceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </SelectField>
            <SelectField
              label={copy.profileLightingLabel}
              value={form.lighting}
              onChange={(event) => {
                setForm((current) => ({ ...current, lighting: event.target.value }));
                setMessage("");
              }}
            >
              {lightingPreferenceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </SelectField>
            <SelectField
              label={copy.profileInteractionLabel}
              value={form.interactionStyle}
              onChange={(event) => {
                setForm((current) => ({ ...current, interactionStyle: event.target.value }));
                setMessage("");
              }}
            >
              {interactionStyleOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </SelectField>
          </Card>

          <Card className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.profileAromaLabel}</p>
              <h2 className="mt-2 text-xl font-medium text-white">{copy.profileAromaTitle}</h2>
            </div>
            <p className="text-sm leading-6 text-white/80">{copy.profileAromaBody}</p>
            <SelectField
              label={copy.profileAromaField}
              value={form.aroma}
              onChange={(event) => {
                setForm((current) => ({ ...current, aroma: event.target.value }));
                setMessage("");
              }}
            >
              {aromaPreferenceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </SelectField>
          </Card>

          <Card className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.profileAmbienceLabel}</p>
              <h2 className="mt-2 text-xl font-medium text-white">{copy.profileAmbienceTitle}</h2>
            </div>
            <p className="text-sm leading-6 text-white/80">{copy.profileAmbienceBody}</p>
            {ambienceResource.status === "loading" ? <LoadingBlock title={copy.profileAmbienceLoading} /> : null}
            {ambienceResource.status === "error" ? (
              <ErrorBlock
                title={copy.profileAmbienceErrorTitle}
                body={copy.profileAmbienceErrorBody}
                onRetry={ambienceResource.retry}
              />
            ) : null}
            {ambienceResource.status === "ready" && ambienceResource.data?.length === 0 ? (
              <EmptyBlock
                title={copy.profileAmbienceEmptyTitle}
                body={copy.profileAmbienceEmptyBody}
              />
            ) : null}
            {ambienceResource.status === "ready" && ambienceResource.data?.length ? (
              <AmbienceTastePicker
                items={ambienceResource.data}
                selectedIds={form.likedAmbienceIds}
                onToggle={(ambienceId) => {
                  setForm((current) => ({
                    ...current,
                    likedAmbienceIds: (Array.isArray(current.likedAmbienceIds) ? current.likedAmbienceIds : []).includes(ambienceId)
                      ? (Array.isArray(current.likedAmbienceIds) ? current.likedAmbienceIds : []).filter((id) => id !== ambienceId)
                      : [...(Array.isArray(current.likedAmbienceIds) ? current.likedAmbienceIds : []), ambienceId],
                  }));
                  setMessage("");
                }}
              />
            ) : null}
          </Card>

          <Button type="submit" fullWidth>{copy.profileSave}</Button>
        </form>
      ) : null}

      {message ? (
        <Card className="border-tide/25 bg-tide/10">
          <p className="text-sm text-white/85">{message}</p>
        </Card>
      ) : null}
    </ScreenShell>
  );
}
