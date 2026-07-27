export interface AgentStep {
  agent: string;
  action: string;
  status: string;
}

export interface PlanResponse {
  goal: string;
  orchestrator_plan: string;
  steps: AgentStep[];
  human_approval_required: boolean;
  estimated_time: string;
  final_result: string | null;
}

export interface PlanRequest {
  goal: string;
}