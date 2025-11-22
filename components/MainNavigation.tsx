
import React from 'react';

type MainView = 'students' | 'signatures';

interface MainNavigationProps {
    activeView: MainView;
    onNavigate: (view: MainView) => void;
}

const navItems: { id: MainView; label: string; icon: string }[] = [
    { id: 'students', label: 'Danh sách Học sinh', icon: 'fa-users' },
    { id: 'signatures', label: 'Tạo file XML & Ký số', icon: 'fa-file-signature' },
];

const MainNavigation: React.FC<MainNavigationProps> = ({ activeView, onNavigate }) => {
    return (
        <nav className="bg-white shadow-sm -mt-2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-start h-16">
                    <div className="flex items-baseline space-x-4">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onNavigate(item.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ease-in-out border ${
                                    activeView === item.id
                                        ? 'bg-teal-600 text-white border-teal-700 shadow-md'
                                        : 'bg-white text-gray-600 border-gray-200 shadow-sm hover:bg-teal-50 hover:border-teal-300 hover:text-teal-700'
                                }`}
                                aria-current={activeView === item.id ? 'page' : undefined}
                            >
                                <i className={`fa-solid ${item.icon}`}></i>
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default MainNavigation;