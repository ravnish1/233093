export type LogStack = 'frontend';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
export type LogPackage = 'api' | 'component' | 'hook' | 'page' | 'state' | 'style' | 'auth' | 'config' | 'middleware' | 'utils';

const LOG_API_URL = '/api/eval/logs';

/**
 * Reusable logging middleware for the frontend application.
 * Logs are sent to the evaluation service dynamically using the provided access token.
 */
export async function Log(
  stack: LogStack,
  level: LogLevel,
  packageName: LogPackage,
  message: string,
  accessToken: string | null = null
): Promise<void> {
  // If no token is provided directly, try to read from localStorage if running in browser
  let token = accessToken;
  if (!token && typeof window !== 'undefined') {
    token = localStorage.getItem('access_token');
  }

  // Without a token, we can't log to the protected endpoint.
  // We'll just fall back to console logging instead of crashing.
  if (!token) {
    const logMethod = level === 'error' || level === 'fatal' ? 'error' : level === 'warn' ? 'warn' : 'log';
    console[logMethod](`[${level.toUpperCase()}] [${packageName}] ${message}`);
    return;
  }

  try {
    const response = await fetch(LOG_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });

    if (!response.ok) {
      console.warn(`Failed to send log to API: ${response.status} ${response.statusText}`);
    }
  } catch (error) {
    // Graceful error handling - log failures must never crash the UI
    console.error('Error in logging middleware:', error);
  }
}
