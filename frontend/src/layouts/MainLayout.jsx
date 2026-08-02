import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const MainLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const role = localStorage.getItem('role') || 'STUDENT';

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const getNavLinks = () => {
        const commonLinks = [
            { path: '/notifications', label: 'Notifications', icon: '🔔' },
            { path: '/settings', label: 'Settings', icon: '⚙️' }
        ];

        if (role === 'STUDENT') {
            return [
                { path: '/dashboard', label: 'Dashboard', icon: '📊' },
                { path: '/profile', label: 'My Profile', icon: '👤' },
                { path: '/placement-tracker', label: 'Placement Tracker', icon: '📈' },
                { path: '/interviews', label: 'Interviews', icon: '🗓️' },
                { path: '/ai-module', label: 'AI Coach', icon: '🤖' },
                ...commonLinks
            ];
        } else if (role === 'RECRUITER') {
            return [
                { path: '/recruiter-dashboard', label: 'Company Portal', icon: '🏢' },
                { path: '/interviews', label: 'Interviews', icon: '🗓️' },
                ...commonLinks
            ];
        } else if (role === 'ADMIN' || role === 'SUPER_ADMIN') {
            return [
                { path: '/admin-dashboard', label: 'Admin Panel', icon: '🛠️' },
                { path: '/analytics', label: 'Analytics', icon: '📉' },
                ...commonLinks
            ];
        }
        return [];
    };

    const links = getNavLinks();

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-main)' }}>
            
            {/* Sidebar */}
            <aside style={{ width: '250px', background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '2rem 1.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', borderBottom: '1px solid var(--border)', cursor: 'pointer' }} onClick={() => navigate('/')}>
                    CareerIQ
                </div>
                
                <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {links.map((link, idx) => (
                        <div 
                            key={idx} 
                            onClick={() => navigate(link.path)}
                            style={{ 
                                padding: '0.8rem 1rem', 
                                borderRadius: '0.5rem', 
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                background: location.pathname === link.path ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
                                color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-main)',
                                fontWeight: location.pathname === link.path ? 'bold' : 'normal',
                                transition: 'all 0.2s'
                            }}
                        >
                            <span>{link.icon}</span>
                            <span>{link.label}</span>
                        </div>
                    ))}
                </nav>

                <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)' }}>
                    <button onClick={handleLogout} className="btn" style={{ width: '100%', background: 'transparent', border: '1px solid var(--error)', color: 'var(--error)' }}>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
                {/* Top Header */}
                <header style={{ height: '70px', background: 'var(--surface)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Role: <strong style={{ color: 'var(--primary)' }}>{role}</strong></span>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                            U
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div style={{ padding: '2rem', flex: 1 }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
