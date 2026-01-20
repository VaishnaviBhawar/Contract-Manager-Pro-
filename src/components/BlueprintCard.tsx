import React from 'react';
import { Blueprint } from '../models';

interface Props {
  blueprint: Blueprint;
}

const BlueprintCard: React.FC<Props> = ({ blueprint }) => {
  return (
    <div style={{ width: '200px', padding: '15px', borderRadius: '12px', background: 'linear-gradient(145deg, #ff8a65, #ff7043)', color: '#fff', boxShadow: '0 8px 16px rgba(0,0,0,0.2)', transition: '0.3s', cursor: 'pointer', textAlign: 'center' }}>
      <h4>{blueprint.name}</h4>
      <p>{blueprint.fields.length} fields</p>
      <p>{new Date(blueprint.createdAt).toLocaleDateString()}</p>
    </div>
  );
};

export default BlueprintCard;
