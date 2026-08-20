// =============================================================================
// ATB Tunisia - Frontend API Service (Communicating with Laravel & PHP Backend)
// Base URL: http://127.0.0.1:8000
// =============================================================================

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

export class ApiError extends Error {
  status: number;
  errors: Record<string, string[]>;

  constructor(message: string, status: number, errors: Record<string, string[]> = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem('atb_auth_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Numeric primary key expected by MySQL. Local demo ids look like "ag-1" / "cli-1700000000000".
export const toBackendId = (id: string | number | undefined | null): number | null => {
  if (id === undefined || id === null) return null;
  const match = String(id).match(/(\d+)$/);
  if (!match) return null;
  const value = Number(match[1]);
  return Number.isSafeInteger(value) && value > 0 ? value : null;
};

// "MM/YYYY" (or "YYYY-MM-DD") -> "YYYY-MM-DD", the format the MySQL DATE columns need.
export const toSqlDate = (value: string, position: 'first' | 'last' = 'first'): string => {
  const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return value;
  const monthYear = value.match(/^(\d{2})\/(\d{4})$/);
  if (monthYear) {
    const [, month, year] = monthYear;
    const day = position === 'last' ? new Date(Number(year), Number(month), 0).getDate() : 1;
    return `${year}-${month}-${String(day).padStart(2, '0')}`;
  }
  return value;
};

// Avatars/photos uploaded as base64 data URLs do not fit the VARCHAR(255) columns.
export const toStorableUrl = (value?: string): string | null =>
  value && !value.startsWith('data:') && value.length <= 255 ? value : null;

// Records returned by Laravel always carry the MySQL primary key.
export type ApiRecord = { id: number } & Record<string, unknown>;
type Payload = Record<string, unknown>;

const parseError = async (response: Response, action: string): Promise<ApiError> => {
  let message = `${action} a échoué (HTTP ${response.status})`;
  let errors: Record<string, string[]> = {};
  try {
    const body = await response.json();
    if (body?.errors && typeof body.errors === 'object') {
      errors = body.errors;
      const details = Object.values(errors).flat().join(' ');
      if (details) message = details;
    } else if (body?.message) {
      message = body.message;
    }
  } catch {
    // Non-JSON body (Laravel HTML error page): keep the generic message.
  }
  return new ApiError(message, response.status, errors);
};

// Mutating requests throw ApiError so the UI can tell the user the record was NOT saved.
const mutate = async <T>(action: string, path: string, method: string, body?: unknown): Promise<T> => {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: getAuthHeaders(),
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  } catch {
    throw new ApiError(
      `Impossible de joindre le serveur (${API_BASE_URL}). Vérifiez que "php artisan serve" est démarré.`,
      0
    );
  }
  if (!response.ok) {
    throw await parseError(response, action);
  }
  return response.status === 204 ? (null as T) : await response.json();
};

// Read requests stay tolerant: the app still renders when the backend is offline.
const fetchList = async (action: string, path: string): Promise<ApiRecord[] | null> => {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { headers: getAuthHeaders() });
    if (res.ok) {
      const data = await res.json();
      return Array.isArray(data) ? data : data.data || [];
    }
    console.error(`[API ${action} Error ${res.status}]`);
  } catch (e) {
    console.error(`[API ${action} Network Error]:`, e);
  }
  return null;
};

export const apiService = {
  // Login Endpoint (Laravel POST /api/login)
  login: async (username: string, password: string) => {
    const endpoint = `${API_BASE_URL}/api/login`;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.token) {
          localStorage.setItem('atb_auth_token', data.token);
        }
        return data;
      } else {
        const errText = await response.text();
        console.error(`[API Login Error ${response.status}]:`, errText);
      }
    } catch (error) {
      console.error('[API Login Network Error]:', error);
    }
    return null;
  },

  // Logout Endpoint
  logout: async () => {
    try {
      await fetch(`${API_BASE_URL}/api/logout`, {
        method: 'POST',
        headers: getAuthHeaders()
      });
    } catch (e) {
      console.warn('[API Logout Error]:', e);
    } finally {
      localStorage.removeItem('atb_auth_token');
    }
  },

  getUsers: () => fetchList('getUsers', '/api/users'),

  addUser: (userData: Payload) => mutate<ApiRecord>("La création de l'utilisateur", '/api/users', 'POST', userData),

  updateUser: (id: string | number, userData: Payload) =>
    mutate<ApiRecord>("La mise à jour de l'utilisateur", `/api/users/${id}`, 'PUT', userData),

  deleteUser: (id: string | number) =>
    mutate<null>("La suppression de l'utilisateur", `/api/users/${id}`, 'DELETE'),

  getAccounts: () => fetchList('getAccounts', '/api/accounts'),

  createAccount: (accountData: Payload) => mutate<ApiRecord>('La création du compte', '/api/accounts', 'POST', accountData),

  getClients: () => fetchList('getClients', '/api/clients'),

  createClient: (clientData: Payload) => mutate<ApiRecord>('La création du client', '/api/clients', 'POST', clientData),

  getCards: () => fetchList('getCards', '/api/cards'),

  createCard: (cardData: Payload) => mutate<ApiRecord>("L'enregistrement de la carte", '/api/cards', 'POST', cardData),

  moveCard: (cardId: string | number, movementData: Payload) =>
    mutate<ApiRecord>('Le déplacement de la carte', `/api/cards/${cardId}/move`, 'POST', movementData),

  updateCardStatus: (cardId: string | number, status: string) =>
    mutate<ApiRecord>('La mise à jour du statut', `/api/cards/${cardId}/status`, 'POST', { status }),

  getMovements: () => fetchList('getMovements', '/api/movements'),

  getAuditLogs: () => fetchList('getAuditLogs', '/api/audit-logs')
};
