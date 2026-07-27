import { apiClient } from './client';
import type { CreateOrganizationInput, Organization } from '../types/organization';

export async function listOrganizations() {
  const { data } = await apiClient.get<Organization[]>('/organizations');
  return data;
}

export async function createOrganization(payload: CreateOrganizationInput) {
  const { data } = await apiClient.post<Organization>('/organizations', payload);
  return data;
}