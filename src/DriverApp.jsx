import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DriverApp.css';

export default function DriverApp() {
  // --- STATE FOR INTERACTIVITY ---
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }));
  const [shiftActive, setShiftActive] = useState(false); // Tracks if the driver started the trip
  const [activeReport, setActiveReport] = useState(null); // Tracks which button was just clicked

  // Clock effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- HANDLERS ---
  // Temporarily shows a "Reported!" message on the buttons when clicked
  const handleReport = (reportType) => {
    if (!shiftActive) {
      alert("Please start your route before reporting status.");
      return;
    }
    setActiveReport(reportType);
    // Change back to normal text after 2.5 seconds
    setTimeout(() => setActiveReport(null), 2500); 
  };

  const handleEmergency = () => {
    alert("SOS sent to Admin Dashboard. Please await instructions.");
  };

  return (
    <div className="driver-container">
      {/* ================= TOP NAVIGATION ================= */}
      <nav className="driver-nav">
        <div className="driver-nav-left">
          <Link to="/" style={{textDecoration: 'none'}}>
            <div className="driver-logo">Campus<span>Transit</span></div>
          </Link>
          <div className="driver-time">
            <span className="time-label">Current Time</span>
            <span className="time-value">{currentTime}</span>
          </div>
        </div>

        <div className="driver-nav-right">
          <div className="route-info">
            <div style={{ textAlign: 'right', marginRight: '20px' }}>
              <span className="route-label">Active Assignment</span>
              <span className="route-value">Route 12 (Academic)</span>
            </div>
          </div>
          
          {/* Replaced 'N' and 'S' buttons with a clean Driver Profile */}
          <div style={{ display: 'flex', alignItems: 'center', borderLeft: '1px solid #e5e7eb', paddingLeft: '24px' }}>
            <div style={{ textAlign: 'right', marginRight: '12px' }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#111827' }}>Ramesh Kumar</div>
              <div style={{ fontSize: '11px', color: '#6b7280' }}>Driver ID: 8842</div>
            </div>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#e5e7eb', overflow: 'hidden' }}>
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh" alt="Driver" style={{ width: '100%' }} />
            </div>
          </div>
        </div>
      </nav>

      <div className="driver-content">
        {/* ================= LEFT CONTROLS ================= */}
        <aside className="driver-sidebar">
          
          {/* Start/End Shift Buttons now use State to change colors! */}
          <button 
            className="primary-btn btn-start"
            onClick={() => setShiftActive(true)}
            style={{ 
              backgroundColor: shiftActive ? '#16a34a' : '#2563eb', // Turns green when active
              cursor: shiftActive ? 'default' : 'pointer'
            }}
          >
            {shiftActive ? 'Route in Progress' : 'Start Route 12'}
            <span>{shiftActive ? 'GPS BROADCASTING LIVE' : 'CLICK TO START GPS'}</span>
          </button>
          
          <button 
            className="primary-btn btn-end"
            onClick={() => {
              if(window.confirm("Are you sure you want to end your shift?")) {
                setShiftActive(false);
              }
            }}
            style={{ opacity: shiftActive ? 1 : 0.5 }} // Dims when shift is off
          >
            End Shift
          </button>

          <div className="status-label">Report Incident / Status</div>

          {/* Interactive Report Buttons */}
          <button 
            className="status-btn btn-orange-outline" 
            onClick={() => handleReport('delay')}
            style={{ backgroundColor: activeReport === 'delay' ? '#fef3c7' : 'white' }}
          >
            {activeReport === 'delay' ? 'Delay Reported!' : 'Report Traffic Delay'}
            <span style={{color: '#f59e0b', fontWeight: activeReport==='delay' ? 'bold' : 'normal'}}>
              {activeReport === 'delay' ? '✓' : '+'}
            </span>
          </button>

          <button 
            className="status-btn btn-dark-outline" 
            onClick={() => handleReport('full')}
            style={{ backgroundColor: activeReport === 'full' ? '#f3f4f6' : 'white' }}
          >
            {activeReport === 'full' ? 'Capacity Updated!' : 'Mark Bus at Full Capacity'}
            <span style={{color: '#4b5563', fontWeight: activeReport==='full' ? 'bold' : 'normal'}}>
              {activeReport === 'full' ? '✓' : '✓'}
            </span>
          </button>

          <button 
            className="status-btn btn-blue-outline" 
            onClick={() => handleReport('stop')}
            style={{ backgroundColor: activeReport === 'stop' ? '#eff6ff' : 'white' }}
          >
            {activeReport === 'stop' ? 'Arrival Confirmed!' : 'Confirm Arrival at Stop'}
            <span style={{color: '#2563eb', fontWeight: activeReport==='stop' ? 'bold' : 'normal'}}>
              {activeReport === 'stop' ? '✓' : 'O'}
            </span>
          </button>

          {/* Emergency Dispatch Button */}
          <button className="help-btn" onClick={handleEmergency}>
            Request Dispatch Assistance
          </button>
        </aside>

        {/* ================= RIGHT TIMELINE & MAP ================= */}
        <main className="driver-main">
          
          <div className="next-stop-card">
            <div className="next-stop-label">Navigating to Next Stop</div>
            <div className="next-stop-name">Heritage Building<br/>Main Entrance</div>
            <div className="eta-row">
              <span className="eta-pill">ETA: 4 MIN</span>
              <span className="eta-distance">1.2 km remaining</span>
            </div>
          </div>

          <div className="light-timeline">
            <div className="light-timeline-item inactive">
              <div className="light-dot"></div>
              Oval Ground (Departed)
            </div>
            <div className="light-timeline-item active">
              <div className="light-dot active"></div>
              Heritage Building (Current Target)
            </div>
            <div className="light-timeline-item inactive">
              <div className="light-dot"></div>
              Main Library
            </div>
            <div className="light-timeline-item inactive">
              <div className="light-dot"></div>
              Science Block
            </div>
          </div>

          <div className="stats-bar">
            <div className="stat-block">
              <span className="stat-label">Current Speed</span>
              {/* Shows 0 if shift is not active, otherwise 22 */}
              <span className="stat-value">{shiftActive ? '22' : '0'} <span style={{fontSize: '14px', color: '#6b7280'}}>km/h</span></span>
            </div>
            <div className="stat-block">
              <span className="stat-label">Schedule Variance</span>
              <span className="stat-value blue">On Time</span>
            </div>
            <div className="stat-block">
              <span className="stat-label">Est. Capacity</span>
              <span className="stat-value">45%</span>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}