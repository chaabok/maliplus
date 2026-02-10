import { ModuleType } from './types';

export const MENU_ITEMS: ModuleType[] = [
  {
    id: 'general',
    label: 'اطلاعات پایه',
    iconName: 'Settings',
    description: 'مدیریت اطلاعات پایه، طرف حساب‌ها و کالاها',
    forms: [
      {
        id: 'new-party',
        label: 'تعریف طرف حساب جدید',
        type: 'form',
        storageKey: 'parties',
        fields: [
          { name: 'code', label: 'کد تفصیلی', type: 'number', required: true },
          { name: 'title', label: 'عنوان / نام', type: 'text', required: true },
          { name: 'type', label: 'نوع', type: 'select', options: ['حقیقی', 'حقوقی', 'دولتی'], required: true },
          { name: 'phone', label: 'تلفن همراه', type: 'text' },
        ]
      },
      {
        id: 'new-product-def',
        label: 'تعریف کالا و خدمات',
        type: 'form',
        storageKey: 'products',
        fields: [
          { name: 'sku', label: 'کد کالا', type: 'text', required: true },
          { name: 'name', label: 'نام کالا', type: 'text', required: true },
          { name: 'unit', label: 'واحد', type: 'select', options: ['عدد', 'کیلو', 'متر'] },
        ]
      }
    ],
    lists: [
      {
        id: 'list-party',
        label: 'فهرست طرف حساب‌ها',
        type: 'list',
        storageKey: 'parties',
        fields: [
          { name: 'code', label: 'کد', type: 'number' },
          { name: 'title', label: 'عنوان', type: 'text' },
          { name: 'type', label: 'نوع', type: 'text' },
          { name: 'phone', label: 'تلفن', type: 'text' },
        ]
      },
      {
        id: 'list-products',
        label: 'فهرست کالاها',
        type: 'list',
        storageKey: 'products',
        fields: [
          { name: 'sku', label: 'کد کالا', type: 'text' },
          { name: 'name', label: 'نام کالا', type: 'text' },
          { name: 'unit', label: 'واحد', type: 'text' },
        ]
      }
    ]
  },
  {
    id: 'accounting',
    label: 'حسابداری',
    iconName: 'Calculator',
    description: 'سیستم جامع حسابداری مالی',
    forms: [
      {
        id: 'new-doc',
        label: 'صدور سند حسابداری',
        type: 'form',
        storageKey: 'docs',
        fields: [
          { name: 'docNumber', label: 'شماره سند', type: 'number', required: true },
          { name: 'date', label: 'تاریخ', type: 'date', required: true },
          { name: 'desc', label: 'شرح سند', type: 'textarea', required: true },
          { name: 'amount', label: 'مبلغ (ریال)', type: 'currency', required: true },
        ]
      },
      {
        id: 'new-coding',
        label: 'تعریف کدینگ حسابداری',
        type: 'form',
        storageKey: 'accounts',
        fields: [
          { name: 'code', label: 'کد حساب', type: 'number', required: true },
          { name: 'name', label: 'نام حساب', type: 'text', required: true },
          { name: 'level', label: 'سطح', type: 'select', options: ['کل', 'معین', 'تفصیلی'] },
        ]
      }
    ],
    lists: [
      {
        id: 'list-docs',
        label: 'مرور اسناد حسابداری',
        type: 'list',
        storageKey: 'docs',
        fields: [
          { name: 'docNumber', label: 'شماره', type: 'number' },
          { name: 'date', label: 'تاریخ', type: 'date' },
          { name: 'desc', label: 'شرح', type: 'text' },
          { name: 'amount', label: 'مبلغ', type: 'currency' },
        ]
      },
      {
        id: 'list-accounts',
        label: 'فهرست کدینگ',
        type: 'list',
        storageKey: 'accounts',
        fields: [
          { name: 'code', label: 'کد', type: 'number' },
          { name: 'name', label: 'نام حساب', type: 'text' },
          { name: 'level', label: 'سطح', type: 'text' },
        ]
      }
    ]
  },
  {
    id: 'treasury',
    label: 'دریافت و پرداخت',
    iconName: 'Banknote',
    description: 'مدیریت خزانه داری',
    forms: [
      {
        id: 'new-receipt',
        label: 'رسید دریافت وجه',
        type: 'form',
        storageKey: 'treasury_docs',
        fields: [
          { name: 'type', label: 'نوع', type: 'select', options: ['نقد', 'چک'], required: true },
          { name: 'amount', label: 'مبلغ', type: 'currency', required: true },
          { name: 'payer', label: 'پرداخت کننده', type: 'text' },
        ]
      },
      {
        id: 'new-payment',
        label: 'دستور پرداخت',
        type: 'form',
        storageKey: 'treasury_docs',
        fields: [
          { name: 'type', label: 'نوع', type: 'select', options: ['نقد', 'چک'], required: true },
          { name: 'amount', label: 'مبلغ', type: 'currency', required: true },
          { name: 'receiver', label: 'دریافت کننده', type: 'text' },
        ]
      }
    ],
    lists: [
      {
        id: 'list-treasury',
        label: 'دفتر عملیات خزانه',
        type: 'list',
        storageKey: 'treasury_docs',
        fields: [
          { name: 'type', label: 'نوع', type: 'text' },
          { name: 'amount', label: 'مبلغ', type: 'currency' },
          { name: 'payer', label: 'طرف حساب', type: 'text' },
        ]
      }
    ]
  },
  {
    id: 'warehouse',
    label: 'انبار و کالا',
    iconName: 'Package',
    description: 'سیستم انبارداری و کنترل موجودی',
    forms: [
      {
        id: 'new-wh-receipt',
        label: 'رسید انبار (خرید)',
        type: 'form',
        storageKey: 'wh_docs',
        fields: [
          { name: 'no', label: 'شماره رسید', type: 'number', required: true },
          { name: 'product', label: 'کالا', type: 'text', required: true },
          { name: 'qty', label: 'تعداد', type: 'number', required: true },
        ]
      },
      {
        id: 'new-wh-draft',
        label: 'حواله انبار (فروش)',
        type: 'form',
        storageKey: 'wh_docs',
        fields: [
          { name: 'no', label: 'شماره حواله', type: 'number', required: true },
          { name: 'product', label: 'کالا', type: 'text', required: true },
          { name: 'qty', label: 'تعداد', type: 'number', required: true },
        ]
      }
    ],
    lists: [
      {
        id: 'list-wh-docs',
        label: 'کاردکس کالا',
        type: 'list',
        storageKey: 'wh_docs',
        fields: [
          { name: 'no', label: 'شماره', type: 'number' },
          { name: 'product', label: 'کالا', type: 'text' },
          { name: 'qty', label: 'تعداد', type: 'number' },
        ]
      },
      {
        id: 'list-inventory',
        label: 'موجودی انبار',
        type: 'list',
        storageKey: 'wh_inventory',
        fields: [
           { name: 'product', label: 'کالا', type: 'text' },
           { name: 'balance', label: 'موجودی', type: 'number' },
        ]
      }
    ]
  },
  {
    id: 'payroll',
    label: 'حقوق و دستمزد',
    iconName: 'Users',
    description: 'محاسبه حقوق و صدور فیش',
    forms: [
      {
        id: 'new-personnel',
        label: 'استخدام پرسنل جدید',
        type: 'form',
        storageKey: 'personnel',
        fields: [
          { name: 'code', label: 'کد پرسنلی', type: 'number', required: true },
          { name: 'name', label: 'نام کامل', type: 'text', required: true },
          { name: 'base', label: 'حقوق پایه', type: 'currency' },
        ]
      },
      {
        id: 'new-salary-slip',
        label: 'صدور حکم کارگزینی',
        type: 'form',
        storageKey: 'contracts',
        fields: [
          { name: 'person', label: 'پرسنل', type: 'text' },
          { name: 'start', label: 'تاریخ شروع', type: 'date' },
          { name: 'salary', label: 'مبلغ قرارداد', type: 'currency' },
        ]
      }
    ],
    lists: [
      {
        id: 'list-personnel',
        label: 'لیست پرسنل',
        type: 'list',
        storageKey: 'personnel',
        fields: [
          { name: 'code', label: 'کد', type: 'number' },
          { name: 'name', label: 'نام', type: 'text' },
          { name: 'base', label: 'حقوق پایه', type: 'currency' },
        ]
      }
    ]
  },
  {
    id: 'assets',
    label: 'دارایی ثابت',
    iconName: 'Building',
    description: 'کنترل اموال و دارایی ها',
    forms: [
      {
        id: 'new-asset',
        label: 'پلاک کوبی اموال',
        type: 'form',
        storageKey: 'assets',
        fields: [
          { name: 'tag', label: 'شماره پلاک', type: 'text', required: true },
          { name: 'name', label: 'نام دارایی', type: 'text', required: true },
          { name: 'price', label: 'بهای تمام شده', type: 'currency' },
        ]
      }
    ],
    lists: [
      {
        id: 'list-assets',
        label: 'لیست دارایی‌ها',
        type: 'list',
        storageKey: 'assets',
        fields: [
          { name: 'tag', label: 'پلاک', type: 'text' },
          { name: 'name', label: 'دارایی', type: 'text' },
          { name: 'price', label: 'قیمت', type: 'currency' },
        ]
      }
    ]
  },
  {
    id: 'procurement',
    label: 'تدارکات داخلی',
    iconName: 'ShoppingCart',
    description: 'مدیریت خرید داخلی',
    forms: [
      {
        id: 'new-req',
        label: 'درخواست خرید',
        type: 'form',
        storageKey: 'reqs',
        fields: [
          { name: 'reqNo', label: 'شماره', type: 'number' },
          { name: 'dept', label: 'واحد درخواست کننده', type: 'text' },
          { name: 'desc', label: 'شرح نیاز', type: 'textarea' },
        ]
      }
    ],
    lists: [
      {
        id: 'list-reqs',
        label: 'کارتابل درخواست‌ها',
        type: 'list',
        storageKey: 'reqs',
        fields: [
          { name: 'reqNo', label: 'شماره', type: 'number' },
          { name: 'dept', label: 'واحد', type: 'text' },
          { name: 'desc', label: 'شرح', type: 'text' },
        ]
      }
    ]
  },
  {
    id: 'settings',
    label: 'تنظیمات',
    iconName: 'Sliders',
    description: 'پیکربندی سیستم',
    forms: [
      {
        id: 'new-user',
        label: 'تعریف کاربر',
        type: 'form',
        storageKey: 'users',
        fields: [
          { name: 'username', label: 'نام کاربری', type: 'text' },
          { name: 'role', label: 'نقش', type: 'select', options: ['admin', 'user'] },
        ]
      }
    ],
    lists: [
      {
        id: 'list-users',
        label: 'لیست کاربران',
        type: 'list',
        storageKey: 'users',
        fields: [
           { name: 'username', label: 'کاربر', type: 'text' },
           { name: 'role', label: 'نقش', type: 'text' },
        ]
      }
    ]
  }
];
