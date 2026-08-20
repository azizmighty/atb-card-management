// =============================================================================
// ATB Tunisia - Frontend API Service (Communicating with PHP Backend Server)
// Base URL: http://127.0.0.1:8000
// =============================================================================

const API_BASE_URL = 'http://127.0.0.1:8000';

export const apiService = {
  // Login Endpoint
  login: async (username: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      return await response.json();
    } catch (error) {
      console.warn('PHP API offline, fallback to local handler:', error);
      return null;
    }
  },

  // Get Cards List
  getCards: async (query?: string, agencyId?: string) => {
    try {
      const url = new URL(`${API_BASE_URL}/cards.php`);
      if (query) url.searchParams.append('q', query);
      if (agencyId) url.searchParams.append('agency_id', agencyId);

      const response = await fetch(url.toString());
      return await response.json();
    } catch (error) {
      console.warn('PHP API error:', error);
      return null;
    }
  },

  // Create New Card
  createCard: async (cardData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cards.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cardData)
      });
      return await response.json();
    } catch (error) {
      console.warn('PHP API error:', error);
      return null;
    }
  }
};
