import React from 'react';
import { Contract } from '../models';

interface Props {
  contract: Contract;
  blueprintName: string;
  onComplete: (id: string) => void;
}

const ContractRow: React.FC<Props> = ({ contract, blueprintName, onComplete }) => {
  return (
    <tr>
      <td>{contract.name}</td>
      <td>{blueprintName}</td>
      <td>{contract.status}</td>
      <td>{new Date(contract.createdAt).toLocaleString()}</td>
      <td>
        {contract.status === 'Created' && (
          <button onClick={() => onComplete(contract.id)}>Complete</button>
        )}
      </td>
    </tr>
  );
};

export default ContractRow;
