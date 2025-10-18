// src/components/pipeline/PipelineView.tsx

import React, { useEffect, useState } from 'react';
import { Deal, PipelineStage } from '../../types'; // Ensure correct import path
// import PipelineColumn from './PipelineColumn'; // Assuming you have this component

interface PipelineViewProps {
  // ... any props for PipelineView
}

const PipelineView: React.FC<PipelineViewProps> = () => {
  const [stages, setStages] = useState<PipelineStage[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // This is where you would typically fetch your data
    const fetchData = async () => {
      try {
        setLoading(true);
        // --- IMPORTANT: You need actual data arrays ---
        // Replace these with actual API calls or data fetching logic
        const fetchedStages: PipelineStage[] = [
          { id: 'stage-1', name: 'Lead In', order: 1 },
          { id: 'stage-2', name: 'Contact Made', order: 2 },
          { id: 'stage-3', name: 'Proposal Sent', order: 3 },
          { id: 'stage-4', name: 'Negotiation', order: 4 },
          { id: 'stage-5', name: 'Closed Won', order: 5 },
          { id: 'stage-6', name: 'Closed Lost', order: 6 },
        ];
        const fetchedDeals: Deal[] = [
          { id: 'deal-1', name: 'Alpha Project', stageId: 'stage-1', amount: 5000 },
          { id: 'deal-2', name: 'Beta Corp', stageId: 'stage-2', amount: 12000 },
          { id: 'deal-3', name: 'Gamma Co.', stageId: 'stage-1', amount: 7500 },
        ];

        setStages(fetchedStages.sort((a, b) => a.order - b.order));
        setDeals(fetchedDeals);
      } catch (err) {
        setError("Failed to fetch pipeline data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading pipeline...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div className="pipeline-view-container">
      <h2>Sales Pipeline</h2>
      <div className="pipeline-stages-grid">
        {/* CORRECTED: Iterate over the 'stages' array, not the 'PipelineStage' type */}
        {stages.map((stage) => (
          // Assuming PipelineColumn takes a stage and filtered deals
          // Adjust props and component usage as per your actual PipelineColumn
          <div className="pipeline-column" key={stage.id}>
            <h3>{stage.name}</h3>
            {/* Filter deals for this specific stage */}
            {deals
              .filter(deal => deal.stageId === stage.id)
              .map(deal => (
                <div key={deal.id} className="deal-card">
                  <h4>{deal.name}</h4>
                  <p>Amount: ${deal.amount}</p>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PipelineView;