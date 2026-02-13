import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { DollarSign, TrendingUp, TrendingDown, Calendar } from 'lucide-react';

export default function Dashboard() {
    const [stats, setStats] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/transactions/dashboard');
                setStats(response.data);
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 pt-24 text-white">
            <Navbar />
            <div className="p-4 sm:ml-4">
                <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>

                {loading ? (
                    <div className="text-center">Loading stats...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <StatCard
                            title="Total Income"
                            value={stats.totalIncome}
                            icon={<TrendingUp className="text-green-500" />}
                            color="border-green-500"
                        />
                        <StatCard
                            title="Total Expenses"
                            value={stats.totalExpense}
                            icon={<TrendingDown className="text-red-500" />}
                            color="border-red-500"
                        />
                        <StatCard
                            title="Current Balance"
                            value={stats.balance}
                            icon={<DollarSign className="text-blue-500" />}
                            color="border-blue-500"
                        />
                    </div>
                )}

                <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                    <h2 className="text-xl font-semibold mb-4 flex items-center">
                        <Calendar className="mr-2 text-pink-500" /> Recent Activity
                    </h2>
                    <p className="text-gray-400">Implement upcoming appointments list here...</p>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon, color }) {
    return (
        <div className={`bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 ${color} flex items-center justify-between`}>
            <div>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{title}</p>
                <p className="text-2xl font-bold mt-1">${Number(value).toFixed(2)}</p>
            </div>
            <div className="p-3 bg-gray-700 rounded-full">
                {React.cloneElement(icon, { className: "w-8 h-8" })}
            </div>
        </div>
    )
}
