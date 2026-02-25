import type {
  User,
  Skill,
  Project,
  MatchResult,
  Certification,
  Feedback,
  ChartData,
  ActivityLog,
  Notification,
} from '../types';

// Mock Skills Data
export const mockSkills: Skill[] = [
  {
    id: 'skill-1',
    name: 'React',
    category: 'technical',
    description: 'JavaScript library for building user interfaces',
  },
  {
    id: 'skill-2',
    name: 'TypeScript',
    category: 'technical',
    description: 'Superset of JavaScript with static typing',
  },
  {
    id: 'skill-3',
    name: 'Node.js',
    category: 'technical',
    description: 'JavaScript runtime for backend development',
  },
  {
    id: 'skill-4',
    name: 'Python',
    category: 'technical',
    description: 'High-level programming language',
  },
  {
    id: 'skill-5',
    name: 'Data Analysis',
    category: 'domain',
    description: 'Extracting insights from data',
  },
  {
    id: 'skill-6',
    name: 'Leadership',
    category: 'soft',
    description: 'Ability to guide and motivate teams',
  },
  {
    id: 'skill-7',
    name: 'Communication',
    category: 'soft',
    description: 'Effective interpersonal communication',
  },
  {
    id: 'skill-8',
    name: 'Project Management',
    category: 'soft',
    description: 'Planning and executing projects efficiently',
  },
  {
    id: 'skill-9',
    name: 'Machine Learning',
    category: 'technical',
    description: 'AI and ML model development',
  },
  {
    id: 'skill-10',
    name: 'AWS',
    category: 'technical',
    description: 'Amazon Web Services cloud platform',
  },
];

// Mock Users - Employees
export const mockEmployees: User[] = [
  {
    id: 'emp-1',
    email: 'sarah.chen@cognitensor.com',
    name: 'Sarah Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    role: 'employee',
    department: 'Engineering',
    joinDate: '2022-06-15',
    status: 'active',
  },
  {
    id: 'emp-2',
    email: 'michael.rivera@cognitensor.com',
    name: 'Michael Rivera',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    role: 'employee',
    department: 'Data Science',
    joinDate: '2021-03-20',
    status: 'active',
  },
  {
    id: 'emp-3',
    email: 'elena.martinez@cognitensor.com',
    name: 'Elena Martinez',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
    role: 'employee',
    department: 'Engineering',
    joinDate: '2023-01-10',
    status: 'active',
  },
  {
    id: 'emp-4',
    email: 'james.wilson@cognitensor.com',
    name: 'James Wilson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    role: 'employee',
    department: 'Product',
    joinDate: '2020-11-05',
    status: 'active',
  },
  {
    id: 'emp-5',
    email: 'priya.patel@cognitensor.com',
    name: 'Priya Patel',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    role: 'employee',
    department: 'Engineering',
    joinDate: '2022-09-12',
    status: 'active',
  },
  {
    id: 'emp-6',
    email: 'alex.kim@cognitensor.com',
    name: 'Alex Kim',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    role: 'employee',
    department: 'Data Science',
    joinDate: '2021-07-22',
    status: 'active',
  },
  {
    id: 'emp-7',
    email: 'lisa.wang@cognitensor.com',
    name: 'Lisa Wang',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    role: 'employee',
    department: 'Engineering',
    joinDate: '2023-04-18',
    status: 'inactive',
  },
  {
    id: 'emp-8',
    email: 'david.johnson@cognitensor.com',
    name: 'David Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    role: 'employee',
    department: 'Product',
    joinDate: '2022-02-28',
    status: 'active',
  },
];

// Mock Managers
export const mockManagers: User[] = [
  {
    id: 'mgr-1',
    email: 'grace.lee@cognitensor.com',
    name: 'Grace Lee',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Grace',
    role: 'manager',
    department: 'Engineering',
    joinDate: '2020-01-15',
    status: 'active',
  },
  {
    id: 'mgr-2',
    email: 'robert.brown@cognitensor.com',
    name: 'Robert Brown',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert',
    role: 'manager',
    department: 'Data Science',
    joinDate: '2019-06-20',
    status: 'active',
  },
];

// Mock Admin
export const mockAdmin: User = {
  id: 'admin-1',
  email: 'admin@cognitensor.com',
  name: 'Admin User',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
  role: 'admin',
  department: 'Administration',
  joinDate: '2018-01-01',
  status: 'active',
};

