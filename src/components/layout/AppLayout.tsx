"use client";

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar toggleSidebar={toggleSidebar} />
      </div>
      
      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 z-30 md:hidden" 
          onClick={toggleSidebar}
          aria-hidden="true">
        </div>
      )}
      
      <div className="flex flex-1 pt-16"> {/* Navbar height offset */}
        <div className="fixed left-0 top-16 bottom-0 z-40 md:block hidden"> {/* Fixed sidebar for desktop */}
          <Sidebar isOpen={false} toggleSidebar={toggleSidebar} />
        </div>
        <div className="fixed left-0 top-16 bottom-0 z-40 md:hidden"> {/* Fixed sidebar for mobile */}
          <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
        </div>
        <div className="flex-1 md:ml-64 p-4 md:p-6 overflow-y-auto bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200"> {/* Sidebar width offset on desktop only */}
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}