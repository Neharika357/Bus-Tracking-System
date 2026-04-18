import React from 'react';
import './StudentApp.css'; 

// ================= MOCK DATA =================
// Keep the data at the top so it's easy for your team to find and edit
const upcomingStops = [
  { id: 1, name: "Engineering Block", status: "Arriving Now", time: "5 min", active: true },
  { id: 2, name: "Science Block", status: "Next scheduled stop", time: "12 min", active: false },
  { id: 3, name: "Central Library", status: "3.4 km away", time: "21 min", active: false },
];

export default function StudentApp() {
  return (
    <div className="app-container">
      
      {/* ================= 1. NAVBAR SECTION ================= */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo">Campus<span>Transit</span></div>
          <div className="nav-links">
            <a href="#home" className="active">Home</a>
            <a href="#schedules">Schedules</a>
            <a href="#alerts">Alerts</a>
          </div>
        </div>

        <div className="nav-right">
          <div className="profile-info">
            <div className="profile-name">Kaparapu Suchitra</div>
            <div className="profile-id">23JE0459</div>
          </div>
          <div className="avatar">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Suchitra" alt="Profile" />
          </div>
          <div className="nav-icons">
            <span>🔔</span>
            <span>⚙️</span>
          </div>
        </div>
      </nav>

      {/* ================= MAIN CONTENT SPLIT ================= */}
      <div className="main-content">
        
        {/* ================= 2. LEFT SIDEBAR SECTION ================= */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Transit Pulse</h2>
            <p>Digital Concierge</p>
            <div className="search-bar">
              <span>🔍</span>
              <input type="text" placeholder="Search for stops or routes..." />
            </div>
          </div>

          <div className="route-card">
            <div className="route-header">
              <div style={{display: 'flex', alignItems: 'center'}}>
                <div className="route-number">12</div>
                <div>
                  <div className="route-title">Route 12</div>
                  <div className="route-desc">Circular Campus Loop</div>
                </div>
              </div>
              <span>⭐</span>
            </div>
            
            <div className="alert-box">
              <div className="alert-title">⚠️ Traffic Delay</div>
              <div className="alert-desc">Main Gate construction is causing a 6-min delay for all northbound routes.</div>
            </div>
          </div>

          <div className="timeline-title">Upcoming Stops</div>
          <div className="timeline-container">
            <div className="timeline-line"></div>
            
            {/* Maps over the data from the top of the file */}
            {upcomingStops.map((stop) => (
              <div key={stop.id} className="timeline-item">
                <div className={`timeline-dot ${stop.active ? 'active' : ''}`}></div>
                <div className="stop-card">
                  <div>
                    <div className="stop-name">{stop.name}</div>
                    <div className="stop-status">{stop.status}</div>
                  </div>
                  <div className={`stop-time ${stop.active ? 'active' : ''}`}>{stop.time}</div>
                </div>
              </div>
            ))}
          </div>

          <button className="locate-btn">📍 Locate My Bus</button>
        </aside>

        {/* ================= 3. RIGHT MAP SECTION ================= */}
        <main className="map-area">
          <div className="map-container">
            
            {/* Top Floating Toggles */}
            <div className="floating-toggles">
              <div className="toggle-item"><div className="dot blue"></div> Route 12 (Loop)</div>
              <div className="toggle-item"><div className="dot black"></div> Route 08 (Express)</div>
              <div className="alert-text">⚠️ Traffic Jam</div>
            </div>

            {/* Floating Bus Pins */}
            <div className="bus-pin" style={{ top: '45%', left: '40%' }}>
               🚌 12
            </div>

            <div className="bus-pin black-bus" style={{ bottom: '25%', right: '35%' }}>
               🚌 08
            </div>

            {/* Map Zoom Controls */}
            <div className="map-controls">
              <div className="zoom-btns">
                <button>+</button>
                <button>−</button>
              </div>
              <button className="target-btn">🎯</button>
            </div>

          </div>
        </main>

      </div>
    </div>
  );
}