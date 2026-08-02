import React, { useEffect, useState } from 'react';
import api from '../../api';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifs = async () => {
            try {
                const res = await api.get('/notifications');
                setNotifications(res.data.data || []);
            } catch (err) {
                console.error(err);
            }
        };
        fetchNotifs();
    }, []);

    const markAsRead = async (id) => {
        try {
            await api.put(`/notifications/${id}/read`);
            setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--text-main)' }}>Notification Center</h2>
            <div className="card">
                {notifications.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)' }}>You have no new notifications.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {notifications.map(n => (
                            <div key={n.id} style={{ padding: '1rem', background: n.read ? 'transparent' : 'rgba(79, 70, 229, 0.1)', border: '1px solid var(--border)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h4 style={{ margin: '0 0 0.5rem 0' }}>{n.type}</h4>
                                    <p style={{ margin: 0, color: 'var(--text-muted)' }}>{n.message}</p>
                                </div>
                                {!n.read && (
                                    <button onClick={() => markAsRead(n.id)} className="btn" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Mark Read</button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notifications;
