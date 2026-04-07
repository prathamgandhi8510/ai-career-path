/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'How much do you enjoy solving complex logical puzzles or math problems?',
    category: 'interest',
    type: 'scale',
    options: [
      { label: 'Not at all', value: 1 },
      { label: 'A little', value: 2 },
      { label: 'Neutral', value: 3 },
      { label: 'Very much', value: 4 },
      { label: 'Extremely', value: 5 },
    ],
  },
  {
    id: 'q2',
    text: 'Do you prefer working alone or in a team?',
    category: 'personality',
    type: 'single',
    options: [
      { label: 'Mostly alone', value: 'introvert' },
      { label: 'Balanced', value: 'ambivert' },
      { label: 'Mostly in a team', value: 'extrovert' },
    ],
  },
  {
    id: 'q3',
    text: 'Rate your proficiency in the following technical skills:',
    category: 'skill',
    type: 'multiple',
    options: [
      { label: 'Programming', value: 'coding' },
      { label: 'Visual Design', value: 'design' },
      { label: 'Public Speaking', value: 'speaking' },
      { label: 'Data Analysis', value: 'data' },
    ],
  },
  // Add more questions as needed...
];

export const CAREER_PROFILES = [
  {
    title: 'Software Engineer',
    category: 'Technology',
    traits: { logic: 5, coding: 5, team: 3, design: 2 },
    description: 'Builds and maintains software systems using programming languages.',
    salary: '$110k - $180k',
    growth: 'High',
  },
  {
    title: 'UX Designer',
    category: 'Design',
    traits: { logic: 3, coding: 2, team: 4, design: 5 },
    description: 'Focuses on the user experience and visual design of products.',
    salary: '$85k - $140k',
    growth: 'Medium',
  },
  {
    title: 'Data Scientist',
    category: 'Data',
    traits: { logic: 5, coding: 4, team: 2, design: 2, data: 5 },
    description: 'Analyzes complex data to help organizations make better decisions.',
    salary: '$120k - $200k',
    growth: 'Very High',
  },
  {
    title: 'Product Manager',
    category: 'Management',
    traits: { logic: 4, coding: 2, team: 5, design: 3 },
    description: 'Oversees the development and success of a product from start to finish.',
    salary: '$100k - $160k',
    growth: 'High',
  },
  {
    title: 'Digital Marketer',
    category: 'Marketing',
    traits: { logic: 3, coding: 1, team: 4, design: 3 },
    description: 'Uses online channels to promote products and services.',
    salary: '$60k - $110k',
    growth: 'Medium',
  },
  {
    title: 'Cybersecurity Analyst',
    category: 'Technology',
    traits: { logic: 5, coding: 3, team: 3, design: 1 },
    description: 'Protects an organization’s computer networks and systems.',
    salary: '$95k - $150k',
    growth: 'Very High',
  },
];
