import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentApp from './StudentApp';
import DriverApp from './DriverApp';
import AdminApp from './AdminApp';

// This is your new Main Menu component
function MainMenu() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Campus Transit System</h1>
      <p style={styles.subtitle}>Select a module to view</p>

      <div style={styles.cardContainer}>
        {/* Notice we use <Link to="/..."> now! */}
        <Link to="/student" style={{...styles.card, borderTop: '5px solid #2563eb', textDecoration: 'none'}}>
          <h2 style={styles.cardTitle}>Student Portal</h2>
          <p style={styles.cardText}>Live tracking, schedules, and route alerts.</p>
        </Link>

        <Link to="/driver" style={{...styles.card, borderTop: '5px solid #d97706', textDecoration: 'none'}}>
          <h2 style={styles.cardTitle}>Driver Console</h2>
          <p style={styles.cardText}>Trip management and live status updates.</p>
        </Link>

        <Link to="/admin" style={{...styles.card, borderTop: '5px solid #10b981', textDecoration: 'none'}}>
          <h2 style={styles.cardTitle}>Admin Dashboard</h2>
          <p style={styles.cardText}>Fleet overview, telemetry, and analytics.</p>
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/student" element={<StudentApp />} />
        <Route path="/driver" element={<DriverApp />} />
        <Route path="/admin" element={<AdminApp />} />
      </Routes>
    </Router>
  );
}

// Styles for the menu
const styles = {
  container: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    height: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'sans-serif', padding: '20px'
  },
  title: { fontSize: '36px', fontWeight: 'bold', color: '#111827', marginBottom: '10px' },
  subtitle: { fontSize: '18px', color: '#6b7280', marginBottom: '40px' },
  cardContainer: { display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' },
  card: {
    backgroundColor: 'white', padding: '30px', borderRadius: '12px',
    width: '280px', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    transition: 'transform 0.2s', textAlign: 'center', display: 'block'
  },
  cardTitle: { fontSize: '20px', color: '#1f2937', marginBottom: '12px' },
  cardText: { fontSize: '14px', color: '#6b7280', lineHeight: '1.5' }
};