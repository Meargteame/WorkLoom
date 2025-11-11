export interface User {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  role: 'client' | 'freelancer';
  phone?: string;
  bio?: string;
  profile_picture?: string;
  is_verified: boolean;
  date_joined: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  client: User;
  freelancers: User[];
  status: 'draft' | 'open' | 'in_progress' | 'on_hold' | 'completed' | 'cancelled';
  budget?: number;
  deadline?: string;
  created_at: string;
  updated_at: string;
  is_owner: boolean;
  can_edit: boolean;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  project: number;
  project_title: string;
  created_by: User;
  assigned_to: User[];
  status: 'todo' | 'in_progress' | 'in_review' | 'done' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  due_date?: string;
  completed_at?: string;
  created_at: string;
  updated_at: string;
  is_assigned_to_me: boolean;
  can_edit: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  username: string;
  password: string;
  password2: string;
  role: 'client' | 'freelancer';
  first_name: string;
  last_name: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}
