import React, { useState } from 'react';
import BlueprintPage from './pages/BlueprintPage';
import ContractPage from './pages/ContractPage';
import DashboardPage from './pages/DashboardPage';
import { Blueprint, Contract } from './models';
import './App.css';

import blueprintIcon from './assets/blueprint.png';
import contractIcon from './assets/contract.png';
import dashboardIcon from './assets/dashboard.png';

const App: React.FC = () => {
  const [page, setPage] = useState<'blueprint' | 'contract' | 'dashboard'>('blueprint');
  const [blueprints, setBlueprints] = useState<Blueprint[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Contract Manager Pro</h1>
        <nav className="nav-bar">
          <button onClick={() => setPage('blueprint')}>
            <img src={blueprintIcon} alt="Blueprint" className="nav-icon" />
            Blueprints
          </button>
          <button onClick={() => setPage('contract')}>
            <img src={contractIcon} alt="Contract" className="nav-icon" />
            Contracts
          </button>
          <button onClick={() => setPage('dashboard')}>
            <img src={dashboardIcon} alt="Dashboard" className="nav-icon" />
            Dashboard
          </button>
        </nav>
      </header>

      <main>
        {page === 'blueprint' && (
          <BlueprintPage blueprints={blueprints} setBlueprints={setBlueprints} />
        )}
        {page === 'contract' && (
          <ContractPage
            blueprints={blueprints}
            contracts={contracts}
            setContracts={setContracts}
          />
        )}
        {page === 'dashboard' && (
          <DashboardPage
            contracts={contracts}
            blueprints={blueprints}
            setContracts={setContracts}
          />
        )}
      </main>
    </div>
  );
};

export default App;
