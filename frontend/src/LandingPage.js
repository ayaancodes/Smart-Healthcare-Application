import React from 'react';
import './LandingPage.css';

const LandingPage = () => {
    const handleSignIn = () => {
        window.location.href = '/signin'; // Navigate to Sign In Page
    };

    return (
        <div className="landing-page-container">
            <h1>Welcome to the Healthcare Application</h1>
            <p>Your help is imperative to patients all over the world.</p>
            <button onClick={handleSignIn} className="sign-in-button">Go to Sign In</button>
        </div>
    );
};

export default LandingPage; 