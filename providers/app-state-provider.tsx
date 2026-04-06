"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { initialAppState } from "@/lib/mock-data";
import { AppState, Booking, Preferences, Session, Settings, UserProfile } from "@/lib/types";

type AppStateContextValue = {
  state: AppState;
  hydrated: boolean;
  login: (email: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  completeOnboarding: (payload: {
    user: Partial<UserProfile>;
    preferences: Partial<Preferences>;
    settings: Partial<Settings>;
    likedAmbienceIds?: string[];
  }) => void;
  updateProfile: (payload: Partial<UserProfile>) => void;
  updatePreferences: (payload: Partial<Preferences>) => void;
  updateSettings: (payload: Partial<Settings>) => void;
  saveFavorite: (sessionId: Session["id"], customName: string) => void;
  removeFavorite: (sessionId: Session["id"]) => void;
  renameFavorite: (sessionId: Session["id"], customName: string) => void;
  toggleAmbienceLike: (ambienceId: string) => void;
  setLikedAmbienceIds: (ambienceIds: string[]) => void;
  createBooking: (payload: Omit<Booking, "id" | "createdAt" | "status">) => void;
};

const STORAGE_KEY = "quiet-room-bymax-mvp";

const AppStateContext = createContext<AppStateContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asStringArray(value: unknown, fallback: string[]) {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : fallback;
}

function sanitizeState(value: unknown): AppState {
  if (!isRecord(value)) {
    return initialAppState;
  }

  const parsed = value as Record<string, unknown>;
  const user = isRecord(parsed.user) ? parsed.user : {};
  const preferences = isRecord(parsed.preferences) ? parsed.preferences : {};
  const settings = isRecord(parsed.settings) ? parsed.settings : {};
  const favoriteNames = isRecord(parsed.favoriteNames) ? parsed.favoriteNames : {};
  const safeFavoriteNames = Object.fromEntries(
    Object.entries(favoriteNames).filter(
      ([key, item]) => typeof key === "string" && typeof item === "string",
    ),
  ) as Record<string, string>;

  return {
    ...initialAppState,
    ...parsed,
    user: {
      ...initialAppState.user,
      ...user,
      name:
        typeof user.name === "string" && user.name.trim()
          ? user.name
          : initialAppState.user.name,
      nickname:
        typeof user.nickname === "string" ? user.nickname : initialAppState.user.nickname,
      language:
        typeof user.language === "string" && user.language.trim()
          ? user.language
          : initialAppState.user.language,
    },
    preferences: {
      ...initialAppState.preferences,
      ...preferences,
    },
    settings: {
      ...initialAppState.settings,
      ...settings,
    },
    sessions: Array.isArray(parsed.sessions) ? (parsed.sessions as AppState["sessions"]) : initialAppState.sessions,
    favoriteSessionIds: asStringArray(parsed.favoriteSessionIds, initialAppState.favoriteSessionIds),
    favoriteNames: {
      ...initialAppState.favoriteNames,
      ...safeFavoriteNames,
    },
    ambienceItems: Array.isArray(parsed.ambienceItems)
      ? (parsed.ambienceItems as AppState["ambienceItems"])
      : initialAppState.ambienceItems,
    likedAmbienceIds: asStringArray(parsed.likedAmbienceIds, initialAppState.likedAmbienceIds),
    bookingLocations: Array.isArray(parsed.bookingLocations)
      ? (parsed.bookingLocations as AppState["bookingLocations"])
      : initialAppState.bookingLocations,
    bookings: Array.isArray(parsed.bookings) ? (parsed.bookings as AppState["bookings"]) : initialAppState.bookings,
  };
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialAppState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      if (saved) {
        setState(sanitizeState(JSON.parse(saved)));
      }
    } catch (error) {
      console.error("Unable to restore saved state", error);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      hydrated,
      login: (email) => {
        setState((current) => ({
          ...current,
          loggedIn: true,
          user: {
            ...current.user,
            email,
          },
        }));
      },
      register: (name, email) => {
        setState((current) => ({
          ...current,
          loggedIn: true,
          user: {
            ...current.user,
            name,
            email,
          },
        }));
      },
      logout: () => {
        setState((current) => ({
          ...current,
          loggedIn: false,
        }));
      },
      completeOnboarding: ({ user, preferences, settings, likedAmbienceIds }) => {
        setState((current) => ({
          ...current,
          loggedIn: true,
          onboardingCompleted: true,
          user: {
            ...current.user,
            ...user,
          },
          preferences: {
            ...current.preferences,
            ...preferences,
          },
          settings: {
            ...current.settings,
            ...settings,
          },
          likedAmbienceIds: likedAmbienceIds ?? current.likedAmbienceIds,
        }));
      },
      updateProfile: (payload) => {
        setState((current) => ({
          ...current,
          user: {
            ...current.user,
            ...payload,
          },
        }));
      },
      updatePreferences: (payload) => {
        setState((current) => ({
          ...current,
          preferences: {
            ...current.preferences,
            ...payload,
          },
        }));
      },
      updateSettings: (payload) => {
        setState((current) => ({
          ...current,
          settings: {
            ...current.settings,
            ...payload,
          },
        }));
      },
      saveFavorite: (sessionId, customName) => {
        const trimmedName = customName.trim();

        setState((current) => ({
          ...current,
          favoriteSessionIds: current.favoriteSessionIds.includes(sessionId)
            ? current.favoriteSessionIds
            : [...current.favoriteSessionIds, sessionId],
          favoriteNames: {
            ...current.favoriteNames,
            [sessionId]: trimmedName,
          },
        }));
      },
      removeFavorite: (sessionId) => {
        setState((current) => {
          return {
            ...current,
            favoriteSessionIds: current.favoriteSessionIds.filter((id) => id !== sessionId),
            favoriteNames: Object.fromEntries(
              Object.entries(current.favoriteNames).filter(([id]) => id !== sessionId),
            ),
          };
        });
      },
      renameFavorite: (sessionId, customName) => {
        setState((current) => ({
          ...current,
          favoriteNames: {
            ...current.favoriteNames,
            [sessionId]: customName.trim(),
          },
        }));
      },
      toggleAmbienceLike: (ambienceId) => {
        setState((current) => {
          const exists = current.likedAmbienceIds.includes(ambienceId);

          return {
            ...current,
            likedAmbienceIds: exists
              ? current.likedAmbienceIds.filter((id) => id !== ambienceId)
              : [...current.likedAmbienceIds, ambienceId],
          };
        });
      },
      setLikedAmbienceIds: (ambienceIds) => {
        setState((current) => ({
          ...current,
          likedAmbienceIds: ambienceIds,
        }));
      },
      createBooking: (payload) => {
        setState((current) => ({
          ...current,
          bookings: [
            {
              ...payload,
              id: `booking-${Date.now()}`,
              status: "upcoming",
              createdAt: new Date().toISOString(),
            },
            ...current.bookings,
          ],
        }));
      },
    }),
    [hydrated, state],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }

  return context;
}
