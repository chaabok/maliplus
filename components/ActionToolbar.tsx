import React from 'react';
import { IconHelper } from './IconHelper';

interface ActionToolbarProps {
  onNew: () => void;
  onSave: () => void;
  onDelete: () => void;
  onPrint?: () => void;
  onSearch?: () => void;
  onFirst: () => void;
  onLast: () => void;
  onNext: () => void;
  onPrev: () => void;
  currentRecordInfo: string; // e.g. "Record 1 of 10" or "New Record"
  isNewMode: boolean;
}

export const ActionToolbar: React.FC<ActionToolbarProps> = ({
  onNew,
  onSave,
  onDelete,
  onPrint,
  onSearch,
  onFirst,
  onLast,
  onNext,
  onPrev,
  currentRecordInfo,
  isNewMode
}) => {
  const btnClass = "p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors flex flex-col items-center gap-1 min-w-[3rem]";
  const iconClass = "w-5 h-5";

  return (
    <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-dark-border p-1 mb-4 rounded-t-lg overflow-x-auto">
      <div className="flex items-center gap-1">
        {/* CRUD Actions */}
        <button onClick={onNew} className={btnClass} title="جدید">
          <IconHelper name="FilePlus" className={`${iconClass} text-green-600`} />
        </button>
        <button onClick={onSave} className={btnClass} title="ذخیره">
          <IconHelper name="Save" className={`${iconClass} text-blue-600`} />
        </button>
        <button onClick={onDelete} className={btnClass} title="حذف" disabled={isNewMode}>
          <IconHelper name="Trash2" className={`${iconClass} ${isNewMode ? 'text-gray-400' : 'text-red-600'}`} />
        </button>
        <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-1"></div>
        
        {/* Tools */}
        <button onClick={onPrint} className={btnClass} title="چاپ">
          <IconHelper name="Printer" className={iconClass} />
        </button>
        <button onClick={onSearch} className={btnClass} title="جستجو">
          <IconHelper name="Search" className={iconClass} />
        </button>
        
        <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mx-1"></div>

        {/* Navigation */}
        <button onClick={onFirst} className={btnClass} title="اولین">
          <IconHelper name="ChevronLast" className={iconClass} /> {/* RTL: Last is actually First visually in LTR icon set usually, but we map correctly */}
        </button>
        <button onClick={onNext} className={btnClass} title="بعدی">
          <IconHelper name="ChevronRight" className={iconClass} />
        </button>
        <button onClick={onPrev} className={btnClass} title="قبلی">
          <IconHelper name="ChevronLeft" className={iconClass} />
        </button>
        <button onClick={onLast} className={btnClass} title="آخرین">
          <IconHelper name="ChevronFirst" className={iconClass} />
        </button>
      </div>

      <div className="px-4 text-xs font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
        {currentRecordInfo}
      </div>
    </div>
  );
};