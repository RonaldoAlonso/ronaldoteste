import type { ContractTemplate, GeneratedContract } from '../types';
import { STORAGE_KEYS } from '../utils/constants';

function getItem<T>(key: string): T[] {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

function setItem<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

// Templates
export function getTemplates(): ContractTemplate[] {
  return getItem<ContractTemplate>(STORAGE_KEYS.TEMPLATES);
}

export function saveTemplate(template: ContractTemplate): void {
  const templates = getTemplates();
  templates.push(template);
  setItem(STORAGE_KEYS.TEMPLATES, templates);
}

export function deleteTemplate(id: string): void {
  const templates = getTemplates().filter((t) => t.id !== id);
  setItem(STORAGE_KEYS.TEMPLATES, templates);
}

// Generated Contracts
export function getContracts(): GeneratedContract[] {
  return getItem<GeneratedContract>(STORAGE_KEYS.CONTRACTS);
}

export function saveContract(contract: GeneratedContract): void {
  const contracts = getContracts();
  contracts.push(contract);
  setItem(STORAGE_KEYS.CONTRACTS, contracts);
}

export function deleteContract(id: string): void {
  const contracts = getContracts().filter((c) => c.id !== id);
  setItem(STORAGE_KEYS.CONTRACTS, contracts);
}
