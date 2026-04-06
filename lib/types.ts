export type Session = {
  id: string;
  title: string;
  date: string;
  location: string;
  sessionType: string;
  durationMinutes: number;
  status: "Completed" | "Ended early" | "Cancelled";
  scene: string;
  audioProfile: string;
  lightingProfile: string;
  aromaProfile: string;
  guide: string;
  mood: string;
  feedbackResult: string;
  notes: string;
};

export type UserProfile = {
  id: string;
  name: string;
  nickname: string;
  email: string;
  phone: string;
  birthDate: string;
  language: string;
  membership: string;
  homeStudio: string;
};

export type Preferences = {
  visual: string;
  audio: string;
  aroma: string;
  lighting: string;
  interactionStyle: string;
  reminders: boolean;
};

export type Settings = {
  faceId: boolean;
  pushReminders: boolean;
  marketingEmails: boolean;
  privacyMode: boolean;
};

export type AmbienceItem = {
  id: string;
  title: string;
  mood: string;
  description: string;
};

export type BookingAvailability = "available" | "limited" | "unavailable";

export type BookingLocation = {
  id: string;
  venue: string;
  boothName: string;
  area: string;
  description: string;
};

export type Booking = {
  id: string;
  locationId: string;
  venue: string;
  boothName: string;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled";
  createdAt: string;
};

export type AppState = {
  loggedIn: boolean;
  onboardingCompleted: boolean;
  user: UserProfile;
  preferences: Preferences;
  settings: Settings;
  sessions: Session[];
  favoriteSessionIds: string[];
  favoriteNames: Record<string, string>;
  ambienceItems: AmbienceItem[];
  likedAmbienceIds: string[];
  bookingLocations: BookingLocation[];
  bookings: Booking[];
};
