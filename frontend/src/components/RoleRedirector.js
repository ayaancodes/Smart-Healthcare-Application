import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth } from 'firebase/auth';

function RoleRedirector() {
    const navigate = useNavigate();
    const auth = getAuth();
  
    useEffect(() => {
      const unsubscribe = auth.onAuthStateChanged(async (user) => {
        if (user) {
          const idTokenResult = await user.getIdTokenResult();
          const role = idTokenResult.claims.role;
  
          if (role === "clinical") {
            navigate("/clinical-dashboard");
          } else if (role === "nonclinical") {
            navigate("/nonclinical-dashboard");
          } else {
            alert("No role assigned.");
          }
        }
      });
  
      return () => unsubscribe();
    }, [navigate]);
  
    return null; // This component only redirects
  }
  
  export default RoleRedirector;