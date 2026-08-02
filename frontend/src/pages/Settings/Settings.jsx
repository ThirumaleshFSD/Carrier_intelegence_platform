import React from 'react';

const Settings = () => {
    return (
        <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>Account Settings</h2>
            <div className="card" style={{ maxWidth: '600px' }}>
                <h3>Preferences</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Email Notifications</span>
                        <input type="checkbox" defaultChecked />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Push Notifications</span>
                        <input type="checkbox" defaultChecked />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Theme</span>
                        <select style={{ padding: '0.5rem', borderRadius: '0.5rem', background: 'var(--bg-main)', color: 'var(--text-main)', border: '1px solid var(--border)' }}>
                            <option>Dark Mode</option>
                            <option>Light Mode</option>
                            <option>System Default</option>
                        </select>
                    </div>
                </div>
                <button className="btn" style={{ marginTop: '2rem' }}>Save Changes</button>
            </div>
        </div>
    );
};

export default Settings;
