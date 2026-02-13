import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { Plus, Trash, Edit } from 'lucide-react';

export default function Services() {
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({ name: '', price: '', duration: '', description: '' });
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const response = await api.get('/pricing');
            setServices(response.data);
        } catch (error) {
            console.error('Error fetching services:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/pricing', formData);
            setFormData({ name: '', price: '', duration: '', description: '' });
            setIsModalOpen(false);
            fetchServices();
        } catch (error) {
            console.error('Error creating service:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await api.delete(`/pricing/${id}`);
            fetchServices();
        } catch (error) {
            console.error("Error deleting service:", error);
        }
    }

    return (
        <div className="min-h-screen bg-gray-900 pt-24 text-white">
            <Navbar />
            <div className="p-4 sm:ml-4 max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">My Services</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded transition"
                    >
                        <Plus className="mr-2" /> Add Service
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {services.map((service) => (
                        <div key={service.id} className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-semibold text-white">{service.name}</h3>
                                <p className="text-gray-400">{service.description}</p>
                                <div className="mt-2 text-sm text-gray-300">
                                    <span className="bg-gray-700 px-2 py-1 rounded mr-2">${service.price}</span>
                                    <span className="bg-gray-700 px-2 py-1 rounded">{service.duration} mins</span>
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                {/* Update logic omitted for brevity */}
                                <button onClick={() => handleDelete(service.id)} className="p-2 text-red-400 hover:bg-gray-700 rounded"><Trash size={20} /></button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Simple Modal for adding service */}
                {isModalOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md border border-gray-700">
                            <h2 className="text-2xl font-bold mb-4">Add New Service</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <input className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white" placeholder="Service Name" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                <textarea className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white" placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                                <div className="flex space-x-4">
                                    <input type="number" className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white" placeholder="Price ($)" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
                                    <input type="number" className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white" placeholder="Duration (min)" required value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
                                </div>
                                <div className="flex justify-end space-x-2 mt-4">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500">Cancel</button>
                                    <button type="submit" className="px-4 py-2 bg-pink-600 rounded hover:bg-pink-700">Save</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
