import {
  getSession,
  getAuthHeaders,
  clearSession,
} from './session';

const API_BASE_URL =
  'http://localhost:4000';

export async function getCurrentUser() {
  const session = getSession();

  if (!session) {
    return null;
  }

  const response = await fetch(
    `${API_BASE_URL}/api/auth/me`,
    {
      method: 'GET',
      headers: {
        ...getAuthHeaders(),
      },
    },
  );

  if (response.status === 401) {
    clearSession();
    return null;
  }

  if (!response.ok) {
    throw new Error(
      'Unable to verify LifeOS session.',
    );
  }

  return response.json();
}

export async function logout() {
  const session = getSession();

  if (!session) {
    clearSession();
    return;
  }

  try {
    await fetch(
      `${API_BASE_URL}/api/auth/logout`,
      {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
        },
      },
    );
  } finally {
    clearSession();
  }
}
