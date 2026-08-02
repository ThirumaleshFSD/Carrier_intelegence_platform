import React from 'react';

const PlacementTracker = () => {
    return (
        <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>Placement Tracker</h2>
            <div className="card">
                <h3>Application Pipeline</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                    <div style={{ flex: 1, textAlign: 'center', borderRight: '1px solid var(--border)' }}>
                        <h1 style={{ color: 'var(--text-main)' }}>12</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Applied</p>
                    </div>
                    <div style={{ flex: 1, textAlign: 'center', borderRight: '1px solid var(--border)' }}>
                        <h1 style={{ color: 'var(--primary)' }}>3</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Shortlisted</p>
                    </div>
                    <div style={{ flex: 1, textAlign: 'center', borderRight: '1px solid var(--border)' }}>
                        <h1 style={{ color: 'var(--success)' }}>1</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Offers</p>
                    </div>
                    <div style={{ flex: 1, textAlign: 'center' }}>
                        <h1 style={{ color: 'var(--error)' }}>2</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Rejected</p>
                    </div>
                </div>
            </div>
            
            <div className="card" style={{ marginTop: '2rem' }}>
                <h3>Application History</h3>
                <p style={{ color: 'var(--text-muted)' }}>List of recent applications will appear here.</p>
            </div>
        </div>
    );
};

export default PlacementTracker;
