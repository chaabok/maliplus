import React, { useState, useEffect, useRef } from 'react';
import { ActionToolbar } from './ActionToolbar';
import { RecordData } from '../types';
import { IconHelper } from './IconHelper';

interface AccountingFormProps {
  initialData?: RecordData;
  onSave: (data: any) => void;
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

interface DocDetail {
  id: string;
  accountCode: string;
  level4: string;
  level5: string;
  level6: string;
  desc: string;
  debtor: number;
  creditor: number;
  tracking: string;
}

export const AccountingForm: React.FC<AccountingFormProps> = ({ initialData, onSave, onDelete, onNew, navProps }) => {
  // Tab State
  const [activeTab, setActiveTab] = useState<'main' | 'attachments' | 'notes'>('main');

  // Master State
  const [docNumber, setDocNumber] = useState('');
  const [dailyNumber, setDailyNumber] = useState('');
  const [docDate, setDocDate] = useState('');
  const [docType, setDocType] = useState('عمومی');
  const [issuer, setIssuer] = useState('');
  const [referenceNo, setReferenceNo] = useState('');
  const [subNo, setSubNo] = useState('');
  const [masterDesc, setMasterDesc] = useState('');
  const [masterDesc2, setMasterDesc2] = useState('');
  
  // Extra Tabs State
  const [internalNotes, setInternalNotes] = useState('');
  const [attachments, setAttachments] = useState<any[]>([]);

  // Details State
  const [rows, setRows] = useState<DocDetail[]>([]);
  const [selectedRowIndex, setSelectedRowIndex] = useState<number>(0);

  // Column Resizing State
  const [colWidths, setColWidths] = useState<{[key: string]: number}>({
    row: 40,
    accountCode: 130,
    level4: 100,
    level5: 100,
    level6: 100,
    desc: 250,
    debtor: 150,
    creditor: 150,
    tracking: 100
  });
  const [resizingCol, setResizingCol] = useState<string | null>(null);
  const startXRef = useRef<number>(0);
  const startWidthRef = useRef<number>(0);

  // Initialize form when data changes
  useEffect(() => {
    if (initialData) {
      setDocNumber(initialData.docNumber || '');
      setDailyNumber(initialData.dailyNumber || '');
      setDocDate(initialData.date || '');
      setDocType(initialData.type || 'عمومی');
      setIssuer(initialData.issuer || '');
      setMasterDesc(initialData.desc || '');
      setInternalNotes(initialData.notes || '');
      setAttachments(initialData.attachments || []);
      setRows(initialData.details || []);
    } else {
      resetForm();
    }
  }, [initialData]);

  // Resizing Logic
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (resizingCol) {
        const delta = e.clientX - startXRef.current;
        const newWidth = Math.max(50, startWidthRef.current - delta); 
        setColWidths(prev => ({ ...prev, [resizingCol]: newWidth }));
      }
    };

    const handleMouseUp = () => {
      if (resizingCol) {
        setResizingCol(null);
        document.body.style.cursor = 'default';
        document.body.style.userSelect = 'auto';
      }
    };

