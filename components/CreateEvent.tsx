'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const CreateEventForm = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    
    // Form state
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        overview: '',
        image: null as File | null,
        venue: '',
        location: '',
        date: '',
        time: '',
        mode: 'offline',
        audience: '',
        agenda: '',
        organizer: '',
        tags: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData(prev => ({ ...prev, image: file }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage(null);

        try {
            // Prepare form data
            const submitFormData = new FormData();
            submitFormData.append('title', formData.title);
            submitFormData.append('description', formData.description);
            submitFormData.append('overview', formData.overview);
            submitFormData.append('venue', formData.venue);
            submitFormData.append('location', formData.location);
            submitFormData.append('date', formData.date);
            submitFormData.append('time', formData.time);
            submitFormData.append('mode', formData.mode);
            submitFormData.append('audience', formData.audience);
            submitFormData.append('organizer', formData.organizer);
            
            // Convert comma-separated strings to arrays
            const agendaArray = formData.agenda.split(',').map(item => item.trim()).filter(item => item !== '');
            const tagsArray = formData.tags.split(',').map(item => item.trim()).filter(item => item !== '');
            
            submitFormData.append('agenda', JSON.stringify(agendaArray));
            submitFormData.append('tags', JSON.stringify(tagsArray));
            
            if (formData.image) {
                submitFormData.append('image', formData.image);
            }

            const response = await fetch('/api/events', {
                method: 'POST',
                body: submitFormData,
            });

            const data = await response.json();

            if (response.ok) {
                setMessage({ type: 'success', text: 'Event created successfully!' });
                // Reset form
                setFormData({
                    title: '',
                    description: '',
                    overview: '',
                    image: null,
                    venue: '',
                    location: '',
                    date: '',
                    time: '',
                    mode: 'offline',
                    audience: '',
                    agenda: '',
                    organizer: '',
                    tags: '',
                });
                // Redirect to home after 2 seconds
                setTimeout(() => {
                    router.push('/');
                }, 2000);
            } else {
                setMessage({ type: 'error', text: data.message || 'Failed to create event' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const inputClasses = "bg-dark-200 rounded-[6px] px-5 py-2.5 w-full outline-none border border-dark-200 focus:border-primary transition-colors";
    const labelClasses = "text-sm font-medium text-light-100";
    const formGroupClasses = "flex flex-col gap-2";

    return (
        <div id="create-event">
            <div className="form-container">
                <h1>Create New Event</h1>
                <p className="subtitle">Fill in the details below to create your event</p>

                {message && (
                    <div className={`message ${message.type}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        {/* Basic Info */}
                        <div className="form-section">
                            <h3>Basic Information</h3>
                            
                            <div className={formGroupClasses}>
                                <label htmlFor="title" className={labelClasses}>Event Title *</label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                    placeholder="Enter event title"
                                    required
                                />
                            </div>

                            <div className={formGroupClasses}>
                                <label htmlFor="description" className={labelClasses}>Description *</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    className={`${inputClasses} min-h-[100px] resize-y`}
                                    placeholder="Enter event description"
                                    required
                                />
                            </div>

                            <div className={formGroupClasses}>
                                <label htmlFor="overview" className={labelClasses}>Overview *</label>
                                <textarea
                                    id="overview"
                                    name="overview"
                                    value={formData.overview}
                                    onChange={handleInputChange}
                                    className={`${inputClasses} min-h-[100px] resize-y`}
                                    placeholder="Enter event overview"
                                    required
                                />
                            </div>

                            <div className={formGroupClasses}>
                                <label htmlFor="image" className={labelClasses}>Event Image *</label>
                                <input
                                    type="file"
                                    id="image"
                                    name="image"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className={inputClasses}
                                    required
                                />
                            </div>
                        </div>

                        {/* Location & Time */}
                        <div className="form-section">
                            <h3>Location & Time</h3>
                            
                            <div className={formGroupClasses}>
                                <label htmlFor="venue" className={labelClasses}>Venue *</label>
                                <input
                                    type="text"
                                    id="venue"
                                    name="venue"
                                    value={formData.venue}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                    placeholder="Enter venue name"
                                    required
                                />
                            </div>

                            <div className={formGroupClasses}>
                                <label htmlFor="location" className={labelClasses}>Location *</label>
                                <input
                                    type="text"
                                    id="location"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                    placeholder="Enter full address"
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className={formGroupClasses}>
                                    <label htmlFor="date" className={labelClasses}>Date *</label>
                                    <input
                                        type="date"
                                        id="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        className={inputClasses}
                                        required
                                    />
                                </div>

                                <div className={formGroupClasses}>
                                    <label htmlFor="time" className={labelClasses}>Time *</label>
                                    <input
                                        type="time"
                                        id="time"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleInputChange}
                                        className={inputClasses}
                                        required
                                    />
                                </div>
                            </div>

                            <div className={formGroupClasses}>
                                <label htmlFor="mode" className={labelClasses}>Event Mode *</label>
                                <select
                                    id="mode"
                                    name="mode"
                                    value={formData.mode}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                    required
                                >
                                    <option value="offline">Offline</option>
                                    <option value="online">Online</option>
                                    <option value="hybrid">Hybrid</option>
                                </select>
                            </div>

                            <div className={formGroupClasses}>
                                <label htmlFor="audience" className={labelClasses}>Target Audience *</label>
                                <input
                                    type="text"
                                    id="audience"
                                    name="audience"
                                    value={formData.audience}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                    placeholder="e.g., Developers, Designers, All Levels"
                                    required
                                />
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="form-section">
                            <h3>Additional Details</h3>
                            
                            <div className={formGroupClasses}>
                                <label htmlFor="organizer" className={labelClasses}>Organizer *</label>
                                <input
                                    type="text"
                                    id="organizer"
                                    name="organizer"
                                    value={formData.organizer}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                    placeholder="Enter organizer name"
                                    required
                                />
                            </div>

                            <div className={formGroupClasses}>
                                <label htmlFor="agenda" className={labelClasses}>Agenda *</label>
                                <input
                                    type="text"
                                    id="agenda"
                                    name="agenda"
                                    value={formData.agenda}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                    placeholder="Separate items with commas"
                                    required
                                />
                                <span className="text-xs text-light-200">e.g., Opening, Keynote, Lunch, Closing</span>
                            </div>

                            <div className={formGroupClasses}>
                                <label htmlFor="tags" className={labelClasses}>Tags *</label>
                                <input
                                    type="text"
                                    id="tags"
                                    name="tags"
                                    value={formData.tags}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                    placeholder="Separate tags with commas"
                                    required
                                />
                                <span className="text-xs text-light-200">e.g., React, TypeScript, Frontend</span>
                            </div>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="submit-btn" 
                        disabled={isLoading}
                    >
                        {isLoading ? 'Creating Event...' : 'Create Event'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateEventForm;
