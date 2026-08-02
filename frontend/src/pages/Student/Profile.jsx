import React, { useEffect, useState } from 'react';
import api from '../../api';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ college: '', branch: '', cgpa: '', github: '', linkedin: '', portfolio: '' });

    const fetchProfile = async () => {
        try {
            const res = await api.get('/student/profile');
            setProfile(res.data.data);
            setForm({
                college: res.data.data.college || '',
                branch: res.data.data.branch || '',
                cgpa: res.data.data.cgpa || '',
                github: res.data.data.github || '',
                linkedin: res.data.data.linkedin || '',
                portfolio: res.data.data.portfolio || ''
            });
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put('/student/profile', {
                ...form,
                cgpa: parseFloat(form.cgpa) || 0
            });
            setShowModal(false);
            fetchProfile(); // refresh UI
        } catch (err) {
            console.error(err);
            alert("Failed to update profile");
        }
    };
    
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2.5rem', margin: 0, color: 'var(--text-main)' }}>My Profile</h2>
                <button className="btn" onClick={() => setShowModal(true)}>Edit Profile</button>
            </div>
            
            <div className="card" style={{ maxWidth: '800px' }}>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', color: 'white' }}>
                        {profile?.name ? profile.name.charAt(0) : 'S'}
                    </div>
                    <div>
                        <h2>{profile?.name || 'Student Name'}</h2>
                        <p style={{ color: 'var(--text-muted)' }}>{profile?.college || 'No College'} | {profile?.branch || 'No Branch'}</p>
                        <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>CGPA: {profile?.cgpa || 'N/A'}</p>
                    </div>
                </div>
                
                <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                    <h3>Resume & Links</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                        <a href={profile?.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>🐙 GitHub: {profile?.github || 'Not set'}</a>
                        <a href={profile?.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>💼 LinkedIn: {profile?.linkedin || 'Not set'}</a>
                        <button className="btn" style={{ width: '200px', marginTop: '1rem' }}>Upload New Resume</button>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
                        <h3>Edit Student Profile</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            <input type="text" placeholder="College Name" className="input" value={form.college} onChange={e => setForm({...form, college: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="text" placeholder="Branch / Department" className="input" value={form.branch} onChange={e => setForm({...form, branch: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="number" step="0.1" placeholder="CGPA" className="input" value={form.cgpa} onChange={e => setForm({...form, cgpa: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="url" placeholder="GitHub URL" className="input" value={form.github} onChange={e => setForm({...form, github: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <input type="url" placeholder="LinkedIn URL" className="input" value={form.linkedin} onChange={e => setForm({...form, linkedin: e.target.value})} style={{ width: '100%', padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid var(--border)', background: 'var(--bg-main)', color: 'white' }} />
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" className="btn" style={{ flex: 1 }}>Save</button>
                                <button type="button" className="btn" style={{ flex: 1, background: 'transparent', border: '1px solid var(--border)' }} onClick={() => setShowModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
