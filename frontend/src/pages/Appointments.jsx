import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { Plus } from 'lucide-react';

export default function Appointment() {
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await api.get('/appointments');
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 pt-24 text-white">
            <Navbar />
            <div className="p-4 sm:ml-4 max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">My Agenda</h1>
                    <button className="flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded transition">
                        <Plus className="mr-2" /> New Appointment
                    </button>
                </div>

                <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                    <table className="w-full text-left text-gray-400">
                        <thead className="bg-gray-700 uppercase font-medium text-xs text-gray-300">
                            <tr>
                                <th className="px-6 py-4">Client</th>
                                <th className="px-6 py-4">Service</th>
                                <th className="px-6 py-4">Date/Time</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {appointments.length === 0 ? (
                                <tr><td colSpan="4" className="px-6 py-4 text-center">No appointments found.</td></tr>
                            ) : (
                                appointments.map(app => (
                                    <tr key={app.id} className="hover:bg-gray-700/50">
                                        <td className="px-6 py-4 font-medium text-white">{app.client_name}</td>
                                        <td className="px-6 py-4">{app.service_name}</td>
                                        <td className="px-6 py-4">
                                            {new Date(app.start_time).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase
                                        ${app.status === 'scheduled' ? 'bg-blue-900 text-blue-300' :
                                                    app.status === 'completed' ? 'bg-green-900 text-green-300' : 'bg-gray-700 text-gray-300'}`}>
                                                {app.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
