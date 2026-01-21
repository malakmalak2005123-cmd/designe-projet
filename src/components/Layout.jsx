import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
                {children}
            </main>
            <footer style={{
                backgroundColor: 'var(--color-text-main)',
                color: 'white',
                padding: '3rem 0',
                marginTop: 'auto'
            }}>
                <div className="container text-center">
                    <p>&copy; 2024 TravelGuide. Inspired by Japan Travel.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
