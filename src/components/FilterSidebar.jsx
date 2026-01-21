import React from 'react';
import { Sliders } from 'lucide-react';

const FilterSidebar = () => {
    return (
        <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '100px' }}>
            <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
                <Sliders size={20} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Filters</h3>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Price Range</h4>
                <input type="range" min="0" max="5000" className="w-full" />
                <div className="flex justify-between" style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                    <span>$0</span>
                    <span>$5,000+</span>
                </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Type</h4>
                <div className="flex flex-col gap-2">
                    {['City Tours', 'Nature & Wildlife', 'Adventure', 'Cultural', 'Food & Drink'].map((type) => (
                        <label key={type} className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
                            <input type="checkbox" />
                            <span>{type}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Rating</h4>
                <div className="flex flex-col gap-2">
                    {[5, 4, 3].map((rating) => (
                        <label key={rating} className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
                            <input type="radio" name="rating" />
                            <span>{rating}+ Stars</span>
                        </label>
                    ))}
                </div>
            </div>

            <button className="btn btn-secondary w-full">Reset Filters</button>
        </div>
    );
};

export default FilterSidebar;
