/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CatState {
  happiness: number;   // 0 - 100 (행복도)
  fullness: number;    // 0 - 100 (포만감)
  hydration: number;   // 0 - 100 (음수량)
  cleanliness: number; // 0 - 100 (청결도)
  energy: number;      // 0 - 100 (체력)
  trust: number;       // 0 - 100 (신뢰도)
}

export interface CatAction {
  id: string;
  label: string;
  icon: string;
  description: string;
  successMessage: string;
  effectText: string;
  statChanges: {
    happiness?: number;
    fullness?: number;
    hydration?: number;
    cleanliness?: number;
    energy?: number;
    trust?: number;
  };
}

export interface EvidenceItem {
  id: string;
  title: string;
  description: string;
  meaning: string;
  icon: string;
}

export interface HealthGuideItem {
  id: string;
  category: "diet" | "environment" | "medical" | "mental";
  title: string;
  subtitle: string;
  description: string;
  actionTip: string;
}

