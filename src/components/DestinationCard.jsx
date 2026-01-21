import React from 'react';
import { Star, MapPin } from 'lucide-react';

const DestinationCard = ({ image, name, location, rating, price }) => {
    return (
        <div className="card destination-card" style={{ cursor: 'pointer' }}>
            <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img
                    src={image}
                    alt={name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    backgroundColor: 'white',
                    padding: '0.25rem 0.5rem',
                    borderRadius: 'var(--radius-full)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    fontSize: '0.875rem',
                    fontWeight: '600'
                }}>
                    <Star size={14} fill="#FFD700" color="#FFD700" />
                    <span>{rating}</span>
                </div>
            </div>

            <div style={{ padding: '1rem' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{name}</h3>
                    <span style={{ color: 'var(--color-primary)', fontWeight: '700' }}>{price}</span>
                </div>

                <div className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    <MapPin size={16} />
                    <span>{location}</span>
                </div>

                <button className="btn btn-secondary w-full" style={{ fontSize: '0.875rem' }}>
                    View Details
                </button>
            </div>
        </div>
    );
};

export default DestinationCard;
