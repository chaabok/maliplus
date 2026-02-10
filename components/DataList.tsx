import React from 'react';
import { RecordData, Field } from '../types';
import { IconHelper } from './IconHelper';

interface DataListProps {
  records: RecordData[];
  fields: Field[];
  onDelete: (id: string) => void;
  onNewClick: () => void;
}

export const DataList: React.FC<DataListProps> = ({ records, fields, onDelete, onNewClick }) => {
  // Show only first 4-5 relevant fields in the table for brevity
  const displayFields = fields.slice(0, 5);

  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <IconHelper name="FileText" className="w-10 h-10 text-gray-300" />
        </div>
        <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200 mb-2">داده‌ای یافت نشد</h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-6">
          هنوز رکوردی برای این بخش ثبت نشده است. می‌توانید اولین رکورد را ایجاد کنید.
        </p>
        <button
          onClick={onNewClick}
          className="px-6 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium flex items-center gap-2 transition-colors"
        >
          <IconHelper name="Plus" className="w-4 h-4" />
          افزودن رکورد جدید
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-right">
        <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-dark-border">
          <tr>
            <th className="px-6 py-4 rounded-tr-lg">ردیف</th>
            {displayFields.map(f => (
              <th key={f.name} className="px-6 py-4">{f.label}</th>
            ))}
            <th className="px-6 py-4">تاریخ ثبت</th>
            <th className="px-6 py-4 rounded-tl-lg text-center">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr 
              key={record.id} 
              className="bg-white dark:bg-dark-surface border-b border-gray-100 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors"
            >
              <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                {(index + 1).toLocaleString('fa-IR')}
              </td>
              {displayFields.map(f => (
                <td key={f.name} className="px-6 py-4 text-gray-700 dark:text-gray-300">
                  {f.type === 'currency' 
                    ? Number(record[f.name]).toLocaleString('fa-IR') 
                    : record[f.name]}
                </td>
              ))}
              <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                {record.createdAt}
              </td>
              <td className="px-6 py-4 text-center">
                <button 
                  onClick={() => onDelete(record.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  title="حذف"
                >
                   <IconHelper name="Trash2" className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};