import { create } from "zustand";

type AuthUser = {
  id: number;
  email: string;
  name: string;
};

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  isInitializing: boolean;
};

type AuthActions = {
  setSession: (payload: { user: AuthUser; token: string }) => void;
  clearSession: () => void;
  markInitialized: () => void;
};

const STORAGE_KEY = "draftline_auth";

const readStoredSession = (): {
  user: AuthUser | null;
  token: string | null;
} => {
  if (typeof window === "undefined") {
    return { user: null, token: null };
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return { user: null, token: null };
  }

  try {
    const parsed = JSON.parse(raw) as { user: AuthUser; token: string };
    return { user: parsed.user, token: parsed.token };
  } catch {
    return { user: null, token: null };
  }
};

const writeStoredSession = (payload: {
  user: AuthUser | null;
  token: string | null;
}) => {
  if (typeof window === "undefined") {
    return;
  }

  if (!payload.user || !payload.token) {
    window.localStorage.removeItem(STORAGE_KEY);
    return;
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ user: payload.user, token: payload.token }),
  );
};

export const useAuthStore = create<AuthState & AuthActions>((set) => ({
  user: null,
  token: null,
  isInitializing: true,
  setSession: ({ user, token }) => {
    writeStoredSession({ user, token });
    set({ user, token });
  },
  clearSession: () => {
    writeStoredSession({ user: null, token: null });
    set({ user: null, token: null });
  },
  markInitialized: () => set({ isInitializing: false }),
}));

export const hydrateAuthStore = () => {
  const { user, token } = readStoredSession();
  useAuthStore.setState({
    user,
    token,
    isInitializing: false,
  });
};

