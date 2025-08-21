import { useEffect, useState } from 'react';
import axios from 'axios';

function AggregatedAnalyticsView() {
  const [aggregates, setAggregates] = useState(null);

  useEffect(() => {
    axios.get('/api/analytics/aggregates')
      .then(res => setAggregates(res.data))
      .catch(err => console.error('Error fetching aggregates:', err));
  }, []);

  if (!aggregates) return <p>Loading analytics...</p>;

  return (
    <div>
      <h2>Aggregated Patient Overview</h2>

      <p>Total Patients: {aggregates.totalPatients}</p>

      <h4>Gender Breakdown:</h4>
      <ul>
        {aggregates.genderBreakdown.map(g => (
          <li key={g._id}>{g._id}: {g.count}</li>
        ))}
      </ul>

      <h4>Camp Breakdown:</h4>
      <ul>
        {aggregates.campBreakdown.map(c => (
          <li key={c._id}>{c._id}: {c.count}</li>
        ))}
      </ul>
    </div>
  );
}

export default AggregatedAnalyticsView;
