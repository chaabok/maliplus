import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { Tab } from '../types';
import { IconHelper } from './IconHelper';

interface TabsBarProps {
  tabs: Tab[];
  activeTabUid: string;
  onTabClick: (uid: string) => void;
  onTabClose: (uid: string) => void;
  onCloseAll: () => void;
}

export const TabsBar: React.FC<TabsBarProps> = ({ tabs, activeTabUid, onTabClick, onTabClose, onCloseAll }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeTabRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Maximum number of tabs to show in the visible strip
  const MAX_VISIBLE = 8;
  const isOverflowing = tabs.length > MAX_VISIBLE;

  // Calculate which tabs to actually display in the bar
  let visibleTabs = tabs;
  
  if (isOverflowing) {
    // If overflowing, show the last MAX_VISIBLE tabs (the most recent ones)
    // plus ensuring the Active Tab is always visible if it's one of the "old" ones.
    const activeIndex = tabs.findIndex(t => t.uid === activeTabUid);
    const lastTabs = tabs.slice(tabs.length - MAX_VISIBLE);
    
    const isActiveInLast = lastTabs.some(t => t.uid === activeTabUid);
    
    if (isActiveInLast) {
      visibleTabs = lastTabs;
    } else {
      // If active tab is buried in history, we show [ActiveTab, ...Last 7]
      const activeTab = tabs[activeIndex];
      if (activeTab) {
        visibleTabs = [activeTab, ...tabs.slice(tabs.length - (MAX_VISIBLE - 1))];
      } else {
        visibleTabs = lastTabs;
      }
    }
  }

  // Scroll active tab into view when it changes (mostly for smoothness)
  useEffect(() => {
    if (activeTabRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [activeTabUid, visibleTabs]);

  // Click outside to close menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex items-end bg-gray-100 dark:bg-gray-900 border-b border-gray-200 dark:border-dark-border h-10 w-full relative px-2">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Tabs Scroll Container */}
      <div 
        className="flex-1 flex overflow-x-auto no-scrollbar items-end pl-2"
        style={{ scrollBehavior: 'smooth' }}
      >
        {visibleTabs.map((tab) => {
          const isActive = tab.uid === activeTabUid;
          return (
            <div
              key={tab.uid}
              ref={isActive ? activeTabRef : null}
              onClick={() => onTabClick(tab.uid)}
              className={`
                group flex items-center gap-2 px-3 min-w-[140px] max-w-[200px] h-9 rounded-t-lg text-xs md:text-sm cursor-pointer border-t border-r border-l select-none transition-all flex-shrink-0
                ${isActive 
                  ? 'bg-white dark:bg-dark-surface border-gray-300 dark:border-gray-600 text-primary-700 dark:text-primary-400 font-bold shadow-[0_-2px_5px_rgba(0,0,0,0.05)] z-10' 
                  : 'bg-gray-200 dark:bg-gray-800 border-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700 mb-0.5 opacity-80 hover:opacity-100'
                }
              `}
            >
              <span className="flex-1 truncate text-right">{tab.title}</span>
              {tab.subItemId !== 'dashboard' && (
                <button
                  onClick={(e) => { e.stopPropagation(); onTabClose(tab.uid); }}
                  className={`
                    p-0.5 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600 transition-colors
                    ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                  `}
                >
                  <IconHelper name="X" className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Overflow Menu Button (Always shown if overflow > 8) */}
      <div 
        className={`relative h-9 mb-0.5 flex-shrink-0 z-20 ml-1 transition-all duration-300 ${isOverflowing ? 'opacity-100 w-9' : 'opacity-0 w-0 pointer-events-none overflow-hidden'}`}
        ref={menuRef}
      >
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`
            h-full w-9 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 
            flex items-center justify-center text-gray-600 dark:text-gray-300 transition-colors rounded-lg shadow-sm border border-transparent
            ${isMenuOpen ? 'bg-gray-300 dark:bg-gray-700 border-gray-300 dark:border-gray-600' : ''}
          `}
          title={`لیست همه ${tabs.length} فرم باز`}
        >
           <div className="relative">
             <IconHelper name="ChevronDown" className="w-5 h-5" />
             {isOverflowing && (
               <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500"></span>
               </span>
             )}
           </div>
        </button>

        {/* Dropdown Menu - Lists ALL tabs so user can find hidden ones */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 mt-1 w-64 bg-white dark:bg-dark-surface rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50 animate-fadeIn origin-top-left">
            <div className="max-h-64 overflow-y-auto py-1 custom-scrollbar">
               {tabs.map(tab => (
                 <button
                   key={tab.uid}
                   onClick={() => { onTabClick(tab.uid); setIsMenuOpen(false); }}
                   className={`w-full text-right px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-50 dark:border-gray-800 last:border-0
                     ${activeTabUid === tab.uid ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400 font-bold' : 'text-gray-700 dark:text-gray-300'}
                   `}
                 >
                   <span className="truncate">{tab.title}</span>
                   {activeTabUid === tab.uid && <div className="w-2 h-2 rounded-full bg-primary-500"></div>}
                 </button>
               ))}
            </div>
             <div className="p-2 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
               <button 
                 onClick={() => { onCloseAll(); setIsMenuOpen(false); }}
                 className="w-full flex items-center justify-center gap-2 px-3 py-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md text-sm transition-colors font-medium"
               >
                 <IconHelper name="Trash2" className="w-4 h-4" />
                 <span>بستن همه فرم‌ها</span>
               </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};