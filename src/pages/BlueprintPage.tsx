import React, { useState } from 'react';
import { Blueprint, Field, FieldType } from '../models';
import './css/BlueprintPage.css';

interface Props {
  blueprints: Blueprint[];
  setBlueprints: React.Dispatch<React.SetStateAction<Blueprint[]>>;
}

const BlueprintPage: React.FC<Props> = ({ blueprints, setBlueprints }) => {
  const [blueprintName, setBlueprintName] = useState('');
  const [fields, setFields] = useState<Field[]>([]);
  const [fieldLabel, setFieldLabel] = useState('');
  const [fieldType, setFieldType] = useState<FieldType>('text');

  const addField = () => {
    if (!fieldLabel) return;
    setFields([
      ...fields,
      { id: Date.now().toString(), label: fieldLabel, type: fieldType, value: fieldType === 'checkbox' ? false : '' },
    ]);
    setFieldLabel('');
  };

  const saveBlueprint = () => {
    if (!blueprintName || fields.length === 0) return alert('Enter name and add fields');
    const newBlueprint: Blueprint = {
      id: Date.now().toString(),
      name: blueprintName,
      fields,
      createdAt: new Date().toISOString(),
    };
    setBlueprints([...blueprints, newBlueprint]);
    setBlueprintName('');
    setFields([]);
  };

  return (
    <div className="blueprint-container">
      <h2>Create Blueprint</h2>
      <input
        type="text"
        placeholder="Blueprint Name"
        value={blueprintName}
        onChange={(e) => setBlueprintName(e.target.value)}
        className="input-name"
      />

      <div className="field-section">
        <select value={fieldType} onChange={(e) => setFieldType(e.target.value as FieldType)} className="field-type">
          <option value="text">Text</option>
          <option value="date">Date</option>
          <option value="checkbox">Checkbox</option>
          <option value="signature">Signature</option>
          <option value="select">Select</option>
        </select>
        <input
          type="text"
          placeholder="Field Label"
          value={fieldLabel}
          onChange={(e) => setFieldLabel(e.target.value)}
          className="field-label"
        />
        <button onClick={addField} className="add-btn">Add Field</button>
      </div>

      <div className="fields-list">
        {fields.map((f) => (
          <div key={f.id} className="field-card">
            {f.type === 'checkbox' ? (
              <input type="checkbox" disabled /> 
            ) : f.type === 'select' ? (
              <select disabled>
                <option>{f.label} Option 1</option>
                <option>{f.label} Option 2</option>
              </select>
            ) : (
              <input type={f.type} placeholder={f.label} disabled />
            )}
            <span>{f.label} ({f.type})</span>
          </div>
        ))}
      </div>

      <button onClick={saveBlueprint} className="save-btn">Save Blueprint</button>

      <h3>Your Blueprints</h3>
      <div className="blueprints-list">
        {blueprints.map((b) => (
          <div key={b.id} className="blueprint-card">
            <h4>{b.name}</h4>
            <span>Fields: {b.fields.length}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlueprintPage;
