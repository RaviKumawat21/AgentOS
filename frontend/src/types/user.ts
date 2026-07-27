export interface User {
  id: string;
  organization_id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface CreateUserInput {
  organization_id: string;
  name: string;
  email: string;
}