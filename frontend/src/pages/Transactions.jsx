import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { Plus } from 'lucide-react';

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const response = await api.get('/transactions');
            setTransactions(response.data);
        } catch (error) {
            console.error('Error fetching transactions:', error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 pt-24 text-white">
            <Navbar />
            <div className="p-4 sm:ml-4 max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Financial Records</h1>
                    <button className="flex items-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded transition">
                        <Plus className="mr-2" /> Add Transaction
                    </button>
                </div>

                <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                    <table className="w-full text-left text-gray-400">
                        <thead className="bg-gray-700 uppercase font-medium text-xs text-gray-300">
                            <tr>
                                <th className="px-6 py-4">Description</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {transactions.length === 0 ? (
                                <tr><td colSpan="4" className="px-6 py-4 text-center">No transactions found.</td></tr>
                            ) : (
                                transactions.map(txn => (
                                    <tr key={txn.id} className="hover:bg-gray-700/50">
                                        <td className="px-6 py-4 font-medium text-white">{txn.description}</td>
                                        <td className="px-6 py-4">{txn.category}</td>
                                        <td className="px-6 py-4">{new Date(txn.date).toLocaleDateString()}</td>
                                        <td className={`px-6 py-4 text-right font-bold ${txn.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                                            {txn.type === 'income' ? '+' : '-'} ${txn.amount}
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
