type LoginPayload = {
  email: string;
  password: string;
};

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

const KNOWN_USER = {
  email: "ayla@example.com",
  password: "QuietRoom123",
};

const RESERVED_EMAILS = new Set([
  KNOWN_USER.email,
  "circle@quietroom.example",
]);

function delay(ms = 900) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function validateEmail(value: string) {
  if (!value.trim()) {
    return "Enter your email address.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(value.trim())) {
    return "Enter a valid email address.";
  }

  return "";
}

export function validatePassword(value: string) {
  if (!value) {
    return "Enter your password.";
  }

  if (value.length < 8) {
    return "Password must be at least 8 characters.";
  }

  return "";
}

export function validateName(value: string) {
  if (!value.trim()) {
    return "Enter your full name.";
  }

  if (value.trim().length < 2) {
    return "Name must be at least 2 characters.";
  }

  return "";
}

export async function loginWithMockAuth({ email, password }: LoginPayload) {
  await delay();

  if (
    normalizeEmail(email) !== KNOWN_USER.email ||
    password !== KNOWN_USER.password
  ) {
    throw new Error("We could not match that email and password.");
  }

  return {
    email: normalizeEmail(email),
  };
}

export async function registerWithMockAuth({
  name,
  email,
  password,
}: RegisterPayload) {
  await delay();

  if (validateName(name)) {
    throw new Error(validateName(name));
  }

  if (validateEmail(email)) {
    throw new Error(validateEmail(email));
  }

  if (validatePassword(password)) {
    throw new Error(validatePassword(password));
  }

  if (RESERVED_EMAILS.has(normalizeEmail(email))) {
    throw new Error("An account with this email already exists.");
  }

  return {
    name: name.trim(),
    email: normalizeEmail(email),
  };
}

export async function requestPasswordReset(email: string) {
  await delay();

  if (validateEmail(email)) {
    throw new Error(validateEmail(email));
  }

  return {
    message:
      "If an account exists for that email, we have sent a reset link.",
  };
}
