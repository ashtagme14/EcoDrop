export type Grade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface UserProfile {
  uid: string;
  displayName: string;
  grade: Grade;
  points: number;
  completedModules: string[];
  completedQuizzes: string[];
  impactScore: number;
}

export interface ModuleStep {
  title: string;
  content: string;
  imageUrl?: string;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  category: string;
  gradeRange: [number, number];
  steps: ModuleStep[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  points: number;
}

export interface Quiz {
  moduleId: string;
  questions: Question[];
  rewardPoints: number;
}

export interface Collector {
  id: string;
  name: string;
  contact: string;
  wasteTypes: string[];
  lat: number;
  lng: number;
  isAvailable: boolean;
}

export interface Reward {
  id: string;
  title: string;
  points: number;
  description: string;
  icon: string;
}

export enum NetworkQuality {
  GOOD = 'good',
  BAD = 'bad',
  OFFLINE = 'offline'
}

export interface AppState {
  isLowBattery: boolean;
  networkQuality: NetworkQuality;
  isOffline: boolean;
}
