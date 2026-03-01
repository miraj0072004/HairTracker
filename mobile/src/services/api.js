const API_BASE_URL = (process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:4000/api').replace(/\/+$/, '');
const REQUEST_TIMEOUT_MS = 12000;

function buildNetworkError() {
  return new Error(
    `Network request failed. Backend not reachable at ${API_BASE_URL}. ` +
      'If testing on a physical phone, use your computer LAN IP in mobile/.env, for example: ' +
      'EXPO_PUBLIC_API_BASE_URL=http://192.168.1.20:4000/api'
  );
}

async function request(path, options = {}) {
  let response;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      signal: controller.signal,
      ...options
    });
  } catch (error) {
    clearTimeout(timeoutId);
    if (error?.name === 'AbortError') {
      throw new Error(
        `Request timed out after ${REQUEST_TIMEOUT_MS / 1000}s for ${path}. ` +
          'Check backend connectivity and try again.'
      );
    }
    if (String(error?.message || '').toLowerCase().includes('network request failed')) {
      throw buildNetworkError();
    }
    throw error;
  }
  clearTimeout(timeoutId);

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function registerUser(email) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email })
  });
}

export async function upsertProfile(profile) {
  return request('/profiles', {
    method: 'POST',
    body: JSON.stringify(profile)
  });
}

export async function uploadPhoto({ userId, imageUri, fileName, scalpLocation, capturedAt, timeSinceTransplantDays }) {
  const formData = new FormData();
  formData.append('userId', userId);
  formData.append('capturedAt', capturedAt || new Date().toISOString());
  formData.append('scalpLocation', scalpLocation || 'unknown');
  formData.append('timeSinceTransplantDays', String(timeSinceTransplantDays || 0));
  formData.append('image', {
    uri: imageUri,
    name: fileName || 'capture.jpg',
    type: 'image/jpeg'
  });

  let response;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    response = await fetch(`${API_BASE_URL}/photos`, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json'
      },
      signal: controller.signal
    });
  } catch (error) {
    clearTimeout(timeoutId);
    if (error?.name === 'AbortError') {
      throw new Error(
        `Upload timed out after ${REQUEST_TIMEOUT_MS / 1000}s. ` +
          'Check backend connectivity and try again.'
      );
    }
    if (String(error?.message || '').toLowerCase().includes('network request failed')) {
      throw buildNetworkError();
    }
    throw error;
  }
  clearTimeout(timeoutId);

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || `Upload failed: ${response.status}`);
  }

  return response.json();
}

export async function fetchTimeline(userId) {
  return request(`/timeline/${userId}`);
}

export async function logTreatment(payload) {
  return request('/treatments/log', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function fetchTreatments(userId) {
  return request(`/treatments/${userId}`);
}

export async function fetchEducation(userId) {
  return request(`/education/${userId}`);
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}
