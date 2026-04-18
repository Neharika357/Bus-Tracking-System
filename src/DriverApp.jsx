import React from 'react';
import './DriverApp.css';

export default function DriverApp() {
  return (
    <div className="driver-container">
      {/* Top Navigation */}
      <nav className="driver-nav">
        <div className="driver-nav-left">
          <div className="driver-logo">Kinetic Transit</div>
          <div className="driver-time">
            <span className="time-label">Current Time</span>
            <span className="time-value">14:42:05</span>
          </div>
        </div>

        <div className="driver-nav-right">
          <div className="route-info">
            <span className="route-icon">↎</span>
            <div>
              <span className="route-label">Active Route</span>
              <span className="route-value">Route 42</span>
            </div>
          </div>
          <button className="icon-btn">🔔</button>
          <button className="icon-btn">⚙️</button>
        </div>
      </nav>

      <div className="driver-content">
        {/* Left Side Controls */}
        <aside className="driver-sidebar">
          
          <button className="primary-btn btn-start">
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <span>▶</span> Start Trip
            </div>
            <span>SHARING LOCATION</span>
          </button>
          
          <button className="primary-btn btn-end">
            <span>⏹</span> End Trip
          </button>

          <div className="status-label">REPORT STATUS</div>

          <button className="status-btn btn-orange">
            <div className="left-content">
              <span>🚥</span> Traffic Delay
            </div>
            <span>⊕</span>
          </button>

          <button className="status-btn btn-dark">
            <div className="left-content">
              <span>👥</span> Bus Full
            </div>
            <span>✓</span>
          </button>

          <button className="status-btn btn-blue">
            <div className="left-content">
              <span>🚌</span> At Stop
            </div>
            <span>📍</span>
          </button>

          <button className="help-btn">
            <span>⚠️</span> GET HELP
          </button>
        </aside>

        {/* Right Side Map & Timeline */}
        <main className="driver-main">
          
          <div className="next-stop-card">
            <div className="next-stop-label">NEXT STOP</div>
            <div className="next-stop-name">North Campus<br/>Commons</div>
            <div className="eta-row">
              <span className="eta-pill">ETA: 4 MIN</span>
              <span className="eta-distance">0.8 miles away</span>
            </div>
          </div>

          <div className="dark-timeline">
            <div className="dark-timeline-item active">
              <div className="dark-dot active"></div>
              Student Union (Active)
            </div>
            <div className="dark-timeline-item inactive">
              <div className="dark-dot"></div>
              Engineering Quad
            </div>
            <div className="dark-timeline-item inactive">
              <div className="dark-dot"></div>
              Main Library
            </div>
          </div>

          <div className="stats-bar">
            <div className="stat-block">
              <span className="stat-label">Speed</span>
              <span className="stat-value">24 <span style={{fontSize: '14px', color: '#9ca3af'}}>MPH</span></span>
            </div>
            <div className="stat-block">
              <span className="stat-label">On-Time</span>
              <span className="stat-value blue">+1:30</span>
            </div>
            <div className="stat-block">
              <span className="stat-label">Capacity</span>
              <span className="stat-value">62%</span>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}