"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: 'chart-bar' },
    { name: 'Events', path: '/events', icon: 'calendar' },
    { name: 'Users', path: '/users', icon: 'users' },
    { name: 'Calendar', path: '/calendar', icon: 'calendar-alt' },
  ];

  return (
    <>
      {/* Sidebar */}
      <aside 
        className={`
          h-full w-64 flex-shrink-0
          transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 transition duration-200 ease-in-out
          bg-white dark:bg-gray-800 shadow-sm z-50
        `}
      >
        <div className="h-full flex flex-col">
          <div className="md:hidden flex items-center justify-end p-2">
            <button 
              onClick={toggleSidebar}
              className="text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-100 focus:outline-none"
              aria-label="Close sidebar"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        {user && (
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                <i className="fas fa-user"></i>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user.username}</p>
              </div>
            </div>
          </div>
        )}
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          <div className="flex-1 px-3 space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`group flex items-center px-2 py-3 text-sm font-medium rounded-md ${
                  pathname === item.path || pathname?.startsWith(`${item.path}/`)
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                <span className="mr-3 h-6 w-6 flex items-center justify-center">
                  <i className={`fas fa-${item.icon}`}></i>
                </span>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <Link
            href="#"
            className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100"
          >
            <span className="mr-3 h-6 w-6 flex items-center justify-center">
              <i className="fas fa-cog"></i>
            </span>
            Settings
          </Link>
          <button
            onClick={logout}
            className="mt-2 w-full group flex items-center px-2 py-2 text-sm font-medium rounded-md text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-700 dark:hover:text-red-300"
          >
            <span className="mr-3 h-6 w-6 flex items-center justify-center">
              <i className="fas fa-sign-out-alt"></i>
            </span>
            Logout
          </button>
        </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;