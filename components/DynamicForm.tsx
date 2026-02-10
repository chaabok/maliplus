import React, { useState, useEffect } from 'react';
import { Field, RecordData } from '../types';
import { ActionToolbar } from './ActionToolbar';
import { IconHelper } from './IconHelper';

interface DynamicFormProps {
  fields: Field[];
  onSubmit: (data: any) => void;
  onCancel: () => void;
  initialData?: RecordData;
  onDelete: () => void;
  onNew: () => void;
  navProps: {
    onFirst: () => void;
    onLast: () => void;
    onNext: () => void;
    onPrev: () => void;
    info: string;
    isNewMode: boolean;
  }
}

export const DynamicForm: React.FC<DynamicFormProps> = ({ 
  fields, 
  onSubmit, 
  onCancel, 
  initialData, 
  onDelete, 
  onNew,
  navProps
}) => {
  const [activeTab, setActiveTab] = useState<'main' | 'attachments' | 'notes'>('main');
  const [formData, setFormData] = useState<any>({});
  const [internalNotes, setInternalNotes] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
      setInternalNotes(initialData.notes || '');
    } else {
      setFormData({});
      setInternalNotes('');
      setActiveTab('main');
    }
  }, [initialData]);

  const handleChange = (name: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    // Basic validation
    for (const field of fields) {
      if (field.required && !formData[field.name]) {
        alert(`لطفا فیلد "${field.label}" را تکمیل کنید.`);
        return;
      }
    }
    // Include notes in submission
    onSubmit({ ...formData, notes: internalNotes });
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-dark-surface rounded-lg shadow-sm border border-gray-200 dark:border-dark-border overflow-hidden">
      <ActionToolbar 
        onNew={onNew}
        onSave={handleSubmit}
        onDelete={onDelete}
        onPrint={() => alert("چاپ فرم...")}
        onSearch={() => alert("جستجو...")}
        currentRecordInfo={navProps.info}
        isNewMode={navProps.isNewMode}
        {...navProps}
      />

      {/* Internal Tabs - Matched Style with AccountingForm */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800 px-4 flex gap-6">
        <button 
          onClick={() => setActiveTab('main')}
          className={`py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'main' ? 'border-primary-600 text-primary-700 dark:text-primary-300' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
        >
          <IconHelper name="FileText" className="w-4 h-4" />
          اطلاعات اصلی
        </button>
        <button 
          onClick={() => setActiveTab('attachments')}
          className={`py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'attachments' ? 'border-primary-600 text-primary-700 dark:text-primary-300' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
        >
          <IconHelper name="Clipboard" className="w-4 h-4" />
          پیوست‌ها و مستندات
        </button>
        <button 
          onClick={() => setActiveTab('notes')}
          className={`py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'notes' ? 'border-primary-600 text-primary-700 dark:text-primary-300' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}
        >
          <IconHelper name="CheckSquare" className="w-4 h-4" />
          یادداشت
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 md:p-8 bg-gray-50/30 dark:bg-gray-900/20">
        {/* TAB: MAIN INFO */}
        {activeTab === 'main' && (
          <div className="max-w-4xl mx-auto bg-white dark:bg-dark-surface p-8 rounded-2xl border border-gray-200 dark:border-dark-border shadow-sm">
            {/* Redundant header removed */}
            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fields.map((field) => (
                <div key={field.name} className={`${field.type === 'textarea' ? 'md:col-span-2' : ''}`}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {field.label}
                    {field.required && <span className="text-red-500 mr-1">*</span>}
                  </label>
                  
                  {field.type === 'select' ? (
                    <div className="relative">
                      <select
                        required={field.required}
                        value={formData[field.name] || ''}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow appearance-none"
                      >
                        <option value="" disabled>انتخاب کنید...</option>
                        {field.options?.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </div>
                    </div>
                  ) : field.type === 'textarea' ? (
                    <textarea
                      required={field.required}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow resize-none"
                      placeholder={field.placeholder}
                    />
                  ) : (
                    <div className="relative">
                      <input
                        type={field.type === 'currency' ? 'number' : field.type}
                        required={field.required}
                        value={formData[field.name] || ''}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow"
                        placeholder={field.placeholder}
                      />
                      {field.type === 'currency' && (
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">ریال</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </form>
          </div>
        )}

        {/* TAB: ATTACHMENTS */}
        {activeTab === 'attachments' && (
          <div className="max-w-4xl mx-auto h-full flex flex-col items-center justify-center p-8 bg-white dark:bg-dark-surface rounded-2xl border border-gray-200 dark:border-dark-border">
             <div className="w-full h-64 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl flex flex-col items-center justify-center text-gray-500 bg-gray-50 dark:bg-gray-800/30">
                <IconHelper name="FilePlus" className="w-12 h-12 mb-3 opacity-50" />
                <p className="text-lg mb-1">فایل‌ها را اینجا بکشید و رها کنید</p>
                <p className="text-sm text-gray-400 mb-4">یا برای انتخاب کلیک کنید</p>
                <button className="px-6 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors font-medium">
                  افزودن مستندات
                </button>
             </div>
          </div>
        )}

        {/* TAB: NOTES */}
        {activeTab === 'notes' && (
          <div className="max-w-4xl mx-auto h-full bg-white dark:bg-dark-surface p-0 rounded-2xl border border-gray-200 dark:border-dark-border overflow-hidden flex flex-col">
              <div className="bg-yellow-50 dark:bg-yellow-900/10 px-6 py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-yellow-800 dark:text-yellow-400 font-bold">یادداشت‌های محرمانه / تکمیلی</span>
             </div>
             <textarea 
               value={internalNotes}
               onChange={(e) => setInternalNotes(e.target.value)}
               className="flex-1 w-full p-6 resize-none outline-none bg-transparent text-gray-800 dark:text-gray-200 leading-relaxed"
               placeholder="اینجا می‌توانید یادداشت‌های مربوط به این فرم را ثبت کنید..."
             />
          </div>
        )}

      </div>
    </div>
  );
};