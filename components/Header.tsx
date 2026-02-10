import React from 'react';
import { IconHelper } from './IconHelper';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  title: string;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme, title, isSidebarOpen, toggleSidebar }) => {
  return (
    <header className="h-20 px-6 flex items-center justify-between bg-white dark:bg-dark-surface shadow-sm z-10 sticky top-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors md:hidden"
        >
          <IconHelper name="Menu" className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Bar - Hidden on small mobile */}
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2 w-64 focus-within:ring-2 focus-within:ring-primary-500 transition-shadow">
          <IconHelper name="Search" className="w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="جستجو در بخش‌ها..." 
            className="bg-transparent border-none outline-none text-sm w-full mr-2 text-gray-700 dark:text-gray-200 placeholder-gray-400"
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all shadow-sm"
          title={isDarkMode ? 'روشن' : 'تاریک'}
        >
          {isDarkMode ? (
             <IconHelper name="Sun" className="w-5 h-5" />
          ) : (
             <IconHelper name="Moon" className="w-5 h-5" />
          )}
        </button>
      </div>
    </header>
  );
};