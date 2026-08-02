import React, { useEffect, useState } from 'react';
import api from '../../api';

const Analytics = () => {
    const [stats, setStats] = useState({ totalStudents: 0, totalJobs: 0, totalApplications: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/analytics/admin');
                setStats(res.data.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>Platform Analytics</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <h3>Total Students</h3>
                    <h1 style={{ color: 'var(--primary)', fontSize: '3rem', margin: '1rem 0' }}>{stats.totalStudents}</h1>
                </div>
                <div className="card">
                    <h3>Active Jobs</h3>
                    <h1 style={{ color: 'var(--success)', fontSize: '3rem', margin: '1rem 0' }}>{stats.totalJobs}</h1>
                </div>
                <div className="card">
                    <h3>Applications Processed</h3>
                    <h1 style={{ color: 'var(--text-main)', fontSize: '3rem', margin: '1rem 0' }}>{stats.totalApplications}</h1>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
