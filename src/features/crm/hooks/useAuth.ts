import { useState, useEffect, useCallback, useRef } from 'react';
import { apiService, UserRole } from '../services/api';

const TOKEN_LIFETIME_MS = 7 * 60 * 60 * 1000; // 7 часов
const REFRESH_BUFFER_MS = 60 * 1000; // пытаться обновить за минуту до конца
const MIN_REFRESH_DELAY_MS = 5 * 1000; // минимум 5 секунд ожидания до триггера

interface AuthOptions {
  portalCode?: string;
}

interface AuthResult {
  success: boolean;
  message?: string;
}

interface UseAuthReturn {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: { id: string; role: UserRole } | null;
  login: (email: string, password?: string, options?: AuthOptions) => Promise<AuthResult>;
  logout: () => void;
}

export const useAuth = (): UseAuthReturn => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<{ id: string; role: UserRole } | null>(null);

  const refreshTimerRef = useRef<number | null>(null);
  const refreshHandlerRef = useRef<() => void>(() => {});

  const clearRefreshTimer = useCallback(() => {
    if (refreshTimerRef.current) {
      window.clearTimeout(refreshTimerRef.current);
      refreshTimerRef.current = null;
    }
  }, []);

  const clearStoredAuthData = useCallback(() => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_data');
    localStorage.removeItem('userId');
    localStorage.removeItem('user_email');
    localStorage.removeItem('portal_code');
    localStorage.removeItem('jwt_obtained_at');
  }, []);

  const scheduleRefresh = useCallback(
    (obtainedAt: number) => {
      const normalizedAt = obtainedAt || Date.now();
      const elapsed = Date.now() - normalizedAt;
      const remaining = TOKEN_LIFETIME_MS - elapsed;

      if (remaining <= 0) {
        refreshHandlerRef.current?.();
        return;
      }

      const delay = Math.max(remaining - REFRESH_BUFFER_MS, MIN_REFRESH_DELAY_MS);
      clearRefreshTimer();
      if (typeof window === 'undefined') {
        return;
      }

      refreshTimerRef.current = window.setTimeout(() => {
        refreshHandlerRef.current?.();
      }, delay);
    },
    [clearRefreshTimer]
  );

  const logout = useCallback(() => {
    clearRefreshTimer();
    clearStoredAuthData();
    setIsAuthenticated(false);
    setUser(null);
  }, [clearRefreshTimer, clearStoredAuthData]);

  const authenticate = useCallback(
    async (email: string, password?: string, options?: AuthOptions): Promise<AuthResult> => {
      try {
        const response = await apiService.login(email, password);

        if (response.success && response.data) {
          const now = Date.now();
          localStorage.setItem('user_email', email);
          if (options?.portalCode?.trim()) {
            localStorage.setItem('portal_code', options.portalCode.trim());
          }
          localStorage.setItem('jwt_obtained_at', String(now));

          setIsAuthenticated(true);
          setUser({ id: response.data.id, role: response.data.role });

          scheduleRefresh(now);
          return { success: true };
        }

        return { success: false, message: response.message || 'Ошибка авторизации' };
      } catch (error: any) {
        return {
          success: false,
          message: error?.response?.data?.message || error?.message || 'Произошла ошибка при входе'
        };
      }
    },
    [scheduleRefresh]
  );

  const login = useCallback(
    async (email: string, password?: string, options?: AuthOptions) => {
      const result = await authenticate(email, password, options);
      if (!result.success) {
        setIsAuthenticated(false);
        setUser(null);
      }
      return result;
    },
    [authenticate]
  );

  const refreshSession = useCallback(async (): Promise<AuthResult> => {
    const storedEmail = typeof window === 'undefined' ? null : localStorage.getItem('user_email');
    if (!storedEmail) {
      logout();
      return { success: false, message: 'Не удалось продлить сессию (нет сохраненной почты)' };
    }

    const portalCode = localStorage.getItem('portal_code') ?? undefined;
    const result = await authenticate(storedEmail, undefined, { portalCode });
    if (!result.success) {
      logout();
    }
    return result;
  }, [authenticate, logout]);

  useEffect(() => {
    refreshHandlerRef.current = refreshSession;
  }, [refreshSession]);

  useEffect(() => {
    let mounted = true;
    let isInitialized = false;

    const initAuth = async () => {
      // Предотвращаем повторную инициализацию
      if (isInitialized) return;
      isInitialized = true;

      try {
        const token = localStorage.getItem('jwt_token');
        const storedData = localStorage.getItem('user_data');
        const obtainedRaw = localStorage.getItem('jwt_obtained_at');
        const obtainedAt = Number(obtainedRaw);

        if (token && storedData) {
          try {
            const parsedUser = JSON.parse(storedData);
            if (parsedUser?.id && parsedUser?.role) {
              const hasValidTimestamp = !Number.isNaN(obtainedAt);
              const tokenExpired = !hasValidTimestamp || Date.now() - obtainedAt >= TOKEN_LIFETIME_MS;

              if (!tokenExpired && mounted) {
                setUser(parsedUser);
                setIsAuthenticated(true);
                scheduleRefresh(obtainedAt || Date.now());
                if (mounted) {
                  setIsLoading(false);
                }
                return;
              }

              // Токен истек, пытаемся обновить
              if (mounted) {
                const refreshResult = await refreshSession();
                if (refreshResult.success && mounted) {
                  setIsLoading(false);
                  return;
                }
              }
            } else {
              clearStoredAuthData();
            }
          } catch (error) {
            console.error('Corrupted auth payload:', error);
            clearStoredAuthData();
          }
        } else {
          clearStoredAuthData();
        }

        if (mounted) {
          setIsAuthenticated(false);
          setUser(null);
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        clearStoredAuthData();
        if (mounted) {
          setIsAuthenticated(false);
          setUser(null);
          setIsLoading(false);
        }
      }
    };

    initAuth();

    return () => {
      mounted = false;
      clearRefreshTimer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Запускаем только при монтировании

  return {
    isAuthenticated,
    isLoading,
    user,
    login,
    logout
  };
};
