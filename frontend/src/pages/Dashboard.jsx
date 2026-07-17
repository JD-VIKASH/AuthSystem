import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('user/');
        if (response.data.authenticated) {
          setUserData(response.data);
          setLoading(false);
        } else {
          // If not authenticated, redirect to login
          navigate('/');
        }
      } catch (err) {
        console.error("Dashboard check error", err);
        navigate('/');
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await api.post('logout/');
      navigate('/');
    } catch (err) {
      console.error("Logout failed", err);
      // Fallback redirect
      navigate('/');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
  }

  return (
    <div className="dashboard-card">
      <h2 className="dashboard-title">Dashboard</h2>
      
      <div className="dashboard-details">
        <div className="detail-row">
          <span className="detail-label">Welcome,</span>
          <span id="welcome-username" style={{ fontWeight: 'bold' }}>{userData?.username}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Email ID:</span>
          <span>{userData?.email}</span>
        </div>

        <div className="detail-row">
          <span className="detail-label">Address:</span>
          <span>{userData?.address}</span>
        </div>
      </div>

      <button onClick={handleLogout} className="btn btn-primary" id="logout-button">
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
