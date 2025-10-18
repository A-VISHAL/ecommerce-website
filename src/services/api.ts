// src/services/api.ts

import { Deal, PipelineStage } from '../types'; // Ensure correct import path

// --- Example: Fetching deals ---
export const fetchDeals = async (): Promise<Deal[]> => {
  // In a real app, this would be an actual API call
  console.log("Fetching deals...");
  return new Promise((resolve) => {
    setTimeout(() => {
      const dealsData: Deal[] = [
        // Ensure these object literals conform to the 'Deal' interface
        { id: 'd1', name: 'Client A', stageId: 'stage-1', amount: 10000 }, // Use stageId
        { id: 'd2', name: 'Client B', stageId: 'stage-2', amount: 15000 }, // Use stageId
        { id: 'd3', name: 'Client C', stageId: 'stage-1', amount: 5000 },  // Use stageId
      ];
      resolve(dealsData);
    }, 500);
  });
};

// --- Example: Creating a new deal ---
export const createNewDeal = async (dealDetails: {
  name: string;
  stageId: string; // Ensure this matches your Deal interface
  amount: number;
}): Promise<Deal> => {
  console.log("Creating new deal:", dealDetails);
  return new Promise((resolve) => {
    setTimeout(() => {
      const newDeal: Deal = {
        id: `d-${Date.now()}`,
        name: dealDetails.name,
        stageId: dealDetails.stageId, // CORRECTED: Use stageId
        amount: dealDetails.amount,
      };
      resolve(newDeal);
    }, 300);
  });
};

// --- Example: Fetching pipeline stages ---
export const fetchPipelineStages = async (): Promise<PipelineStage[]> => {
  console.log("Fetching pipeline stages...");
  return new Promise((resolve) => {
    setTimeout(() => {
      const stagesData: PipelineStage[] = [
        { id: 'stage-1', name: 'Lead In', order: 1 },
        { id: 'stage-2', name: 'Contact Made', order: 2 },
        { id: 'stage-3', name: 'Proposal Sent', order: 3 },
      ];
      resolve(stagesData);
    }, 400);
  });
};