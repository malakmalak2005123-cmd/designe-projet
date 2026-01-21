import React from 'react';
import { Search, Calendar, DollarSign, MapPin, ArrowRight } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';

const Home = () => {
    const popularDestinations = [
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
        },
        {
            id: 3,
            name: 'Machu Picchu, Peru',
            location: 'Cusco Region',
            rating: 4.9,
            price: '$1,800',
            image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 4,
            name: 'Reykjavik, Iceland',
            location: 'Capital Region',
            rating: 4.7,
            price: '$2,100',
            image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    return (
        <div>
            {/* Hero Section */}
            <section className="hero relative flex items-center justify-center text-center" style={{
                height: '85vh',
                color: 'white',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '0 var(--spacing-md)'
            }}>
                <div className="container relative z-10">
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                        fontWeight: '800',
                        marginBottom: 'var(--spacing-md)',
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                    }}>
                        Discover Your Next Adventure
                    </h1>
                    <p style={{
                        fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
                        marginBottom: 'var(--spacing-2xl)',
                        maxWidth: '700px',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                    }}>
                        Explore the world's most breathtaking destinations with our curated travel guides.
                    </p>

                    {/* Search Bar */}
                    <div className="search-bar" style={{
                        backgroundColor: 'white',
                        padding: 'var(--spacing-sm)',
                        borderRadius: 'var(--radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        maxWidth: '800px',
                        margin: '0 auto',
                        boxShadow: 'var(--shadow-lg)',
                        flexWrap: 'wrap',
                        gap: '0.5rem'
                    }}>
                        <div className="search-input flex items-center gap-2" style={{ flex: 1, padding: '0.5rem 1rem', borderRight: '1px solid #eee' }}>
                            <MapPin size={20} className="text-gray-400" color="var(--color-text-secondary)" />
                            <input type="text" placeholder="Where to?" style={{ border: 'none', outline: 'none', width: '100%', fontSize: '1rem' }} />
                        </div>
                        <div className="search-input flex items-center gap-2" style={{ flex: 1, padding: '0.5rem 1rem', borderRight: '1px solid #eee' }}>
                            <Calendar size={20} className="text-gray-400" color="var(--color-text-secondary)" />
                            <input type="text" placeholder="Dates" style={{ border: 'none', outline: 'none', width: '100%', fontSize: '1rem' }} />
                        </div>
                        <div className="search-input flex items-center gap-2" style={{ flex: 1, padding: '0.5rem 1rem' }}>
                            <DollarSign size={20} className="text-gray-400" color="var(--color-text-secondary)" />
                            <input type="text" placeholder="Budget" style={{ border: 'none', outline: 'none', width: '100%', fontSize: '1rem' }} />
                        </div>
                        <button className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.125rem' }}>
                            Search
                        </button>
                    </div>
                </div>
            </section>

            {/* Popular Destinations */}
            <section className="container" style={{ padding: '5rem 1rem' }}>
                <div className="flex justify-between items-end" style={{ marginBottom: '3rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Popular Destinations</h2>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem' }}>Curated selection of the most visited places.</p>
                    </div>
                    <button className="btn btn-secondary flex items-center gap-2">
                        View All <ArrowRight size={18} />
                    </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {popularDestinations.map((dest) => (
                        <DestinationCard key={dest.id} {...dest} />
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '5rem 1rem', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Ready to Plan Your Trip?</h2>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                        Start building your itinerary today and get personalized recommendations based on your preferences.
                    </p>
                    <button className="btn" style={{
                        backgroundColor: 'white',
                        color: 'var(--color-primary)',
                        padding: '1rem 3rem',
                        fontSize: '1.25rem',
                        fontWeight: '700'
                    }}>
                        Plan Your Trip
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Home;
