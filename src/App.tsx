import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { ReceiptModal } from './components/modals/ReceiptModal';
import { MoveCardModal } from './components/modals/MoveCardModal';
import { AddCardModal } from './components/modals/AddCardModal';
import { AddClientModal } from './components/modals/AddClientModal';

import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { CardSearch } from './pages/CardSearch';
import { MatrixViewer } from './pages/MatrixViewer';
import { Movements } from './pages/Movements';
import { Clients } from './pages/Clients';
import { Cards } from './pages/Cards';
import { Accounts } from './pages/Accounts';
import { Agencies } from './pages/Agencies';
import { Statistics } from './pages/Statistics';
import { Reports } from './pages/Reports';
import { AuditLogs } from './pages/AuditLogs';
import { UsersManagement } from './pages/UsersManagement';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

const MainApp: React.FC = () => {
  const {
    currentUser, receiptModalCard, setReceiptModalCard, moveModalCard, setMoveModalCard,
    showAddCardModal, setShowAddCardModal, showAddClientModal, setShowAddClientModal
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>('dashboard');

  if (!currentUser) {
    return <Login onLoginSuccess={() => setActiveTab('dashboard')} />;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Dynamic Page Views */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
          {activeTab === 'search' && <CardSearch setActiveTab={setActiveTab} />}
          {activeTab === 'matrix' && <MatrixViewer />}
          {activeTab === 'movements' && <Movements />}
          {activeTab === 'clients' && <Clients setActiveTab={setActiveTab} />}
          {activeTab === 'cards' && <Cards setActiveTab={setActiveTab} />}
          {activeTab === 'accounts' && <Accounts />}
          {activeTab === 'agencies' && <Agencies />}
          {activeTab === 'statistics' && <Statistics />}
          {activeTab === 'reports' && <Reports />}
          {activeTab === 'audit' && <AuditLogs />}
          {activeTab === 'users' && <UsersManagement />}
          {activeTab === 'profile' && <Profile />}
          {activeTab === 'settings' && <Settings />}
        </main>
      </div>

      {/* Global Modals */}
      {receiptModalCard && (
        <ReceiptModal card={receiptModalCard} onClose={() => setReceiptModalCard(null)} />
      )}

      {moveModalCard && (
        <MoveCardModal card={moveModalCard} onClose={() => setMoveModalCard(null)} />
      )}

      {showAddCardModal && (
        <AddCardModal onClose={() => setShowAddCardModal(false)} />
      )}

      {showAddClientModal && (
        <AddClientModal onClose={() => setShowAddClientModal(false)} />
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

export default App;
