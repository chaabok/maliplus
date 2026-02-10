import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { IconHelper } from './IconHelper';

// Mock Data
const PIE_DATA = [
  { name: 'درآمد عملیاتی', value: 400 },
  { name: 'سایر درآمدها', value: 300 },
  { name: 'سود بانکی', value: 300 },
  { name: 'فروش دارایی', value: 200 },
];

const BAR_DATA = [
  { name: 'فروردین', درآمد: 4000, هزینه: 2400 },
  { name: 'اردیبهشت', درآمد: 3000, هزینه: 1398 },
  { name: 'خرداد', درآمد: 2000, هزینه: 9800 },
  { name: 'تیر', درآمد: 2780, هزینه: 3908 },
  { name: 'مرداد', درآمد: 1890, هزینه: 4800 },
  { name: 'شهریور', درآمد: 2390, هزینه: 3800 },
];

const COLORS = ['#0ea5e9', '#22c55e', '#eab308', '#f43f5e'];

const StatCard = ({ title, value, icon, trend, color }: any) => (
  <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <IconHelper name={icon} className="w-6 h-6 text-white" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className={trend > 0 ? "text-green-500" : "text-red-500"}>
        {trend > 0 ? "+" : ""}{trend}%
      </span>
      <span className="text-gray-400 mr-2">نسبت به ماه قبل</span>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="موجودی نقد" value="۱۲۵,۰۰۰,۰۰۰" icon="Banknote" trend={12} color="bg-emerald-500" />
        <StatCard title="بدهی جاری" value="۴۵,۲۰۰,۰۰۰" icon="Calculator" trend={-5} color="bg-red-500" />
        <StatCard title="سود خالص" value="۸۹,۰۰۰,۰۰۰" icon="Package" trend={8} color="bg-blue-500" />
        <StatCard title="پرسنل فعال" value="۴۲ نفر" icon="Users" trend={2} color="bg-amber-500" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">روند درآمد و هزینه (۶ ماه اول)</h3>
          <div className="h-80 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BAR_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} 
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="درآمد" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                <Bar dataKey="هزینه" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Chart */}
        <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">ترکیب درآمدها</h3>
          <div className="h-64 w-full relative" dir="ltr">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PIE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {PIE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
             {/* Center Text */}
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-gray-800 dark:text-white">۱۰۰٪</span>
                <span className="text-xs text-gray-500">مجموع</span>
             </div>
          </div>
          <div className="mt-4 space-y-3">
             {PIE_DATA.map((item, idx) => (
               <div key={item.name} className="flex justify-between items-center text-sm">
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                   <span className="text-gray-600 dark:text-gray-300">{item.name}</span>
                 </div>
                 <span className="font-bold text-gray-800 dark:text-white">{item.value}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};