import React from 'react';

const AIModule = () => {
    return (
        <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>AI Career Coach <span style={{ fontSize: '1rem', background: 'var(--primary)', padding: '0.2rem 0.5rem', borderRadius: '1rem', color: 'white', verticalAlign: 'middle' }}>Beta</span></h2>
            <div className="card" style={{ background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1), rgba(16, 185, 129, 0.1))', textAlign: 'center', padding: '4rem 2rem' }}>
                <h1 style={{ fontSize: '4rem', margin: 0 }}>🤖</h1>
                <h3 style={{ marginTop: '1rem' }}>Your Personal AI Mentor is arriving soon!</h3>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '1rem auto' }}>
                    We are integrating advanced LLMs to provide real-time resume feedback, mock interview analysis, and personalized career path generation.
                </p>
                <button className="btn" disabled>Coming Soon</button>
            </div>
        </div>
    );
};

export default AIModule;
