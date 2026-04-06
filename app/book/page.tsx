"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

import { Button, ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { LanguageToggle } from "@/components/language-toggle";
import { ScreenShell } from "@/components/screen-shell";
import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/state-block";
import { useDemoResource } from "@/hooks/use-demo-resource";
import { t } from "@/lib/i18n";
import { bookingDateOptions, getMockBookingSlots } from "@/lib/mock-booking";
import { formatCalendarDate } from "@/lib/utils";
import { useAppState } from "@/providers/app-state-provider";

const steps = ["location", "date", "slot", "review"] as const;

export default function BookPage() {
  const { state, createBooking } = useAppState();
  const copy = t(state.user.language);
  const locationsResource = useDemoResource(state.bookingLocations, 450);

  const [step, setStep] = useState(0);
  const [selectedLocationId, setSelectedLocationId] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [errors, setErrors] = useState<{
    locationId?: string;
    date?: string;
    time?: string;
  }>({});
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success">("idle");
  const [latestConfirmedBooking, setLatestConfirmedBooking] = useState<{
    venue: string;
    boothName: string;
    date: string;
    time: string;
  } | null>(null);

  const upcomingBookings = useMemo(
    () =>
      [...state.bookings]
        .filter((booking) => booking.status === "upcoming")
        .sort((left, right) =>
          `${left.date} ${left.time}`.localeCompare(`${right.date} ${right.time}`),
        ),
    [state.bookings],
  );

  const selectedLocation =
    state.bookingLocations.find((location) => location.id === selectedLocationId) ?? null;

  const slotsResource = useDemoResource(
    selectedLocationId && selectedDate
      ? getMockBookingSlots({
          locationId: selectedLocationId,
          date: selectedDate,
          bookings: state.bookings,
        })
      : [],
    350,
  );

  const selectedSlot = slotsResource.data?.find((slot) => slot.time === selectedTime) ?? null;

  const stepLabel =
    step === 0
      ? copy.bookStepLocation
      : step === 1
        ? copy.bookStepDate
        : step === 2
          ? copy.bookStepSlot
          : copy.bookStepReview;

  const handleNext = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (step === 0 && !selectedLocationId) {
      setErrors({ locationId: "Pilih lokasi / booth terlebih dahulu." });
      return;
    }

    if (step === 1 && !selectedDate) {
      setErrors({ date: "Pilih tanggal kunjungan terlebih dahulu." });
      return;
    }

    if (step === 2) {
      if (!selectedTime) {
        setErrors({ time: "Pilih slot waktu yang tersedia." });
        return;
      }

      if (selectedSlot?.availability === "unavailable") {
        setErrors({ time: "Slot ini tidak tersedia. Pilih slot lain." });
        return;
      }
    }

    setErrors({});

    if (step < steps.length - 1) {
      setStep((current) => current + 1);
    }
  };

  const handleConfirm = async () => {
    if (!selectedLocation || !selectedDate || !selectedTime) {
      return;
    }

    setSubmitState("loading");

    createBooking({
      locationId: selectedLocation.id,
      venue: selectedLocation.venue,
      boothName: selectedLocation.boothName,
      date: selectedDate,
      time: selectedTime,
    });

    setLatestConfirmedBooking({
      venue: selectedLocation.venue,
      boothName: selectedLocation.boothName,
      date: selectedDate,
      time: selectedTime,
    });

    await new Promise((resolve) => setTimeout(resolve, 400));

    setSubmitState("success");
    setStep(0);
    setSelectedLocationId("");
    setSelectedDate("");
    setSelectedTime("");
  };

  return (
    <ScreenShell
      title={copy.bookTitle}
      subtitle={copy.bookSubtitle}
      rightAction={<LanguageToggle />}
    >
      {upcomingBookings.length > 0 ? (
        <Card className="space-y-4 bg-gradient-to-br from-tide/18 via-white/5 to-white/5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                {copy.bookUpcomingLabel}
              </p>
              <h2 className="mt-2 text-xl font-medium text-white">{upcomingBookings[0].venue}</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70">
              {upcomingBookings[0].boothName}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 rounded-[22px] border border-white/10 bg-slate-950/35 p-4 text-sm text-white/80">
            <p>
              <span className="text-mist">{copy.commonDate}:</span>{" "}
              {formatCalendarDate(upcomingBookings[0].date)}
            </p>
            <p>
              <span className="text-mist">{copy.commonTime}:</span> {upcomingBookings[0].time}
            </p>
          </div>
        </Card>
      ) : (
        <EmptyBlock title={copy.bookUpcomingLabel} body={copy.bookUpcomingEmpty} />
      )}

      {submitState === "success" ? (
        <Card className="space-y-3 border-tide/25 bg-tide/10">
          <p className="text-sm text-white/85">{copy.bookSuccess}</p>
          {latestConfirmedBooking ? (
            <div className="rounded-[20px] border border-white/10 bg-slate-950/35 p-4 text-sm text-white/80">
              <p>{latestConfirmedBooking.venue}</p>
              <p>{latestConfirmedBooking.boothName}</p>
              <p>{formatCalendarDate(latestConfirmedBooking.date)} | {latestConfirmedBooking.time}</p>
            </div>
          ) : null}
        </Card>
      ) : null}

      {locationsResource.status === "loading" ? <LoadingBlock title={copy.bookLoading} /> : null}

      {locationsResource.status === "error" ? (
        <ErrorBlock
          title={copy.bookErrorTitle}
          body={copy.bookErrorBody}
          onRetry={locationsResource.retry}
        />
      ) : null}

      {locationsResource.status === "ready" && locationsResource.data?.length === 0 ? (
        <EmptyBlock title={copy.bookTitle} body={copy.bookNoLocations} />
      ) : null}

      {locationsResource.status === "ready" && locationsResource.data?.length ? (
        <Card className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-mist">
              <span>{stepLabel}</span>
              <span>
                {step + 1}/{steps.length}
              </span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/10">
              <div
                className="h-2 rounded-full bg-tide transition-all"
                style={{ width: `${((step + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleNext}>
            {step === 0 ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-mist">
                    {copy.bookLocationTitle}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/80">
                    {copy.bookChooseLocation}
                  </p>
                </div>
                {locationsResource.data.map((location) => {
                  const selected = selectedLocationId === location.id;

                  return (
                    <button
                      key={location.id}
                      type="button"
                      onClick={() => {
                        setSelectedLocationId(location.id);
                        setErrors({});
                        setSubmitState("idle");
                      }}
                      className={`w-full rounded-[24px] border p-4 text-left transition ${
                        selected
                          ? "border-tide/35 bg-tide/10"
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base font-medium text-white">{location.venue}</h3>
                          <p className="mt-1 text-sm text-mist">
                            {location.boothName} | {location.area}
                          </p>
                        </div>
                        {selected ? (
                          <div className="rounded-full bg-tide px-3 py-2 text-xs font-medium text-slate-950">
                            {copy.bookSelectedLabel}
                          </div>
                        ) : null}
                      </div>
                      <p className="mt-3 text-sm leading-6 text-white/75">{location.description}</p>
                    </button>
                  );
                })}
                {errors.locationId ? <p className="text-sm text-warm">{errors.locationId}</p> : null}
              </div>
            ) : null}

            {step === 1 ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-mist">
                    {copy.bookDateTitle}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/80">{copy.bookChooseDate}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {bookingDateOptions.map((date) => {
                    const selected = selectedDate === date;

                    return (
                      <button
                        key={date}
                        type="button"
                        onClick={() => {
                          setSelectedDate(date);
                          setSelectedTime("");
                          setErrors({});
                          setSubmitState("idle");
                        }}
                        className={`rounded-[22px] border p-4 text-left transition ${
                          selected
                            ? "border-tide/35 bg-tide/10"
                            : "border-white/10 bg-white/5 hover:bg-white/10"
                        }`}
                      >
                        <p className="text-sm font-medium text-white">{formatCalendarDate(date)}</p>
                      </button>
                    );
                  })}
                </div>
                {errors.date ? <p className="text-sm text-warm">{errors.date}</p> : null}
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-mist">
                    {copy.bookSlotTitle}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/80">{copy.bookChooseSlot}</p>
                </div>

                {slotsResource.status === "loading" ? <LoadingBlock title={copy.bookLoading} /> : null}

                {slotsResource.status === "error" ? (
                  <ErrorBlock
                    title={copy.bookErrorTitle}
                    body={copy.bookErrorBody}
                    onRetry={slotsResource.retry}
                  />
                ) : null}

                {slotsResource.status === "ready" && slotsResource.data?.length === 0 ? (
                  <EmptyBlock title={copy.bookSlotTitle} body={copy.bookNoSlots} />
                ) : null}

                {slotsResource.status === "ready" && slotsResource.data?.length ? (
                  <div className="grid grid-cols-2 gap-3">
                    {slotsResource.data.map((slot) => {
                      const selected = selectedTime === slot.time;
                      const disabled = slot.availability === "unavailable";
                      const availabilityText =
                        slot.availability === "available"
                          ? copy.bookAvailable
                          : slot.availability === "limited"
                            ? copy.bookLimited
                            : copy.bookUnavailable;

                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => {
                            setSelectedTime(slot.time);
                            setErrors({});
                            setSubmitState("idle");
                          }}
                          className={`rounded-[22px] border p-4 text-left transition ${
                            selected
                              ? "border-tide/35 bg-tide/10"
                              : disabled
                                ? "cursor-not-allowed border-white/5 bg-white/[0.03] text-white/35"
                                : "border-white/10 bg-white/5 hover:bg-white/10"
                          }`}
                        >
                          <p className="text-base font-medium text-white">{slot.time}</p>
                          <p
                            className={`mt-2 text-sm ${
                              slot.availability === "available"
                                ? "text-tide"
                                : slot.availability === "limited"
                                  ? "text-warm"
                                  : "text-white/40"
                            }`}
                          >
                            {availabilityText}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                {errors.time ? <p className="text-sm text-warm">{errors.time}</p> : null}
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-mist">
                    {copy.bookReviewTitle}
                  </p>
                </div>
                <Card className="space-y-4 border-tide/20 bg-slate-950/35">
                  <div className="space-y-2 text-sm text-white/85">
                    <p>{copy.commonVenue}: {selectedLocation?.venue}</p>
                    <p>{copy.commonBooth}: {selectedLocation?.boothName}</p>
                    <p>{copy.commonDate}: {selectedDate ? formatCalendarDate(selectedDate) : "-"}</p>
                    <p>{copy.commonTime}: {selectedTime || "-"}</p>
                  </div>
                </Card>
                <Card className="border-white/10 bg-white/5">
                  <p className="text-sm leading-6 text-white/80">{copy.bookReviewNote}</p>
                </Card>
              </div>
            ) : null}

            <div className="flex gap-3">
              {step > 0 ? (
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => {
                    setStep((current) => current - 1);
                    setErrors({});
                  }}
                >
                  {copy.commonBack}
                </Button>
              ) : null}

              {step < steps.length - 1 ? (
                <Button type="submit" className="flex-1">
                  {copy.commonContinue}
                </Button>
              ) : (
                <Button
                  type="button"
                  className="flex-1"
                  onClick={handleConfirm}
                  disabled={submitState === "loading"}
                >
                  {submitState === "loading" ? copy.commonProcessing : copy.bookConfirm}
                </Button>
              )}
            </div>
          </form>
        </Card>
      ) : null}

      <Card className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-mist">{copy.bookPastVisitsLabel}</p>
        <p className="text-sm leading-6 text-white/80">{copy.bookHistoryHint}</p>
        <ButtonLink href="/history" variant="secondary">
          {copy.navHistory}
        </ButtonLink>
      </Card>

      <div className="text-center">
        <Link href="/favorites" className="text-sm text-tide">
          {copy.navSaved}
        </Link>
      </div>
    </ScreenShell>
  );
}
