const SESSION_KEY = 'lifeos_session_token';
const USER_ID_KEY = 'lifeos_user_id';
const EXPIRES_KEY = 'lifeos_session_expires_at';

export interface LifeOSSession {
  token: string;
  userId: string;
  expiresAt: string;
}

export function saveSession(
  session: LifeOSSession,
) {
  localStorage.setItem(
    SESSION_KEY,
    session.token,
  );

  localStorage.setItem(
    USER_ID_KEY,
    session.userId,
  );

  localStorage.setItem(
    EXPIRES_KEY,
    session.expiresAt,
  );
}

export function getSession():
  | LifeOSSession
  | null {
  const token =
    localStorage.getItem(
      SESSION_KEY,
    );

  const userId =
    localStorage.getItem(
      USER_ID_KEY,
    );

  const expiresAt =
    localStorage.getItem(
      EXPIRES_KEY,
    );

  if (
    !token ||
    !userId ||
    !expiresAt
  ) {
    return null;
  }

  if (
    new Date(expiresAt) <=
    new Date()
  ) {
    clearSession();
    return null;
  }

  return {
    token,
    userId,
    expiresAt,
  };
}

export function getAuthHeaders():
  | Record<string, string> {
  const session =
    getSession();

  if (!session) {
    return {};
  }

  return {
    Authorization:
      `Bearer ${session.token}`,
  };
}

export function clearSession() {
  localStorage.removeItem(
    SESSION_KEY,
  );

  localStorage.removeItem(
    USER_ID_KEY,
  );

  localStorage.removeItem(
    EXPIRES_KEY,
  );
}

export function isAuthenticated() {
  return getSession() !== null;
}
