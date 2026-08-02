import React, { useEffect, useState } from 'react';
import api from '../../api';

const InterviewModule = () => {
    const role = localStorage.getItem('role');
    const [interviews, setInterviews] = useState([]);
    
    // Schedule form (for recruiter only right now)
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ studentId: '', jobId: '', date: '', mode: 'ONLINE' });
    const [jobs, setJobs] = useState([]); // to select a job when scheduling

    const fetchInterviews = async () => {
        try {
            if (role === 'STUDENT') {
                const res = await api.get('/interviews/student');
                setInterviews(res.data.data || []);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const fetchJobs = async () => {
        try {
            const profRes = await api.get('/companies/profile');
            if (profRes.data.data.id) {
                const res = await api.get(`/jobs/company/${profRes.data.data.id}`);
                setJobs(res.data.data || []);
            }
        } catch(err) {}
    };

    useEffect(() => {
        fetchInterviews();
        if (role === 'RECRUITER') {
            fetchJobs();
        }
    }, [role]);

    const handleSchedule = async (e) => {
        e.preventDefault();
        try {
            await api.post('/interviews/schedule', {
                ...form,
                studentId: parseInt(form.studentId),
                jobId: parseInt(form.jobId)
            });
            setShowModal(false);
            fetchInterviews();
            alert("Interview Scheduled Successfully!");
        } catch (err) {
            console.error(err);
            alert("Failed to schedule interview. Check if Student ID exists.");
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--text-main)' }}>Interview Hub</h2>
                {role === 'RECRUITER' && (
                    <button className="btn" onClick={() => setShowModal(true)}>Schedule Interview</button>
                )}
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <h3>My Interviews</h3>
                    {interviews.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)' }}>No upcoming interviews scheduled yet.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            {interviews.map(inv => (
                                <div key={inv.id} style={{ padding: '1rem', borderLeft: '3px solid var(--primary)', background: 'rgba(79, 70, 229, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h4 style={{ margin: 0 }}>{inv.jobTitle} - {inv.companyName}</h4>
                                        <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)' }}>{new Date(inv.date).toLocaleString()} | {inv.mode}</p>
                                        <a href={inv.meetingLink} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'none' }}>
                                            📹 Join Google Meet
                                        </a>
                                    </div>
                                    <span style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', borderRadius: '1rem', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)' }}>
                                        {inv.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Schedule Modal */}
            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
                        <h3>Schedule Interview</h3>
                        <form onSubmit={handleSchedule} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            
                            <select required className="input" value={form.jobId} onChange={e => setForm({...form, jobId: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }}>
                                <option value="" disabled>Select Job</option>
                                {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
                            </select>

                            <input type="number" placeholder="Student ID" required className="input" value={form.studentId} onChange={e => setForm({...form, studentId: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            
                            <input type="datetime-local" required className="input" value={form.date} onChange={e => setForm({...form, date: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" className="btn" style={{ flex: 1 }}>Schedule</button>
                                <button type="button" className="btn" style={{ flex: 1, background: 'transparent', border: '1px solid var(--border)' }} onClick={() => setShowModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InterviewModule;
