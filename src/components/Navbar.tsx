import React from 'react';

interface Props {
  page: 'blueprint' | 'contract' | 'dashboard';
  setPage: (page: 'blueprint' | 'contract' | 'dashboard') => void;
}

const Navbar: React.FC<Props> = ({ page, setPage }) => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
      {['blueprint', 'contract', 'dashboard'].map(p => (
        <button
          key={p}
          onClick={() => setPage(p as any)}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: page === p ? '#0b3d91' : '#1e60c3',
            color: '#fff',
            fontWeight: 'bold',
            transition: '0.3s',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#2e74d0')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = page === p ? '#0b3d91' : '#1e60c3')}
        >
          {p === 'blueprint' ? 'Blueprints' : p === 'contract' ? 'Contracts' : 'Dashboard'}
        </button>
      ))}
    </nav>
  );
};

export default Navbar;
