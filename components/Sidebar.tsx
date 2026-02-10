import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { IconHelper } from './IconHelper';
import { ModuleType } from '../types';

interface SidebarProps {
  isOpen: boolean;
  activeModuleId: string;
  onSelectModule: (moduleId: string, subItemId?: string) => void;
  toggleSidebar: () => void;
}

const RANDOM_COLORS = [
  '#ef4444', // red-500
  '#f97316', // orange-500
  '#f59e0b', // amber-500
  '#84cc16', // lime-500
  '#10b981', // emerald-500
  '#06b6d4', // cyan-500
  '#3b82f6', // blue-500
  '#6366f1', // indigo-500
  '#8b5cf6', // violet-500
  '#d946ef', // fuchsia-500
  '#f43f5e', // rose-500
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeModuleId, onSelectModule, toggleSidebar }) => {
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  
  // State for reordering menus
  const [sortedMenuItems, setSortedMenuItems] = useState<ModuleType[]>(MENU_ITEMS);
  
  // State for dynamic background colors
  const [menuBgColors, setMenuBgColors] = useState<{[key: string]: string}>({});

  const handleMenuClick = (item: ModuleType) => {
    // 1. Reorder: Move clicked item to top
    const otherItems = sortedMenuItems.filter(i => i.id !== item.id);
    setSortedMenuItems([item, ...otherItems]);

    // 2. Random Background Color Only
    const randomColor = RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)];
    const bgWithAlpha = randomColor + '25'; // Add transparency (~15%)

    setMenuBgColors({ [item.id]: bgWithAlpha });

    // 3. Toggle Expansion Logic
    if (!isOpen) {
      toggleSidebar();
    }
    setExpandedMenus(prev => 
      prev.includes(item.id) ? prev.filter(id => id !== item.id) : [...prev, item.id]
    );
  };

  const isExpanded = (id: string) => expandedMenus.includes(id);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`
          fixed md:static inset-y-0 right-0 z-30
          w-72 bg-white dark:bg-dark-surface border-l border-gray-200 dark:border-dark-border
          transform transition-all duration-300 ease-in-out shadow-2xl md:shadow-none overflow-hidden
          ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0 md:w-20'}
        `}
      >
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="h-20 flex items-center justify-center border-b border-gray-100 dark:border-dark-border flex-shrink-0">
            <div className="flex items-center gap-3 px-4 w-full overflow-hidden">
              <div className="bg-gradient-to-tr from-primary-600 to-primary-400 p-2 rounded-xl shadow-lg shadow-primary-500/30 flex-shrink-0">
                <IconHelper name="Calculator" className="w-7 h-7 text-white" />
              </div>
              <span className={`text-xl font-black text-gray-800 dark:text-white transition-opacity duration-200 whitespace-nowrap ${isOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
                مالی پلاس
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
            
            {/* Dashboard Item */}
            <button
              onClick={() => onSelectModule('dashboard')}
              className={`
                w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group
                ${activeModuleId === 'dashboard' 
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-bold' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'}
              `}
            >
              <IconHelper name="LayoutDashboard" className="w-5 h-5 flex-shrink-0" />
              <span className={`whitespace-nowrap transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                داشبورد مدیریتی
              </span>
            </button>

            <div className={`my-4 border-t border-gray-100 dark:border-dark-border mx-2 ${isOpen ? 'block' : 'hidden'}`} />

            {/* Expandable Menu Modules (Sorted Dynamically) */}
            {sortedMenuItems.map((item) => {
               const active = activeModuleId === item.id || (activeModuleId.startsWith(item.id + '-'));
               const expanded = isExpanded(item.id);
               const customBg = menuBgColors[item.id];

               return (
                <div key={item.id} className="space-y-1 transition-all duration-500 ease-in-out">
                  <button
                    onClick={() => handleMenuClick(item)}
                    className={`
                      w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-200
                      ${active 
                        ? (customBg ? '' : 'bg-primary-50/50 dark:bg-primary-900/10') 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'}
                    `}
                    style={customBg ? { backgroundColor: customBg } : undefined}
                    title={!isOpen ? item.label : ''}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <IconHelper 
                        name={item.iconName} 
                        className={`w-5 h-5 flex-shrink-0 ${active ? 'text-primary-600' : 'text-gray-500 dark:text-gray-400'}`} 
                      />
                      <span className={`whitespace-nowrap transition-all duration-200 ${active ? 'text-primary-600 font-bold' : 'text-gray-600 dark:text-gray-400'} ${isOpen ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                        {item.label}
                      </span>
                    </div>
                    {isOpen && (
                       <svg 
                        className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''} ${active ? 'text-primary-600' : 'text-gray-400'}`}
                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                       >
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                       </svg>
                    )}
                  </button>

                  {/* Sub Menu Items */}
                  <div className={`
                    overflow-hidden transition-all duration-300 ease-in-out bg-gray-50/50 dark:bg-gray-900/30 rounded-lg
                    ${expanded && isOpen ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'}
                  `}>
                    <div className="py-2 pr-4 pl-2 space-y-1">
                      
                      {/* Entry Forms */}
                      {item.forms.map(form => (
                        <button
                          key={form.id}
                          onClick={() => onSelectModule(item.id, form.id)}
                          className={`
                            w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors
                            ${activeModuleId === form.id
                              ? 'text-primary-600 dark:text-primary-400 bg-white dark:bg-gray-800 shadow-sm font-medium'
                              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800/50'}
                          `}
                        >
                          <div 
                            className={`w-1.5 h-1.5 rounded-full ${activeModuleId === form.id ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                          />
                          <span className="truncate">{form.label}</span>
                        </button>
                      ))}

                      {/* Divider */}
                      <div className="border-t border-gray-200 dark:border-gray-700 my-2 mx-2 opacity-50" />

                      {/* List Forms */}
                      {item.lists.map(list => (
                        <button
                          key={list.id}
                          onClick={() => onSelectModule(item.id, list.id)}
                          className={`
                            w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors
                            ${activeModuleId === list.id
                              ? 'text-emerald-600 dark:text-emerald-400 bg-white dark:bg-gray-800 shadow-sm font-medium'
                              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800/50'}
                          `}
                        >
                          <IconHelper name="FileText" className="w-3.5 h-3.5 flex-shrink-0 opacity-70" />
                          <span className="truncate">{list.label}</span>
                        </button>
                      ))}

                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* User Info / Footer */}
          <div className="p-4 border-t border-gray-100 dark:border-dark-border bg-gray-50/50 dark:bg-black/10">
             <div className={`flex items-center gap-3 ${isOpen ? 'justify-start' : 'justify-center'}`}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                  <IconHelper name="Users" className="w-5 h-5" />
                </div>
                <div className={`flex flex-col overflow-hidden ${isOpen ? 'block' : 'hidden'}`}>
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-200 truncate">مدیر مالی</span>
                  <span className="text-xs text-gray-400">user@maliplus.ir</span>
                </div>
             </div>
          </div>
        </div>
      </aside>
    </>
  );
};