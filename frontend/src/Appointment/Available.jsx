import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../pages/Header';

const Available = () => {
    const [slots, setSlots] = useState([]);
    const [filteredSlots, setFilteredSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchSlots = async () => {
            try {
                const response = await axios.get('http://localhost:4000/ScheduleOperations/getslot');
                setSlots(response.data);
                setFilteredSlots(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching slots:", err);
                setError("Failed to load available slots");
                setLoading(false);
            }
        };
        fetchSlots();
    }, []);

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
        setFilteredSlots(
            query === ""
                ? slots
                : slots.filter((slot) =>
                      slot.doctor.toLowerCase().includes(query.toLowerCase())
                  )
        );
    };

    if (loading) return <div className="text-center p-10 text-lg text-gray-600">Loading available slots...</div>;
    if (error) return <div className="text-center p-10 text-lg text-red-600">{error}</div>;
    if (filteredSlots.length === 0) return <div className="text-center p-10 text-lg text-gray-500">No available slots found</div>;

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md py-2">
                <Header />
            </div>
    
            <div className="pt-32 pb-8 px-5">
                <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
    <input
        type="text"
        className="px-4 py-2 border border-gray-300 rounded-md w-full max-w-md 
                  bg-white text-gray-800 placeholder-gray-400
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Search by Doctor's Name"
        value={searchQuery}
        onChange={handleSearch}
    />
</div>
        
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredSlots.map((slot, index) => (
                            <div 
                                key={index} 
                                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                            >
                                <div className="space-y-3">
                                    <p className="text-lg font-semibold text-gray-800">
                                        <span className="text-gray-600">Doctor:</span> {slot.doctor}
                                    </p>
                                    <p className="text-gray-700">
                                        <span className="text-gray-600">Date:</span> {new Date(slot.slotDate).toLocaleDateString()}
                                    </p>
                                    <p className="text-gray-700">
                                        <span className="text-gray-600">Time:</span> {slot.start} - {slot.end}
                                    </p>
                                </div>
                                
                                <div className="mt-5 flex justify-between items-center">
                                    <a
                                        href={`/AppointmentBooking/${slot._id}`}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors flex items-center"
                                    >
                                        <i className="fas fa-calendar-check mr-2"></i> 
                                        Book Appointment
                                    </a>
                                    <button 
                                        className="text-red-500 hover:text-red-600 transition-colors"
                                        aria-label="Add to favorites"
                                    >
                                        <i className="far fa-heart text-xl"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Available;