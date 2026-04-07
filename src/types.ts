/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  id: string;
  text: string;
  category: 'interest' | 'skill' | 'personality' | 'strength' | 'weakness';
  options: { label: string; value: number | string }[];
  type: 'single' | 'multiple' | 'scale';
}

export interface AssessmentResult {
  userId: string;
  timestamp: number;
  responses: Record<string, any>;
  analysis: {
    traits: Record<string, number>;
    topCareers: CareerRecommendation[];
  };
}

export interface CareerRecommendation {
  title: string;
  matchPercentage: number;
  description: string;
  requiredSkills: string[];
  roadmap: string[];
  resources: Resource[];
}

export interface Resource {
  title: string;
  type: 'course' | 'video' | 'article';
  url: string;
  provider: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  points: number;
  badges: string[];
  completedAssessments: number;
}
