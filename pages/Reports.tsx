import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Download, CheckCircle, XCircle, TrendingUp, Bell, Flame, Check, Plus, BookOpen, Sun, Moon, Star } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

// Mock Data for Admin/Teacher
const attendanceData = [
  { name: 'السبت', present: 20, absent: 4 },
  { name: 'الأحد', present: 22, absent: 2 },
  { name: 'الاثنين', present: 18, absent: 6 },
  { name: 'الثلاثاء', present: 24, absent: 0 },
  { name: 'الأربعاء', present: 21, absent: 3 },
];

const levelsData = [
  { name: 'ممتاز', value: 12, color: '#4ade80' },
  { name: 'جيد جداً', value: 8, color: '#6B2D5C' },
  { name: 'جيد', value: 4, color: '#C9A24D' },
  { name: 'يحتاج متابعة', value: 2, color: '#f87171' },
];

const Reports: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'attendance' | 'levels'>('attendance');
  const userRole = localStorage.getItem('userRole') || 'teacher';
  const isStudent = userRole === 'student';

  // Student-specific state
  const [dailyScore, setDailyScore] = useState(120);
  const [hifzProgress, setHifzProgress] = useState(60);
  const [revisionProgress, setRevisionProgress] = useState(40);
  const [athkarMorning, setAthkarMorning] = useState(false);
  const [athkarEvening, setAthkarEvening] = useState(false);

  const toggleAthkar = (type: 'morning' | 'evening') => {
    if (type === 'morning') {
      if (!athkarMorning) setDailyScore(prev => prev + 20);
      else setDailyScore(prev => prev - 20);
      setAthkarMorning(!athkarMorning);
    } else {
      if (!athkarEvening) setDailyScore(prev => prev + 20);
      else setDailyScore(prev => prev - 20);
      setAthkarEvening(!athkarEvening);
    }
  };

  if (isStudent) {
    return (
      <div className="min-h-full bg-cream pb-24">
        {/* Student Header */}
        <div className="bg-primary text-white p-6 pb-12 rounded-b-[2.5rem] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 -mr-10 -mt-10">
             <Star size={150} className="text-gold fill-gold" />
          </div>
          
          <div className="flex justify-between items-center mb-6 relative z-10">
             <h1 className="text-xl font-bold">إنجازاتي اليومية</h1>
             <button className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                <Bell size={20} />
             </button>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 flex flex-col items-center text-center relative z-10">
             <div className="relative">
                <div className="w-24 h-24 bg-gold rounded-full flex flex-col items-center justify-center shadow-[0_0_20px_rgba(201,162,77,0.5)] border-4 border-white/30 mb-2">
                   <span className="text-3xl font-bold">{dailyScore}</span>
                   <span className="text-[10px] font-bold">نقطة</span>
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white text-primary p-1 rounded-full shadow-lg">
                   <Flame size={16} className="fill-current" />
                </div>
             </div>
             <p className="text-sm font-semibold opacity-90">أنت في المركز الثاني هذا الأسبوع!</p>
          </div>
        </div>

        <div className="px-6 -mt-6 space-y-6 relative z-10">
          
          {/* Tracking Section: Hifz & Revision */}
          <div className="grid grid-cols-1 gap-4">
             {/* Hifz Card */}
             <Card className="bg-white border-none shadow-md overflow-hidden p-5">
                <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-xl text-primary">
                         <BookOpen size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-dark text-sm">ورد الحفظ</h3>
                        <p className="text-[10px] text-gray-400">سورة الرحمن - 2 وجه</p>
                      </div>
                   </div>
                   <button className="text-gray-300 hover:text-primary transition-colors">
                      <Bell size={18} />
                   </button>
                </div>
                
                <div className="space-y-2">
                   <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-primary">{hifzProgress}% مكتمل</span>
                      <span className="text-gray-400">100%</span>
                   </div>
                   <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-primary h-full transition-all duration-700" 
                        style={{ width: `${hifzProgress}%` }}
                      ></div>
                   </div>
                </div>
                
                <button 
                  onClick={() => {
                    if (hifzProgress < 100) {
                      setHifzProgress(p => Math.min(100, p + 10));
                      setDailyScore(s => s + 5);
                    }
                  }}
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-cream text-primary font-bold text-xs py-2 rounded-lg border border-primary/10 active:scale-95 transition-transform"
                >
                   <Plus size={14} /> إضافة إنجاز
                </button>
             </Card>

             {/* Revision Card */}
             <Card className="bg-white border-none shadow-md overflow-hidden p-5">
                <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                      <div className="bg-gold/10 p-2 rounded-xl text-gold">
                         <TrendingUp size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-dark text-sm">ورد المراجعة</h3>
                        <p className="text-[10px] text-gray-400">الجزء الثلاثون</p>
                      </div>
                   </div>
                   <button className="text-gray-300">
                      <Bell size={18} />
                   </button>
                </div>
                
                <div className="space-y-2">
                   <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-gold">{revisionProgress}% مكتمل</span>
                      <span className="text-gray-400">100%</span>
                   </div>
                   <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gold h-full transition-all duration-700" 
                        style={{ width: `${revisionProgress}%` }}
                      ></div>
                   </div>
                </div>

                <button 
                  onClick={() => {
                    if (revisionProgress < 100) {
                      setRevisionProgress(p => Math.min(100, p + 10));
                      setDailyScore(s => s + 5);
                    }
                  }}
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-gold/5 text-gold font-bold text-xs py-2 rounded-lg border border-gold/10 active:scale-95 transition-transform"
                >
                   <Plus size={14} /> إضافة إنجاز
                </button>
             </Card>
          </div>

          {/* Athkar Section */}
          <div className="space-y-4">
             <h3 className="font-bold text-dark text-sm flex items-center gap-2">
                <Star size={16} className="text-gold" />
                الأذكار اليومية (+20 نقطة)
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => toggleAthkar('morning')}
                  className={`p-4 rounded-2xl flex flex-col items-center gap-3 border-2 transition-all ${
                    athkarMorning 
                      ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-inner' 
                      : 'bg-white border-transparent text-gray-400 shadow-sm'
                  }`}
                >
                   <div className={`p-3 rounded-full ${athkarMorning ? 'bg-blue-100' : 'bg-gray-50'}`}>
                      <Sun size={24} className={athkarMorning ? 'fill-blue-600' : ''} />
                   </div>
                   <span className="font-bold text-xs">أذكار الصباح</span>
                   <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                     athkarMorning ? 'bg-blue-600' : 'bg-gray-100 border border-gray-200'
                   }`}>
                      {athkarMorning && <Check size={14} className="text-white" />}
                   </div>
                </button>

                <button 
                  onClick={() => toggleAthkar('evening')}
                  className={`p-4 rounded-2xl flex flex-col items-center gap-3 border-2 transition-all ${
                    athkarEvening 
                      ? 'bg-[#2A1E25] border-primary/20 text-secondary shadow-inner' 
                      : 'bg-white border-transparent text-gray-400 shadow-sm'
                  }`}
                >
                   <div className={`p-3 rounded-full ${athkarEvening ? 'bg-white/10' : 'bg-gray-50'}`}>
                      <Moon size={24} className={athkarEvening ? 'fill-secondary' : ''} />
                   </div>
                   <span className="font-bold text-xs">أذكار المساء</span>
                   <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                     athkarEvening ? 'bg-secondary' : 'bg-gray-100 border border-gray-200'
                   }`}>
                      {athkarEvening && <Check size={14} className="text-primary" />}
                   </div>
                </button>
             </div>
          </div>

          {/* Weekly Summary Link */}
          <Card className="bg-gradient-to-r from-primary to-[#8A3B78] border-none p-4 flex items-center justify-between text-white shadow-lg">
             <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-lg">
                   <TrendingUp size={18} />
                </div>
                <div>
                   <p className="text-[10px] opacity-80">أداء الأسبوع</p>
                   <p className="text-xs font-bold">عرض تفاصيل إنجازك الأسبوعي</p>
                </div>
             </div>
             <div className="bg-white/10 p-1.5 rounded-full">
                <Plus size={16} className="rotate-45" />
             </div>
          </Card>
        </div>
      </div>
    );
  }

  // --- TEACHER / ADMIN DASHBOARD (ORIGINAL) ---
  return (
    <div className="min-h-full bg-cream pb-24">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl shadow-md sticky top-0 z-40">
        <h1 className="text-xl font-bold text-center mb-6">التقارير</h1>
        
        <div className="bg-white/10 p-1 rounded-xl flex">
          <button 
            onClick={() => setActiveTab('attendance')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === 'attendance' ? 'bg-white text-primary shadow-sm' : 'text-white/70 hover:text-white'
            }`}
          >
            الحضور والغياب
          </button>
          <button 
            onClick={() => setActiveTab('levels')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === 'levels' ? 'bg-white text-primary shadow-sm' : 'text-white/70 hover:text-white'
            }`}
          >
            مستوى الطلبة
          </button>
        </div>
      </div>

      <div className="px-6 mt-6">
        
        {activeTab === 'attendance' && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-green-50 border-green-100 flex flex-col items-center p-4">
                <CheckCircle className="text-green-500 mb-2" size={24} />
                <span className="text-2xl font-bold text-green-700">92%</span>
                <span className="text-xs text-green-600 font-semibold">نسبة الحضور</span>
              </Card>
              <Card className="bg-red-50 border-red-100 flex flex-col items-center p-4">
                <XCircle className="text-red-500 mb-2" size={24} />
                <span className="text-2xl font-bold text-red-700">8%</span>
                <span className="text-xs text-red-600 font-semibold">نسبة الغياب</span>
              </Card>
            </div>

            <Card>
              <h3 className="font-bold text-dark mb-4 text-sm">الحضور خلال الأسبوع</h3>
              <div className="h-48 w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData}>
                    <XAxis dataKey="name" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}
                      cursor={{fill: '#f3f4f6'}}
                    />
                    <Bar dataKey="present" fill="#6B2D5C" radius={[4, 4, 0, 0]} name="حضور" />
                    <Bar dataKey="absent" fill="#E6C1CF" radius={[4, 4, 0, 0]} name="غياب" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <div>
              <h3 className="font-bold text-dark mb-3 text-sm">الأكثر غياباً</h3>
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                {[1, 2].map((i) => (
                   <div key={i} className="flex items-center justify-between p-3 border-b border-gray-50 last:border-none">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xs">{i}</div>
                       <span className="text-sm font-bold text-dark">عبد الله محمود</span>
                     </div>
                     <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded">3 أيام</span>
                   </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'levels' && (
          <div className="space-y-6 animate-fade-in-up">
            <Card className="flex flex-col items-center">
               <h3 className="font-bold text-dark mb-4 w-full text-start text-sm">توزيع مستويات الطلاب</h3>
               <div className="h-48 w-full relative">
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={levelsData}
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={5}
                       dataKey="value"
                     >
                       {levelsData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                       ))}
                     </Pie>
                     <Tooltip />
                   </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                   <span className="block text-2xl font-bold text-dark">24</span>
                   <span className="text-[10px] text-gray-400">طالب</span>
                 </div>
               </div>
               
               <div className="flex flex-wrap justify-center gap-3 mt-4">
                 {levelsData.map((item, idx) => (
                   <div key={idx} className="flex items-center gap-1">
                     <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                     <span className="text-xs text-gray-600">{item.name}</span>
                   </div>
                 ))}
               </div>
            </Card>

            <div>
               <h3 className="font-bold text-dark mb-3 text-sm flex items-center gap-2">
                 <TrendingUp size={18} className="text-gold" />
                 الأعلى إنجازاً هذا الشهر
               </h3>
               <div className="space-y-3">
                 {[1, 2, 3].map((i) => (
                   <div key={i} className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={`https://picsum.photos/seed/${i + 10}/50/50`} className="w-10 h-10 rounded-full border border-gray-200" />
                        <div>
                          <p className="font-bold text-dark text-sm">أحمد محمد</p>
                          <p className="text-[10px] text-gray-400">المستوى الثالث</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                         <span className="text-sm font-bold text-green-600">3 أجزاء</span>
                         <span className="text-[10px] text-gray-400">حفظ جديد</span>
                      </div>
                   </div>
                 ))}
               </div>
            </div>

            <Button variant="outline" fullWidth className="gap-2 mt-4">
               <Download size={18} />
               تصدير تقرير المستويات
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;