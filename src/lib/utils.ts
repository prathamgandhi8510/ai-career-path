/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateMatch(userTraits: Record<string, number>, careerTraits: Record<string, number>): number {
  let score = 0;
  let totalWeight = 0;

  for (const trait in careerTraits) {
    const userVal = userTraits[trait] || 0;
    const careerVal = careerTraits[trait];
    const diff = Math.abs(userVal - careerVal);
    score += (5 - diff); // Max score per trait is 5
    totalWeight += 5;
  }

  return Math.round((score / totalWeight) * 100);
}
