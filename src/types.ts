export enum SkillLevel {
  BEGINNER = "Beginner",
  INTERMEDIATE = "Intermediate",
  ADVANCED = "Advanced"
}

export interface PracticeBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
  requirement: string;
}

export interface SkillNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: "success" | "info" | "reward" | "streak";
}

export interface UserProfile {
  fullName: string;
  email: string;
  targetRole: string;
  currentSkills: string;
  interests: string;
  skillLevel: SkillLevel;
  currentTrackId: string;
  completedNodes: string[]; // List of completed node IDs
  inProgressNodes: string[]; // List of in-progress node IDs
  streakCount?: number;
  lastPracticeDate?: string;
  xpPoints?: number;
  badges?: PracticeBadge[];
  notifications?: SkillNotification[];
  avatarUrl?: string; // Customizable avatar selection
  studyGoalHours?: number; // Customizable study goals
  themeColor?: "blue" | "emerald" | "purple" | "amber"; // Customizable theme accent
}

export interface RoadmapNode {
  id: string;
  label: string;
  description: string;
  category: "Fundamentals" | "Advanced" | "Specialization" | "Deployment" | "Practice";
  estimatedTime: string;
  progressStatus?: "todo" | "doing" | "done";
  notes?: string;   // Reference notes compiled for beginners
  faqs?: { q: string; a: string }[]; // FAQs for this note
  resources?: { name: string; type: "video" | "doc" | "project"; url: string }[];
}

export interface RoadmapEdge {
  from: string;
  to: string;
}

export interface RoadmapTrack {
  id: string;
  name: string;
  description: string;
  icon: string;
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
}

export interface Message {
  id: string;
  sender: "user" | "tutor";
  text: string;
  timestamp: string;
}

export interface CareerTwinProfile {
  twinName: string;
  compatibilityPercentage: number;
  twinProfile: string;
  superpowers: string[];
  missingPillars: { skill: string; gapDescription: string }[];
  alignmentRoadmap: { title: string; projects: string[] }[];
}

export interface SkillGapAnalysis {
  roleDemandSummary: string;
  gapAnalysis: { category: string; importance: string; userLevel: string; gapAction: string }[];
  timelineWeeks: number;
  weeklyPlan: { week: string; focus: string; recommendedResource: string }[];
  chartData: { name: string; Current: number; Required: number }[];
}
