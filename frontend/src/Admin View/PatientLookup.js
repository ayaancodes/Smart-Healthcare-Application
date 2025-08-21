import React, { useState } from 'react';
import './PatientLookup.css';

const villagers = [
  {
    name: "John Doe",
    dateOfBirth: "1985-04-12",
    gender: "Male",
    email: "john.doe@example.com",
    phone: "+1234567890",
    address: "123 Main Street, Village A",
    village_id: "V001"
  },
  {
    name: "Jane Smith",
    dateOfBirth: "1992-08-25",
    gender: "Female",
    email: "jane.smith@example.com",
    phone: "+9876543210",
    address: "456 Elm Street, Village B",
    village_id: "V002"
  },
  {
    name: "Alice Johnson",
    dateOfBirth: "1978-11-03",
    gender: "Female",
    email: "alice.johnson@example.com",
    phone: "+1122334455",
    address: "789 Oak Avenue, Village C",
    village_id: "V003"
  },
  {
    name: "Robert Brown",
    dateOfBirth: "2000-02-14",
    gender: "Male",
    email: "robert.brown@example.com",
    phone: "+5566778899",
    address: "321 Pine Road, Village D",
    village_id: "V004"
  }
];

function PatientLookup() {
    const [name, setName] = useState('');
    const [patient, setPatient] = useState(null);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Find the patient in the villagers array
        const foundPatient = villagers.find(v => v.name.toLowerCase() === name.toLowerCase());

        if (foundPatient) {
            setPatient(foundPatient);
            setError('');
        } else {
            setPatient(null);
            setError('Patient not found');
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
                <button type="submit">
                    Search
                </button>
            </form>
            {error && <p className="error-message">{error}</p>}

            {patient && (
                <div className="patient-info">
                    <h3>Patient Information</h3>
                    <p><strong>Name:</strong> {patient.name}</p>
                    <p><strong>Date of Birth:</strong> {patient.dateOfBirth}</p>
                    <p><strong>Gender:</strong> {patient.gender}</p>
                    <p><strong>Email:</strong> {patient.email}</p>
                    <p><strong>Phone:</strong> {patient.phone}</p>
                    <p><strong>Address:</strong> {patient.address}</p>
                    <p><strong>Village ID:</strong> {patient.village_id}</p>
                </div>
            )}
        </div>
    );
}

export default PatientLookup;
