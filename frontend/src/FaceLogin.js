import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as faceapi from '@vladmandic/face-api';
import './FaceLogin.css';

const FaceLogin = () => {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(true); // For model loading
    const [authenticating, setAuthenticating] = useState(false); // For login action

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

    const handleLogin = async (e) => {
        e.preventDefault();
        setAuthenticating(true);

        try {
            const detection = await faceapi
                .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceDescriptor();

            if (!detection) {
                alert('No face detected. Try again.');
                return;
            }

            const liveDescriptor = detection.descriptor;

            const response = await fetch(`${API_BASE_URL}/faces?email=${email}`);
            if (!response.ok) {
                throw new Error('Failed to fetch face data');
            }
            const storedFace = await response.json();

            const storedDescriptor = storedFace.descriptor;

            if (!storedDescriptor) {
                alert('No registered face found for this email.');
                return;
            }

            const distance = faceapi.euclideanDistance(liveDescriptor, storedDescriptor);

            if (distance < 0.6) {
                alert('Face recognized! Login successful.');
                localStorage.setItem('loggedIn', true);
                navigate('/info');
            } else {
                alert('Face does not match. Try again.');
            }
        } catch (error) {
            console.error('Error during face login:', error);
            alert('Login failed.');
        } finally {
            setAuthenticating(false);
        }
    };

    if (loading) {
        return <div className="face-login-container">Loading models and camera...</div>;
    }

    return (
        <div className="face-login-container">
            <h1>Face Login</h1>
            <form onSubmit={handleLogin} className="face-login-form">
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field"
                    required
                />
                <video ref={videoRef} width="320" height="240" autoPlay muted className="face-login-video" />
                <button type="submit" className="submit-button" disabled={authenticating}>
                    {authenticating ? 'Authenticating...' : 'Sign In'}
                </button>
            </form>
            <button onClick={() => navigate(-1)} className="back-button">
                &larr; Back
            </button>
        </div>
    );
};

export default FaceLogin;
