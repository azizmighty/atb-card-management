export type RoleCode = 'ADMIN' | 'AGENT';

export interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  role: RoleCode;
  roleName: string;
  agencyId: string;
  agencyName: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
  lastLogin?: string;
}

export interface Agency {
  id: string;
  code: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  manager: string;
  latitude: number;
  longitude: number;
  totalCards: number;
  cabinetsCount: number;
}

export interface Cabinet {
  id: string;
  agencyId: string;
  code: string; // e.g. 'A', 'B', 'C'
  name: string; // Armoire A
  totalDrawers: number;
}

export interface Drawer {
  id: string;
  cabinetId: string;
  drawerNumber: number; // 1, 2, 3...
  rowsCount: number; // default 5 (A-E)
  colsCount: number; // default 10 (1-10)
}

export interface Client {
  id: string;
  cin: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  photoUrl: string;
  agencyId: string;
  agencyName: string;
  status: 'Actif' | 'Inactif' | 'En Attente';
  createdAt: string;
}

export interface Account {
  id: string;
  clientId: string;
  accountNumber: string; // e.g., TN59 1234 5678 9012 3456 78
  currency: string; // TND
  openingDate: string;
  status: 'Actif' | 'Bloqué' | 'Fermé';
}

export type CardStatus = 'En stock' | 'À remettre' | 'Remise' | 'Bloquée' | 'Expirée';
export type CardBrand = 'VISA' | 'MASTERCARD';
export type CardType = 'Classic' | 'Gold' | 'Platinum' | 'Business';

export interface Card {
  id: string;
  clientId: string;
  clientName: string;
  cin: string;
  accountId: string;
  accountNumber: string;
  cardNumberMasked: string; // e.g., **** **** **** 1234
  brand: CardBrand;
  type: CardType;
  category: 'Debit' | 'Credit';
  issueDate: string;
  expiryDate: string;
  status: CardStatus;
  agencyId: string;
  agencyName: string;
  cabinetId: string;
  cabinetCode: string; // e.g., 'A'
  drawerId: string;
  drawerNumber: number; // e.g., 2
  rowLetter: string; // 'A', 'B', 'C', 'D', 'E'
  colNumber: number; // 1..10
  assignedAgentId?: string;
  assignedAgentName?: string;
  receivedAt: string;
  deliveredAt?: string;
}

export interface Movement {
  id: string;
  cardId: string;
  cardNumberMasked: string;
  clientName: string;
  cin: string;
  fromAgencyName: string;
  toAgencyName: string;
  fromLocation: string; // e.g. "Cabinet A / Tiroir 1 / A3"
  toLocation: string;   // e.g. "Cabinet B / Tiroir 2 / C4"
  movedByUserId: string;
  movedByName: string;
  reason: string;
  movedAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  role: string;
  action: 'LOGIN' | 'LOGOUT' | 'SEARCH' | 'MOVE' | 'CREATE' | 'UPDATE' | 'DELETE' | 'PRINT';
  module: string;
  details: string;
  ipAddress: string;
  agencyName: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
}
