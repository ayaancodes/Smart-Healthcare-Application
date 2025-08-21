import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
//import './InfoPage.css'; 

const InfoPage = () => {
    const navigate = useNavigate(); // Hook to navigate programmatically
    const [recentPatients, setRecentPatients] = useState([]); // State to store recently registered patients
    const [selectedCamp, setSelectedCamp] = useState(""); // State for filtering patients by selected camp

    // Fetch the latest patients from /camps?camp=...
    useEffect(() => {
        const fetchPatients = async () => {
            try {
                let url = `${process.env.REACT_APP_API_BASE_URL}/camps`; // Base API endpoint
                if (selectedCamp) {
                    url += `?camp=${selectedCamp}`; // Append selected camp filter if applicable
                }

                const response = await fetch(url);
                const data = await response.json();

                if (Array.isArray(data)) {
                    // Show newest first by reversing the array
                    setRecentPatients(data.slice(0, 10).reverse());
                }
            } catch (error) {
                console.error("Error fetching recent patients:", error); // Log errors if fetching fails
            }
        };

        fetchPatients(); // Fetch patients when component mounts or selectedCamp changes
    }, [selectedCamp]);

    // Dummy hospital camp data (predefined list of hospital departments and locations)
    const hospitalCamps = [
        { department: "Neurology", location: "Building A, Floor 3" },
        { department: "Cardiology", location: "Building B, Floor 2" },
        { department: "Orthopedics", location: "Building C, Floor 1" },
        { department: "Pediatrics", location: "Building D, Floor 4" },
        { department: "Oncology", location: "Building E, Floor 5" },
        { department: "Radiology", location: "Building F, Floor 2" },
        { department: "Gastroenterology", location: "Building G, Floor 3" }
    ];

    // Handle clicking on a hospital camp item to navigate to /campdetails/:campName
    const handleCampClick = (campDepartment) => {
        navigate(`/campdetails/${campDepartment}`);
    };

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
                        Register {/* Button to navigate to patient registration page */}
                    </button>
                    <button onClick={() => navigate('/patient-lookup')} className="info-button">
                        Patient Lookup {/* Button to navigate to patient lookup page */}
                    </button>
                </div>
            </div>

            {/* Right Section - Recently Registered Patients */}
            <div className="patients-section">
                <h2>Recently Registered Patients</h2>

                {/* Dropdown to filter patients by camp */}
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

                <ul className="patients-list"> {/* List of recently registered patients */}
                    {recentPatients.length > 0 ? (
                        recentPatients.map((patient, index) => (
                            <li key={index} className="patient-item">
                                {patient.name} <br />
                                <span className="camp-name">Camp: {patient.camp}</span>
                            </li>
                        ))
                    ) : (
                        <p>No recent patients</p> // Display message if no recent patients found
                    )}
                </ul>
            </div>

            {/* Hospital Camps & Locations */}
            <div className="camps-section">
                <h2>Hospital Camps & Locations</h2>
                <ul className="camps-list"> {/* List of hospital departments and their locations */}
                    {hospitalCamps.map((camp, index) => (
                        <li
                            key={index}
                            className="camp-item"
                            onClick={() => handleCampClick(camp.department)} // Navigate on click
                            style={{ cursor: 'pointer' }}
                        >
                            <strong>{camp.department}</strong> <br />
                            <span>{camp.location}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default InfoPage; // Export component for use in other parts of the application