import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

const Dashboard = () => {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');
    const [profile, setProfile] = useState(null);
    const [score, setScore] = useState(null);
    const [notifications, setNotifications] = useState([]);
    
    // Fake data for UI structure
    const tasks = [
        { id: 1, title: 'Learn Docker', type: 'Course', status: 'In Progress' },
        { id: 2, title: 'Solve 2 LeetCode problems', type: 'Coding', status: 'Pending' }
    ];

    const coding = {
        streak: 5,
        solved: 120,
        goal: '5/7 this week'
    };

    const interviews = [
        { company: 'Google', date: 'Oct 25, 2026', link: 'meet.google.com/abc' }
    ];

    useEffect(() => {
        if (!localStorage.getItem('token')) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                if (role === 'STUDENT') {
                    const profRes = await api.get('/student/profile');
                    setProfile(profRes.data.data);
                    
                    const scoreRes = await api.get('/readiness/score');
                    setScore(scoreRes.data.data);

                    const notifRes = await api.get('/notifications');
                    setNotifications(notifRes.data.data || []);
                } else if (role === 'RECRUITER') {
                    navigate('/recruiter-dashboard'); // Will implement later
                }
            } catch (err) {
                console.error(err);
            }
        };

        fetchData();
    }, [navigate, role]);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <div style={{ paddingBottom: '2rem' }}>

            <div className="container" style={{ maxWidth: '1400px' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>
                    Welcome back, {profile?.name || 'Student'}! 👋
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
                    
                    {/* Readiness Score (Takes 4 cols) */}
                    <div className="card" style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <h3>Readiness Score</h3>
                        <div style={{ position: 'relative', width: '150px', height: '150px', borderRadius: '50%', background: 'conic-gradient(var(--success) 82%, var(--border) 0)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '2rem 0' }}>
                            <div style={{ position: 'absolute', width: '130px', height: '130px', background: 'var(--surface)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <h1 style={{ margin: 0, fontSize: '2.5rem', color: 'var(--success)' }}>{score ? score.finalScore : '82%'}</h1>
                            </div>
                        </div>
                        <p style={{ color: 'var(--text-muted)' }}>Resume: {score?.resume || '20/20'}</p>
                        <p style={{ color: 'var(--text-muted)' }}>CGPA: {score?.cgpa || '18/20'}</p>
                        <p style={{ color: 'var(--text-muted)' }}>Profile: {score?.profile || '20/20'}</p>
                        
                        <div style={{ width: '100%', marginTop: '1.5rem' }}>
                            <h4 style={{ color: 'var(--error)' }}>Missing Skills</h4>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(239, 68, 68, 0.2)', color: 'var(--error)', borderRadius: '1rem', fontSize: '0.8rem' }}>Docker</span>
                                <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(239, 68, 68, 0.2)', color: 'var(--error)', borderRadius: '1rem', fontSize: '0.8rem' }}>AWS</span>
                            </div>
                        </div>
                    </div>

                    {/* Middle Column (Takes 5 cols) */}
                    <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* Daily Coding Progress */}
                        <div className="card">
                            <h3>Daily Coding Progress 💻</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                                <div>
                                    <h2 style={{ color: 'var(--primary)', margin: '0' }}>{coding.streak} 🔥</h2>
                                    <p style={{ fontSize: '0.9rem' }}>Day Streak</p>
                                </div>
                                <div>
                                    <h2 style={{ color: 'var(--primary)', margin: '0' }}>{coding.solved}</h2>
                                    <p style={{ fontSize: '0.9rem' }}>Problems Solved</p>
                                </div>
                                <div>
                                    <h2 style={{ color: 'var(--primary)', margin: '0' }}>{coding.goal}</h2>
                                    <p style={{ fontSize: '0.9rem' }}>Weekly Goal</p>
                                </div>
                            </div>
                        </div>

                        {/* Learning Recommendations */}
                        <div className="card" style={{ flex: 1 }}>
                            <h3>Learning Roadmap 📚</h3>
                            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {tasks.map(task => (
                                    <div key={task.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '0.5rem', border: '1px solid var(--border)' }}>
                                        <div>
                                            <h4 style={{ margin: 0 }}>{task.title}</h4>
                                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{task.type}</p>
                                        </div>
                                        <span style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', borderRadius: '1rem', background: task.status === 'In Progress' ? 'rgba(79, 70, 229, 0.2)' : 'rgba(148, 163, 184, 0.2)', color: task.status === 'In Progress' ? 'var(--primary)' : 'var(--text-muted)' }}>
                                            {task.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Takes 3 cols) */}
                    <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* Upcoming Interviews */}
                        <div className="card" style={{ background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1), rgba(16, 185, 129, 0.1))' }}>
                            <h3>Upcoming Interviews 🗓️</h3>
                            {interviews.map((int, idx) => (
                                <div key={idx} style={{ marginTop: '1rem' }}>
                                    <h4 style={{ margin: '0 0 0.2rem 0' }}>{int.company}</h4>
                                    <p style={{ fontSize: '0.9rem', margin: '0 0 0.5rem 0', color: 'var(--text-muted)' }}>{int.date}</p>
                                    <a href={`https://${int.link}`} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 'bold' }}>Join Meet ↗</a>
                                </div>
                            ))}
                        </div>

                        {/* Recent Applications */}
                        <div className="card" style={{ flex: 1 }}>
                            <h3>Recent Applications 📝</h3>
                            <div style={{ marginTop: '1rem' }}>
                                <div style={{ borderLeft: '2px solid var(--border)', paddingLeft: '1rem', position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '-5px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)' }}></div>
                                    <h4 style={{ margin: '0 0 0.2rem 0' }}>Frontend Developer</h4>
                                    <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-muted)' }}>Amazon • Shortlisted</p>
                                </div>
                                <div style={{ borderLeft: '2px solid var(--border)', paddingLeft: '1rem', position: 'relative', marginTop: '1.5rem' }}>
                                    <div style={{ position: 'absolute', left: '-5px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                                    <h4 style={{ margin: '0 0 0.2rem 0' }}>Software Engineer Intern</h4>
                                    <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-muted)' }}>Microsoft • Applied</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