// Mock Current User (changes based on role selection)
export const mockCurrentUser = { ...mockAdmin };

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'AI-Powered Recommendation Engine',
    description: 'Build an intelligent recommendation system using machine learning',
    status: 'active',
    startDate: '2024-01-15',
    deadline: '2024-06-30',
    requiredTeamSize: 6,
    currentTeamSize: 4,
    budget: 250000,
    matchAccuracy: 87,
    requiredSkills: [
      mockSkills[3], // Python
      mockSkills[8], // Machine Learning
      mockSkills[9], // AWS
    ],
    manager: mockManagers[1],
    team: [mockEmployees[0], mockEmployees[1], mockEmployees[4], mockEmployees[5]],
  },
  {
    id: 'proj-2',
    name: 'Mobile App Redesign',
    description: 'Complete redesign of mobile application using latest React Native',
    status: 'active',
    startDate: '2024-02-01',
    deadline: '2024-05-15',
    requiredTeamSize: 5,
    currentTeamSize: 3,
    budget: 180000,
    matchAccuracy: 92,
    requiredSkills: [
      mockSkills[0], // React
      mockSkills[1], // TypeScript
      mockSkills[7], // Project Management
    ],
    manager: mockManagers[0],
    team: [mockEmployees[0], mockEmployees[2], mockEmployees[3]],
  },
  {
    id: 'proj-3',
    name: 'Backend API Optimization',
    description: 'Optimize and refactor existing backend APIs for better performance',
    status: 'planning',
    startDate: '2024-03-01',
    deadline: '2024-04-30',
    requiredTeamSize: 4,
    currentTeamSize: 0,
    budget: 120000,
    matchAccuracy: 0,
    requiredSkills: [
      mockSkills[2], // Node.js
      mockSkills[1], // TypeScript
      mockSkills[9], // AWS
    ],
    manager: mockManagers[0],
    team: [],
  },
  {
    id: 'proj-4',
    name: 'Data Pipeline Migration',
    description: 'Migrate data pipelines to cloud infrastructure',
    status: 'completed',
    startDate: '2023-10-01',
    deadline: '2024-01-31',
    requiredTeamSize: 4,
    currentTeamSize: 4,
    budget: 200000,
    matchAccuracy: 95,
    requiredSkills: [mockSkills[3], mockSkills[4], mockSkills[9]],
    manager: mockManagers[1],
    team: [mockEmployees[1], mockEmployees[4], mockEmployees[5], mockEmployees[3]],
  },
];

// Mock Certifications
export const mockCertifications: Certification[] = [
  {
    id: 'cert-1',
    name: 'AWS Solutions Architect Professional',
    issuer: 'Amazon Web Services',
    issueDate: '2023-05-15',
    expiryDate: '2026-05-15',
    credentialUrl: 'https://aws.amazon.com/certification',
    status: 'valid',
  },
  {
    id: 'cert-2',
    name: 'Certified Kubernetes Administrator',
    issuer: 'Cloud Native Computing Foundation',
    issueDate: '2023-10-20',
    expiryDate: '2025-10-20',
    credentialUrl: 'https://cncf.io',
    status: 'valid',
  },
  {
    id: 'cert-3',
    name: 'Google Cloud Professional Data Engineer',
    issuer: 'Google Cloud',
    issueDate: '2022-08-10',
    expiryDate: '2024-08-10',
    credentialUrl: 'https://cloud.google.com/certification',
    status: 'expiring',
  },
];

// Mock Match Results
export const mockMatchResults: MatchResult[] = [
  {
    employeeId: 'emp-1',
    employee: mockEmployees[0],
    projectId: 'proj-1',
    matchPercentage: 92,
    matchedSkills: [
      { ...mockSkills[0], yearsOfExperience: 5, endorsements: 45, rating: 4.8 },
      { ...mockSkills[1], yearsOfExperience: 4, endorsements: 38, rating: 4.7 },
    ],
    missingSkills: [mockSkills[9]],
    strengths: ['Quick learner', 'Strong communicator', 'Team player'],
    weaknesses: ['Limited ML experience'],
    recommendation: 'Excellent match. Consider pairing with ML specialist.',
    matchedAt: '2024-02-15',
  },
  {
    employeeId: 'emp-5',
    employee: mockEmployees[4],
    projectId: 'proj-1',
    matchPercentage: 88,
    matchedSkills: [
      { ...mockSkills[1], yearsOfExperience: 6, endorsements: 52, rating: 4.9 },
      { ...mockSkills[9], yearsOfExperience: 3, endorsements: 28, rating: 4.5 },
    ],
    missingSkills: [mockSkills[3]],
    strengths: ['ML expertise', 'Problem solver', 'Detail-oriented'],
    weaknesses: ['Less frontend experience'],
    recommendation: 'Strong match for backend ML components.',
    matchedAt: '2024-02-15',
  },
];

