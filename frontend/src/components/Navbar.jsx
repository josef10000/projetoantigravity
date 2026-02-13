import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, LayoutDashboard, Calendar, DollarSign, List } from 'lucide-react';

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 z-50 w-full bg-gray-800 border-b border-gray-700">
            <div className="px-3 py-3 lg:px-5 lg:pl-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center justify-start rtl:justify-end">
                        <Link to="/dashboard" className="flex ms-2 md:me-24">
                            <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap text-white">
                                BeautyPro <span className="text-pink-500">Manager</span>
                            </span>
                        </Link>
                    </div>
                    <div className="flex items-center">
                        <div className="flex items-center ms-3">
                            <div className="text-sm font-medium text-gray-300 mr-4">
                                Hi, {user?.name || 'Pro'}
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-600 px-3 py-2 text-gray-400 hover:text-white transition-colors"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="px-3 pb-3 lg:px-5">
                <div className="flex space-x-4 overflow-x-auto">
                    <NavItem to="/dashboard" icon={<LayoutDashboard />} label="Dashboard" active={isActive('/dashboard')} />
                    <NavItem to="/appointments" icon={<Calendar />} label="Agenda" active={isActive('/appointments')} />
                    <NavItem to="/services" icon={<List />} label="Services" active={isActive('/services')} />
                    <NavItem to="/transactions" icon={<DollarSign />} label="Financial" active={isActive('/transactions')} />
                </div>
            </div>
        </nav>
    );
}

function NavItem({ to, icon, label, active }) {
    return (
        <Link to={to} className={`flex items-center p-2 rounded-lg group ${active ? 'text-white bg-pink-600' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}>
            {React.cloneElement(icon, { className: `w-5 h-5 transition duration-75 ${active ? 'text-white' : 'text-gray-400 group-hover:text-white'}` })}
            <span className="ms-3">{label}</span>
        </Link>
    )
}
