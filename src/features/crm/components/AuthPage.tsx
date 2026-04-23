import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { fetchPortalUserByCode } from '../services/portalAuth';
import type { PortalUser } from '../services/portalAuth';

export default function AuthPage() {
  const { code } = useParams<{ code?: string }>();
  const normalizedCode = code?.trim() ?? '';
  const { login } = useAuth();
  const navigate = useNavigate();
  const [portalUser, setPortalUser] = useState<PortalUser | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const autoAttemptedCodeRef = useRef('');

  useEffect(() => {
    if (!normalizedCode) {
      setError('Код в ссылке отсутствует. Перейдите на стандартную форму входа.');
      setStatusMessage(null);
      setPortalUser(null);
      setIsLoading(false);
      return;
    }

    if (autoAttemptedCodeRef.current === normalizedCode) {
      return;
    }

    autoAttemptedCodeRef.current = normalizedCode;
    let active = true;

    const attemptLogin = async () => {
      setIsLoading(true);
      setError(null);
      setStatusMessage('Получаем данные пользователя...');
      setPortalUser(null);

      try {
        const userInfo = await fetchPortalUserByCode(normalizedCode);
        if (!active) {
          return;
        }

        setPortalUser(userInfo);
        setStatusMessage(`Найден пользователь ${userInfo.name} ${userInfo.surname || ''}`.trim());

        const loginResult = await login(userInfo.email, undefined, {
          portalCode: normalizedCode
        });
        if (!active) {
          return;
        }

        if (loginResult.success) {
          setStatusMessage('Авторизация прошла, загружаем систему...');
          // Используем полную перезагрузку страницы для гарантированного обновления состояния аутентификации
          window.location.href = '/';
          return;
        }

        setError(loginResult.message || 'Не удалось выполнить вход по электронному адресу');
        setStatusMessage(null);
      } catch (err: any) {
        if (!active) {
          return;
        }
        console.error('Portal auth failed:', err);
        setError(
          err?.message || 'Не удалось получить пользователя по указанному коду. Попробуйте снова.'
        );
        setStatusMessage(null);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    attemptLogin();

    return () => {
      active = false;
    };
  }, [normalizedCode, login, navigate]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-white flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-[25px] p-8 shadow-2xl w-full max-w-lg mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-800">Автоматическая авторизация</h1>
          <p className="text-gray-600 text-sm">
            Используем код из ссылки, чтобы сразу войти в CRM. Если код недействителен — перейдите
            на страницу входа вручную.
          </p>
        </div>

        <div className="text-sm text-gray-500 text-center space-y-1">
          <p>Код в ссылке:</p>
          <p className="font-semibold text-gray-700 truncate">{normalizedCode || '—'}</p>
        </div>

        {statusMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
            {statusMessage}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-1 text-center text-sm text-gray-600">
          {!isLoading && (
            <Link to="/" className="text-dream-primary font-semibold">
              Вернуться к стандартной форме входа
            </Link>
          )}
          {isLoading && (
            <span className="text-gray-500">Пожалуйста, подождите — идет проверка кода...</span>
          )}
        </div>

        {portalUser && (
          <div className="border border-dream-primary/30 rounded-xl p-4 flex items-center gap-3">
            {portalUser.image && (
              <img
                src={portalUser.image}
                alt={`${portalUser.name} ${portalUser.surname || ''}`.trim()}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div className="text-sm text-gray-700">
              <p className="font-semibold">
                {portalUser.name} {portalUser.surname}
              </p>
              <p className="truncate">{portalUser.email}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

