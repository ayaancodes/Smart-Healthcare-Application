import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './Register.css';

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        dob: '',
        gender: '',
        email: '',
        phone: '',
        address: '',
        villageId: '',
        camp: '',
        visionLoss: { present: false, eye: '', onset: '', pain: false, duration: '' },
        redness: { present: false, eye: '', onset: '', pain: false, duration: '' },
        watering: { present: false, eye: '', onset: '', pain: false, duration: '', dischargeType: '' },
        itching: { present: false, eye: '', duration: '' },
        pain: { present: false, eye: '', onset: '', duration: '' },
        systemicHistory: { htn: false, dm: false, heartDisease: false },
        allergies: { drops: false, tablets: false, seasonal: false },
        contactLenses: { use: false, years: '', frequency: '' },
        eyeSurgery: { cataractOrInjury: false, retinalLaser: false }
    });

    const [step, setStep] = useState(1);

    const handleChange = (e) => {
        const { name, type, checked, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const nextStep = () => setStep((prev) => prev + 1);
    const prevStep = () => setStep((prev) => prev - 1);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/patients`, { 
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Failed to register patient');
            }

            alert('Registration Successful!');
            setFormData({ 
                name: '', dob: '', gender: '', email: '', phone: '', address: '', villageId: '',
                visionLoss: false, redness: false, watering: false, itching: false,
                systemicHTN: false, systemicDM: false, contactLenses: false, eyeSurgery: false, camp: ''
            });

            navigate('/info'); 

        } catch (error) {
            console.error('Error registering patient:', error);
            alert('Registration failed. Please try again.');
        }
    };

    return (
        <div className="register-container">
            <h1>Patient Registration</h1>
            <form onSubmit={handleSubmit}>
                
                {/* Step 1: Personal Info */}
                {step === 1 && (
                    <>
                        <h2>Step 1: Personal Information</h2>
                        <div className="form-group">
                            <label>Name:</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Date of Birth:</label>
                            <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Gender:</label>
                            <select name="gender" value={formData.gender} onChange={handleChange} required>
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <button type="button" onClick={nextStep}>Next →</button>
                    </>
                )}

                {/* Step 2: Contact Info */}
                {step === 2 && (
                    <>
                        <h2>Step 2: Contact Information</h2>
                        <div className="form-group">
                            <label>Email:</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Phone:</label>
                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Address:</label>
                            <input type="text" name="address" value={formData.address} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Village ID:</label>
                            <input type="text" name="villageId" value={formData.villageId} onChange={handleChange} required />
                        </div>
                        <button type="button" onClick={prevStep}>← Back</button>
                        <button type="button" onClick={nextStep}>Next →</button>
                    </>
                )}

{/* Step 3: Medical Symptoms */}
{step === 3 && (
    <>
        <h2>Step 3: Symptoms</h2>

        {/* Vision Loss */}
        <div className="form-group symptom-group">
            <label>
                <input
                    type="checkbox"
                    checked={formData.visionLoss.present}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        visionLoss: {
                            ...prev.visionLoss,
                            present: e.target.checked
                        }
                    }))}
                />
                Loss of Vision
            </label>
            {formData.visionLoss.present && (
                <div className="sub-fields">
                    <select
                        value={formData.visionLoss.eye}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            visionLoss: {
                                ...prev.visionLoss,
                                eye: e.target.value
                            }
                        }))}
                        required
                    >
                        <option value="">Which Eye?</option>
                        <option value="R">Right</option>
                        <option value="L">Left</option>
                        <option value="Both">Both</option>
                    </select>
                    <select value={formData.visionLoss.onset} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        visionLoss: {
                            ...prev.visionLoss,
                            onset: e.target.value
                        }
                    }))} required>
                        <option value="">Onset Type</option>
                        <option value="Sudden">Sudden</option>
                        <option value="Gradual">Gradual</option>
                    </select>
                    <label>
                        <input
                            type="checkbox"
                            checked={formData.visionLoss.pain}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                visionLoss: {
                                    ...prev.visionLoss,
                                    pain: e.target.checked
                                }
                            }))}
                        />
                        Pain Associated
                    </label>
                    <select value={formData.visionLoss.duration} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        visionLoss: {
                            ...prev.visionLoss,
                            duration: e.target.value
                        }
                    }))} required>
                        <option value="">Duration</option>
                        <option value="<2">&lt;2 years</option>
                        <option value="2-5">2-5 years</option>
                        <option value="5+">5+ years</option>
                    </select>
                </div>
            )}
        </div>

        {/* Redness */}
        <div className="form-group symptom-group">
            <label>
                <input
                    type="checkbox"
                    checked={formData.redness.present}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        redness: {
                            ...prev.redness,
                            present: e.target.checked
                        }
                    }))}
                />
                Redness
            </label>
            {formData.redness.present && (
                <div className="sub-fields">
                    <select value={formData.redness.eye} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        redness: {
                            ...prev.redness,
                            eye: e.target.value
                        }
                    }))} required>
                        <option value="">Which Eye?</option>
                        <option value="R">Right</option>
                        <option value="L">Left</option>
                        <option value="Both">Both</option>
                    </select>
                    <select value={formData.redness.onset} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        redness: {
                            ...prev.redness,
                            onset: e.target.value
                        }
                    }))} required>
                        <option value="">Onset Type</option>
                        <option value="Sudden">Sudden</option>
                        <option value="Gradual">Gradual</option>
                    </select>
                    <label>
                        <input
                            type="checkbox"
                            checked={formData.redness.pain}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                redness: {
                                    ...prev.redness,
                                    pain: e.target.checked
                                }
                            }))}
                        />
                        Pain Associated
                    </label>
                    <select value={formData.redness.duration} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        redness: {
                            ...prev.redness,
                            duration: e.target.value
                        }
                    }))} required>
                        <option value="">Duration</option>
                        <option value="<1">&lt;1 week</option>
                        <option value="1-4">1-4 weeks</option>
                        <option value="4+">4+ weeks</option>
                    </select>
                </div>
            )}
        </div>

        {/* Watering */}
        <div className="form-group symptom-group">
            <label>
                <input
                    type="checkbox"
                    checked={formData.watering.present}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        watering: {
                            ...prev.watering,
                            present: e.target.checked
                        }
                    }))}
                />
                Watering
            </label>
            {formData.watering.present && (
                <div className="sub-fields">
                    <select value={formData.watering.eye} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        watering: {
                            ...prev.watering,
                            eye: e.target.value
                        }
                    }))} required>
                        <option value="">Which Eye?</option>
                        <option value="R">Right</option>
                        <option value="L">Left</option>
                        <option value="Both">Both</option>
                    </select>
                    <select value={formData.watering.onset} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        watering: {
                            ...prev.watering,
                            onset: e.target.value
                        }
                    }))} required>
                        <option value="">Onset Type</option>
                        <option value="Sudden">Sudden</option>
                        <option value="Gradual">Gradual</option>
                    </select>
                    <label>
                        <input
                            type="checkbox"
                            checked={formData.watering.pain}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                watering: {
                                    ...prev.watering,
                                    pain: e.target.checked
                                }
                            }))}
                        />
                        Pain Associated
                    </label>
                    <select value={formData.watering.duration} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        watering: {
                            ...prev.watering,
                            duration: e.target.value
                        }
                    }))} required>
                        <option value="">Duration</option>
                        <option value="<1">&lt;1 week</option>
                        <option value="1-4">1-4 weeks</option>
                        <option value="4+">4+ weeks</option>
                    </select>
                    <select value={formData.watering.dischargeType} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        watering: {
                            ...prev.watering,
                            dischargeType: e.target.value
                        }
                    }))}>
                        <option value="">Discharge Type</option>
                        <option value="Clear">Clear</option>
                        <option value="Sticky">Sticky</option>
                    </select>
                </div>
            )}
        </div>

        {/* Itching */}
        <div className="form-group symptom-group">
            <label>
                <input
                    type="checkbox"
                    checked={formData.itching.present}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        itching: {
                            ...prev.itching,
                            present: e.target.checked
                        }
                    }))}
                />
                Itching
            </label>
            {formData.itching.present && (
                <div className="sub-fields">
                    <select value={formData.itching.eye} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        itching: {
                            ...prev.itching,
                            eye: e.target.value
                        }
                    }))} required>
                        <option value="">Which Eye?</option>
                        <option value="R">Right</option>
                        <option value="L">Left</option>
                        <option value="Both">Both</option>
                    </select>
                    <select value={formData.itching.duration} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        itching: {
                            ...prev.itching,
                            duration: e.target.value
                        }
                    }))} required>
                        <option value="">Duration</option>
                        <option value="<1">&lt;1 week</option>
                        <option value="1-4">1-4 weeks</option>
                        <option value="4+">4+ weeks</option>
                    </select>
                </div>
            )}
        </div>

        {/* Pain */}
        <div className="form-group symptom-group">
            <label>
                <input
                    type="checkbox"
                    checked={formData.pain.present}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        pain: {
                            ...prev.pain,
                            present: e.target.checked
                        }
                    }))}
                />
                Pain
            </label>
            {formData.pain.present && (
                <div className="sub-fields">
                    <select value={formData.pain.eye} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        pain: {
                            ...prev.pain,
                            eye: e.target.value
                        }
                    }))} required>
                        <option value="">Which Eye?</option>
                        <option value="R">Right</option>
                        <option value="L">Left</option>
                        <option value="Both">Both</option>
                    </select>
                    <select value={formData.pain.onset} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        pain: {
                            ...prev.pain,
                            onset: e.target.value
                        }
                    }))} required>
                        <option value="">Onset Type</option>
                        <option value="Sudden">Sudden</option>
                        <option value="Gradual">Gradual</option>
                    </select>
                    <select value={formData.pain.duration} onChange={(e) => setFormData(prev => ({
                        ...prev,
                        pain: {
                            ...prev.pain,
                            duration: e.target.value
                        }
                    }))} required>
                        <option value="">Duration</option>
                        <option value="<1">&lt;1 week</option>
                        <option value="1-4">1-4 weeks</option>
                        <option value="4+">4+ weeks</option>
                    </select>
                </div>
            )}
        </div>

        <div className="form-navigation">
            <button type="button" onClick={prevStep}>← Back</button>
            <button type="button" onClick={nextStep}>Next →</button>
        </div>
    </>
)}

                {/* Step 4: Medical History */}
                {step === 4 && (
                    <>
                        <h2>Step 4: Medical History</h2>
                        <div className="form-group">
                            <label>
                                <input type="checkbox" name="systemicHTN" checked={formData.systemicHTN} onChange={handleChange} />
                                Hypertension (HTN)
                            </label>
                        </div>
                        <div className="form-group">
                            <label>
                                <input type="checkbox" name="systemicDM" checked={formData.systemicDM} onChange={handleChange} />
                                Diabetes Mellitus (DM)
                            </label>
                        </div>
                        <div className="form-group">
                            <label>
                                <input type="checkbox" name="contactLenses" checked={formData.contactLenses} onChange={handleChange} />
                                Contact Lenses User
                            </label>
                        </div>
                        <div className="form-group">
                            <label>
                                <input type="checkbox" name="eyeSurgery" checked={formData.eyeSurgery} onChange={handleChange} />
                                History of Eye Surgery
                            </label>
                        </div>
                        <button type="button" onClick={prevStep}>← Back</button>
                        <button type="button" onClick={nextStep}>Next →</button>
                    </>
                )}

                {/* Step 5: Allergy History */}
{step === 5 && (
    <>
        <h2>Step 5: Allergy History</h2>
        <div className="form-group">
            <label>
                <input
                    type="checkbox"
                    checked={formData.allergies.drops}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        allergies: {
                            ...prev.allergies,
                            drops: e.target.checked
                        }
                    }))}
                />
                Allergy to any drops
            </label>
            <label>
                <input
                    type="checkbox"
                    checked={formData.allergies.tablets}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        allergies: {
                            ...prev.allergies,
                            tablets: e.target.checked
                        }
                    }))}
                />
                Allergy to any tablets (antibiotics etc.)
            </label>
            <label>
                <input
                    type="checkbox"
                    checked={formData.allergies.seasonal}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        allergies: {
                            ...prev.allergies,
                            seasonal: e.target.checked
                        }
                    }))}
                />
                Seasonal allergies (mostly kids)
            </label>
        </div>
        <div className="form-navigation">
            <button type="button" onClick={prevStep}>← Back</button>
            <button type="button" onClick={nextStep}>Next →</button>
        </div>
    </>
)}

{/* Step 6: Contact Lenses History */}
{step === 6 && (
    <>
        <h2>Step 6: Contact Lenses History</h2>
        <div className="form-group">
            <label>
                <input
                    type="checkbox"
                    checked={formData.contactLenses.use}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        contactLenses: {
                            ...prev.contactLenses,
                            use: e.target.checked
                        }
                    }))}
                />
                Do you use contact lenses?
            </label>
            {formData.contactLenses.use && (
                <>
                    <label>
                        How long (in years):
                        <input
                            type="number"
                            min="0"
                            value={formData.contactLenses.years}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                contactLenses: {
                                    ...prev.contactLenses,
                                    years: e.target.value
                                }
                            }))}
                        />
                    </label>
                    <label>
                        Frequency of Use:
                        <select
                            value={formData.contactLenses.frequency}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                contactLenses: {
                                    ...prev.contactLenses,
                                    frequency: e.target.value
                                }
                            }))}
                        >
                            <option value="">Select</option>
                            <option value="Daily">Daily</option>
                            <option value="Non-daily">Non-daily</option>
                        </select>
                    </label>
                </>
            )}
        </div>
        <div className="form-navigation">
            <button type="button" onClick={prevStep}>← Back</button>
            <button type="button" onClick={nextStep}>Next →</button>
        </div>
    </>
)}

{/* Step 7: Eye Surgical History */}
{step === 7 && (
    <>
        <h2>Step 7: Eye Surgical History</h2>
        <div className="form-group">
            <label>
                <input
                    type="checkbox"
                    checked={formData.eyeSurgery.cataractOrInjury}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        eyeSurgery: {
                            ...prev.eyeSurgery,
                            cataractOrInjury: e.target.checked
                        }
                    }))}
                />
                Cataract or injury
            </label>
            <label>
                <input
                    type="checkbox"
                    checked={formData.eyeSurgery.retinalLaser}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        eyeSurgery: {
                            ...prev.eyeSurgery,
                            retinalLaser: e.target.checked
                        }
                    }))}
                />
                Retinal lasers etc.
            </label>
        </div>
        <div className="form-navigation">
            <button type="button" onClick={prevStep}>← Back</button>
            <button type="button" onClick={nextStep}>Next →</button>
        </div>
    </>
)}

{/* Step 8: Camp Selection */}
{step === 8 && (
    <>
        <h2>Step 8: Select Department</h2>
        <div className="form-group">
            <label>Camp (Department):</label>
            <select name="camp" value={formData.camp} onChange={handleChange} required>
                <option value="">Select</option>
                <option value="Neurology">Neurology</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Oncology">Oncology</option>
                <option value="Radiology">Radiology</option>
                <option value="Gastroenterology">Gastroenterology</option>
            </select>
        </div>
        <div className="form-navigation">
            <button type="button" onClick={prevStep}>← Back</button>
            <button type="submit">Submit</button>
        </div>
    </>
)}
            </form>
        </div>
    );
};

export default Register;
