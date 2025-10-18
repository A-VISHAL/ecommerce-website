// src/types.ts

export type View =
  | 'Dashboard'
  | 'Leads'
  | 'Pipeline'
  | 'Ranks'
  | 'Activities'
  | 'Support'
  | 'Settings'
  | 'Devices';

// --- UPDATED Deal interface ---
export interface Deal {
  id: string;
  name: string;
  stageId: string;
  amount: number;
  clientName?: string; // ADDED THIS LINE: clientName is optional
  // ... other properties of a Deal
}

// PipelineStage interface (no changes needed here from previous version)
export interface PipelineStage {
  id: string;
  name: string;
  order: number;
  // ... other properties of a PipelineStage
}