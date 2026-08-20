import { Agency, Cabinet, Drawer, Client, Account, Card, User, Movement, AuditLog, NotificationItem } from '../types';

export const INITIAL_AGENCIES: Agency[] = [
  {
    id: 'ag-1',
    code: 'TUN-01',
    name: 'Tunis Centre',
    address: '1, Avenue Habib Bourguiba, Tunis 1000',
    city: 'Tunis',
    phone: '+216 71 340 000',
    manager: 'Mohamed Salah Mansour',
    latitude: 36.8002,
    longitude: 10.1860,
    totalCards: 0,
    cabinetsCount: 2,
  },
  {
    id: 'ag-2',
    code: 'ARI-02',
    name: 'Ariana Ville',
    address: 'Route de La Soukra, Ariana 2080',
    city: 'Ariana',
    phone: '+216 71 700 111',
    manager: 'Fatma Karray',
    latitude: 36.8665,
    longitude: 10.1930,
    totalCards: 0,
    cabinetsCount: 1,
  },
  {
    id: 'ag-3',
    code: 'SOU-03',
    name: 'Sousse Corniche',
    address: 'Boulevard 14 Janvier, Sousse 4000',
    city: 'Sousse',
    phone: '+216 73 225 444',
    manager: 'Karim Bouzid',
    latitude: 35.8256,
    longitude: 10.6411,
    totalCards: 0,
    cabinetsCount: 1,
  },
  {
    id: 'ag-4',
    code: 'MON-04',
    name: 'Monastir Centre',
    address: 'Avenue Habib Bourguiba, Monastir 5000',
    city: 'Monastir',
    phone: '+216 73 461 888',
    manager: 'Olfa Ben Ammar',
    latitude: 35.7770,
    longitude: 10.8261,
    totalCards: 0,
    cabinetsCount: 1,
  },
  {
    id: 'ag-5',
    code: 'SFA-05',
    name: 'Sfax Hédi Chaker',
    address: 'Avenue Habib Maazoun, Sfax 3000',
    city: 'Sfax',
    phone: '+216 74 298 500',
    manager: 'Bilel Ben Salem',
    latitude: 34.7406,
    longitude: 10.7603,
    totalCards: 0,
    cabinetsCount: 1,
  }
];

export const INITIAL_CABINETS: Cabinet[] = [
  { id: 'cab-1', agencyId: 'ag-1', code: 'A', name: 'Armoire A - Cartes Guichet', totalDrawers: 5 },
  { id: 'cab-2', agencyId: 'ag-1', code: 'B', name: 'Armoire B - Cartes Premium', totalDrawers: 5 },
  { id: 'cab-3', agencyId: 'ag-2', code: 'A', name: 'Armoire A - Cartes Principales', totalDrawers: 5 },
];

export const INITIAL_DRAWERS: Drawer[] = [
  { id: 'drw-1', cabinetId: 'cab-1', drawerNumber: 1, rowsCount: 5, colsCount: 10 },
  { id: 'drw-2', cabinetId: 'cab-1', drawerNumber: 2, rowsCount: 5, colsCount: 10 },
  { id: 'drw-3', cabinetId: 'cab-1', drawerNumber: 3, rowsCount: 5, colsCount: 10 },
  { id: 'drw-4', cabinetId: 'cab-1', drawerNumber: 4, rowsCount: 5, colsCount: 10 },
  { id: 'drw-5', cabinetId: 'cab-1', drawerNumber: 5, rowsCount: 5, colsCount: 10 },
];

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    username: 'm.ali',
    firstName: 'Mohamed',
    lastName: 'Ali',
    email: 'm.ali@atb.tn',
    role: 'AGENT',
    roleName: 'Agent Guichet',
    agencyId: 'ag-1',
    agencyName: 'Tunis Centre',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    lastLogin: 'Session Active'
  },
  {
    id: 'usr-2',
    username: 'admin',
    firstName: 'Admin',
    lastName: 'Principal',
    email: 'admin.cartes@atb.tn',
    role: 'ADMIN',
    roleName: 'Administrateur',
    agencyId: 'ag-1',
    agencyName: 'Tunis Siège',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    lastLogin: 'Session Active'
  }
];

// Production Clean Slate: No fake dummy clients, accounts, or cards
export const INITIAL_CLIENTS: Client[] = [];
export const INITIAL_ACCOUNTS: Account[] = [];
export const INITIAL_CARDS: Card[] = [];
export const INITIAL_MOVEMENTS: Movement[] = [];
export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    userId: 'usr-system',
    userName: 'Système DSI',
    role: 'Administrateur',
    action: 'CREATE',
    module: 'Initialisation',
    details: 'Base de données ATB réinitialisée sans données factices. Prête pour l\'utilisation en guichet.',
    ipAddress: '127.0.0.1',
    agencyName: 'Tunis Siège',
    createdAt: 'À l\'instant'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [];
