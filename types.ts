import { LucideIcon } from 'lucide-react';

export interface Field {
  name: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'textarea' | 'currency';
  options?: string[]; // For select inputs
  placeholder?: string;
  required?: boolean;
}

export interface SubMenuItem {
  id: string;
  label: string;
  type: 'form' | 'list';
  storageKey: string; // Links a form to a list (e.g., 'documents')
  fields: Field[];
}

export interface ModuleType {
  id: string;
  label: string;
  iconName: string; 
  description: string;
  forms: SubMenuItem[]; // Entry forms
  lists: SubMenuItem[]; // Report/List forms
}

export interface RecordData {
  id: string;
  [key: string]: any;
  createdAt: string;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface Tab {
  uid: string; // Unique ID for the tab instance
  moduleId: string;
  subItemId: string; // 'dashboard' or specific form id
  title: string;
}
