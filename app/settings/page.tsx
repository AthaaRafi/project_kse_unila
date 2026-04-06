"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { SelectField } from "@/components/field";
import { ScreenShell } from "@/components/screen-shell";
import { ErrorBlock, LoadingBlock } from "@/components/state-block";
import { ToggleRow } from "@/components/toggle-row";
import { useDemoResource } from "@/hooks/use-demo-resource";
import { t } from "@/lib/i18n";
import { useAppState } from "@/providers/app-state-provider";

export default function SettingsPage() {
  const router = useRouter();
  const { state, logout, updateProfile, updateSettings } = useAppState();
  const copy = t(state.user.language);
  const resource = useDemoResource(
    {
      language: state.user.language,
      pushReminders: state.settings.pushReminders,
      privacyMode: state.settings.privacyMode,
    },
    450,
  );
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    language: state.user.language,
    pushReminders: state.settings.pushReminders,
    privacyMode: state.settings.privacyMode,
  });

  useEffect(() => {
    if (resource.status === "ready" && resource.data) {
      setForm(resource.data);
    }
  }, [resource.data, resource.status]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateProfile({ language: form.language });
    updateSettings({
      pushReminders: form.pushReminders,
      privacyMode: form.privacyMode,
    });
    setMessage(copy.settingsSaved);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <ScreenShell
      title={copy.settingsTitle}
      subtitle={copy.settingsSubtitle}
      rightAction={
        <Link
          href="/profile"
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80"
        >
          {copy.settingsProfileAction}
        </Link>
      }
    >
      {resource.status === "loading" ? <LoadingBlock title={copy.settingsLoading} /> : null}

      {resource.status === "error" ? (
        <ErrorBlock
          title={copy.settingsErrorTitle}
          body={copy.settingsErrorBody}
          onRetry={resource.retry}
        />
      ) : null}

      {resource.status === "ready" && resource.data ? (
        <>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Card className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.settingsAppLabel}</p>
                <h2 className="mt-2 text-xl font-medium text-white">{copy.settingsAppTitle}</h2>
              </div>
              <SelectField
                label={copy.settingsLanguage}
                value={form.language}
                onChange={(event) => {
                  setForm((current) => ({ ...current, language: event.target.value }));
                  setMessage("");
                }}
              >
                <option>English</option>
                <option>Bahasa Indonesia</option>
                <option>Japanese</option>
              </SelectField>
              <ToggleRow
                title={copy.settingsNotificationsTitle}
                body={copy.settingsNotificationsBody}
                checked={form.pushReminders}
                onChange={(checked) => {
                  setForm((current) => ({ ...current, pushReminders: checked }));
                  setMessage("");
                }}
              />
            </Card>

            <Card className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.settingsPrivacyLabel}</p>
                <h2 className="mt-2 text-xl font-medium text-white">{copy.settingsPrivacyTitle}</h2>
              </div>
              <ToggleRow
                title={copy.settingsPrivacyModeTitle}
                body={copy.settingsPrivacyModeBody}
                checked={form.privacyMode}
                onChange={(checked) => {
                  setForm((current) => ({ ...current, privacyMode: checked }));
                  setMessage("");
                }}
              />
              <div className="rounded-[22px] border border-white/10 bg-slate-950/35 p-4">
                <p className="text-sm leading-6 text-white/80">{copy.settingsPrivacyBody}</p>
              </div>
            </Card>

            <Button type="submit" fullWidth>
              {copy.settingsSave}
            </Button>
          </form>

          {message ? (
            <Card className="border-tide/25 bg-tide/10">
              <p className="text-sm text-white/85">{message}</p>
            </Card>
          ) : null}

          <Card className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.settingsSessionLabel}</p>
            <Button type="button" variant="secondary" fullWidth onClick={handleLogout}>
              {copy.settingsLogout}
            </Button>
          </Card>

          <Card className="space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.settingsSupportLabel}</p>
            <p className="text-sm leading-6 text-white/80">{copy.settingsSupportBody}</p>
          </Card>
        </>
      ) : null}
    </ScreenShell>
  );
}
