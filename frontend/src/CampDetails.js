import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './CampDetails.css';

const symptomOptions = [
    'visionLoss',
    'redness',
    'watering',
    'itching',
    'systemicHTN',
    'systemicDM',
    'contactLenses',
    'eyeSurgery'
];


const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#a4de6c', '#d0ed57'];

const CampDetails = () => {
    const navigate = useNavigate();
    const [selectedVillages, setSelectedVillages] = useState([]);
    const [selectedSymptoms, setSelectedSymptoms] = useState([]);
    const [symptomData, setSymptomData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [villageOptions, setVillageOptions] = useState([]); 
    const [villagesLoading, setVillagesLoading] = useState(true);
    const [villagesError, setVillagesError] = useState(null);

    useEffect(() => {
        const fetchVillages = async () => {
            try {
                const response = await fetch(
                    `${process.env.REACT_APP_API_BASE_URL}/api/village/villages`
                );
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const data = await response.json();
                setVillageOptions(data); // Directly use the array of strings
            } catch (error) {
                console.error('Failed to fetch villages:', error);
                setVillagesError(error.message);
            } finally {
                setVillagesLoading(false);
            }
        };

        fetchVillages();
    }, []);


    const handleVillageChange = (e) => {
        const village = e.target.value;
        const isChecked = e.target.checked;

      
        if (isChecked && selectedVillages.length >= 6) {
            alert('Maximum of 6 villages can be selected');
            return;
        }

        setSelectedVillages(prev => {
            if (isChecked) {
                return [...prev, village];
            } else {
                return prev.filter(v => v !== village);
            }
        });
    };

    const handleSymptomChange = async (e) => {
        const symptom = e.target.value;
        const isChecked = e.target.checked;

        let updatedSymptoms = [...selectedSymptoms];
        if (isChecked) {
            updatedSymptoms.push(symptom);
        } else {
            updatedSymptoms = updatedSymptoms.filter(item => item !== symptom);
        }
        setSelectedSymptoms(updatedSymptoms);

        if (selectedVillages.length > 0 && updatedSymptoms.length > 0) {
            setLoading(true);
            try {
                // Fetch data for all selected villages and symptoms
                const villageData = await Promise.all(
                    selectedVillages.map(async (village) => {
                        const symptomCounts = await Promise.all(
                            updatedSymptoms.map(async (symptom) => {
                                const response = await fetch(
                                    `${process.env.REACT_APP_API_BASE_URL}/api/village/village/symptom?villageId=${village}&symptom=${symptom}`
                                );
                                if (!response.ok) throw new Error('API error');
                                const data = await response.json();
                                return { 
                                    symptom: data.symptom, 
                                    count: data.count,
                                    village: `Village ${village}`
                                };
                            })
                        );
                        return symptomCounts;
                    })
                );
                
                // Flatten the array and group by symptom
                const groupedData = villageData.flat().reduce((acc, curr) => {
                    const existing = acc.find(item => item.symptom === curr.symptom);
                    if (existing) {
                        existing[curr.village] = curr.count;
                    } else {
                        acc.push({
                            symptom: curr.symptom,
                            [curr.village]: curr.count
                        });
                    }
                    return acc;
                }, []);

                setSymptomData(groupedData);
            } catch (error) {
                console.error('Fetch error:', error);
                alert('Error fetching data');
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="camp-details-container">
            {/* Loading and error states for villages */}
            {villagesLoading && <p>Loading villages...</p>}
            {villagesError && <p className="error">Error loading villages: {villagesError}</p>}

            {!villagesLoading && !villagesError && (
                <div className="village-selection">
                    <h2>Select Villages:</h2>
                    <div className="village-checkboxes">
                        {villageOptions.map((villageId) => (
                            <div key={villageId} className="checkbox-item">
                                <label>
                                    <input
                                        type="checkbox"
                                        value={villageId}
                                        checked={selectedVillages.includes(villageId)}
                                        onChange={handleVillageChange}
                                    />
                                    Village {villageId}
                            </label>
                        </div>
                    ))}
                </div>
            </div>
            )}

            {selectedVillages.length > 0 && (
                <div className="symptom-selection">
                    <h2>Select Symptoms:</h2>
                    <div className="symptom-checkboxes">
                        {symptomOptions.map((symptom) => (
                            <div key={symptom} className="checkbox-item">
                                <label>
                                    <input
                                        type="checkbox"
                                        value={symptom}
                                        checked={selectedSymptoms.includes(symptom)}
                                        onChange={handleSymptomChange}
                                    />
                                    {symptom}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {loading && <p>Loading symptom data...</p>}

            {symptomData.length > 0 && (
                <div className="chart-container">
                    <ResponsiveContainer width="95%" height={400}>
                        <BarChart data={symptomData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="symptom" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            {selectedVillages.map((village, index) => (
                                <Bar 
                                    key={village}
                                    dataKey={`Village ${village}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
};

export default CampDetails;