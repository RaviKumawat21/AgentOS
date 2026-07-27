import { apiClient } from './client';
import type { CreateUserInput, User } from '../types/user';

export async function listUsers() {
  const { data } = await apiClient.get<User[]>('/users');
  return data;
}

export async function createUser(payload: CreateUserInput) {
  const { data } = await apiClient.post<User>('/users', payload);
  return data;
}