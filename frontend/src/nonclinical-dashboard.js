import { useEffect, useState } from 'react';
import { getAuth } from 'firebase/auth';
import axios from 'axios';

function NonClinicalDashboard() {
  const [aggregates, setAggregates] = useState(null);
  const [questionnaire, setQuestionnaire] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (user) {
      const email = user.email;

      // Fetch aggregates
      axios.get('/api/analytics/aggregates')
        .then(res => setAggregates(res.data))
        .catch(err => console.error('Error fetching aggregates:', err));

      // Fetch own health data
      axios.get(`/api/patients/me?email=${email}`)
        .then(res => setQuestionnaire(res.data))
        .catch(err => console.error('Error fetching personal data:', err));
    }
  }, []);

  if (!aggregates || !questionnaire) return <p>Loading...</p>;

  return (
    <div>
      <h2>Non-Clinical User Dashboard</h2>

      <h3>Aggregated Stats:</h3>
      <p>Total Patients: {aggregates.totalPatients}</p>
      <h4>Gender Breakdown:</h4>
      <ul>{aggregates.genderBreakdown.map(g => <li key={g._id}>{g._id}: {g.count}</li>)}</ul>
      <h4>Camp Breakdown:</h4>
      <ul>{aggregates.campBreakdown.map(c => <li key={c._id}>{c._id}: {c.count}</li>)}</ul>

      <h3>Your Submitted Health Questionnaire:</h3>
      <pre>{JSON.stringify(questionnaire, null, 2)}</pre>
    </div>
  );
}

export default NonClinicalDashboard;
