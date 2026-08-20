import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User, Agency, Cabinet, Drawer, Client, Account, Card, Movement, AuditLog, NotificationItem, CardStatus
} from '../types';
import {
  INITIAL_USERS, INITIAL_AGENCIES, INITIAL_CABINETS, INITIAL_DRAWERS,
  INITIAL_CLIENTS, INITIAL_ACCOUNTS, INITIAL_CARDS, INITIAL_MOVEMENTS,
  INITIAL_AUDIT_LOGS, INITIAL_NOTIFICATIONS
} from '../data/mockData';
import { apiService, toBackendId, toStorableUrl } from '../services/api';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  switchUserRole: (role: 'ADMIN' | 'AGENT') => void;
  
  users: User[];
  addUser: (user: Omit<User, 'id'>) => Promise<void>;
  updateUser: (id: string, user: Partial<User>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;

  agencies: Agency[];
  selectedAgencyId: string;
  setSelectedAgencyId: (id: string) => void;

  cabinets: Cabinet[];
  drawers: Drawer[];
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  accounts: Account[];
  setAccounts: React.Dispatch<React.SetStateAction<Account[]>>;
  cards: Card[];
  setCards: React.Dispatch<React.SetStateAction<Card[]>>;
  movements: Movement[];
  auditLogs: AuditLog[];
  notifications: NotificationItem[];

  // Helper actions
  moveCard: (cardId: string, toAgencyId: string, toCabinetId: string, toDrawerId: string, toRow: string, toCol: number, reason: string) => boolean;
  updateCardStatus: (cardId: string, status: CardStatus) => void;
  addAuditLog: (action: AuditLog['action'], module: string, details: string) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllData: () => void;
  resetDemoData: () => void;

  // Modals & UI triggers
  receiptModalCard: Card | null;
  setReceiptModalCard: (card: Card | null) => void;
  moveModalCard: Card | null;
  setMoveModalCard: (card: Card | null) => void;
  showAddCardModal: boolean;
  setShowAddCardModal: (show: boolean) => void;
  showAddClientModal: boolean;
  setShowAddClientModal: (show: boolean) => void;
  
  // Global search text
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [agencies] = useState<Agency[]>(INITIAL_AGENCIES);
  const [selectedAgencyId, setSelectedAgencyId] = useState<string>('ag-1'); // Tunis Centre
  const [cabinets] = useState<Cabinet[]>(INITIAL_CABINETS);
  const [drawers] = useState<Drawer[]>(INITIAL_DRAWERS);

  // Persistent State via localStorage & Database Sync
  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('atb_clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [accounts, setAccounts] = useState<Account[]>(() => {
    const saved = localStorage.getItem('atb_accounts');
    return saved ? JSON.parse(saved) : INITIAL_ACCOUNTS;
  });

  const [cards, setCards] = useState<Card[]>(() => {
    const saved = localStorage.getItem('atb_cards');
    return saved ? JSON.parse(saved) : INITIAL_CARDS;
  });

  const [movements, setMovements] = useState<Movement[]>(INITIAL_MOVEMENTS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [receiptModalCard, setReceiptModalCard] = useState<Card | null>(null);
  const [moveModalCard, setMoveModalCard] = useState<Card | null>(null);
  const [showAddCardModal, setShowAddCardModal] = useState<boolean>(false);
  const [showAddClientModal, setShowAddClientModal] = useState<boolean>(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  // Sync to localStorage on change
  useEffect(() => {
    localStorage.setItem('atb_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('atb_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('atb_cards', JSON.stringify(cards));
  }, [cards]);

  // Fetch real database records from backend API on mount
  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        const fetchedClients = await apiService.getClients();
        if (fetchedClients && Array.isArray(fetchedClients) && fetchedClients.length > 0) {
          const mappedClients: Client[] = fetchedClients.map((c: any) => ({
            id: String(c.id),
            cin: c.cin,
            firstName: c.first_name || c.firstName,
            lastName: c.last_name || c.lastName,
            phone: c.phone || '',
            email: c.email || '',
            address: c.address || '',
            photoUrl: c.photo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
            agencyId: String(c.agency_id || 'ag-1'),
            agencyName: c.agency_name || c.agency?.name || 'Tunis Centre',
            status: c.status || 'Actif',
            createdAt: c.created_at || 'A l\'instant'
          }));
          setClients(prev => {
            // merge with existing, prioritizing backend
            const combined = [...mappedClients];
            prev.forEach(p => {
              if (!combined.some(item => item.cin === p.cin)) combined.push(p);
            });
            return combined;
          });
        }

        const fetchedCards = await apiService.getCards();
        if (fetchedCards && Array.isArray(fetchedCards) && fetchedCards.length > 0) {
          const mappedCards: Card[] = fetchedCards.map((card: any) => ({
            id: String(card.id),
            clientId: String(card.client_id || card.clientId),
            clientName: card.client ? `${card.client.first_name} ${card.client.last_name}` : card.clientName || 'Client ATB',
            cin: card.client?.cin || card.cin || '00000000',
            accountId: String(card.account_id || card.accountId),
            accountNumber: card.account?.account_number || card.accountNumber || '',
            cardNumberMasked: card.card_number_masked || card.cardNumberMasked,
            brand: card.brand,
            type: card.type,
            category: card.category || 'Debit',
            issueDate: card.issue_date || card.issueDate,
            expiryDate: card.expiry_date || card.expiryDate,
            status: card.status,
            agencyId: String(card.agency_id || card.agencyId || 'ag-1'),
            agencyName: card.agency?.name || card.agencyName || 'Tunis Centre',
            cabinetId: String(card.cabinet_id || card.cabinetId || 'cab-1'),
            cabinetCode: card.cabinet?.code || card.cabinetCode || 'A',
            drawerId: String(card.drawer_id || card.drawerId || 'drw-1'),
            drawerNumber: card.drawer?.drawer_number || card.drawerNumber || 1,
            rowLetter: card.row_letter || card.rowLetter || 'A',
            colNumber: Number(card.col_number || card.colNumber || 1),
            receivedAt: card.created_at || 'A l\'instant'
          }));
          setCards(prev => {
            const combined = [...mappedCards];
            prev.forEach(p => {
              if (!combined.some(item => item.id === p.id)) combined.push(p);
            });
            return combined;
          });
        }

        const fetchedUsers = await apiService.getUsers();
        if (fetchedUsers && Array.isArray(fetchedUsers) && fetchedUsers.length > 0) {
          const mappedUsers: User[] = fetchedUsers.map((u: any) => ({
            id: String(u.id),
            username: u.username,
            firstName: u.first_name || u.firstName || 'Employé',
            lastName: u.last_name || u.lastName || '',
            email: u.email,
            role: u.role?.code === 'ADMIN' ? 'ADMIN' : 'AGENT' as const,
            roleName: u.role?.name || (u.role_id === 1 ? 'Administrateur' : 'Agent Guichet'),
            agencyId: String(u.agency_id || 'ag-1'),
            agencyName: u.agency?.name || 'Tunis Centre',
            status: 'Active' as const,
            avatar: u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
          }));
          setUsers(prev => {
            const combined = [...mappedUsers];
            prev.forEach(p => {
              if (!combined.some(item => item.username === p.username)) combined.push(p);
            });
            return combined;
          });
        }

        const fetchedAccounts = await apiService.getAccounts();
        if (fetchedAccounts && Array.isArray(fetchedAccounts) && fetchedAccounts.length > 0) {
          const mappedAccounts: Account[] = fetchedAccounts.map((a: any) => ({
            id: String(a.id),
            clientId: String(a.client_id || a.clientId),
            accountNumber: a.account_number || a.accountNumber,
            currency: a.currency || 'TND',
            openingDate: a.opening_date || a.openingDate,
            status: a.status || 'Actif'
          }));
          setAccounts(prev => {
            const combined = [...mappedAccounts];
            prev.forEach(p => {
              if (!combined.some(item => item.accountNumber === p.accountNumber)) combined.push(p);
            });
            return combined;
          });
        }
      } catch (e) {
        console.warn('Could not connect to backend API on mount:', e);
      }
    };

    fetchBackendData();
  }, []);

  const switchUserRole = (role: 'ADMIN' | 'AGENT') => {
    const targetUser = users.find(u => u.role === role) || (role === 'ADMIN' ? INITIAL_USERS[1] : INITIAL_USERS[0]);
    setCurrentUser(targetUser);
    addAuditLog('LOGIN', 'Session', `Changement de rôle vers ${targetUser.roleName}`);
  };

  const addAuditLog = (action: AuditLog['action'], module: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userId: currentUser?.id || 'usr-system',
      userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Système',
      role: currentUser?.roleName || 'Système',
      action,
      module,
      details,
      ipAddress: '192.168.1.' + Math.floor(Math.random() * 200 + 10),
      agencyName: currentUser?.agencyName || 'Tunis Centre',
      createdAt: 'À l\'instant'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const clearAllData = () => {
    setCards([]);
    setClients([]);
    setAccounts([]);
    setMovements([]);
    localStorage.removeItem('atb_cards');
    localStorage.removeItem('atb_clients');
    localStorage.removeItem('atb_accounts');
    addAuditLog('DELETE', 'Système', 'Reinitialisation complete des données.');
  };

  const resetDemoData = () => {
    setCards(INITIAL_CARDS);
    setClients(INITIAL_CLIENTS);
    setAccounts(INITIAL_ACCOUNTS);
    setMovements(INITIAL_MOVEMENTS);
    localStorage.removeItem('atb_cards');
    localStorage.removeItem('atb_clients');
    localStorage.removeItem('atb_accounts');
    addAuditLog('CREATE', 'Système', 'Restauration des données de démonstration ATB.');
  };

  const moveCard = (
    cardId: string,
    toAgencyId: string,
    toCabinetId: string,
    toDrawerId: string,
    toRow: string,
    toCol: number,
    reason: string
  ): boolean => {
    const card = cards.find(c => c.id === cardId);
    if (!card) return false;

    const targetAgency = agencies.find(a => a.id === toAgencyId);
    const targetCabinet = cabinets.find(c => c.id === toCabinetId);
    const targetDrawer = drawers.find(d => d.id === toDrawerId);

    if (!targetAgency || !targetCabinet || !targetDrawer) return false;

    // Check collision in target position
    const isOccupied = cards.some(c => 
      c.id !== cardId &&
      c.agencyId === toAgencyId &&
      c.cabinetId === toCabinetId &&
      c.drawerId === toDrawerId &&
      c.rowLetter === toRow &&
      c.colNumber === toCol
    );

    if (isOccupied) {
      alert(`Erreur: L'emplacement ${targetCabinet.code} / Tiroir ${targetDrawer.drawerNumber} / Cellule ${toRow}${toCol} est déjà occupé!`);
      return false;
    }

    const fromLoc = `Cabinet ${card.cabinetCode} / Tiroir ${card.drawerNumber} / ${card.rowLetter}${card.colNumber}`;
    const toLoc = `Cabinet ${targetCabinet.code} / Tiroir ${targetDrawer.drawerNumber} / ${toRow}${toCol}`;

    // Update card object
    setCards(prev => prev.map(c => {
      if (c.id === cardId) {
        return {
          ...c,
          agencyId: toAgencyId,
          agencyName: targetAgency.name,
          cabinetId: toCabinetId,
          cabinetCode: targetCabinet.code,
          drawerId: toDrawerId,
          drawerNumber: targetDrawer.drawerNumber,
          rowLetter: toRow,
          colNumber: toCol
        };
      }
      return c;
    }));

    // Register movement log
    const newMovement: Movement = {
      id: `mov-${Date.now()}`,
      cardId,
      cardNumberMasked: card.cardNumberMasked,
      clientName: card.clientName,
      cin: card.cin,
      fromAgencyName: card.agencyName,
      toAgencyName: targetAgency.name,
      fromLocation: fromLoc,
      toLocation: toLoc,
      movedByUserId: currentUser?.id || 'usr-1',
      movedByName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Agent',
      reason: reason || 'Déplacement manuel',
      movedAt: 'À l\'instant'
    };

    setMovements(prev => [newMovement, ...prev]);

    // Audit Log & Notification
    addAuditLog('MOVE', 'Matrice de Stockage', `Déplacement de la carte ${card.cardNumberMasked} (${card.clientName}) de ${fromLoc} vers ${toLoc}`);

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Carte Déplacée',
      message: `La carte de ${card.clientName} a été transférée vers ${toLoc} dans l'agence ${targetAgency.name}.`,
      type: 'info',
      isRead: false,
      createdAt: 'À l\'instant'
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Async sync with API backend
    const backendCardId = toBackendId(cardId);
    if (backendCardId) {
      apiService.moveCard(backendCardId, {
        to_agency_id: toBackendId(toAgencyId),
        to_cabinet_id: toBackendId(toCabinetId),
        to_drawer_id: toBackendId(toDrawerId),
        to_row: toRow,
        to_col: toCol,
        reason: reason || 'Déplacement manuel'
      }).catch(e => console.error('[moveCard]', e));
    }

    return true;
  };

  const updateCardStatus = (cardId: string, status: CardStatus) => {
    const card = cards.find(c => c.id === cardId);
    if (!card) return;

    setCards(prev => prev.map(c => c.id === cardId ? { ...c, status, deliveredAt: status === 'Remise' ? 'À l\'instant' : c.deliveredAt } : c));
    addAuditLog('UPDATE', 'Gestion Cartes', `Changement du statut de la carte ${card.cardNumberMasked} pour "${status}"`);
    
    // Async sync with API backend
    const backendCardId = toBackendId(cardId);
    if (backendCardId) {
      apiService.updateCardStatus(backendCardId, status).catch(e => console.error('[updateCardStatus]', e));
    }

    if (status === 'Remise') {
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: 'Carte Remise au Client',
        message: `La carte ${card.cardNumberMasked} de ${card.clientName} a été remise avec succès.`,
        type: 'success',
        isRead: false,
        createdAt: 'À l\'instant'
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  // The database is the source of truth: persist first, then reflect the saved row in the UI.
  const addUser = async (user: Omit<User, 'id'>) => {
    const saved = await apiService.addUser({
      username: user.username,
      password: 'AgentPassword123!', // default password for API user creation
      first_name: user.firstName,
      last_name: user.lastName,
      email: user.email,
      role_id: user.role === 'ADMIN' ? 1 : 2,
      agency_id: toBackendId(user.agencyId) ?? 1,
      status: 'Active',
      avatar: toStorableUrl(user.avatar)
    });

    const newUser: User = { ...user, id: String(saved.id) };
    setUsers(prev => [...prev, newUser]);
    addAuditLog('CREATE', 'Gestion Utilisateurs', `Création du nouvel utilisateur ${newUser.username} (${newUser.roleName})`);
  };

  const updateUser = async (id: string, updated: Partial<User>) => {
    const current = users.find(u => u.id === id);
    const merged = { ...current, ...updated } as User;

    await apiService.updateUser(toBackendId(id) ?? id, {
      username: merged.username,
      first_name: merged.firstName,
      last_name: merged.lastName,
      email: merged.email,
      role_id: merged.role === 'ADMIN' ? 1 : 2,
      agency_id: toBackendId(merged.agencyId) ?? 1,
      status: merged.status || 'Active',
      avatar: toStorableUrl(merged.avatar)
    });

    setUsers(prev => prev.map(u => u.id === id ? merged : u));
    addAuditLog('UPDATE', 'Gestion Utilisateurs', `Mise à jour des informations de l'utilisateur ID: ${id}`);
  };

  const deleteUser = async (id: string) => {
    const u = users.find(user => user.id === id);

    await apiService.deleteUser(toBackendId(id) ?? id);

    setUsers(prev => prev.filter(user => user.id !== id));
    addAuditLog('DELETE', 'Gestion Utilisateurs', `Suppression de l'utilisateur ${u?.username || id}`);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        switchUserRole,
        users,
        addUser,
        updateUser,
        deleteUser,
        agencies,
        selectedAgencyId,
        setSelectedAgencyId,
        cabinets,
        drawers,
        clients,
        setClients,
        accounts,
        setAccounts,
        cards,
        setCards,
        movements,
        auditLogs,
        notifications,
        moveCard,
        updateCardStatus,
        addAuditLog,
        markNotificationAsRead,
        clearAllData,
        resetDemoData,
        receiptModalCard,
        setReceiptModalCard,
        moveModalCard,
        setMoveModalCard,
        showAddCardModal,
        setShowAddCardModal,
        showAddClientModal,
        setShowAddClientModal,
        globalSearchQuery,
        setGlobalSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
