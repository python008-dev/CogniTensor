// User & Authentication Types
export type UserRole = 'admin' | 'manager' | 'employee';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  department: string;
  joinDate: string;
  status: 'active' | 'inactive';
}

// Skills
export interface Skill {
  id: string;
  name: string;
  category: 'technical' | 'soft' | 'domain';
  description: string;
  proficiency?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface EmployeeSkill extends Skill {
  yearsOfExperience: number;
  endorsements: number;
  rating: number;
}

// Projects
export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'completed' | 'on-hold';
  startDate: string;
  deadline: string;
  requiredTeamSize: number;
  currentTeamSize: number;
  budget: number;
  matchAccuracy: number;
  requiredSkills: Skill[];
  manager: User;
  team: User[];
}

// Match Results
export interface MatchResult {
  employeeId: string;
  employee: User;
  projectId: string;
  matchPercentage: number;
  matchedSkills: EmployeeSkill[];
  missingSkills: Skill[];
  strengths: string[];
  weaknesses: string[];
  recommendation: string;
  matchedAt: string;
}

// Certifications
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl?: string;
  status: 'valid' | 'expiring' | 'expired';
}

// Feedback
export interface Feedback {
  id: string;
  fromUserId: string;
  toUserId: string;
  projectId?: string;
  title: string;
  content: string;
  rating: number;
  skills: string[];
  createdAt: string;
}

// Analytics
export interface AnalyticsMetric {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
}

export interface ChartData {
  name: string;
  value: number;
  percentage?: number;
}

// Notifications
export interface Notification {
  id: string;
  userId: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

// Activity Log
export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  description: string;
  timestamp: string;
  category: 'project' | 'skill' | 'certification' | 'feedback' | 'system';
}

// Search & Filter Types
export interface SearchOptions {
  query: string;
  filters: Record<string, string | string[]>;
  sort: {
    field: string;
    direction: 'asc' | 'desc';
  };
}

// Form Types
export interface CreateProjectFormData {
  name: string;
  description: string;
  requiredTeamSize: number;
  deadline: string;
  budget: number;
  requiredSkills: Skill[];
}

export interface EmployeeFilterOptions {
  departments?: string[];
  skills?: string[];
  status?: 'active' | 'inactive';
  sortBy?: 'name' | 'department' | 'joinDate';
}

// Dashboard Stats
export interface DashboardStats {
  totalEmployees: number;
  activeProjects: number;
  matchAccuracy: number;
  successRate: number;
  pendingMatches: number;
  completedProjects: number;
  totalSkills: number;
  certificationsCurrent: number;
}
