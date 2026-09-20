export type TaskStatus =
  | 'NEED_TO_DO'
  | 'IN_PROGRESS'
  | 'DONE';

export type TaskPriority =
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  goalId?: number;
  milestone?: string;
  dueDate?: string;
}

export interface Goal {
  id: number;
  title: string;
  description: string;
  type: 'SHORT_TERM' | 'LONG_TERM';
  status: 'ACTIVE' | 'COMPLETED';
  progress: number;
}

export interface Project {
  id: number;
  title: string;
  status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED';
  progress: number;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  progress: number;
}

export interface Profile {
  fullName: string;
  dateOfBirth?: string;
  email?: string;
  location?: string;
  professionalTitle: string;
  education: string;
  careerGoal: string;
  profileImage?: string;
}

export const tasks: Task[] = [
  {
    id: 1,
    title: 'Study Linux permissions',
    description: 'Practice chmod, chown and file permissions.',
    priority: 'HIGH',
    status: 'NEED_TO_DO',
    goalId: 1,
  },
  {
    id: 2,
    title: 'Complete LifeOS frontend',
    description: 'Build the LifeOS interface.',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    goalId: 2,
  },
  {
    id: 3,
    title: 'Practice networking',
    description: 'Revise TCP/IP and subnetting.',
    priority: 'MEDIUM',
    status: 'DONE',
    goalId: 3,
  },
];

export const goals: Goal[] = [
  {
    id: 1,
    title: 'Learn Linux',
    description: 'Build strong Linux administration skills.',
    type: 'SHORT_TERM',
    status: 'ACTIVE',
    progress: 60,
  },
  {
    id: 2,
    title: 'Complete LifeOS',
    description: 'Build the complete personal operating system.',
    type: 'SHORT_TERM',
    status: 'ACTIVE',
    progress: 70,
  },
  {
    id: 3,
    title: 'Become a Cybersecurity Professional',
    description: 'Build a professional cybersecurity career.',
    type: 'LONG_TERM',
    status: 'ACTIVE',
    progress: 35,
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'LifeOS',
    status: 'IN_PROGRESS',
    progress: 45,
  },
  {
    id: 2,
    title: 'Smart Shopping',
    status: 'IN_PROGRESS',
    progress: 55,
  },
  {
    id: 3,
    title: 'Cyber Arena',
    status: 'PLANNED',
    progress: 10,
  },
];

export const skills: Skill[] = [
  {
    id: 1,
    name: 'Networking',
    category: 'Cybersecurity',
    progress: 82,
  },
  {
    id: 2,
    name: 'Linux',
    category: 'Systems',
    progress: 74,
  },
  {
    id: 3,
    name: 'Web Security',
    category: 'Cybersecurity',
    progress: 51,
  },
  {
    id: 4,
    name: 'Cryptography',
    category: 'Security',
    progress: 43,
  },
  {
    id: 5,
    name: 'SOC Analysis',
    category: 'Cybersecurity',
    progress: 31,
  },
];

export const profile: Profile = {
  fullName: 'LifeOS User',
  dateOfBirth: '',
  email: '',
  location: '',
  professionalTitle: 'Cybersecurity Student',
  education: 'B.Tech Cybersecurity',
  careerGoal: 'Become a Cybersecurity Professional',
  profileImage: undefined,
};