// Mock Feedback
export const mockFeedback: Feedback[] = [
  {
    id: 'fcb-1',
    fromUserId: 'mgr-1',
    toUserId: 'emp-1',
    projectId: 'proj-2',
    title: 'Excellent Performance',
    content: 'Sarah delivered exceptional work on the mobile redesign. Her attention to detail and ability to communicate with stakeholders were invaluable.',
    rating: 5,
    skills: ['Communication', 'Problem Solving', 'Technical Excellence'],
    createdAt: '2024-02-10',
  },
  {
    id: 'fcb-2',
    fromUserId: 'emp-1',
    toUserId: 'emp-5',
    projectId: 'proj-1',
    title: 'Great Collaboration',
    content: 'Priya is a fantastic team member. She helped me understand complex ML concepts and made me a better developer.',
    rating: 5,
    skills: ['Teamwork', 'Mentoring', 'Technical Knowledge'],
    createdAt: '2024-02-08',
  },
];

// Mock Analytics Data
export const mockSkillDistribution: ChartData[] = [
  { name: 'React', value: 45 },
  { name: 'TypeScript', value: 38 },
  { name: 'Python', value: 32 },
  { name: 'AWS', value: 28 },
  { name: 'Node.js', value: 25 },
  { name: 'ML/AI', value: 18 },
];

export const mockProjectSuccessRate: ChartData[] = [
  { name: 'Q1 2024', value: 85 },
  { name: 'Q2 2024', value: 88 },
  { name: 'Q3 2024', value: 92 },
  { name: 'Q4 2024', value: 78 },
];

export const mockEmployeeDepartmentDistribution: ChartData[] = [
  { name: 'Engineering', value: 45, percentage: 45 },
  { name: 'Data Science', value: 25, percentage: 25 },
  { name: 'Product', value: 20, percentage: 20 },
  { name: 'Other', value: 10, percentage: 10 },
];

// Mock Activity Log
export const mockActivityLogs: ActivityLog[] = [
  {
    id: 'act-1',
    userId: 'mgr-1',
    action: 'Created Project',
    description: 'Created "Mobile App Redesign" project',
    timestamp: '2024-02-15T10:30:00Z',
    category: 'project',
  },
  {
    id: 'act-2',
    userId: 'emp-1',
    action: 'Added Skill',
    description: 'Added certification for "AWS Solutions Architect"',
    timestamp: '2024-02-14T14:20:00Z',
    category: 'certification',
  },
  {
    id: 'act-3',
    userId: 'mgr-1',
    action: 'Matched Employee',
    description: 'Sarah Chen matched to "AI-Powered Recommendation Engine"',
    timestamp: '2024-02-13T09:15:00Z',
    category: 'project',
  },
  {
    id: 'act-4',
    userId: 'emp-5',
    action: 'Feedback Received',
    description: 'Received feedback from Grace Lee',
    timestamp: '2024-02-12T16:45:00Z',
    category: 'feedback',
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'emp-1',
    type: 'success',
    title: 'Project Match',
    message: 'You have been matched to "Mobile App Redesign" project',
    read: false,
    createdAt: '2024-02-15T11:20:00Z',
    actionUrl: '/projects/proj-2',
  },
  {
    id: 'notif-2',
    userId: 'emp-1',
    type: 'info',
    title: 'New Feedback',
    message: 'Grace Lee left you feedback on "Mobile App Redesign"',
    read: false,
    createdAt: '2024-02-14T15:30:00Z',
    actionUrl: '/profile/feedback',
  },
  {
    id: 'notif-3',
    userId: 'emp-1',
    type: 'warning',
    title: 'Certification Expiring',
    message: 'Your "Google Cloud Professional" certification will expire in 30 days',
    read: true,
    createdAt: '2024-02-10T09:00:00Z',
    actionUrl: '/certifications',
  },
];

// Dashboard Stats
export const mockDashboardStats = {
  totalEmployees: mockEmployees.length,
  activeProjects: mockProjects.filter(p => p.status === 'active').length,
  matchAccuracy: 89,
  successRate: 87,
  pendingMatches: 3,
  completedProjects: mockProjects.filter(p => p.status === 'completed').length,
  totalSkills: mockSkills.length,
  certificationsCurrent: 2,
};
