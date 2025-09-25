'use client';
import { useState } from 'react';
import ScrollToTop from '../commonComponents/scrollToTop';
import CommonSidebar from './CommonSidebar';
import CommonHeader from './CommonHeader';

function CommonLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar Component */}
      <CommonSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Header Component */}
      <CommonHeader setIsSidebarOpen={setIsSidebarOpen} />

      <main className="mt-20 md:ml-64 transition-all duration-300 bg-white">
        <ScrollToTop />
        {children}
      </main>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default CommonLayout;
export { CommonLayout };
