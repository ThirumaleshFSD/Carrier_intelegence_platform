import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

const RecruiterDashboard = () => {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');
    
    const [profile, setProfile] = useState(null);
    const [jobs, setJobs] = useState([]);
    
    // Modal States
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showJobModal, setShowJobModal] = useState(false);
    
    // Form States
    const [profileForm, setProfileForm] = useState({ name: '', location: '', website: '', packageOffered: '' });
    const [jobForm, setJobForm] = useState({ title: '', description: '', minCgpa: '', requirements: '', location: '' });

    // Fake data for candidates UI
    const candidates = [
        { name: 'John Doe', role: 'Frontend Intern', cgpa: '8.5', status: 'Applied' },
        { name: 'Jane Smith', role: 'Java Developer', cgpa: '9.0', status: 'Shortlisted' }
    ];

    const fetchDashboardData = async () => {
        try {
            const profRes = await api.get('/companies/profile');
            const comp = profRes.data.data;
            setProfile(comp);
            setProfileForm({ name: comp.name || '', location: comp.location || '', website: comp.website || '', packageOffered: comp.packageOffered || '' });

            if (comp.id) {
                const jobsRes = await api.get(`/jobs/company/${comp.id}`);
                setJobs(jobsRes.data.data || []);
            }
        } catch (err) {
            console.error("Failed to load recruiter data", err);
        }
    };

    useEffect(() => {
        if (!localStorage.getItem('token') || role !== 'RECRUITER') {
            navigate('/login');
            return;
        }
        fetchDashboardData();
    }, [navigate, role]);

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/companies/profile', profileForm);
            setShowProfileModal(false);
            fetchDashboardData(); // Refresh UI
        } catch (err) {
            console.error(err);
            alert("Failed to update profile");
        }
    };

    const handleJobSubmit = async (e) => {
        e.preventDefault();
        try {
            const jobData = {
                ...jobForm,
                minCgpa: parseFloat(jobForm.minCgpa)
            };
            await api.post('/jobs', jobData);
            setShowJobModal(false);
            setJobForm({ title: '', description: '', minCgpa: '', requirements: '', location: '' });
            fetchDashboardData(); // Refresh UI
        } catch (err) {
            console.error(err);
            alert("Failed to post job");
        }
    };

    return (
        <div style={{ paddingBottom: '2rem' }}>
            <div className="container" style={{ maxWidth: '1400px' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>
                    Recruiter Portal: {profile?.name || 'My Company'}
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
                    
                    {/* Left Column */}
                    <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="card">
                            <h3>Company Profile</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Location: {profile?.location || 'Not set'}</p>
                            <p style={{ color: 'var(--text-muted)' }}>Package: {profile?.packageOffered || 'Not set'}</p>
                            <p style={{ color: 'var(--text-muted)' }}>Website: {profile?.website || 'Not set'}</p>
                            <button className="btn" style={{ marginTop: '1rem' }} onClick={() => setShowProfileModal(true)}>Edit Profile</button>
                        </div>

                        <div className="card">
                            <h3>Actions</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                                <button className="btn" onClick={() => setShowJobModal(true)}>Post a New Job</button>
                                <button className="btn" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>Search Candidates</button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div style={{ gridColumn: 'span 8', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="card">
                            <h3>Active Job Postings ({jobs.length})</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                                {jobs.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No active job postings.</p> : null}
                                {jobs.map(job => (
                                    <div key={job.id} style={{ padding: '1rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '0.5rem', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <h4 style={{ margin: 0 }}>{job.title}</h4>
                                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Min CGPA: {job.minCgpa} | {job.location}</p>
                                        </div>
                                        <span style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', borderRadius: '1rem', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)' }}>Active</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="card" style={{ flex: 1 }}>
                            <h3>Recent Applicants</h3>
                            <div style={{ marginTop: '1rem' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                            <th style={{ padding: '0.5rem' }}>Candidate</th>
                                            <th style={{ padding: '0.5rem' }}>Role</th>
                                            <th style={{ padding: '0.5rem' }}>CGPA</th>
                                            <th style={{ padding: '0.5rem' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {candidates.map((c, i) => (
                                            <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <td style={{ padding: '1rem 0.5rem' }}>{c.name}</td>
                                                <td style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>{c.role}</td>
                                                <td style={{ padding: '1rem 0.5rem' }}>{c.cgpa}</td>
                                                <td style={{ padding: '1rem 0.5rem' }}>
                                                    <span style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', borderRadius: '1rem', background: c.status === 'Applied' ? 'rgba(79, 70, 229, 0.2)' : 'rgba(16, 185, 129, 0.2)', color: c.status === 'Applied' ? 'var(--primary)' : 'var(--success)' }}>
                                                        {c.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {showProfileModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
                        <h3>Edit Company Profile</h3>
                        <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            <input type="text" placeholder="Company Name" required className="input" value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="text" placeholder="Location" className="input" value={profileForm.location} onChange={e => setProfileForm({...profileForm, location: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="text" placeholder="Website URL" className="input" value={profileForm.website} onChange={e => setProfileForm({...profileForm, website: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="text" placeholder="Package Offered (e.g. 15 LPA)" className="input" value={profileForm.packageOffered} onChange={e => setProfileForm({...profileForm, packageOffered: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" className="btn" style={{ flex: 1 }}>Save</button>
                                <button type="button" className="btn" style={{ flex: 1, background: 'transparent', border: '1px solid var(--border)' }} onClick={() => setShowProfileModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showJobModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
                        <h3>Post a New Job</h3>
                        <form onSubmit={handleJobSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            <input type="text" placeholder="Job Title" required className="input" value={jobForm.title} onChange={e => setJobForm({...jobForm, title: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <textarea placeholder="Job Description" required className="input" value={jobForm.description} onChange={e => setJobForm({...jobForm, description: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white', minHeight: '100px' }} />
                            <input type="text" placeholder="Location" required className="input" value={jobForm.location} onChange={e => setJobForm({...jobForm, location: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="number" step="0.1" placeholder="Minimum CGPA Required" required className="input" value={jobForm.minCgpa} onChange={e => setJobForm({...jobForm, minCgpa: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="text" placeholder="Requirements (comma separated)" className="input" value={jobForm.requirements} onChange={e => setJobForm({...jobForm, requirements: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" className="btn" style={{ flex: 1 }}>Post Job</button>
                                <button type="button" className="btn" style={{ flex: 1, background: 'transparent', border: '1px solid var(--border)' }} onClick={() => setShowJobModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RecruiterDashboard;
