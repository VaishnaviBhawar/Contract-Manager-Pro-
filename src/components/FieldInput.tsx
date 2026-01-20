import React from 'react';
import { Field } from '../models';

interface Props {
  field: Field;
  onChange: (id: string, value: any) => void;
}

const FieldInput: React.FC<Props> = ({ field, onChange }) => {
  if (field.type === 'text') {
    return <input type="text" value={field.value as string || ''} onChange={e => onChange(field.id, e.target.value)} />;
  }

  if (field.type === 'date') {
    return <input type="date" value={field.value as string || ''} onChange={e => onChange(field.id, e.target.value)} />;
  }

  if (field.type === 'checkbox') {
    return <input type="checkbox" checked={field.value as boolean || false} onChange={e => onChange(field.id, e.target.checked)} />;
  }

  if (field.type === 'signature') {
    return <input type="text" placeholder="Signature" />;
  }

  if (field.type === 'select') {
    return (
      <select onChange={e => onChange(field.id, e.target.value)}>
        <option value="">Select</option>
        <option value="Option 1">Option 1</option>
        <option value="Option 2">Option 2</option>
      </select>
    );
  }

  return null;
};

export default FieldInput;
