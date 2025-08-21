import React, { useState } from 'react';
import './PatientLookup.css';

function PatientLookup() {
    const [name, setName] = useState('');
    const [patient, setPatient] = useState(null);
    const [error, setError] = useState('');

    // When user hits "Search"
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/patients/search?name=${name}`);
            
            // If the server responded with a 4xx/5xx, handle error
            if (!response.ok) {
                const data = await response.json();
                // If 404 or error from server
                throw new Error(data.error || 'Failed to fetch');
            }

            // Otherwise, parse the found patient
            const foundPatient = await response.json();
            setPatient(foundPatient);
            setError('');
        } catch (err) {
            console.error('Error fetching patient:', err.message);
            setPatient(null);
            setError(err.message || 'Patient not found');
        }
    };

    return (
        <div className="lookup-container">
            <h2>Patient Lookup</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Patient Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <button type="submit">Search</button>
            </form>

            {error && <p className="error-message">{error}</p>}

            {patient && (
                <div className="patient-info">
                    <h3>Patient Information</h3>
                    <p><strong>Name:</strong> {patient.name}</p>
                    <p><strong>Date of Birth:</strong> {patient.dob}</p>
                    <p><strong>Gender:</strong> {patient.gender}</p>
                    <p><strong>Email:</strong> {patient.email}</p>
                    <p><strong>Phone:</strong> {patient.phone}</p>
                    <p><strong>Address:</strong> {patient.address}</p>
                    <p><strong>Village ID:</strong> {patient.villageId}</p>
                </div>
            )}
        </div>
    );
}

export default PatientLookup;

