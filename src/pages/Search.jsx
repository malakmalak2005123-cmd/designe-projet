import React from 'react';
import FilterSidebar from '../components/FilterSidebar';
import ResultCard from '../components/ResultCard';

const Search = () => {
    const searchResults = [
        {
            id: 1,
            name: 'Kyoto Cultural Heritage Tour',
            location: 'Kyoto, Japan',
            rating: 4.9,
            reviews: 128,
            price: '$85',
            description: 'Explore the ancient temples and shrines of Kyoto with a local guide. Visit Kinkaku-ji, Fushimi Inari, and more.',
            duration: '6 hours',
            type: 'Cultural',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 2,
            name: 'Santorini Sunset Cruise',
            location: 'Santorini, Greece',
            rating: 4.8,
            reviews: 342,
            price: '$120',
            description: 'Experience the world-famous Santorini sunset from a luxury catamaran. Includes dinner and drinks.',
            duration: '5 hours',
            type: 'Adventure',
            image: 'https://images.unsplash.com/photo-1613395877344-13d4c79e4284?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 3,
            name: 'Machu Picchu Trek',
            location: 'Cusco, Peru',
            rating: 5.0,
            reviews: 89,
            price: '$450',
            description: 'A challenging but rewarding 4-day trek to the lost city of the Incas. All equipment and meals included.',
            duration: '4 days',
            type: 'Adventure',
            image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 4,
            name: 'Northern Lights Hunt',
            location: 'Reykjavik, Iceland',
            rating: 4.6,
            reviews: 215,
            price: '$95',
            description: 'Chase the elusive Aurora Borealis in a super jeep. Hot chocolate and photos included.',
            duration: '4 hours',
            type: 'Nature',
            image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 5,
            name: 'Tokyo Foodie Tour',
            location: 'Tokyo, Japan',
            rating: 4.9,
            reviews: 450,
            price: '$110',
            description: 'Taste your way through Tokyo\'s best hidden gems. Sushi, ramen, yakitori, and sake tasting.',
            duration: '3.5 hours',
            type: 'Food & Drink',
            image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 style={{ marginBottom: '2rem', fontSize: '2rem', fontWeight: '700' }}>Explore Destinations</h1>

            <div className="flex gap-4" style={{ alignItems: 'flex-start' }}>
                {/* Sidebar */}
                <div style={{ width: '300px', flexShrink: 0 }}>
                    <FilterSidebar />
                </div>

                {/* Results */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--color-text-secondary)' }}>Showing {searchResults.length} results</span>
                        <select style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                            <option>Recommended</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Top Rated</option>
                        </select>
                    </div>

                    {searchResults.map((result) => (
                        <ResultCard key={result.id} {...result} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Search;
