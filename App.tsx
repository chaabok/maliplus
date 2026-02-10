import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ModuleContainer } from './components/ModuleContainer';
import { Dashboard } from './components/Dashboard';
import { GeminiAssistant } from './components/GeminiAssistant';
import { TabsBar } from './components/TabsBar';
import { MENU_ITEMS } from './constants';
import { SubMenuItem, Tab } from './types';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // Tab Management State
  const [tabs, setTabs] = useState<Tab[]>([
    { uid: 'dashboard-init', moduleId: 'dashboard', subItemId: 'dashboard', title: 'داشبورد مدیریتی' }
  ]);
  const [activeTabUid, setActiveTabUid] = useState<string>('dashboard-init');

  // Theme Toggler
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Handle Sidebar Selection -> Open new tab
  const handleModuleSelect = (moduleId: string, subItemId?: string) => {
    if (moduleId === 'dashboard') {
      // Check if dashboard is already open
      const existingDash = tabs.find(t => t.subItemId === 'dashboard');
      if (existingDash) {
        setActiveTabUid(existingDash.uid);
      } else {
        const newTab: Tab = {
          uid: `dashboard-${Date.now()}`,
          moduleId: 'dashboard',
          subItemId: 'dashboard',
          title: 'داشبورد'
        };
        setTabs([...tabs, newTab]);
        setActiveTabUid(newTab.uid);
      }
      return;
    }

    if (!subItemId) return;

    // Limit check removed to allow unlimited tabs

    // Find config to get title
    let title = 'فرم جدید';
    const moduleItem = MENU_ITEMS.find(m => m.id === moduleId);
    if (moduleItem) {
      const form = moduleItem.forms.find(f => f.id === subItemId);
      const list = moduleItem.lists.find(l => l.id === subItemId);
      if (form) title = form.label;
      if (list) title = list.label;
    }

    // Always create a new tab for "Unlimited" capability
    const newTab: Tab = {
      uid: `${subItemId}-${Date.now()}`, // Unique ID allowing multiple instances
      moduleId,
      subItemId,
      title
    };

    setTabs(prev => [...prev, newTab]);
    setActiveTabUid(newTab.uid);
    
    // On mobile, close sidebar after selection
    if (window.innerWidth < 768) {
       setIsSidebarOpen(false);
    }
  };

  const closeTab = (uid: string) => {
    const tabIndex = tabs.findIndex(t => t.uid === uid);
    if (tabIndex === -1) return;

    const newTabs = tabs.filter(t => t.uid !== uid);
    setTabs(newTabs);

    // If we closed the active tab, switch to the one before it, or after it, or dashboard
    if (activeTabUid === uid) {
      if (newTabs.length > 0) {
        // Try to go to the left tab (index - 1), otherwise right tab (index which is now same index)
        const newActiveIndex = tabIndex > 0 ? tabIndex - 1 : 0;
        setActiveTabUid(newTabs[newActiveIndex].uid);
      } else {
        // Should not happen if we prevent closing dashboard, but just in case
        setActiveTabUid(''); 
      }
    }
  };

  const closeAllTabs = () => {
    // Keep only dashboard if it exists, or create one
    const dashTab = tabs.find(t => t.subItemId === 'dashboard');
    if (dashTab) {
      setTabs([dashTab]);
      setActiveTabUid(dashTab.uid);
    } else {
      const newDash: Tab = { uid: `dash-${Date.now()}`, moduleId: 'dashboard', subItemId: 'dashboard', title: 'داشبورد' };
      setTabs([newDash]);
      setActiveTabUid(newDash.uid);
    }
  };

  const activeTab = tabs.find(t => t.uid === activeTabUid);
  const activeModuleId = activeTab ? activeTab.moduleId : 'dashboard';

  // Helper to get config for a tab
  const getTabConfig = (tab: Tab): SubMenuItem | null => {
    if (tab.subItemId === 'dashboard') return null;
    for (const mod of MENU_ITEMS) {
      const f = mod.forms.find(x => x.id === tab.subItemId);
      if (f) return f;
      const l = mod.lists.find(x => x.id === tab.subItemId);
      if (l) return l;
    }
    return null;
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50 dark:bg-dark-bg font-sans">
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        activeModuleId={activeModuleId} 
        onSelectModule={handleModuleSelect}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative transition-all duration-300">
        <Header 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
          title={activeTab?.title || 'مالی پلاس'}
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        
        {/* Tabs Bar */}
        <TabsBar 
          tabs={tabs}
          activeTabUid={activeTabUid}
          onTabClick={setActiveTabUid}
          onTabClose={closeTab}
          onCloseAll={closeAllTabs}
        />

        {/* Tab Content Area */}
        <div className="flex-1 overflow-hidden relative bg-gray-100 dark:bg-gray-900/50">
          {tabs.map((tab) => {
            const config = getTabConfig(tab);
            const isActive = tab.uid === activeTabUid;
            
            return (
              <div 
                key={tab.uid} 
                className={`absolute inset-0 overflow-auto p-4 md:p-6 transition-opacity duration-200
                  ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none hidden'}
                `}
              >
                {tab.subItemId === 'dashboard' ? (
                  <Dashboard />
                ) : config ? (
                  <ModuleContainer config={config} />
                ) : (
                  <div>Error loading tab</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Floating AI Assistant */}
        <GeminiAssistant isDarkMode={isDarkMode} />
      </main>
    </div>
  );
}