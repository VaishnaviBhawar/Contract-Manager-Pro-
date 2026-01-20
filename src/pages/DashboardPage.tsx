import React, { useState } from 'react';
import { Contract, Blueprint } from '../models';
import './css/DashboardPage.css';

interface Props {
  contracts: Contract[];
  blueprints: Blueprint[];
  setContracts: React.Dispatch<React.SetStateAction<Contract[]>>;
}

const DashboardPage: React.FC<Props> = ({ contracts, blueprints, setContracts }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Created' | 'Completed'>('All');

  const filteredContracts = contracts.filter(c => 
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.blueprintId.toLowerCase().includes(search.toLowerCase()))
    && (statusFilter === 'All' || c.status === statusFilter)
  );

  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>

      <div className="dashboard-controls">
        <input
          type="text"
          placeholder="Search contracts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}>
          <option value="All">All Status</option>
          <option value="Created">Created</option>
          <option value="Completed">Completed</option>
        </select>
        <button onClick={() => alert('Add Contract clicked')} className="add-btn">Add Contract</button>
      </div>

      <table className="contracts-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Blueprint ID</th>
            <th>Status</th>
            <th>Created At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredContracts.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center' }}>No contracts found.</td>
            </tr>
          )}
          {filteredContracts.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.blueprintId}</td>
              <td>{c.status}</td>
              <td>{new Date(c.createdAt).toLocaleString()}</td>
              <td>
                <button className="view-btn">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DashboardPage;
