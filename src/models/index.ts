// Field types supported in the app
export type FieldType = 'text' | 'date' | 'checkbox' | 'signature';

// Each field in a blueprint or contract
export interface Field {
  id: string;
  label: string;
  type: FieldType;
  value?: string | boolean;
}

// Blueprint: template for creating contracts
export interface Blueprint {
  id: string;
  name: string;
  fields: Field[];
  createdAt: string;
}

// Contract statuses (lifecycle)
export type ContractStatus =
  'Created' | 'Approved' | 'Sent' | 'Signed' | 'Locked' | 'Revoked';

// Contract: created from blueprint, has fields and status
export interface Contract {
  id: string;
  name: string;
  blueprintId: string;
  blueprintName: string;
  fields: Field[];
  status: ContractStatus;
  createdAt: string;
}
