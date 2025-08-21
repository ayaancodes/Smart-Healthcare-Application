import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as faceapi from '@vladmandic/face-api';
import './FaceRegister.css';

const FaceRegister = () => {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(true); // For model loading
    const [registering, setRegistering] = useState(false); // For register action

    const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

    useEffect(() => {
        const loadModelsAndStartCamera = async () => {
            try {
                const MODEL_URL = '/models';
                await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
                await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
                await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);

                const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (error) {
                console.error('Error loading models or accessing webcam:', error);
            } finally {
                setLoading(false);
            }
        };

        loadModelsAndStartCamera();
    }, []);

    const handleRegister = async (e) => {
        e.preventDefault();
        setRegistering(true);
    
        try {
            const detection = await faceapi
                .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceDescriptor();
    
            if (!detection) {
                alert('No face detected. Try again.');
                return;
            }
    
            const descriptor = Array.from(detection.descriptor);  // ✅ FIXED here
    
            const response = await fetch(`${API_BASE_URL}/faces`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, descriptor }),
            });
    
            if (!response.ok) {
                throw new Error('Failed to register face');
            }
    
            alert('Face registered successfully!');
            navigate('/FaceLogin');
        } catch (error) {
            console.error('Error during face registration:', error);
            alert('Registration failed.');
        } finally {
            setRegistering(false);
        }
    };
    

    if (loading) {
        return <div className="face-register-container">Loading models and camera...</div>;
    }

    return (
        <div className="face-register-container">
            <h1>Face Register</h1>
            <form onSubmit={handleRegister} className="face-register-form">
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field"
                    required
                />
                <video ref={videoRef} width="320" height="240" autoPlay muted className="face-register-video" />
                <button type="submit" className="submit-button" disabled={registering}>
                    {registering ? 'Registering...' : 'Register'}
                </button>
            </form>
            <button onClick={() => navigate(-1)} className="back-button">
                &larr; Back
            </button>
        </div>
    );
};

export default FaceRegister;
