import React from 'react';
import './AdminApp.css';

export default function AdminApp() {
  return (
    <div className="admin-container">
      {/* Left Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo-area">
          <div className="admin-logo-icon">🧭</div>
          <div>
            <div className="admin-logo-text">Kinetic Fleet</div>
            <div className="admin-logo-sub">Digital Concierge</div>
          </div>
        </div>

        <nav className="admin-nav">
          <div className="admin-nav-item active">
            <span>📊</span> Live Overview
          </div>
          <div className="admin-nav-item">
            <span>🗺️</span> Route Management
          </div>
          <div className="admin-nav-item">
            <span>🚌</span> Fleet Status
          </div>
          <div className="admin-nav-item">
            <span>📈</span> Analytics
          </div>
          <div className="admin-nav-item">
            <span>⚙️</span> System Settings
          </div>
        </nav>

        <button className="dispatch-btn">
          <span>⊕</span> New Dispatch
        </button>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main-wrapper">
        
        {/* Top Header */}
        <header className="admin-header">
          <div className="admin-search">
            <span>🔍</span>
            <input type="text" placeholder="Search buses, routes, or drivers..." />
          </div>

          <div className="admin-header-right">
            <div className="admin-icons">
              <span>🔔</span>
              <span>❓</span>
            </div>
            <div className="admin-profile">
              <div className="profile-text">
                <div className="profile-name">Kaparapu Suchitra</div>
                <div className="profile-role">23JE0459</div>
              </div>
              <div className="profile-avatar">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Suchitra" alt="Profile" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="admin-content">
          
          <div className="page-header">
            <div className="page-title">
              <h1>Live Overview</h1>
              <p>Real-time telemetry and dispatch status across campus zones.</p>
            </div>
            <div className="status-pills">
              <div className="status-pill">
                <div className="dot green"></div> 24 ACTIVE BUSES
              </div>
              <div className="status-pill">
                <div className="dot orange"></div> 2 DELAYED
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="admin-map-container">
            <div className="map-activity-card">
              <div className="activity-title">ROUTE ACTIVITY</div>
              
              <div className="activity-item">
                <div className="dot blue" style={{marginTop: '4px'}}></div>
                <div className="activity-text">
                  <h4>North Loop - Bus 402</h4>
                  <p>Arriving at Science Plaza</p>
                </div>
              </div>
              
              <div className="activity-item">
                <div className="dot blue" style={{marginTop: '4px'}}></div>
                <div className="activity-text">
                  <h4>Commuter Express - Bus 109</h4>
                  <p>Leaving Main Terminal</p>
                </div>
              </div>

              <div className="activity-item">
                <div className="dot orange" style={{marginTop: '4px'}}></div>
                <div className="activity-text">
                  <h4>East Shuttle - Bus 215</h4>
                  <p>Delayed (Traffic) +4m</p>
                </div>
              </div>
            </div>

            <div className="map-zoom-controls">
              <button className="action-btn" style={{padding: '12px 16px', fontSize: '18px'}}>+</button>
              <button className="action-btn" style={{padding: '12px 16px', fontSize: '18px'}}>−</button>
              <button className="action-btn" style={{padding: '12px', background: '#1d4ed8', color: 'white', border: 'none'}}>🎯</button>
            </div>
          </div>

          {/* Fleet Registry Table */}
          <div className="fleet-registry">
            <div className="registry-header">
              <h2>Active Fleet Registry</h2>
              <div className="registry-actions">
                <button className="action-btn">≡ Filter</button>
                <button className="action-btn">↓ Export CSV</button>
              </div>
            </div>

            <div className="table-header">
              <div>BUS ID</div>
              <div>DRIVER NAME</div>
              <div>CURRENT SPEED</div>
              <div>NEXT STOP</div>
              <div>STATUS</div>
              <div>ACTION</div>
            </div>

            {/* Row 1 */}
            <div className="table-row">
              <div className="bus-id-group">
                <span className="bus-id-badge">402</span>
                <span className="bus-name">North Loop A</span>
              </div>
              <div className="driver-group">
                <div className="driver-avatar"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" alt="Driver" /></div>
                <span className="driver-name">Elena Rodriguez</span>
              </div>
              <div className="speed-value">22 <span>MPH</span></div>
              <div className="stop-name">Science Plaza - West</div>
              <div><span className="status-badge on-time">ON-TIME</span></div>
              <div className="action-menu">⋮</div>
            </div>

            {/* Row 2 */}
            <div className="table-row">
              <div className="bus-id-group">
                <span className="bus-id-badge">215</span>
                <span className="bus-name">East Shuttle</span>
              </div>
              <div className="driver-group">
                <div className="driver-avatar"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" alt="Driver" /></div>
                <span className="driver-name">Marcus Chen</span>
              </div>
              <div className="speed-value warning">12 <span>MPH</span></div>
              <div className="stop-name">Medical Center North</div>
              <div><span className="status-badge delayed">DELAYED</span></div>
              <div className="action-menu">⋮</div>
            </div>

            {/* Row 3 */}
            <div className="table-row">
              <div className="bus-id-group">
                <span className="bus-id-badge">109</span>
                <span className="bus-name">Commuter Exp</span>
              </div>
              <div className="driver-group">
                <div className="driver-avatar"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Driver" /></div>
                <span className="driver-name">Sarah Jenkins</span>
              </div>
              <div className="speed-value">34 <span>MPH</span></div>
              <div className="stop-name">Main Library</div>
              <div><span className="status-badge on-time">ON-TIME</span></div>
              <div className="action-menu">⋮</div>
            </div>

            {/* Row 4 */}
            <div className="table-row">
              <div className="bus-id-group">
                <span className="bus-id-badge">331</span>
                <span className="bus-name">Athletic Circ</span>
              </div>
              <div className="driver-group">
                <div className="driver-avatar"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=David" alt="Driver" /></div>
                <span className="driver-name">David Miller</span>
              </div>
              <div className="speed-value">18 <span>MPH</span></div>
              <div className="stop-name">Varsity Stadium</div>
              <div><span className="status-badge on-time">ON-TIME</span></div>
              <div className="action-menu">⋮</div>
            </div>

            <div className="floating-action-btn">⚡</div>

            <div className="pagination-area">
              <div className="pagination-text">Showing 4 of 24 active buses</div>
              <div className="pagination-controls">
                <button className="page-btn">‹</button>
                <button className="page-btn active">1</button>
                <button className="page-btn">2</button>
                <button className="page-btn">›</button>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}