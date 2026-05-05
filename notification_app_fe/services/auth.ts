'use client';

import { useState, useEffect } from 'react';
import { RegisterData, AuthData } from '../types';
import { registerAPI, authAPI, Log } from './api';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('access_token');
    if (storedToken) setToken(storedToken);
    setIsInitializing(false);
  }, []);

  const login = async (data: RegisterData, fallbackMode: boolean = false, clientID?: string, clientSecret?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      let id = clientID;
      let secret = clientSecret;

      if (!fallbackMode) {
        const regRes = await registerAPI(data);
        id = regRes.clientID;
        secret = regRes.clientSecret;
      }

      if (!id || !secret) throw new Error('Missing client credentials.');

      const authRes = await authAPI({
        email: data.email,
        name: data.name,
        rollNo: data.rollNo,
        accessCode: data.accessCode,
        clientID: id,
        clientSecret: secret,
      });
      
      if (authRes && authRes.access_token) {
        localStorage.setItem('access_token', authRes.access_token);
        setToken(authRes.access_token);
        await Log('frontend', 'info', 'auth', 'Auth successful', authRes.access_token);
      } else {
        throw new Error('No access token received from server');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
      Log('frontend', 'error', 'auth', `Auth failure: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    setToken(null);
  };

  return { token, isLoading, error, isInitializing, login, logout };
}
