import React, { useState } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2, Plus, Calendar, Map, Save, Share2 } from 'lucide-react';

// Sortable Item Component
const SortableItem = ({ id, activity, onDelete }) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        marginBottom: '1rem',
        touchAction: 'none'
    };

    return (
        <div ref={setNodeRef} style={{ ...style, padding: '1rem', backgroundColor: 'white', marginBottom: '1rem' }} className="card flex items-center gap-4">
            <div {...attributes} {...listeners} style={{ cursor: 'grab', color: 'var(--color-text-secondary)' }}>
                <GripVertical size={20} />
            </div>

            <img src={activity.image} alt={activity.name} style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />

            <div style={{ flex: 1 }}>
                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{activity.name}</h4>
                <div className="flex justify-between items-center">
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{activity.duration} • {activity.price}</span>
                </div>
            </div>

            <button onClick={() => onDelete(id)} style={{ color: '#ef4444', background: 'none', border: 'none', padding: '0.5rem', cursor: 'pointer' }}>
                <Trash2 size={18} />
            </button>
        </div>
    );
};

const Planner = () => {
    const [activities, setActivities] = useState([
        { id: '1', name: 'Morning Market Visit', duration: '2 hours', price: '$0', image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: '2', name: 'Temple Tour', duration: '3 hours', price: '$30', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: '3', name: 'Lunch at Local Spot', duration: '1.5 hours', price: '$25', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: '4', name: 'Sunset Cruise', duration: '2 hours', price: '$80', image: 'https://images.unsplash.com/photo-1613395877344-13d4c79e4284?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    ]);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            setActivities((items) => {
                const oldIndex = items.findIndex((item) => item.id === active.id);
                const newIndex = items.findIndex((item) => item.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const handleDelete = (id) => {
        setActivities(activities.filter(item => item.id !== id));
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Trip to Kyoto</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>March 15 - March 20, 2024 • 5 Days</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-secondary flex items-center gap-2">
                        <Share2 size={18} /> Share
                    </button>
                    <button className="btn btn-primary flex items-center gap-2">
                        <Save size={18} /> Save Trip
                    </button>
                </div>
            </div>

            <div className="flex gap-8" style={{ alignItems: 'flex-start' }}>
                {/* Timeline / Itinerary */}
                <div style={{ flex: 1 }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Day 1 Itinerary</h2>
                        <button className="btn btn-secondary flex items-center gap-2" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                            <Plus size={16} /> Add Activity
                        </button>
                    </div>

                    <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                    >
                        <SortableContext
                            items={activities}
                            strategy={verticalListSortingStrategy}
                        >
                            {activities.map((activity) => (
                                <SortableItem key={activity.id} id={activity.id} activity={activity} onDelete={handleDelete} />
                            ))}
                        </SortableContext>
                    </DndContext>

                    <div className="card" style={{ padding: '1.5rem', marginTop: '2rem', backgroundColor: '#f8fafc' }}>
                        <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Day 1 Summary</h3>
                        <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--color-text-secondary)' }}>Total Duration</span>
                            <span style={{ fontWeight: '600' }}>8.5 Hours</span>
                        </div>
                        <div className="flex justify-between" style={{ marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--color-text-secondary)' }}>Estimated Cost</span>
                            <span style={{ fontWeight: '600' }}>$135</span>
                        </div>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--color-text-secondary)' }}>Distance</span>
                            <span style={{ fontWeight: '600' }}>12 km</span>
                        </div>
                    </div>
                </div>

                {/* Map Preview */}
                <div className="card" style={{ width: '400px', height: '500px', padding: 0, position: 'sticky', top: '100px' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Map size={20} />
                        <h3 style={{ fontWeight: '600' }}>Route Preview</h3>
                    </div>
                    <div style={{ height: 'calc(100% - 60px)', backgroundColor: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: 'var(--color-text-secondary)' }}>
                        <Map size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <p>Map visualization of your route</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Planner;
