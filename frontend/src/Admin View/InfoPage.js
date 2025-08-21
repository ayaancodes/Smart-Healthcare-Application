import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './InfoPage.css';

const InfoPage = () => {
    const navigate = useNavigate();
    const [recentPatients, setRecentPatients] = useState([]);
    const [selectedCamp, setSelectedCamp] = useState(""); // 🔥 Filter by camp

    // Fetch the latest 10 patients (all or filtered by camp)
    useEffect(() => {
        const fetchPatients = async () => {
            try {
                let url = `${process.env.REACT_APP_API_BASE_URL}/patients`;
                if (selectedCamp) url += `?camp=${selectedCamp}`;

                const response = await fetch(url);
                const data = await response.json();

                if (Array.isArray(data)) {
                    setRecentPatients(data.slice(0, 10).reverse()); // 🔥 Show newest first
                }
            } catch (error) {
                console.error("Error fetching recent patients:", error);
            }
        };

        fetchPatients();
    }, [selectedCamp]); // 🔥 Refetch when camp changes

    // Dummy hospital camp data (predefined)
    const hospitalCamps = [
        { department: "Neurology", location: "Building A, Floor 3" },
        { department: "Cardiology", location: "Building B, Floor 2" },
        { department: "Orthopedics", location: "Building C, Floor 1" },
        { department: "Pediatrics", location: "Building D, Floor 4" },
        { department: "Oncology", location: "Building E, Floor 5" },
        { department: "Radiology", location: "Building F, Floor 2" },
        { department: "Gastroenterology", location: "Building G, Floor 3" }
    ];

    return (
        <div className="info-page-container">
            {/* Left Section - Main Content */}
            <div className="info-section">
                <header className="info-header">
                    <h1>ShaimCare Health-System</h1>
                    <p>Access to patient records and registration. Please select one of the following:</p>
                </header>
                <div className="button-container">
                    <button onClick={() => navigate('/register')} className="info-button">
                        Register
                    </button>
                    <button onClick={() => navigate('/patient-lookup')} className="info-button">
                        Patient Lookup
                    </button>
                </div>
            </div>

            {/* Right Section - Recently Registered Patients */}
            <div className="patients-section">
                <h2>Recently Registered Patients</h2>

                {/* 🔥 Camp Filter Dropdown */}
                <select value={selectedCamp} onChange={(e) => setSelectedCamp(e.target.value)} className="camp-filter">
                    <option value="">All Camps</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Radiology">Radiology</option>
                    <option value="Gastroenterology">Gastroenterology</option>
                </select>

                <ul className="patients-list">
                    {recentPatients.length > 0 ? (
                        recentPatients.map((patient, index) => (
                            <li key={index} className="patient-item">
                                {patient.name} <br />
                                <span className="camp-name">Camp: {patient.camp}</span>
                            </li>
                        ))
                    ) : (
                        <p>No recent patients</p>
                    )}
                </ul>
            </div>

            {/* New Section - Hospital Camps & Locations */}
            <div className="camps-section">
                <h2>Hospital Camps & Locations</h2>
                <ul className="camps-list">
                    {hospitalCamps.map((camp, index) => (
                        <li key={index} className="camp-item">
                            <strong>{camp.department}</strong> <br />
                            <span>{camp.location}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default InfoPage;
