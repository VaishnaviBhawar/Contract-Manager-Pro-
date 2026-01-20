import React, { useState } from 'react';
import { Blueprint, Contract, Field } from '../models';
import './css/ContractPage.css';

interface Props {
  blueprints: Blueprint[];
  contracts: Contract[];
  setContracts: React.Dispatch<React.SetStateAction<Contract[]>>;
}

const ContractPage: React.FC<Props> = ({ blueprints, contracts, setContracts }) => {
  const [contractName, setContractName] = useState('');
  const [selectedBlueprintId, setSelectedBlueprintId] = useState('');

  const saveContract = () => {
    if (!contractName || !selectedBlueprintId) return alert('Enter contract name and select blueprint');
    const blueprint = blueprints.find(b => b.id === selectedBlueprintId);
    if (!blueprint) return;
    const newContract: Contract = {
      id: Date.now().toString(),
      name: contractName,
      blueprintId: blueprint.id,
      fields: blueprint.fields,
      status: 'Created',
      createdAt: new Date().toISOString(),
    };
    setContracts([...contracts, newContract]);
    setContractName('');
    setSelectedBlueprintId('');
  };

  return (
    <div className="contract-container">
      <h2>Create Contract</h2>
      <input
        type="text"
        placeholder="Contract Name"
        value={contractName}
        onChange={(e) => setContractName(e.target.value)}
        className="input-name"
      />
      <select
        value={selectedBlueprintId}
        onChange={(e) => setSelectedBlueprintId(e.target.value)}
        className="select-blueprint"
      >
        <option value="">Select Blueprint</option>
        {blueprints.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
      <button onClick={saveContract} className="save-btn">Save Contract</button>

      <h3>Contracts</h3>
      {contracts.length === 0 && <p>No contracts found.</p>}
      {contracts.map(c => (
        <div key={c.id} className="contract-card">
          <span>{c.name}</span>
        </div>
      ))}
    </div>
  );
};

export default ContractPage;
