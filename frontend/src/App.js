import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import logo from './logo.svg';
import './App.css';
import SignIn from './SignIn';
import ThankYou from './ThankYou';
import InfoPage from './InfoPage';
import Register from './Admin View/Register';
import ConsultInsurance from './Admin View/ConsultInsurance';
import PatientLookup from './PatientLookup';
import LandingPage from './LandingPage';
import CampDetails from './CampDetails';
import FaceLogin from './FaceLogin';
import FaceRegister from './FaceRegister';


function App() {
    return (
        <Router>
            <Routes>
            <Route path="/" element={<Home />} />
                <Route path="/" element={<LandingPage />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/thank-you" element={<ThankYou />} />
                <Route path="/info" element={<InfoPage />} />
                <Route path="/register" element={<Register />} />
                <Route path="/consult-insurance" element={<ConsultInsurance />} />
                <Route path="/patient-lookup" element={<PatientLookup />} />
                <Route path="/camp-details" element={<CampDetails />} />
                <Route path="/facelogin" element={<FaceLogin />} />
                <Route path="/faceregister" element={<FaceRegister />} />
            </Routes>
        </Router>
    );
}

// Home page lets you choose between Manual or Face Login
function Home() {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Welcome to the App</h1>
        <h2>Choose Login Method:</h2>
        <div style={{ margin: '20px' }}>
          <a href="/signin">
            <button style={{ margin: '10px', padding: '10px 20px' }}>Manual Sign In</button>
          </a>
          <a href="/facelogin">
            <button style={{ margin: '10px', padding: '10px 20px' }}>Face Login</button>
          </a>
        </div>
  
        <h2>New? Register Face:</h2>
        <a href="/faceregister">
          <button style={{ margin: '10px', padding: '10px 20px' }}>Register Face</button>
        </a>
      </div>
    );
  }
  

export default App;
