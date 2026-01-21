import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import L from 'leaflet';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const MapPage = () => {
    const [activeLocation, setActiveLocation] = useState(null);

    const locations = [
        { id: 1, name: 'Kyoto', position: [35.0116, 135.7681], type: 'Cultural', rating: 4.9, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 2, name: 'Santorini', position: [36.3932, 25.4615], type: 'Adventure', rating: 4.8, image: 'https://images.unsplash.com/photo-1613395877344-13d4c79e4284?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 3, name: 'Machu Picchu', position: [-13.1631, -72.5450], type: 'Adventure', rating: 5.0, image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 4, name: 'Reykjavik', position: [64.1466, -21.9426], type: 'Nature', rating: 4.7, image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 5, name: 'Tokyo', position: [35.6762, 139.6503], type: 'Food', rating: 4.9, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 6, name: 'Paris', position: [48.8566, 2.3522], type: 'Cultural', rating: 4.8, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 7, name: 'New York', position: [40.7128, -74.0060], type: 'City', rating: 4.7, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
    ];

    return (
        <div style={{ height: 'calc(100vh - 64px)', display: 'flex' }}>
            {/* Sidebar List */}
            <div style={{ width: '400px', overflowY: 'auto', borderRight: '1px solid var(--color-border)', backgroundColor: 'white', zIndex: 10 }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>Explore Map</h2>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search locations..."
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                    <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                        {['All', 'Cultural', 'Nature', 'Adventure', 'Food'].map(filter => (
                            <button
                                key={filter}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: 'var(--radius-full)',
                                    border: '1px solid var(--color-border)',
                                    backgroundColor: 'white',
                                    whiteSpace: 'nowrap',
                                    fontSize: '0.875rem'
                                }}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ padding: '1rem' }}>
                    {locations.map(loc => (
                        <div
                            key={loc.id}
                            className="card"
                            style={{
                                display: 'flex',
                                gap: '1rem',
                                padding: '1rem',
                                marginBottom: '1rem',
                                cursor: 'pointer',
                                border: activeLocation === loc.id ? '2px solid var(--color-primary)' : 'none'
                            }}
                            onClick={() => setActiveLocation(loc.id)}
                        >
                            <img src={loc.image} alt={loc.name} style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
                            <div>
                                <h3 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{loc.name}</h3>
                                <div className="flex items-center gap-1" style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                                    <Star size={14} fill="#FFD700" color="#FFD700" />
                                    <span>{loc.rating}</span>
                                    <span>• {loc.type}</span>
                                </div>
                                <button style={{ color: 'var(--color-primary)', fontWeight: '600', fontSize: '0.875rem', background: 'none', border: 'none', padding: 0 }}>
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Map */}
            <div style={{ flex: 1 }}>
                <MapContainer center={[20, 0]} zoom={2} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    />
                    {locations.map(loc => (
                        <Marker
                            key={loc.id}
                            position={loc.position}
                            eventHandlers={{
                                click: () => setActiveLocation(loc.id),
                            }}
                        >
                            <Popup>
                                <div style={{ width: '200px' }}>
                                    <img src={loc.image} alt={loc.name} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '0.5rem' }} />
                                    <h3 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{loc.name}</h3>
                                    <div className="flex justify-between items-center">
                                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{loc.type}</span>
                                        <div className="flex items-center gap-1" style={{ fontSize: '0.875rem' }}>
                                            <Star size={12} fill="#FFD700" color="#FFD700" />
                                            <span>{loc.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
};

export default MapPage;
