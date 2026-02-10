import React, { useState } from 'react';
import { IconHelper } from './IconHelper';

// Types
interface AccountNode {
  id: string;
  code: string;
  name: string;
  level: number; // 0: Group, 1: General (Kol), 2: Subsidiary (Moein), 3: Detail
  hasChildren?: boolean;
  isOpen?: boolean;
  children?: AccountNode[];
}

// Mock Data
const INITIAL_DATA: AccountNode[] = [
  {
    id: '1',
    code: '1',
    name: 'ساختار حساب',
    level: 0,
    hasChildren: true,
    isOpen: true,
    children: [
      {
        id: '11',
        code: '11',
        name: 'دارایی های جاری',
        level: 1,
        hasChildren: true,
        isOpen: true,
        children: [
          {
            id: '1110',
            code: '1110',
            name: 'موجودی نقد',
            level: 2,
            hasChildren: true,
            isOpen: true,
            children: [
              { id: '111001', code: '111001', name: 'موجودی نزد بانک ها - ریالی', level: 3 },
              { id: '111002', code: '111002', name: 'موجودی نزد بانک ها - ارزی', level: 3 },
              { id: '111003', code: '111003', name: 'موجودی صندوق - ریالی', level: 3 },
              { id: '111004', code: '111004', name: 'موجودی صندوق - ارزی', level: 3 },
              { id: '111005', code: '111005', name: 'تنخواه گردان ها - ریالی', level: 3 },
              { id: '111006', code: '111006', name: 'تنخواه گردان ها - ارزی', level: 3 },
              { id: '111007', code: '111007', name: 'وجوه در راه - ریالی', level: 3 },
              { id: '111008', code: '111008', name: 'وجوه در راه - ارزی', level: 3 },
            ]
          },
          {
            id: '1111',
            code: '1111',
            name: 'سرمایه گذاری های کوتاه مدت',
            level: 2,
            hasChildren: true,
            isOpen: false,
            children: [] 
          },
          {
            id: '1112',
            code: '1112',
            name: 'حسابها و اسناد دریافتنی تجاری',
            level: 2,
            hasChildren: true,
            isOpen: false,
            children: []
          },
          {
            id: '1113',
            code: '1113',
            name: 'سایر حسابها و اسناد دریافتنی',
            level: 2,
            hasChildren: true,
            isOpen: false,
            children: []
          },
          {
            id: '1114',
            code: '1114',
            name: 'موجودی مواد و کالا',
            level: 2,
            hasChildren: true,
            isOpen: false,
            children: []
          },
          {
            id: '1115',
            code: '1115',
            name: 'پیش پرداخت های خارجی (سفارشات)',
            level: 2,
            hasChildren: true,
            isOpen: false,
            children: []
          },
          {
            id: '1116',
            code: '1116',
            name: 'پیش پرداخت های داخلی',
            level: 2,
            hasChildren: true,
            isOpen: false,
            children: []
          }
        ]
      }
    ]
  }
];

