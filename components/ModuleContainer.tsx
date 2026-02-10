import React, { useState, useEffect } from 'react';
import { SubMenuItem, RecordData } from '../types';
import { DynamicForm } from './DynamicForm';
import { AccountingForm } from './AccountingForm';
import { DataList } from './DataList';
import { CodingList } from './CodingList';
import { IconHelper } from './IconHelper';

interface ModuleContainerProps {
  config: SubMenuItem;
}

export const ModuleContainer: React.FC<ModuleContainerProps> = ({ config }) => {
  const [records, setRecords] = useState<RecordData[]>([]);
  // currentIndex: -1 means "New Record" mode. 0 or greater means editing that index.
  const [currentIndex, setCurrentIndex] = useState<number>(-1);

  // Load records from localStorage based on storageKey
  useEffect(() => {
    const saved = localStorage.getItem(`maliplus_${config.storageKey}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRecords(parsed);
      } catch (e) {
        console.error("Failed to parse data", e);
        setRecords([]);
      }
    } else {
      setRecords([]);
    }
    // Reset to "New" mode when switching modules
    setCurrentIndex(-1);
  }, [config.storageKey]);

  const saveToStorage = (newRecords: RecordData[]) => {
    setRecords(newRecords);
    localStorage.setItem(`maliplus_${config.storageKey}`, JSON.stringify(newRecords));
  };

  const handleSaveRecord = (data: any) => {
    const now = new Date().toLocaleDateString('fa-IR');
    
    if (currentIndex === -1) {
      // Create New
      const newRecord: RecordData = {
        id: Math.random().toString(36).substr(2, 9),
        createdAt: now,
        ...data
      };
      const updatedRecords = [newRecord, ...records];
      saveToStorage(updatedRecords);
      // Stay on the new record (now index 0)
      setCurrentIndex(0);
      alert("اطلاعات با موفقیت ذخیره شد");
    } else {
      // Update Existing
      const updatedRecords = [...records];
      updatedRecords[currentIndex] = {
        ...updatedRecords[currentIndex],
        ...data
      };
      saveToStorage(updatedRecords);
      alert("تغییرات با موفقیت اعمال شد");
    }
  };

  const handleDeleteRecord = () => {
    if (currentIndex === -1) return;
    
    if (confirm("آیا از حذف این رکورد اطمینان دارید؟")) {
      const updatedRecords = records.filter((_, idx) => idx !== currentIndex);
      saveToStorage(updatedRecords);
      
      // Navigate after delete
      if (updatedRecords.length === 0) {
        setCurrentIndex(-1);
      } else if (currentIndex >= updatedRecords.length) {
        setCurrentIndex(updatedRecords.length - 1);
      } else {
        // Stay at current index which is now the next item
        setCurrentIndex(currentIndex);
      }
    }
  };

  const handleDeleteFromList = (id: string) => {
    if (confirm("آیا از حذف این رکورد اطمینان دارید؟")) {
      const updatedRecords = records.filter(r => r.id !== id);
      saveToStorage(updatedRecords);
    }
  };

  // Navigation Logic
  const handleNext = () => {
    if (records.length === 0) return;
    if (currentIndex === -1) {
      setCurrentIndex(0); // Go to first
    } else if (currentIndex < records.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (records.length === 0) return;
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else if (currentIndex === 0) {
      // Maybe stay at 0 or wrap? standard usually stops
    }
  };

  const handleFirst = () => {
    if (records.length > 0) setCurrentIndex(0);
  };

  const handleLast = () => {
    if (records.length > 0) setCurrentIndex(records.length - 1);
  };

  const handleNew = () => {
    setCurrentIndex(-1);
  };

  const navProps = {
    onFirst: handleFirst,
    onLast: handleLast,
    onNext: handleNext,
    onPrev: handlePrev,
    info: currentIndex === -1 
      ? "رکورد جدید" 
      : `رکورد ${currentIndex + 1} از ${records.length}`,
    isNewMode: currentIndex === -1
  };

  const isForm = config.type === 'form';

  // Determine current data for form
  const currentRecord = currentIndex !== -1 ? records[currentIndex] : undefined;

  // Handle Special Lists (like Coding)
  if (config.id === 'list-accounts') {
    return (
      <div className="space-y-4 animate-fadeIn pb-20 p-1 h-full">
         <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm border border-gray-200 dark:border-dark-border h-full flex flex-col overflow-hidden">
             <CodingList />
         </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fadeIn pb-20 p-1">
      {/* Main Content Card */}
      <div className="bg-white dark:bg-dark-surface rounded-xl shadow-sm border border-gray-200 dark:border-dark-border p-0 min-h-[400px] overflow-hidden">
        {isForm ? (
          config.id === 'new-doc' ? (
            // Specialized Accounting Form
            <div className="h-[calc(100vh-180px)]">
               <AccountingForm 
                  initialData={currentRecord}
                  onSave={handleSaveRecord}
                  onDelete={handleDeleteRecord}
                  onNew={handleNew}
                  navProps={navProps}
               />
            </div>
          ) : (
            // Generic Form for other modules
            <DynamicForm 
              fields={config.fields} 
              onSubmit={handleSaveRecord} 
              onCancel={() => {}} 
              initialData={currentRecord}
              onDelete={handleDeleteRecord}
              onNew={handleNew}
              navProps={navProps}
            />
          )
        ) : (
          <div className="p-6">
             <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">{config.label}</h2>
             </div>
             <DataList 
              records={records} 
              fields={config.fields} 
              onDelete={handleDeleteFromList}
              onNewClick={() => alert("لطفاً برای ثبت رکورد جدید، از منوی سمت راست گزینه مربوطه (بخش فرم ها) را انتخاب کنید.")}
            />
          </div>
        )}
      </div>
    </div>
  );
};