    if (resizingCol) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [resizingCol]);

  const startResize = (e: React.MouseEvent, colKey: string) => {
    e.preventDefault();
    setResizingCol(colKey);
    startXRef.current = e.clientX;
    startWidthRef.current = colWidths[colKey];
  };

  const resetForm = () => {
    setDocNumber('');
    setDailyNumber('');
    setDocDate(new Date().toLocaleDateString('fa-IR'));
    setDocType('عمومی');
    setIssuer('');
    setReferenceNo('');
    setSubNo('');
    setMasterDesc('');
    setMasterDesc2('');
    setInternalNotes('');
    setAttachments([]);
    setRows(Array(5).fill(null).map(() => createEmptyRow()));
    setSelectedRowIndex(0);
    setActiveTab('main');
  };

  const createEmptyRow = (): DocDetail => ({
    id: Math.random().toString(36).substr(2, 9),
    accountCode: '',
    level4: '',
    level5: '',
    level6: '',
    desc: '',
    debtor: 0,
    creditor: 0,
    tracking: ''
  });

  const handleSave = () => {
    const totalDebtor = rows.reduce((sum, row) => sum + Number(row.debtor || 0), 0);
    
    const data = {
      docNumber,
      dailyNumber,
      date: docDate,
      type: docType,
      issuer,
      desc: masterDesc,
      notes: internalNotes,
      attachments: attachments,
      amount: totalDebtor,
      details: rows.filter(r => r.accountCode || r.debtor || r.creditor)
    };
    onSave(data);
  };

  const parseAmount = (val: string) => {
    if (!val) return 0;
    return Number(val.replace(/,/g, ''));
  };

  const formatAmount = (val: number) => {
    if (!val) return '';
    return val.toLocaleString('en-US'); 
  };

  const updateRow = (index: number, field: keyof DocDetail, value: any) => {
    const newRows = [...rows];
    let processedValue = value;

    if (field === 'debtor') {
      const numVal = parseAmount(value);
      processedValue = isNaN(numVal) ? 0 : numVal;
      if (processedValue > 0) newRows[index].creditor = 0;
    } else if (field === 'creditor') {
      const numVal = parseAmount(value);
      processedValue = isNaN(numVal) ? 0 : numVal;
      if (processedValue > 0) newRows[index].debtor = 0;
    }

    newRows[index] = { ...newRows[index], [field]: processedValue };
    setRows(newRows);
  };

  const handleRowChange = (index: number) => {
    if (index === rows.length - 1) {
      setRows([...rows, createEmptyRow()]);
    }
  };

  const handleRowClick = (index: number) => {
    setSelectedRowIndex(index);
  };

  const handleDeleteRow = () => {
    if (rows.length <= 1) return; 
    const newRows = rows.filter((_, idx) => idx !== selectedRowIndex);
    setRows(newRows);
    if (selectedRowIndex >= newRows.length) {
      setSelectedRowIndex(newRows.length - 1);
    }
  };

  const totalDebtor = rows.reduce((sum, row) => sum + Number(row.debtor || 0), 0);
  const totalCreditor = rows.reduce((sum, row) => sum + Number(row.creditor || 0), 0);
  const balance = totalDebtor - totalCreditor;

  const selectedRow = rows[selectedRowIndex] || createEmptyRow();

  const formInputClass = "flex-1 border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 outline-none transition-colors";
  const gridInputClass = "w-full h-full p-1 bg-white dark:bg-gray-800 border-none outline-none text-gray-900 dark:text-gray-100 text-xs";
  const footerInputClass = "w-full border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 outline-none text-xs";

  const Resizer = ({ colKey }: { colKey: string }) => (
    <div 
      className="absolute top-0 bottom-0 left-0 w-1 cursor-col-resize hover:bg-blue-400 z-20"
      onMouseDown={(e) => startResize(e, colKey)}
    />
  );

  return (
    <div className="flex flex-col h-full bg-gray-100 dark:bg-gray-900 rounded-lg shadow-inner overflow-hidden border border-gray-300 dark:border-gray-700">
      <ActionToolbar 
        onNew={onNew}
        onSave={handleSave}
        onDelete={onDelete}
        onPrint={() => alert("چاپ سند...")}
        onSearch={() => alert("جستجو...")}
        currentRecordInfo={navProps.info}
        isNewMode={navProps.isNewMode}
        {...navProps}
      />

      <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800 px-4 flex gap-6 flex-shrink-0">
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

      <div className="flex-1 flex flex-col lg:overflow-hidden overflow-y-auto p-2 min-h-0">
        
        {activeTab === 'main' && (
          <>
            <div className="bg-white dark:bg-dark-surface border border-gray-300 dark:border-gray-600 rounded-lg mb-2 flex-shrink-0">
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <label className="w-20 text-gray-600 dark:text-gray-400">شماره سند:</label>
                  <input value={docNumber} onChange={(e) => setDocNumber(e.target.value)} className={formInputClass} />
                </div>
                <div className="flex items-center gap-2">
                  <label className="w-20 text-gray-600 dark:text-gray-400">شماره روزانه:</label>
                  <input value={dailyNumber} onChange={(e) => setDailyNumber(e.target.value)} className={formInputClass} />
                </div>
                <div className="flex items-center gap-2 md:col-span-2">
                  <label className="w-20 text-gray-600 dark:text-gray-400">صادر کننده:</label>
                  <input value={issuer} onChange={(e) => setIssuer(e.target.value)} className={formInputClass} />
                </div>
                <div className="flex items-center gap-2">
                  <label className="w-20 text-gray-600 dark:text-gray-400">تاریخ سند:<span className="text-red-500">*</span></label>
                  <input value={docDate} onChange={(e) => setDocDate(e.target.value)} className={`${formInputClass} text-center`} />
                </div>
                <div className="flex items-center gap-2">
                  <label className="w-20 text-gray-600 dark:text-gray-400">نوع سند:<span className="text-red-500">*</span></label>
                  <select value={docType} onChange={(e) => setDocType(e.target.value)} className={formInputClass}>
                    <option>عمومی</option>
                    <option>افتتاحیه</option>
                    <option>اختتامیه</option>
                  </select>
                </div>
                 <div className="flex items-center gap-2">
                  <label className="w-20 text-gray-600 dark:text-gray-400">شماره عطف:</label>
                  <input value={referenceNo} onChange={(e) => setReferenceNo(e.target.value)} className={formInputClass} />
                </div>
                 <div className="flex items-center gap-2">
                  <label className="w-20 text-gray-600 dark:text-gray-400">شماره فرعی:</label>
                  <input value={subNo} onChange={(e) => setSubNo(e.target.value)} className={formInputClass} />
                </div>
                <div className="md:col-span-2 flex items-center gap-2">
                   <label className="w-20 text-gray-600 dark:text-gray-400">شرح:</label>
                   <input value={masterDesc} onChange={(e) => setMasterDesc(e.target.value)} className={formInputClass} />
                </div>
                 <div className="md:col-span-2 flex items-center gap-2">
                   <label className="w-24 text-gray-600 dark:text-gray-400">شرح لاتین:</label>
                   <input value={masterDesc2} onChange={(e) => setMasterDesc2(e.target.value)} className={formInputClass} />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-surface border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden flex flex-col lg:flex-1 h-auto lg:h-full lg:min-h-0 min-h-[450px]">
              
              <div className="overflow-auto flex-1 flex flex-col bg-blue-50/30 dark:bg-gray-800/30">
                <table className="w-full text-xs border-collapse flex-shrink-0 table-fixed">
                  <thead className="bg-blue-100 dark:bg-blue-900/40 text-blue-900 dark:text-blue-100 sticky top-0 z-10">
                    <tr>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 relative" style={{ width: colWidths.row }}>
                        ردیف
                        <Resizer colKey="row" />
                      </th>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 relative" style={{ width: colWidths.accountCode }}>
                        کد حساب معین
                        <Resizer colKey="accountCode" />
                      </th>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 relative" style={{ width: colWidths.level4 }}>
                        سطح 4
                        <Resizer colKey="level4" />
                      </th>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 relative" style={{ width: colWidths.level5 }}>
                        سطح 5
                        <Resizer colKey="level5" />
                      </th>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 relative" style={{ width: colWidths.level6 }}>
                        سطح 6
                        <Resizer colKey="level6" />
                      </th>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 relative" style={{ width: colWidths.desc }}>
                        شرح
                        <Resizer colKey="desc" />
                      </th>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 bg-green-50 dark:bg-green-900/20 relative" style={{ width: colWidths.debtor }}>
                        بدهکار
                        <Resizer colKey="debtor" />
                      </th>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 bg-red-50 dark:bg-red-900/20 relative" style={{ width: colWidths.creditor }}>
                        بستانکار
                        <Resizer colKey="creditor" />
                      </th>
                      <th className="border border-blue-200 dark:border-gray-600 p-2 relative" style={{ width: colWidths.tracking }}>
                        شماره پیگیری
                        <Resizer colKey="tracking" />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, idx) => (
                      <tr 
                        key={row.id} 
                        onClick={() => handleRowClick(idx)}
                        className={`transition-colors cursor-pointer ${selectedRowIndex === idx ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'hover:bg-blue-50 dark:hover:bg-blue-900/10'}`}
                      >
                        <td className="border border-gray-200 dark:border-gray-700 p-1 text-center text-gray-500 overflow-hidden text-ellipsis whitespace-nowrap">{idx + 1}</td>
                        <td className="border border-gray-200 dark:border-gray-700 p-0">
                          <input className={gridInputClass} value={row.accountCode} onChange={(e) => { updateRow(idx, 'accountCode', e.target.value); handleRowChange(idx); }} />
                        </td>
                        <td className="border border-gray-200 dark:border-gray-700 p-0">
                           <input className={gridInputClass} value={row.level4} onChange={(e) => updateRow(idx, 'level4', e.target.value)} />
                        </td>
                        <td className="border border-gray-200 dark:border-gray-700 p-0">
                           <input className={gridInputClass} value={row.level5} onChange={(e) => updateRow(idx, 'level5', e.target.value)} />
                        </td>
                        <td className="border border-gray-200 dark:border-gray-700 p-0">
                           <input className={gridInputClass} value={row.level6} onChange={(e) => updateRow(idx, 'level6', e.target.value)} />
                        </td>
                        <td className="border border-gray-200 dark:border-gray-700 p-0">
                           <input className={`${gridInputClass} px-2`} value={row.desc} onChange={(e) => { updateRow(idx, 'desc', e.target.value); handleRowChange(idx); }} />
                        </td>
                        <td className="border border-gray-200 dark:border-gray-700 p-0 bg-green-50/30 dark:bg-green-900/10">
                           <input 
                              type="text" 
                              className={`${gridInputClass} text-center font-mono !bg-transparent`} 
                              value={formatAmount(row.debtor)} 
                              onChange={(e) => { updateRow(idx, 'debtor', e.target.value); handleRowChange(idx); }} 
                           />
                        </td>
                        <td className="border border-gray-200 dark:border-gray-700 p-0 bg-red-50/30 dark:bg-red-900/10">
                           <input 
                              type="text" 
                              className={`${gridInputClass} text-center font-mono !bg-transparent`} 
                              value={formatAmount(row.creditor)} 
                              onChange={(e) => { updateRow(idx, 'creditor', e.target.value); handleRowChange(idx); }} 
                            />
                        </td>
                        <td className="border border-gray-200 dark:border-gray-700 p-0">
                           <input className={`${gridInputClass} text-center`} value={row.tracking} onChange={(e) => updateRow(idx, 'tracking', e.target.value)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="bg-gray-100 dark:bg-gray-800 border-t border-gray-300 dark:border-gray-600 p-1 flex items-center text-xs flex-shrink-0">
                  <div className="flex items-center gap-1">
                      <ToolbarBtn icon="Plus" onClick={() => setRows([...rows, createEmptyRow()])} />
                      <ToolbarBtn icon="Trash2" color="text-red-500" onClick={handleDeleteRow} />
                      <div className="w-px h-4 bg-gray-300 mx-1"></div>
                      <ToolbarBtn icon="Copy" onClick={() => {}} />
                      <ToolbarBtn icon="Clipboard" onClick={() => {}} />
                  </div>
                </div>

                <div className="flex-1"></div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 border-t border-gray-300 dark:border-gray-600 p-2 pb-4 flex-shrink-0 sticky bottom-0 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] text-xs">
                 <div className="flex flex-col-reverse md:flex-row gap-4 md:items-end justify-between">
                    
                    <div className="flex-1 w-full md:w-auto grid gap-x-2 gap-y-2 items-center px-2 grid-cols-[auto_1fr] md:grid-cols-[auto_1fr] lg:grid-cols-[auto_minmax(120px,200px)_auto_1fr]">
                        <span className="text-gray-500 whitespace-nowrap md:order-1 lg:order-none">گروه حساب:</span>
                        <input readOnly className={`${footerInputClass} md:order-1 lg:order-none`} value={selectedRow.level4 || '---'} />
                        <span className="text-gray-500 whitespace-nowrap md:order-4 lg:order-none">عنوان سطح 4:</span>
                        <input readOnly className={`${footerInputClass} md:order-4 lg:order-none`} value="---" />

                        <span className="text-gray-500 whitespace-nowrap md:order-2 lg:order-none">حساب کل:</span>
                        <input readOnly className={`${footerInputClass} md:order-2 lg:order-none`} value={selectedRow.level5 || '---'} />
                        <span className="text-gray-500 whitespace-nowrap md:order-5 lg:order-none">عنوان سطح 5:</span>
                        <input readOnly className={`${footerInputClass} md:order-5 lg:order-none`} value="---" />

                        <span className="text-gray-500 whitespace-nowrap md:order-3 lg:order-none">حساب معین:</span>
                        <input readOnly className={`${footerInputClass} md:order-3 lg:order-none`} value={selectedRow.accountCode || '---'} />
                        <span className="text-gray-500 whitespace-nowrap md:order-6 lg:order-none">عنوان سطح 6:</span>
                        <input readOnly className={`${footerInputClass} md:order-6 lg:order-none`} value={selectedRow.level6 || '---'} />
                    </div>

                    <div className="flex flex-col gap-1 flex-shrink-0">
                        <div className="flex items-center">
                             <div className="flex justify-end items-center px-2 w-16">
                                <span className="font-bold text-gray-700 dark:text-gray-300">جمع:</span>
                             </div>

                             <div className="px-1 flex-shrink-0 transition-all" style={{ width: colWidths.debtor }}>
                                 <div className="bg-[#d1e7dd] dark:bg-green-900/50 text-green-900 dark:text-green-100 font-bold text-center py-1.5 rounded border border-green-200 dark:border-green-800">
                                     {totalDebtor.toLocaleString('fa-IR')}
                                 </div>
                             </div>

                             <div className="px-1 flex-shrink-0 transition-all" style={{ width: colWidths.creditor }}>
                                 <div className="bg-[#f8d7da] dark:bg-red-900/50 text-red-900 dark:text-red-100 font-bold text-center py-1.5 rounded border border-red-200 dark:border-red-800">
                                     {totalCreditor.toLocaleString('fa-IR')}
                                 </div>
                             </div>

                             <div className="flex-shrink-0 transition-all" style={{ width: colWidths.tracking }}></div>
                        </div>

                        <div className="flex items-center">
                             <div className="flex justify-end items-center px-2 w-16">
                                <span className="font-bold text-gray-700 dark:text-gray-300">مانده:</span>
                             </div>

                             <div className="px-1 flex-shrink-0 relative transition-all" style={{ width: colWidths.debtor }}>
                                 {balance < 0 && (
                                     <>
                                      <div className="text-gray-800 dark:text-white font-bold text-center py-1 border-b-2 border-gray-400 dark:border-gray-500">
                                          {Math.abs(balance).toLocaleString('fa-IR')}
                                      </div>
                                      <div className="absolute right-2 top-1.5 w-1.5 h-1.5 bg-gray-800 dark:bg-gray-200 rounded-full"></div>
                                     </>
                                 )}
                             </div>

                             <div className="px-1 flex-shrink-0 relative transition-all" style={{ width: colWidths.creditor }}>
                                 {balance > 0 && (
                                     <>
                                      <div className="text-gray-800 dark:text-white font-bold text-center py-1 border-b-2 border-gray-400 dark:border-gray-500">
                                          {Math.abs(balance).toLocaleString('fa-IR')}
                                      </div>
                                      <div className="absolute right-2 top-1.5 w-1.5 h-1.5 bg-gray-800 dark:bg-gray-200 rounded-full"></div>
                                     </>
                                 )}
                             </div>

                             <div className="flex items-center justify-center flex-shrink-0 transition-all" style={{ width: colWidths.tracking }}>
                                 {balance !== 0 && (
                                     <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${balance > 0 ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'}`}>
                                         {balance > 0 ? 'بدهکار' : 'بستانکار'}
                                     </span>
                                 )}
                             </div>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'attachments' && (
          <div className="flex-1 bg-white dark:bg-dark-surface border border-gray-300 dark:border-gray-600 rounded-lg p-6 flex flex-col items-center justify-center gap-4">
             <div className="w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl flex flex-col items-center justify-center text-gray-500 bg-gray-50 dark:bg-gray-800/30">
                <IconHelper name="FilePlus" className="w-10 h-10 mb-2 opacity-50" />
                <p>فایل‌ها را اینجا بکشید و رها کنید</p>
                <button className="mt-4 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                  انتخاب فایل
                </button>
             </div>
             <div className="w-full text-right">
                <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">فایل‌های پیوست شده:</h4>
                {attachments.length === 0 ? (
                  <p className="text-xs text-gray-400">هیچ فایلی پیوست نشده است.</p>
                ) : (
                  <ul className="space-y-2">
                    <li className="flex items-center justify-between bg-gray-50 p-2 rounded border border-gray-200">
                      <span>Document_1.pdf</span>
                      <button className="text-red-500"><IconHelper name="Trash2" className="w-4 h-4"/></button>
                    </li>
                  </ul>
                )}
             </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="flex-1 bg-white dark:bg-dark-surface border border-gray-300 dark:border-gray-600 rounded-lg p-0 overflow-hidden flex flex-col min-h-[300px]">
             <div className="bg-yellow-50 dark:bg-yellow-900/10 px-4 py-2 border-b border-gray-200 dark:border-gray-600">
                <span className="text-yellow-800 dark:text-yellow-400 font-bold text-sm">یادداشت‌های سند</span>
             </div>
             <textarea 
               value={internalNotes}
               onChange={(e) => setInternalNotes(e.target.value)}
               className="flex-1 p-4 resize-none outline-none bg-transparent text-gray-800 dark:text-gray-200"
               placeholder="هرگونه توضیحات یا یادداشت مربوط به این سند را اینجا بنویسید..."
             />
          </div>
        )}

      </div>
    </div>
  );
};

const ToolbarBtn = ({ icon, color = "text-gray-500", onClick }: { icon: string, color?: string, onClick?: () => void }) => (
  <button onClick={onClick} className={`p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors ${color}`}>
    <IconHelper name={icon} className="w-4 h-4" />
  </button>
);