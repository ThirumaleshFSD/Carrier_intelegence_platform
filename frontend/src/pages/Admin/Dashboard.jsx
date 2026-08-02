import React from 'react';

const AdminDashboard = () => {
    return (
        <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>Admin Portal</h2>
            <div className="card">
                <h3>System Overview</h3>
                <p>Welcome to the central admin panel. From here you can manage students, recruiters, and view global analytics.</p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button className="btn">Manage Users</button>
                    <button className="btn" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>System Settings</button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
