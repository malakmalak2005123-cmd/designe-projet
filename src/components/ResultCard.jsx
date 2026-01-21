import React from 'react';
import { Star, MapPin, Heart } from 'lucide-react';

const ResultCard = ({ image, name, location, rating, reviews, price, description, duration, type }) => {
    return (
        <div className="card flex" style={{ flexDirection: 'row', height: '220px', overflow: 'hidden' }}>
            <div style={{ width: '35%', position: 'relative' }}>
                <img
                    src={image}
                    alt={name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button style={{
                    position: 'absolute',
                    top: '0.5rem',
                    right: '0.5rem',
                    background: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    padding: '0.5rem',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    <Heart size={18} color="var(--color-text-secondary)" />
                </button>
            </div>

            <div style={{ width: '65%', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                    <div className="flex justify-between items-start">
                        <div>
                            <span style={{
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                color: 'var(--color-text-secondary)',
                                fontWeight: '600'
                            }}>
                                {type} • {duration}
                            </span>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginTop: '0.25rem' }}>{name}</h3>
                        </div>
                        <div className="flex items-center gap-1" style={{ backgroundColor: '#f0fdf4', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                            <Star size={16} fill="#2E7D32" color="#2E7D32" />
                            <span style={{ fontWeight: '700', color: '#1b5e20' }}>{rating}</span>
                            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>({reviews})</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)', margin: '0.5rem 0 1rem' }}>
                        <MapPin size={16} />
                        <span>{location}</span>
                    </div>

                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {description}
                    </p>
                </div>

                <div className="flex justify-between items-end">
                    <div>
                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>From</span>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-primary)' }}>{price}</div>
                    </div>
                    <button className="btn btn-primary">View Deal</button>
                </div>
            </div>
        </div>
    );
};

export default ResultCard;
