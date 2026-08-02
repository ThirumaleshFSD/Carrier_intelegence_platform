import React from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <nav className="navbar">
                <div className="navbar-brand">CareerIQ</div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => navigate('/login')} className="btn" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>Log In</button>
                    <button onClick={() => navigate('/register')} className="btn">Sign Up</button>
                </div>
            </nav>

            <main style={{ flex: 1, padding: '4rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <h1 style={{ fontSize: '4rem', background: 'linear-gradient(to right, #60A5FA, #A78BFA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1.5rem' }}>
                    Launch Your Dream Career
                </h1>
                <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto 3rem auto', color: 'var(--text-muted)' }}>
                    CareerIQ is the intelligent placement platform helping students become placement-ready through skill analysis, personalized roadmaps, and recruiter-driven job matching.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button onClick={() => navigate('/register')} className="btn" style={{ fontSize: '1.25rem', padding: '1rem 2.5rem' }}>Get Started</button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '5rem', width: '100%', maxWidth: '1200px' }}>
                    <div className="card">
                        <h3 style={{ color: 'var(--primary)', fontSize: '2rem' }}>10K+</h3>
                        <p>Active Students</p>
                    </div>
                    <div className="card">
                        <h3 style={{ color: 'var(--primary)', fontSize: '2rem' }}>500+</h3>
                        <p>Top Companies</p>
                    </div>
                    <div className="card">
                        <h3 style={{ color: 'var(--primary)', fontSize: '2rem' }}>95%</h3>
                        <p>Placement Rate</p>
                    </div>
                </div>
            </main>
            
            <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid var(--border)', background: 'rgba(30, 41, 59, 0.5)' }}>
                <p>&copy; 2026 CareerIQ Platform. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Landing;
