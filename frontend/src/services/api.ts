// =============================================================================
// ATB Tunisia - Frontend API Service (Communicating with Laravel & PHP Backend)
// Base URL: http://127.0.0.1:8000
// =============================================================================

const API_BASE_URL = 'http://127.0.0.1:8000';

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

  // Get Users
  getUsers: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/users`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        return Array.isArray(data) ? data : data.data || [];
      } else {
        console.error(`[API getUsers Error ${res.status}]`);
      }
    } catch (e) {
      console.error('[API getUsers Network Error]:', e);
    }
    return null;
  },

  // Add User
  addUser: async (userData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(userData)
      });
      if (response.ok) {
        return await response.json();
      } else {
        const errText = await response.text();
        console.error(`[API addUser Error ${response.status}]:`, errText);
      }
    } catch (e) {
      console.error('[API addUser Network Error]:', e);
    }
    return null;
  },

  // Update User
  updateUser: async (id: string | number, userData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(userData)
      });
      if (response.ok) {
        return await response.json();
      } else {
        console.error(`[API updateUser Error ${response.status}]`);
      }
    } catch (e) {
      console.error('[API updateUser Network Error]:', e);
    }
    return null;
  },

  // Delete User
  deleteUser: async (id: string | number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      return response.ok;
    } catch (e) {
      console.error('[API deleteUser Network Error]:', e);
    }
    return false;
  },

  // Get Accounts
  getAccounts: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/accounts`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        return Array.isArray(data) ? data : data.data || [];
      } else {
        console.error(`[API getAccounts Error ${res.status}]`);
      }
    } catch (e) {
      console.error('[API getAccounts Network Error]:', e);
    }
    return null;
  },

  // Create Account
  createAccount: async (accountData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/accounts`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(accountData)
      });
      if (response.ok) {
        return await response.json();
      } else {
        const errText = await response.text();
        console.error(`[API createAccount Error ${response.status}]:`, errText);
      }
    } catch (e) {
      console.error('[API createAccount Network Error]:', e);
    }
    return null;
  },

  // Get Clients
  getClients: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/clients`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        return Array.isArray(data) ? data : data.data || [];
      } else {
        console.error(`[API getClients Error ${res.status}]`);
      }
    } catch (e) {
      console.error('[API getClients Network Error]:', e);
    }
    return null;
  },

  // Create Client
  createClient: async (clientData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/clients`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(clientData)
      });
      if (response.ok) {
        return await response.json();
      } else {
        const errText = await response.text();
        console.error(`[API createClient Error ${response.status}]:`, errText);
      }
    } catch (e) {
      console.error('[API createClient Network Error]:', e);
    }
    return null;
  },

  // Get Cards
  getCards: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/cards`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        return Array.isArray(data) ? data : data.data || [];
      } else {
        console.error(`[API getCards Error ${res.status}]`);
      }
    } catch (e) {
      console.error('[API getCards Network Error]:', e);
    }
    return null;
  },

  // Create Card
  createCard: async (cardData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/cards`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(cardData)
      });
      if (response.ok) {
        return await response.json();
      } else {
        const errText = await response.text();
        console.error(`[API createCard Error ${response.status}]:`, errText);
      }
    } catch (e) {
      console.error('[API createCard Network Error]:', e);
    }
    return null;
  },

  // Move Card
  moveCard: async (cardId: string | number, movementData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/cards/${cardId}/move`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(movementData)
      });
      if (response.ok) {
        return await response.json();
      } else {
        const errText = await response.text();
        console.error(`[API moveCard Error ${response.status}]:`, errText);
      }
    } catch (e) {
      console.error('[API moveCard Network Error]:', e);
    }
    return null;
  },

  // Update Card Status
  updateCardStatus: async (cardId: string | number, status: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/cards/${cardId}/status`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        return await response.json();
      } else {
        const errText = await response.text();
        console.error(`[API updateCardStatus Error ${response.status}]:`, errText);
      }
    } catch (e) {
      console.error('[API updateCardStatus Network Error]:', e);
    }
    return null;
  },

  // Get Movements
  getMovements: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/movements`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        return Array.isArray(data) ? data : data.data || [];
      } else {
        console.error(`[API getMovements Error ${res.status}]`);
      }
    } catch (e) {
      console.error('[API getMovements Network Error]:', e);
    }
    return null;
  },

  // Get Audit Logs
  getAuditLogs: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/audit-logs`, { headers: getAuthHeaders() });
      if (res.ok) {
        const data = await res.json();
        return Array.isArray(data) ? data : data.data || [];
      } else {
        console.error(`[API getAuditLogs Error ${res.status}]`);
      }
    } catch (e) {
      console.error('[API getAuditLogs Network Error]:', e);
    }
    return null;
  }
};
