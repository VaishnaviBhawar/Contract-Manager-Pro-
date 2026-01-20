export type FieldType = 'text' | 'date' | 'checkbox' | 'signature' | 'select';

export interface Field {
  id: string;
  label: string;
  type: FieldType;
  value: string | boolean;
  options?: string[];
}

export interface Blueprint {
  id: string;
  name: string;
  fields: Field[];
  createdAt: string;
}

export type ContractStatus = 'Created' | 'Completed';

export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  fields: Field[];
  status: ContractStatus;
  createdAt: string;
}
