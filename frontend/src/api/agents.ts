import { apiClient } from './client';
import type { PlanRequest, PlanResponse } from '../types/planner';

export async function generatePlan(payload: PlanRequest) {
  const { data } = await apiClient.post<PlanResponse>('/agents/plan', payload);
  return data;
}