export const CodingList: React.FC = () => {
  const [treeData, setTreeData] = useState<AccountNode[]>(INITIAL_DATA);
  const [selectedId, setSelectedId] = useState<string>('111001');
  const [formData, setFormData] = useState({
    codePart1: '1110',
    codePart2: '01',
    title: 'موجودی نزد بانک ها - ریالی',
    title2: '',
    type: 'دائم',
    nature: 'بدهکار',
    defaultCurrency: '',
    control: 'بدون کنترل',
    zeroBalance: 'غیر فعال',
    desc: '',
    checkTracking: false,
    checkActive: true,
    checkCurrency: false,
    checkExchange: false,
    checkNature: false,
    checkPeriodControl: false
  });

  // Find Node Logic
  const findNodeById = (nodes: AccountNode[], id: string): AccountNode | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findNodeById(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  // Helper to check if a node has children (Detail Accounts)
  const hasDetailAccount = (node: AccountNode): boolean => {
    return !!node.children && node.children.length > 0;
  };

  // Delete Logic (Immutable)
  const deleteNode = (id: string) => {
    const removeRecursive = (nodes: AccountNode[]): AccountNode[] => {
      return nodes
        .filter(node => node.id !== id)
        .map(node => {
          if (node.children) {
            return { ...node, children: removeRecursive(node.children) };
          }
          return node;
        });
    };
    
    setTreeData(prevData => removeRecursive(prevData));
  };

  const resetForm = () => {
    setSelectedId('');
    setFormData({
      codePart1: '', codePart2: '', title: '', title2: '', type: 'دائم', nature: 'بدهکار',
      defaultCurrency: '', control: 'بدون کنترل', zeroBalance: 'غیر فعال', desc: '',
      checkTracking: false, checkActive: true, checkCurrency: false, checkExchange: false,
      checkNature: false, checkPeriodControl: false
    });
  };

  // Generic Delete (Existing)
  const handleDelete = () => {
    const selectedNode = findNodeById(treeData, selectedId);

    if (!selectedNode) {
      alert('ابتدا یک حساب را انتخاب کنید');
      return;
    }

    const { level, name: title } = selectedNode;

    // 🔹 حساب معین (Level 3)
    if (level === 3) {
      if (!window.confirm("آیا از حذف حساب معین «" + title + "» اطمینان دارید؟")) return;
      deleteNode(selectedNode.id);
      alert("حساب معین «" + title + "» با موفقیت حذف شد");
      resetForm();
      return;
    }

    // 🔹 حساب کل یا گروه
    if (hasDetailAccount(selectedNode)) {
      alert("به دلیل داشتن حساب معین (یا زیرمجموعه)، امکان حذف «" + title + "» وجود ندارد");
      return;
    }

    if (!window.confirm("آیا از حذف «" + title + "» اطمینان دارید؟")) return;

    deleteNode(selectedNode.id);
    alert("«" + title + "» با موفقیت حذف شد");
    resetForm();
  };

  // 🔹 New Dedicated Group Delete Handler
  const handleDeleteGroup = () => {
    const selectedNode = findNodeById(treeData, selectedId);

    if (!selectedNode) {
      alert('لطفاً ابتدا یک حساب را انتخاب کنید.');
      return;
    }

    // Check if it's strictly a Group Account (Level 0)
    if (selectedNode.level !== 0) {
      alert('حساب انتخاب شده «گروه حساب» نیست.\nلطفاً یک گروه حساب (سطح کل) را جهت حذف انتخاب کنید.');
      return;
    }

    // Check for children
    if (hasDetailAccount(selectedNode)) {
       alert(`گروه حساب «${selectedNode.name}» دارای زیرمجموعه است.\nبرای حذف گروه، ابتدا باید تمام حساب‌های کل و معین زیرمجموعه آن را حذف کنید.`);
       return;
    }

    // Confirmation
    if (!window.confirm(`آیا از حذف گروه حساب «${selectedNode.name}» اطمینان دارید؟`)) {
      return;
    }

    // Perform Delete
    deleteNode(selectedNode.id);
    alert(`گروه حساب «${selectedNode.name}» با موفقیت حذف شد.`);
    resetForm();
  };

  const toggleNode = (id: string) => {
    const toggleRecursive = (nodes: AccountNode[]): AccountNode[] => {
      return nodes.map(node => {
        if (node.id === id) {
          return { ...node, isOpen: !node.isOpen };
        }
        if (node.children) {
          return { ...node, children: toggleRecursive(node.children) };
        }
        return node;
      });
    };
    setTreeData(prevData => toggleRecursive(prevData));
  };

  const handleSelect = (node: AccountNode) => {
    setSelectedId(node.id);
    if (node.level === 3) {
       setFormData(prev => ({
           ...prev,
           title: node.name,
           codePart1: node.code.length >= 4 ? node.code.substring(0, 4) : node.code,
           codePart2: node.code.length > 4 ? node.code.substring(4) : ''
       }));
    } else {
       setFormData(prev => ({
           ...prev,
           title: node.name,
           codePart1: node.code,
           codePart2: ''
       }));
    }
  };

  const TreeItem = ({ node, indent = 0 }: { node: AccountNode, indent?: number }) => {
    const isSelected = node.id === selectedId;
    
    return (
      <div className="flex flex-col select-none">
        <div 
          className={`flex items-center gap-1 py-1 px-1 cursor-pointer whitespace-nowrap hover:bg-blue-50 dark:hover:bg-gray-800 ${isSelected ? 'bg-blue-100 dark:bg-blue-900/40 border-r-2 border-blue-500' : ''}`}
          style={{ paddingRight: `${indent * 20 + 4}px` }}
          onClick={() => handleSelect(node)}
        >
          {/* Expand Toggle */}
          <div 
            className="w-4 h-4 flex items-center justify-center cursor-pointer text-gray-500"
            onClick={(e) => { e.stopPropagation(); toggleNode(node.id); }}
          >
            {node.hasChildren && (
              node.isOpen 
                ? <div className="border border-gray-400 w-3 h-3 flex items-center justify-center bg-white"><span className="w-1.5 h-px bg-black"></span></div>
                : <div className="border border-gray-400 w-3 h-3 flex items-center justify-center bg-white"><span className="w-1.5 h-1.5 relative"><span className="absolute top-1/2 left-0 w-full h-px bg-black -translate-y-1/2"></span><span className="absolute left-1/2 top-0 h-full w-px bg-black -translate-x-1/2"></span></span></div>
            )}
          </div>
          
          {/* Icon */}
          <div className="w-4 h-4 text-yellow-500">
             {node.level === 0 ? <IconHelper name="Settings" className="w-4 h-4 text-gray-500" /> : <IconHelper name="Package" className="w-4 h-4" />}
          </div>

          {/* Text */}
          <span className={`text-xs ${isSelected ? 'font-bold text-black dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
            {node.code !== '1' ? `${node.code}-${node.name}` : node.name}
          </span>
        </div>

        {node.isOpen && node.children && (
          <div className="flex flex-col border-r border-gray-300 dark:border-gray-700 mr-2.5">
            {node.children.map(child => (
              <TreeItem key={child.id} node={child} indent={indent + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  const CheckboxField = ({ label, checked }: any) => (
      <div className="flex items-center justify-end gap-2 w-full">
          <label className="text-xs text-gray-700 dark:text-gray-300 cursor-pointer select-none">{label}</label>
          <input type="checkbox" checked={checked} readOnly className="w-3.5 h-3.5 border-gray-300 rounded-sm" />
      </div>
  );

  return (
    <div className="flex flex-col h-full bg-[#f0f0f0] dark:bg-gray-900 text-xs select-none font-sans">
      
      {/* Top Toolbar */}
      <div className="flex items-center justify-between bg-gradient-to-b from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 border-b border-gray-300 dark:border-gray-700 p-1">
         <div className="flex items-center gap-1">
             <button className="flex items-center gap-1 px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50 shadow-sm text-gray-700">
                 <IconHelper name="Plus" className="w-3.5 h-3.5 text-green-600" />
                 <span>حساب معین جدید</span>
             </button>
             
             {/* Delete Group Button (New) */}
             <button 
                onClick={handleDeleteGroup}
                className="flex items-center gap-1 px-3 py-1 bg-white border border-gray-300 rounded hover:bg-red-50 shadow-sm text-red-600 mr-1"
                title="حذف گروه حساب انتخاب شده"
             >
                 <IconHelper name="Trash2" className="w-3.5 h-3.5" />
                 <span>حذف گروه</span>
             </button>

             {/* Generic Delete Button (Existing) */}
             <button 
                type="button"
                className="p-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 shadow-sm text-gray-600 active:bg-gray-100 cursor-pointer" 
                title="حذف حساب انتخاب شده"
                onClick={handleDelete}
             >
                 <IconHelper name="Trash2" className="w-3.5 h-3.5 text-gray-500" />
             </button>

             <select className="border border-gray-300 rounded py-0.5 px-2 bg-white text-xs mr-1">
                 <option>مرتب سازی</option>
                 <option>کد</option>
                 <option>نام</option>
             </select>
             <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="راهنما">
                <div className="w-4 h-4 rounded-full border border-blue-600 flex items-center justify-center font-bold text-[10px]">?</div>
             </button>
         </div>
         <div className="flex items-center gap-1">
             <button className="flex items-center gap-1 px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50 shadow-sm text-gray-700">
                 <IconHelper name="Save" className="w-3.5 h-3.5 text-blue-600" />
             </button>
             <button className="flex items-center gap-1 px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50 shadow-sm text-gray-700">
                 <IconHelper name="Save" className="w-3.5 h-3.5 text-blue-400" />
                 <IconHelper name="Plus" className="w-2 h-2 -ml-1" />
             </button>
         </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Right Panel (Tree) */}
        <div className="w-80 flex flex-col border-l border-gray-300 dark:border-gray-700 bg-white dark:bg-dark-surface shadow-sm z-10">
            {/* Search Header */}
            <div className="bg-gray-200 dark:bg-gray-800 p-1 flex items-center justify-between cursor-pointer border-b border-gray-300">
                <span className="text-gray-700 dark:text-gray-300 font-bold px-2">جستجو</span>
                <IconHelper name="ChevronLeft" className="w-4 h-4 text-gray-500" />
            </div>

            {/* Tree Container */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-1 custom-scrollbar" dir="rtl">
                {treeData.map(node => (
                    <TreeItem key={node.id} node={node} />
                ))}
            </div>

            {/* Search Results Pane */}
             <div className="h-32 border-t border-gray-300 dark:border-gray-700 flex flex-col">
                 <div className="bg-gray-100 dark:bg-gray-800 p-1 flex items-center justify-between border-b border-gray-300 cursor-pointer">
                    <span className="text-gray-700 dark:text-gray-300 font-bold px-2 flex items-center gap-1">
                        <IconHelper name="ChevronDown" className="w-3 h-3" />
                        نتایج جستجو
                    </span>
                </div>
                <div className="flex-1 bg-white dark:bg-dark-surface overflow-auto">
                    <table className="w-full text-center text-xs">
                        <thead className="bg-blue-50 text-blue-800">
                            <tr>
                                <th className="border border-gray-200 py-1">کد</th>
                                <th className="border border-gray-200 py-1">عنوان</th>
                            </tr>
                        </thead>
                        <tbody>
                             <tr>
                                 <td colSpan={2} className="p-4 text-gray-400">سطری برای نمایش وجود ندارد.</td>
                             </tr>
                        </tbody>
                    </table>
                </div>
             </div>
        </div>
        
        {/* Left Panel (Form) */}
        <div className="flex-1 flex flex-col p-2 overflow-auto">
             
             {/* Form Header Tabs */}
             <div className="flex items-end border-b border-gray-300 dark:border-gray-600 mb-2 gap-1 px-1">
                 <button className="px-4 py-1.5 bg-white dark:bg-gray-800 border-t border-r border-l border-gray-300 dark:border-gray-600 rounded-t shadow-sm text-blue-600 font-bold relative top-px z-10">اطلاعات اصلی</button>
                 <button className="px-4 py-1.5 bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-t text-gray-600 hover:bg-gray-200">گردش حساب</button>
                 <button className="px-4 py-1.5 bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-t text-gray-600 hover:bg-gray-200">تنظیمات اشتراک</button>
                 <div className="flex-1"></div>
                 <button className="px-3 py-1 bg-white border border-gray-300 rounded shadow-sm text-gray-700 flex items-center gap-1 hover:bg-gray-50">
                    <IconHelper name="Plus" className="w-3 h-3" />
                    اضافه کردن سطح جدید
                 </button>
                 <button className="p-1 bg-white border border-gray-300 rounded shadow-sm text-blue-600"><IconHelper name="RefreshCw" className="w-3 h-3" /></button>
             </div>

             {/* Form Body */}
             <div className="bg-white dark:bg-dark-surface border border-gray-300 dark:border-gray-600 p-4 rounded shadow-sm mb-2 relative">
                <div className="absolute top-3 right-4 bg-white dark:bg-gray-800 px-2 text-xs text-gray-500 font-bold">حساب معین</div>
                <div className="border border-gray-200 dark:border-gray-700 p-4 pt-6 rounded">
                    
                    <div className="grid grid-cols-12 gap-y-3 gap-x-4">
                        {/* Row 1: Code */}
                        <div className="col-span-8 flex items-center justify-end gap-2">
                             <input className="w-12 border border-gray-300 rounded-sm px-1 py-1 text-center bg-gray-50" value={formData.codePart2} readOnly />
                             <input className="w-20 border border-gray-300 rounded-sm px-1 py-1 text-center bg-gray-50" value={formData.codePart1} readOnly />
                             <label className="text-xs font-bold w-16 text-left">کد<span className="text-red-500">*</span>:</label>
                        </div>
                        <div className="col-span-4 flex items-center">
                            <CheckboxField label="ویژگی پیگیری" checked={formData.checkTracking} />
                        </div>

                        {/* Row 2: Title */}
                        <div className="col-span-8 flex items-center justify-end gap-2">
                            <input className="flex-1 border border-gray-300 rounded-sm px-2 py-1 bg-white text-right" value={formData.title} readOnly />
                            <label className="text-xs font-bold w-16 text-left">عنوان<span className="text-red-500">*</span>:</label>
                        </div>
                        <div className="col-span-4 flex items-center">
                            <CheckboxField label="فعال" checked={formData.checkActive} />
                        </div>

                         {/* Row 3: Title 2 */}
                        <div className="col-span-8 flex items-center justify-end gap-2">
                             <input className="flex-1 border border-gray-300 rounded-sm px-2 py-1 bg-white" value={formData.title2} readOnly />
                             <label className="text-xs font-bold w-16 text-left">عنوان به زبان دوم:</label>
                        </div>
                        <div className="col-span-4 flex items-center">
                            <CheckboxField label="ویژگی ارزی" checked={formData.checkCurrency} />
                        </div>

                        {/* Row 4: Type */}
                        <div className="col-span-8 flex items-center justify-end gap-2">
                             <select className="flex-1 border border-gray-300 rounded-sm px-1 py-1 bg-gray-50 text-right" value={formData.type} disabled>
                                 <option>دائم</option>
                                 <option>موقت</option>
                             </select>
                             <label className="text-xs font-bold w-16 text-left">نوع<span className="text-red-500">*</span>:</label>
                        </div>
                        <div className="col-span-4 flex items-center">
                            <CheckboxField label="تسعیر پذیر است" checked={formData.checkExchange} />
                        </div>

                        {/* Row 5: Nature */}
                        <div className="col-span-8 flex items-center justify-end gap-2">
                             <select className="flex-1 border border-gray-300 rounded-sm px-1 py-1 bg-gray-50 text-right" value={formData.nature} disabled>
                                 <option>بدهکار</option>
                                 <option>بستانکار</option>
                             </select>
                             <label className="text-xs font-bold w-16 text-left">ماهیت<span className="text-red-500">*</span>:</label>
                        </div>
                        <div className="col-span-4 flex items-center">
                             <label className="text-xs text-gray-700 whitespace-nowrap ml-2">کنترل ماهیت حساب طی دوره</label>
                             <select className="border border-gray-300 rounded-sm px-1 py-0.5 text-xs bg-gray-50 w-full" disabled>
                                 <option></option>
                             </select>
                        </div>

                         {/* Row 6: Default Currency */}
                        <div className="col-span-8 flex items-center justify-end gap-2">
                             <select className="flex-1 border border-gray-300 rounded-sm px-1 py-1 bg-gray-50" disabled></select>
                             <label className="text-xs font-bold w-16 text-left">ارز پیش فرض:</label>
                        </div>
                        <div className="col-span-4 flex items-center justify-end">
                              <select className="border border-gray-300 rounded-sm px-1 py-1 text-xs bg-gray-50 w-full text-right" value={formData.control} disabled>
                                 <option>بدون کنترل</option>
                             </select>
                        </div>

                        {/* Row 7: Zero Balance */}
                         <div className="col-span-8"></div>
                         <div className="col-span-4 flex items-center justify-end flex-wrap">
                              <label className="text-xs text-gray-700 w-full text-right mb-1">مانده صفر در پایان دوره:</label>
                              <select className="border border-gray-300 rounded-sm px-1 py-1 text-xs bg-gray-50 w-full text-right" value={formData.zeroBalance} disabled>
                                 <option>غیر فعال</option>
                             </select>
                        </div>

                        {/* Row 8: Description */}
                        <div className="col-span-12 flex items-start gap-2 mt-2">
                             <label className="text-xs font-bold w-16 text-left mt-1">توضیحات:</label>
                             <textarea className="flex-1 border border-gray-300 rounded-sm px-2 py-1 h-16 resize-none bg-white" value={formData.desc} readOnly></textarea>
                        </div>
                    </div>

                </div>
             </div>
             
             {/* Bottom Tabs */}
             <div className="flex-1 flex flex-col min-h-[200px]">
                 <div className="flex items-center gap-1 border-b border-gray-300 dark:border-gray-600 px-1">
                     <button className="px-3 py-1.5 bg-white border-t border-r border-l border-gray-300 font-bold text-gray-800 text-xs">سطوح تفصیلی</button>
                     <button className="px-3 py-1.5 bg-gray-100 border border-gray-300 rounded-t text-gray-600 text-xs">طرف مقابل</button>
                     <button className="px-3 py-1.5 bg-gray-100 border border-gray-300 rounded-t text-gray-600 text-xs">تعیین ویژگی مالیاتی</button>
                     <button className="px-3 py-1.5 bg-gray-100 border border-gray-300 rounded-t text-gray-600 text-xs">شرح های پیش فرض</button>
                 </div>
                 <div className="flex-1 bg-white border border-gray-300 border-t-0 p-2 flex gap-2">
                     {/* Detail Levels Table - Left */}
                     <div className="flex-1 border border-gray-300 flex flex-col">
                         <div className="bg-blue-50 border-b border-gray-300 px-2 py-1 text-gray-700 font-bold text-center">انواع تفصیلی</div>
                         <div className="flex-1 bg-white">
                             <div className="flex border-b border-gray-200">
                                 <div className="w-8 border-l border-gray-200 bg-gray-50"></div>
                                 <div className="flex-1 px-2 py-1 text-blue-600 text-center">عنوان</div>
                             </div>
                         </div>
                     </div>
                      {/* Detail Levels Table - Right */}
                      <div className="flex-1 border border-gray-300 flex flex-col">
                         <div className="bg-blue-50 border-b border-gray-300 px-2 py-1 text-gray-700 font-bold text-center">سطوح تفصیلی</div>
                         <div className="flex-1 bg-white">
                             <div className="flex border-b border-gray-200">
                                 <div className="w-8 border-l border-gray-200 bg-gray-50"></div>
                                 <div className="flex-1 px-2 py-1 text-blue-600 text-center">عنوان</div>
                             </div>
                             {/* Example Row */}
                              <div className="flex border-b border-gray-100 hover:bg-blue-50">
                                 <div className="w-8 border-l border-gray-200 bg-gray-50"></div>
                                 <div className="flex-1 px-2 py-1 text-right flex items-center justify-between">
                                     <span>سطح چهار</span>
                                     <input type="checkbox" checked readOnly className="ml-2" />
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>

        </div>

      </div>
    </div>
  );
}