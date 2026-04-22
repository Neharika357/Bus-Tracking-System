import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './StudentApp.css'; 

// ================= IIT (ISM) DHANBAD MOCK DATA =================
const routeDatabase = {
  '12': {
    id: '12',
    title: 'Academic Loop',
    desc: 'Main Gate to Heritage Building',
    stops: [
      { id: 1, name: "Main Gate", status: "Departed", time: "2 min ago", active: false },
      { id: 2, name: "Oval Ground", status: "Arriving Now", time: "1 min", active: true },
      { id: 3, name: "Heritage Building", status: "Next scheduled stop", time: "5 min", active: false },
    ]
  },
  '08': {
    id: '08',
    title: 'Hostel Express',
    desc: 'Jasper to SAC',
    stops: [
      { id: 4, name: "Jasper Hostel", status: "Departed", time: "5 min ago", active: false },
      { id: 5, name: "Ruby Hostel", status: "Next scheduled stop", time: "4 min", active: true },
      { id: 6, name: "Student Activity Centre (SAC)", status: "800m away", time: "10 min", active: false },
    ]
  }
};

export default function StudentApp() {
  // --- STATE ---
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isLocating, setIsLocating] = useState(false);
  const [activeRouteId, setActiveRouteId] = useState('12'); 
  const [activeModal, setActiveModal] = useState(null); 
  
  // State to simulate live bus movement!
  const [busPosition, setBusPosition] = useState({ top: '75%', left: '30%' });

  const currentRoute = routeDatabase[activeRouteId];

  // --- HANDLERS ---
  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.3, 2.5));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.3, 0.5));

  const handleLocateBus = () => {
    setIsLocating(true);
    setZoomLevel(1.6);
    
    // Simulate live GPS movement: The bus drives to the Heritage Building!
    setBusPosition({ top: '35%', left: '55%' }); 

    setTimeout(() => { setIsLocating(false); }, 4500);
  };

  // Reset bus position if they change routes
  useEffect(() => {
    if (activeRouteId === '12') setBusPosition({ top: '75%', left: '30%' }); // Starts near Main Gate
    if (activeRouteId === '08') setBusPosition({ top: '60%', left: '80%' }); // Starts near Jasper
  }, [activeRouteId]);

  return (
    <div className="app-container" style={{ position: 'relative' }}>
      
      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/" style={{textDecoration: 'none'}}>
            <div className="logo">Campus<span>Transit</span></div>
          </Link>
          <div className="nav-links">
            <span className="active" style={{cursor: 'pointer', marginRight: '24px', fontWeight: 'bold', color: '#2563eb'}}>Home</span>
            <span style={{cursor: 'pointer', marginRight: '24px', color: '#6b7280'}} onClick={() => setActiveModal('schedules')}>
              Schedules
            </span>
            <span style={{cursor: 'pointer', color: '#6b7280'}} onClick={() => setActiveModal('alerts')}>
              Notifications
            </span>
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
        </div>
      </nav>

      {/* ================= MAIN CONTENT ================= */}
      <div className="main-content">
        
        {/* === LEFT SIDEBAR === */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Transit Pulse</h2>
            <p style={{marginBottom: '24px'}}>IIT (ISM) Dhanbad</p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#6b7280', display: 'block', marginBottom: '8px' }}>
              SELECT ACTIVE ROUTE
            </label>
            <select 
              value={activeRouteId} 
              onChange={(e) => setActiveRouteId(e.target.value)}
              style={{ 
                width: '100%', padding: '10px 12px', borderRadius: '8px', 
                border: '1px solid #d1d5db', outline: 'none', backgroundColor: 'white',
                fontSize: '14px', color: '#111827', cursor: 'pointer'
              }}
            >
              <option value="12">Academic Loop (Route 12)</option>
              <option value="08">Hostel Express (Route 08)</option>
            </select>
          </div>

          <div className="route-card">
            <div className="route-header">
              <div style={{display: 'flex', alignItems: 'center'}}>
                <div className="route-number" style={{ backgroundColor: currentRoute.id === '12' ? '#2563eb' : '#111827' }}>
                  {currentRoute.id}
                </div>
                <div>
                  <div className="route-title">{currentRoute.title}</div>
                  <div className="route-desc">{currentRoute.desc}</div>
                </div>
              </div>
            </div>
            
            {/* Delay Notifications Feature */}
            <div className="alert-box">
              <div className="alert-title">⚠️ Delayed Notification</div>
              <div className="alert-desc">
                {currentRoute.id === '12' 
                  ? "Congestion near Oval Ground is causing a 4-min delay." 
                  : "Bus running 2 mins late due to student boarding at SAC."}
              </div>
            </div>
          </div>

          <div className="timeline-title">Upcoming Stops</div>
          <div className="timeline-container">
            <div className="timeline-line"></div>
            {currentRoute.stops.map((stop) => (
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

          <button 
            className="locate-btn" 
            onClick={handleLocateBus}
            style={{ backgroundColor: isLocating ? '#16a34a' : '#2563eb', transition: 'background-color 0.3s' }}
          >
            {isLocating ? '📍 Tracking Live...' : '📍 Locate My Bus'}
          </button>
        </aside>

        {/* === RIGHT MAP AREA (IIT ISM DHANBAD SCHEMATIC) === */}
        <main className="map-area" style={{ overflow: 'hidden', position: 'relative', backgroundColor: '#e2e8f0' }}>
          
          <div 
            className="map-container" 
            style={{ 
              transform: `scale(${zoomLevel})`, transition: 'transform 0.4s ease-in-out',
              transformOrigin: activeRouteId === '12' ? '50% 50%' : '70% 60%',
              backgroundColor: '#d1d5db', 
              backgroundImage: 'radial-gradient(#9ca3af 1px, transparent 1px)',
              backgroundSize: '20px 20px',
              width: '100%', height: '100%', position: 'relative'
            }}
          >
            {/* --- IIT ISM Landmarks & Roads --- */}
            {/* Roads */}
            <div style={{ position: 'absolute', top: '10%', left: '50%', width: '12px', height: '80%', backgroundColor: '#9ca3af', borderRadius: '10px' }}></div>
            <div style={{ position: 'absolute', top: '50%', left: '20%', width: '60%', height: '12px', backgroundColor: '#9ca3af', borderRadius: '10px' }}></div>
            <div style={{ position: 'absolute', top: '30%', left: '50%', width: '30%', height: '12px', backgroundColor: '#9ca3af', borderRadius: '10px', transform: 'rotate(-25deg)' }}></div>

            {/* Oval Ground */}
            <div style={{ position: 'absolute', top: '40%', left: '35%', width: '150px', height: '100px', backgroundColor: '#86efac', borderRadius: '50%', border: '4px solid #4ade80', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#166534', fontSize: '12px', boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)' }}>
              Oval Ground
            </div>

            {/* Heritage Building */}
            <div style={{ position: 'absolute', top: '20%', left: '45%', width: '120px', height: '60px', backgroundColor: '#fcd34d', border: '2px solid #f59e0b', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#92400e', fontSize: '11px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              Heritage<br/>Building
            </div>

            {/* SAC */}
            <div style={{ position: 'absolute', top: '60%', left: '65%', width: '80px', height: '80px', backgroundColor: '#93c5fd', border: '2px solid #3b82f6', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#1e3a8a', fontSize: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              SAC
            </div>

            {/* Main Gate */}
            <div style={{ position: 'absolute', bottom: '5%', left: '45%', width: '80px', height: '30px', backgroundColor: '#cbd5e1', border: '2px solid #64748b', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#334155', fontSize: '10px' }}>
              Main Gate
            </div>

            {/* Jasper Hostel */}
            <div style={{ position: 'absolute', top: '65%', left: '15%', width: '90px', height: '50px', backgroundColor: '#fca5a5', border: '2px solid #ef4444', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#7f1d1d', fontSize: '11px' }}>
              Jasper Hostel
            </div>

            {/* --- The Moving Bus --- */}
            <div 
              className="bus-pin" 
              style={{ 
                top: busPosition.top, left: busPosition.left,
                boxShadow: isLocating ? '0 0 0 12px rgba(37, 99, 235, 0.4)' : '0 4px 6px rgba(0,0,0,0.3)',
                transition: 'top 4s ease-in-out, left 4s ease-in-out, box-shadow 0.3s', // This makes it drive smoothly!
                zIndex: 10
              }}
            >
               🚌 {currentRoute.id}
            </div>

            <div className="floating-toggles" style={{ transform: `scale(${1 / zoomLevel})`, transformOrigin: 'top left' }}>
              <div className="toggle-item"><div className="dot blue"></div> Live Tracking Active</div>
            </div>
          </div>

          {/* Map Controls */}
          <div className="map-controls" style={{ position: 'absolute', bottom: '40px', right: '40px', zIndex: 10 }}>
            <div className="zoom-btns">
              <button onClick={handleZoomIn}>+</button>
              <button onClick={handleZoomOut}>−</button>
            </div>
            <button className="target-btn" onClick={handleLocateBus}>🎯</button>
          </div>
        </main>
      </div>

      {/* ================= MODALS (POP-UPS) ================= */}
      {activeModal && (
        <div 
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 99, display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          onClick={() => setActiveModal(null)}
        >
          <div 
            style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', width: '500px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
            onClick={(e) => e.stopPropagation()} 
          >
            {activeModal === 'schedules' && (
              <div>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>IIT (ISM) Bus Schedules</h2>
                <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '12px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 'bold' }}>Academic Loop (Rt 12)</span> <span>Every 15 mins (7 AM - 6 PM)</span>
                </div>
                <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '12px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 'bold' }}>Hostel Express (Rt 08)</span> <span>Every 30 mins (8 AM - 8 PM)</span>
                </div>
              </div>
            )}

            {activeModal === 'alerts' && (
              <div>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>System Notifications</h2>
                <div style={{ backgroundColor: '#fef2f2', borderLeft: '4px solid #dc2626', padding: '16px', marginBottom: '12px' }}>
                  <h4 style={{ color: '#b91c1c', margin: 0 }}>Traffic Delay Alert</h4>
                  <p style={{ color: '#dc2626', fontSize: '14px', margin: '4px 0 0 0' }}>Congestion near Oval Ground is causing delays for Academic Loop buses.</p>
                </div>
                <div style={{ backgroundColor: '#fffbeb', borderLeft: '4px solid #f59e0b', padding: '16px' }}>
                  <h4 style={{ color: '#d97706', margin: 0 }}>Route Change</h4>
                  <p style={{ color: '#d97706', fontSize: '14px', margin: '4px 0 0 0' }}>Buses will skip the SAC stop today due to a campus event.</p>
                </div>
              </div>
            )}
            <button style={{ width: '100%', padding: '12px', marginTop: '24px', backgroundColor: '#f3f4f6', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => setActiveModal(null)}>Close Window</button>
          </div>
        </div>
      )}
    </div>
  );
}