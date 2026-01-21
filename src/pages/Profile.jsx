import React, { useState } from 'react';
import { User, Settings, Heart, MapPin, LogOut, Bell, Shield } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';

const Profile = () => {
    const [activeTab, setActiveTab] = useState('saved');

    const savedTrips = [
        {
            id: 1,
            name: 'Kyoto, Japan',
            location: 'Kansai Region',
            rating: 4.9,
            price: '$1,200',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 2,
            name: 'Santorini, Greece',
            location: 'Aegean Sea',
            rating: 4.8,
            price: '$1,500',
            image: 'https://images.unsplash.com/photo-1613395877344-13d4c79e4284?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    return (
        <div className="container" style={{ padding: '3rem 1rem' }}>
            <div className="flex gap-8 flex-col md:flex-row" style={{ alignItems: 'flex-start' }}>

                {/* Profile Sidebar */}
                <div className="card" style={{ width: '100%', maxWidth: '350px', padding: '2rem', textAlign: 'center' }}>
                    <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
                        <img
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                            alt="Profile"
                            style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '4px solid white', boxShadow: 'var(--shadow-md)' }}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: '5px',
                            right: '5px',
                            backgroundColor: '#10b981',
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            border: '2px solid white'
                        }}></div>
                    </div>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.25rem' }}>Sarah Jenkins</h2>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Travel Enthusiast • New York, USA</p>

                    <div className="flex justify-center gap-4" style={{ marginBottom: '2rem' }}>
                        <div className="text-center">
                            <div style={{ fontWeight: '700', fontSize: '1.25rem' }}>12</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Trips</div>
                        </div>
                        <div className="text-center">
                            <div style={{ fontWeight: '700', fontSize: '1.25rem' }}>48</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Reviews</div>
                        </div>
                        <div className="text-center">
                            <div style={{ fontWeight: '700', fontSize: '1.25rem' }}>156</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Photos</div>
                        </div>
                    </div>

                    <button className="btn btn-secondary w-full flex items-center justify-center gap-2" style={{ marginBottom: '1rem' }}>
                        <Settings size={18} /> Edit Profile
                    </button>
                    <button className="btn w-full flex items-center justify-center gap-2" style={{ backgroundColor: '#fee2e2', color: '#ef4444' }}>
                        <LogOut size={18} /> Sign Out
                    </button>
                </div>

                {/* Main Content */}
                <div style={{ flex: 1, width: '100%' }}>
                    {/* Tabs */}
                    <div className="flex gap-4" style={{ borderBottom: '1px solid var(--color-border)', marginBottom: '2rem' }}>
                        <button
                            onClick={() => setActiveTab('saved')}
                            style={{
                                padding: '1rem',
                                background: 'none',
                                border: 'none',
                                borderBottom: activeTab === 'saved' ? '2px solid var(--color-primary)' : 'none',
                                color: activeTab === 'saved' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                                fontWeight: '600',
                                fontSize: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Heart size={20} /> Saved Trips
                        </button>
                        <button
                            onClick={() => setActiveTab('settings')}
                            style={{
                                padding: '1rem',
                                background: 'none',
                                border: 'none',
                                borderBottom: activeTab === 'settings' ? '2px solid var(--color-primary)' : 'none',
                                color: activeTab === 'settings' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                                fontWeight: '600',
                                fontSize: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Settings size={20} /> Account Settings
                        </button>
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'saved' ? (
                        <div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Your Wishlist</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                                {savedTrips.map((trip) => (
                                    <DestinationCard key={trip.id} {...trip} />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="card" style={{ padding: '2rem' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Account Preferences</h3>

                            <div style={{ marginBottom: '2rem' }}>
                                <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Bell size={20} /> Notifications
                                </h4>
                                <div className="flex flex-col gap-3">
                                    <label className="flex items-center gap-3" style={{ cursor: 'pointer' }}>
                                        <input type="checkbox" defaultChecked />
                                        <span>Email me about special offers</span>
                                    </label>
                                    <label className="flex items-center gap-3" style={{ cursor: 'pointer' }}>
                                        <input type="checkbox" defaultChecked />
                                        <span>Notify me when prices drop</span>
                                    </label>
                                    <label className="flex items-center gap-3" style={{ cursor: 'pointer' }}>
                                        <input type="checkbox" />
                                        <span>Weekly travel newsletter</span>
                                    </label>
                                </div>
                            </div>

                            <div>
                                <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Shield size={20} /> Privacy & Security
                                </h4>
                                <div className="flex flex-col gap-4">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <div style={{ fontWeight: '500' }}>Profile Visibility</div>
                                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Control who can see your profile</div>
                                        </div>
                                        <select style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                                            <option>Public</option>
                                            <option>Friends Only</option>
                                            <option>Private</option>
                                        </select>
                                    </div>
                                    <button className="btn btn-secondary" style={{ width: 'fit-content' }}>Change Password</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
