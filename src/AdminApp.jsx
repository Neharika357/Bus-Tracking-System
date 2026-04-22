import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AdminApp.css';

export default function AdminApp() {
  // --- STATE 1: FLEET DATA ---
  const [fleetData, setFleetData] = useState([
    { id: '402', name: 'Academic Loop', driver: 'Elena Rodriguez', speed: 22, nextStop: 'Heritage Building', status: 'ON-TIME', mapTop: '35%', mapLeft: '50%' },
    { id: '215', name: 'Hostel Express', driver: 'Marcus Chen', speed: 12, nextStop: 'Jasper Hostel', status: 'DELAYED', mapTop: '65%', mapLeft: '20%' },
    { id: '109', name: 'Faculty Line', driver: 'Sarah Jenkins', speed: 34, nextStop: 'Main Gate', status: 'ON-TIME', mapTop: '15%', mapLeft: '45%' },
  ]);

  // --- STATE 2: UI CONTROLS ---
  const [activeTab, setActiveTab] = useState('overview'); // NEW: 'overview' or 'analytics'
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showDelayedOnly, setShowDelayedOnly] = useState(false);
  const [showDispatchModal, setShowDispatchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // --- STATE 3: NEW DISPATCH FORM ---
  const [newBus, setNewBus] = useState({ id: '', name: 'Special Event Shuttle', driver: '' });

  // --- HANDLERS ---
  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.3, 2.5));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.3, 0.5));

  const handleDispatchSubmit = () => {
    if(!newBus.id || !newBus.driver) return alert("Please fill out all fields.");
    const freshBus = {
      id: newBus.id, name: newBus.name, driver: newBus.driver, speed: 0,
      nextStop: 'Main Gate (Starting Point)', status: 'ON-TIME', mapTop: '85%', mapLeft: '45%'
    };
    setFleetData([...fleetData, freshBus]);
    setShowDispatchModal(false);
    setNewBus({ id: '', name: 'Special Event Shuttle', driver: '' });
  };

  const handleExportCSV = () => {
    const headers = "BUS ID,ROUTE NAME,DRIVER,SPEED (MPH),NEXT STOP,STATUS\n";
    const rows = fleetData.map(bus => `${bus.id},${bus.name},${bus.driver},${bus.speed},${bus.nextStop},${bus.status}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KineticFleet_Export.csv';
    a.click();
  };

  // Filter Logic
  const displayedFleet = fleetData.filter(bus => {
    const matchesDelay = showDelayedOnly ? bus.status === 'DELAYED' : true;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = bus.id.includes(searchLower) || bus.name.toLowerCase().includes(searchLower) || bus.driver.toLowerCase().includes(searchLower);
    return matchesDelay && matchesSearch;
  });

  return (
    <div className="admin-container">
      {/* ================= LEFT SIDEBAR ================= */}
      <aside className="admin-sidebar">
        <Link to="/" className="admin-logo-area">
          <div className="admin-logo-icon">KT</div>
          <div>
            <div className="admin-logo-text">Campus Transit</div>
            <div className="admin-logo-sub">Fleet Admin</div>
          </div>
        </Link>

        {/* Navigation Tabs (Now Interactive!) */}
        <nav className="admin-nav">
          <div 
            className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`} 
            onClick={() => setActiveTab('overview')}
          >
            Live Overview
          </div>
          <div 
            className={`admin-nav-item ${activeTab === 'analytics' ? 'active' : ''}`} 
            onClick={() => setActiveTab('analytics')}
          >
            Fleet Analytics
          </div>
        </nav>

        <button className="dispatch-btn" onClick={() => setShowDispatchModal(true)}>
          + New Dispatch
        </button>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div className="admin-main-wrapper">
        <header className="admin-header">
          <div className="admin-search">
            <input 
              type="text" 
              placeholder="Search buses, routes, or drivers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              disabled={activeTab !== 'overview'} // Disable search if on analytics tab
            />
          </div>
          <div className="admin-profile">
            <div className="profile-text">
              <div className="profile-name">Kaparapu Suchitra</div>
              <div className="profile-role">Chief Dispatcher</div>
            </div>
            <div className="profile-avatar">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Suchitra" alt="Profile" style={{width: '100%'}}/>
            </div>
          </div>
        </header>

        <main className="admin-content">
          <div className="page-header" style={{ marginTop: '24px' }}>
            <div className="page-title">
              <h1>{activeTab === 'overview' ? 'Live Overview' : 'Fleet Analytics'}</h1>
              <p>
                {activeTab === 'overview' 
                  ? 'Real-time telemetry across IIT (ISM) Campus.' 
                  : 'Historical data, efficiency metrics, and ridership trends.'}
              </p>
            </div>
          </div>

          {/* ================= TAB SWITCHING LOGIC ================= */}
          {activeTab === 'overview' ? (
            
            // --- TAB 1: LIVE OVERVIEW (Map & Table) ---
            <>
              <div className="admin-map-container" style={{ backgroundColor: '#d1d5db', backgroundImage: 'radial-gradient(#9ca3af 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                <div style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.4s ease', transformOrigin: 'center center', width: '100%', height: '100%', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '10%', left: '50%', width: '12px', height: '80%', backgroundColor: '#9ca3af', borderRadius: '10px' }}></div>
                  <div style={{ position: 'absolute', top: '50%', left: '20%', width: '60%', height: '12px', backgroundColor: '#9ca3af', borderRadius: '10px' }}></div>
                  <div style={{ position: 'absolute', top: '40%', left: '35%', width: '120px', height: '80px', backgroundColor: '#86efac', borderRadius: '50%', border: '4px solid #4ade80', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#166534', fontSize: '10px' }}>Oval Ground</div>
                  <div style={{ position: 'absolute', bottom: '5%', left: '45%', width: '80px', height: '30px', backgroundColor: '#cbd5e1', border: '2px solid #64748b', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#334155', fontSize: '10px' }}>Main Gate</div>
                  {fleetData.map(bus => (
                    <div key={bus.id} style={{ position: 'absolute', top: bus.mapTop, left: bus.mapLeft, backgroundColor: bus.status === 'DELAYED' ? '#dc2626' : '#1d4ed8', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                      Bus {bus.id}
                    </div>
                  ))}
                </div>
                <div className="map-zoom-controls">
                  <button onClick={handleZoomIn}>+</button>
                  <button onClick={handleZoomOut}>−</button>
                </div>
              </div>

              <div>
                <div className="registry-header">
                  <h2>Active Fleet Registry</h2>
                  <div className="registry-actions">
                    <button className={`action-btn ${showDelayedOnly ? 'active-filter' : ''}`} onClick={() => setShowDelayedOnly(!showDelayedOnly)}>
                      {showDelayedOnly ? 'Showing Delayed' : 'Filter: All'}
                    </button>
                    <button className="action-btn" onClick={handleExportCSV}>Export CSV</button>
                  </div>
                </div>
                <div className="table-header">
                  <div>BUS ID</div><div>ROUTE NAME</div><div>DRIVER NAME</div><div>SPEED</div><div>STATUS</div>
                </div>
                {displayedFleet.map((bus) => (
                  <div className="table-row" key={bus.id}>
                    <div><span className="bus-id-badge">{bus.id}</span></div>
                    <div className="bus-name">{bus.name}</div>
                    <div className="driver-name">{bus.driver}</div>
                    <div className={`speed-value ${bus.speed < 15 ? 'warning' : ''}`}>{bus.speed} MPH</div>
                    <div><span className={`status-badge ${bus.status === 'ON-TIME' ? 'on-time' : 'delayed'}`}>{bus.status}</span></div>
                  </div>
                ))}
              </div>
            </>

          ) : (

            // --- TAB 2: FLEET ANALYTICS DASHBOARD ---
            <div className="analytics-container">
              
              {/* Top Row: Key Metrics */}
              <div className="analytics-grid">
                <div className="analytics-card">
                  <h3>On-Time Performance</h3>
                  <div className="metric-highlight">
                    <span className="big-number">92%</span>
                    <span className="trend-up">↑ +4% this week</span>
                  </div>
                  <p className="metric-subtitle">System-wide schedule adherence across all active zones.</p>
                </div>

                <div className="analytics-card">
                  <h3>Daily Passenger Volume</h3>
                  <div className="metric-highlight">
                    <span className="big-number">4,280</span>
                    <span className="trend-down">↓ -2% vs yesterday</span>
                  </div>
                  <p className="metric-subtitle">Total estimated student boardings tracked via driver inputs.</p>
                </div>
              </div>

              {/* Bottom Row: Charts */}
              <div className="analytics-grid">
                
                {/* CSS Bar Chart */}
                <div className="analytics-card">
                  <h3>Peak Ridership by Time</h3>
                  <div className="bar-chart">
                    <div className="bar-col"><div className="bar" style={{height: '30%'}}></div><span className="bar-label">8 AM</span></div>
                    <div className="bar-col"><div className="bar" style={{height: '90%'}}></div><span className="bar-label">10 AM</span></div>
                    <div className="bar-col"><div className="bar" style={{height: '100%'}}></div><span className="bar-label">12 PM</span></div>
                    <div className="bar-col"><div className="bar" style={{height: '40%'}}></div><span className="bar-label">2 PM</span></div>
                    <div className="bar-col"><div className="bar" style={{height: '80%'}}></div><span className="bar-label">4 PM</span></div>
                    <div className="bar-col"><div className="bar" style={{height: '60%'}}></div><span className="bar-label">6 PM</span></div>
                  </div>
                  <p className="metric-subtitle">Highest volume observed during lunch transition (12 PM).</p>
                </div>

                {/* Progress Bars for Routes */}
                <div className="analytics-card">
                  <h3>Route Efficiency Scores</h3>
                  
                  <div className="route-stat">
                    <div className="route-stat-header"><span>Academic Loop (Rt 12)</span> <span>96%</span></div>
                    <div className="progress-track"><div className="progress-fill fill-green" style={{width: '96%'}}></div></div>
                  </div>

                  <div className="route-stat">
                    <div className="route-stat-header"><span>Faculty Line (Rt 109)</span> <span>88%</span></div>
                    <div className="progress-track"><div className="progress-fill fill-blue" style={{width: '88%'}}></div></div>
                  </div>

                  <div className="route-stat">
                    <div className="route-stat-header"><span>Hostel Express (Rt 08)</span> <span style={{color: '#d97706'}}>65%</span></div>
                    <div className="progress-track"><div className="progress-fill fill-orange" style={{width: '65%'}}></div></div>
                  </div>
                  
                  <p className="metric-subtitle" style={{marginTop: '16px', color: '#d97706', fontWeight: 'bold'}}>
                    Action Required: Hostel Express is consistently delayed due to Oval Ground traffic.
                  </p>
                </div>

              </div>
            </div>
          )}
        </main>
      </div>

      {/* ================= NEW DISPATCH MODAL (Remains unchanged) ================= */}
      {showDispatchModal && (
        <div className="modal-overlay" onClick={() => setShowDispatchModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3>Dispatch New Bus</h3>
            <div className="form-group"><label>Assign Bus ID</label><input type="text" placeholder="e.g. 705" value={newBus.id} onChange={(e) => setNewBus({...newBus, id: e.target.value})} /></div>
            <div className="form-group"><label>Select Route</label><select value={newBus.name} onChange={(e) => setNewBus({...newBus, name: e.target.value})}><option value="Academic Loop">Academic Loop</option><option value="Hostel Express">Hostel Express</option><option value="Special Event Shuttle">Special Event Shuttle</option></select></div>
            <div className="form-group"><label>Assign Driver Name</label><input type="text" placeholder="e.g. Ramesh Kumar" value={newBus.driver} onChange={(e) => setNewBus({...newBus, driver: e.target.value})} /></div>
            <div className="modal-actions">
              <button onClick={() => setShowDispatchModal(false)} style={{ padding: '8px 16px', background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', fontWeight: 'bold' }}>Cancel</button>
              <button onClick={handleDispatchSubmit} style={{ padding: '8px 16px', background: '#1d4ed8', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Dispatch Vehicle</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}