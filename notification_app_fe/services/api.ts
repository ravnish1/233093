import { RegisterData, AuthData, Notification } from '../types';
import { Log } from '@logging/index';

const BASE_URL = '/api/eval';

export async function registerAPI(data: RegisterData) {
  const response = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`Register failed: ${response.statusText}`);
  }
  return response.json();
}

export async function authAPI(data: AuthData) {
  const response = await fetch(`${BASE_URL}/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`Auth failed: ${response.statusText}`);
  }
  return response.json();
}

export async function fetchNotificationsAPI(
  token: string,
  page?: number,
  limit?: number,
  notification_type?: string
) {
  const params = new URLSearchParams();
  if (page) params.append('page', page.toString());
  if (limit) params.append('limit', limit.toString());
  if (notification_type && notification_type !== 'All') {
    params.append('notification_type', notification_type);
  }

  const url = `${BASE_URL}/notifications${params.toString() ? `?${params.toString()}` : ''}`;
  
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (!response.ok) {
    throw new Error(`Fetch notifications failed: ${response.statusText}`);
  }
  
  return response.json();
}

export { Log };
