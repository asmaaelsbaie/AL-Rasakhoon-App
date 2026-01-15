import React from 'react';
import { Users, Clock, BookOpen, Wallet, Bell, Search, Radio, ChevronLeft, Star, Trophy, ArrowLeft, Lock, Sparkles, PlayCircle } from 'lucide-react';
import Card from '../components/Card';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole') || 'teacher';
  const isStudent = userRole === 'student';
  const isAdmin = userRole === 'admin';
  const isPreTeacher = userRole === 'pre_teacher';

  if (isPreTeacher) {
    const roadmap = [
      { id: 1, title: 'الكورس التأهيلي', status: 'active', desc: 'أساسيات تدريس القرآن الكريم وتجويده', icon: BookOpen, progress: 65, path: '/training' },
      { id: 2, title: 'الفترة التجريبية', status: 'locked', desc: '5 حلقات مجانية لتقييم الأداء العملي', icon: Radio, progress: 0, path: '/trial-sessions' },
      { id: 3, title: 'معلمة معتمدة', status: 'locked', desc: 'استلام حلقات رسمية وبدء استحقاق الراتب', icon: Wallet, progress: 0, path: '/salary' },
    ];

    return (
      <div className="min-h-full bg-cream pb-24">
        {/* Header Pre-Teacher - Strictly Purple Top */}
        <div className="bg-gradient-to-br from-primary to-[#4a1f40] text-white p-6 pb-16 rounded-b-[3rem] shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 opacity-10">
              <Sparkles size={120} />
           </div>
           <div className="flex justify-between items-center relative z-10">
              <div>
                 <p className="text-secondary text-sm">أهلاً بكِ في رحلتكِ،</p>
                 <h1 className="text-2xl font-bold mt-1">أ. سارة أحمد</h1>
              </div>
              <button className="bg-white/10 p-2 rounded-xl backdrop-blur-md">
                 <Bell size={24} />
              </button>
           </div>
        </div>

        {/* Roadmap Path - Completely on Cream Background, clearly separated */}
        <div className="px-6 -mt-8 space-y-6 relative z-10">
           <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-md mb-2">
              <h2 className="text-sm font-bold text-dark">مسار التأهيل والتوظيف</h2>
              <div className="flex items-center gap-1.5 text-gold px-2 py-0.5 rounded-lg border border-gold/10 bg-gold/5">
                 <Trophy size={14} />
                 <span className="text-[10px] font-bold">22% مكتمل</span>
              </div>
           </div>
           
           <div className="space-y-4">
             {roadmap.map((step, i) => (
               <Card 
                 key={step.id} 
                 className={`relative overflow-hidden transition-all duration-300 ${step.status === 'active' ? 'bg-white border-primary shadow-xl scale-[1.01]' : 'bg-white/60 opacity-60 grayscale'}`}
               >
                  <div className="flex items-start gap-4">
                     <div className={`p-3 rounded-2xl ${step.status === 'active' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-gray-200 text-gray-400'}`}>
                        <step.icon size={24} />
                     </div>
                     <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                           <h3 className="font-bold text-dark text-sm">{step.title}</h3>
                           {step.status === 'active' ? (
                             <span className="text-[10px] text-primary font-bold animate-pulse">جاري الآن</span>
                           ) : (
                             <Lock size={14} className="text-gray-400" />
                           )}
                        </div>
                        <p className="text-[10px] text-gray-500 leading-relaxed mb-3">{step.desc}</p>
                        
                        {step.status === 'active' && (
                          <div className="space-y-1.5">
                             <div className="flex justify-between text-[8px] font-bold text-primary">
                                <span>اكتمل {step.progress}%</span>
                                <span>10/15 درس</span>
                             </div>
                             <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-primary h-full w-[65%]" />
                             </div>
                             <button 
                               onClick={() => navigate(step.path)}
                               className="mt-3 w-full bg-primary text-white text-[10px] font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
                             >
                                <PlayCircle size={14} /> متابعة التعلم
                             </button>
                          </div>
                        )}
                     </div>
                  </div>
                  
                  {i < roadmap.length - 1 && (
                    <div className="absolute right-[2.15rem] -bottom-8 w-0.5 h-8 bg-gray-200" />
                  )}
               </Card>
             ))}
           </div>
        </div>

        {/* Future Salary Info */}
        <div className="px-6 mt-8">
           <div className="bg-gradient-to-r from-dark to-primary rounded-3xl p-6 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <div className="flex items-center gap-3 mb-3">
                 <div className="bg-gold/20 p-2 rounded-xl">
                   <Wallet size={20} className="text-gold" />
                 </div>
                 <h3 className="font-bold text-sm">خطة الدخل المادي</h3>
              </div>
              <p className="text-[10px] text-secondary/80 leading-relaxed">
                 استعدي للتوظيف المباشر فور اجتيازك مرحلة التقييم العملي براتب مجزي يبدأ من <span className="text-gold font-bold">150 ريال لكل حلقة</span>، مع مزايا المعلمين المعتمدين.
              </p>
           </div>
        </div>
      </div>
    );
  }

  // --- STUDENT VIEW ---
  if (isStudent) {
    return (
      <div className="min-h-full bg-cream pb-24">
        <div className="bg-primary text-white p-6 pb-12 rounded-b-[2rem] shadow-lg relative">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-secondary text-sm">مرحباً بك،</p>
              <h1 className="text-2xl font-bold mt-1">أحمد محمد</h1>
            </div>
            <div className="flex gap-3">
              <button className="bg-white/10 p-2 rounded-full relative">
                <Bell size={24} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-gold rounded-full border-2 border-primary"></span>
              </button>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex flex-col gap-3 border border-white/10">
            <div className="flex justify-between items-center">
               <span className="text-sm font-semibold">مستوى الحفظ الحالي</span>
               <span className="text-xs bg-gold text-white px-2 py-0.5 rounded-full">ممتاز</span>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
               <div className="bg-gold h-full w-[70%]" />
            </div>
            <p className="text-[10px] text-secondary">لقد أكملت 70% من الجزء الحالي، استمر!</p>
          </div>
        </div>

        <div className="px-6 -mt-6 mb-8 relative z-10">
          <button onClick={() => navigate('/meeting')} className="w-full bg-white p-4 rounded-2xl shadow-xl flex items-center justify-between border-2 border-primary/20 hover:border-primary transition-all active:scale-95">
            <div className="flex items-center gap-4">
              <div className="bg-red-50 text-red-600 p-3 rounded-xl animate-pulse">
                <Radio size={24} />
              </div>
              <div className="text-right">
                <h3 className="font-bold text-dark text-sm">حلقة أبو بكر الصديق</h3>
                <p className="text-[10px] text-gray-500">جارية الآن مع أ. عبد الرحمن</p>
              </div>
            </div>
            <div className="bg-primary text-white p-2 rounded-lg">
              <ChevronLeft size={20} />
            </div>
          </button>
        </div>

        <div className="px-6 mb-8">
          <div className="grid grid-cols-2 gap-4">
            <Card className="flex flex-col items-center justify-center py-5 bg-white">
              <div className="p-3 rounded-full mb-2 bg-purple-100 text-primary">
                <BookOpen size={20} />
              </div>
              <h2 className="text-xl font-bold text-dark">12</h2>
              <p className="text-gray-500 text-[10px] font-bold">أجزاء محفوظة</p>
            </Card>
            <Card className="flex flex-col items-center justify-center py-5 bg-white">
              <div className="p-3 rounded-full mb-2 bg-gold/10 text-gold">
                <Star size={20} />
              </div>
              <h2 className="text-xl font-bold text-dark">850</h2>
              <p className="text-gray-500 text-[10px] font-bold">نقاط التحفيز</p>
            </Card>
          </div>
        </div>

        <div className="px-6 mb-8">
           <h2 className="text-lg font-bold text-dark mb-4 flex items-center gap-2">
             <Trophy size={18} className="text-gold" />
             أوسمتي المحصلة
           </h2>
           <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              <div className="min-w-[100px] p-4 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/40 border border-white flex flex-col items-center text-center shadow-sm">
                 <span className="text-2xl mb-2">🏆</span>
                 <span className="text-[10px] font-bold text-dark leading-tight">حافظ مثالي</span>
              </div>
              <div className="min-w-[100px] p-4 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 border border-white flex flex-col items-center text-center shadow-sm">
                 <span className="text-2xl mb-2">📅</span>
                 <span className="text-[10px] font-bold text-dark leading-tight">الحضور المستمر</span>
              </div>
           </div>
        </div>
      </div>
    );
  }

  // --- TEACHER / ADMIN VIEW ---
  const teacherStats = [
    { label: isAdmin ? 'المعلمين' : 'عدد الطلاب', value: isAdmin ? '15' : '24', icon: Users, color: 'bg-blue-100 text-blue-600' },
    { label: isAdmin ? 'الحلقات' : 'إجمالي الساعات', value: isAdmin ? '12' : '156', icon: Clock, color: 'bg-green-100 text-green-600' },
    { label: 'عدد الدروس', value: isAdmin ? '412' : '89', icon: BookOpen, color: 'bg-purple-100 text-purple-600' },
    { label: isAdmin ? 'الميزانية' : 'المستحقات', value: isAdmin ? '15,000' : '2,400', icon: Wallet, color: 'bg-gold/20 text-gold' },
  ];

  return (
    <div className="min-h-full bg-cream pb-24">
      <div className="bg-primary text-white p-6 pb-12 rounded-b-[2rem] shadow-lg relative">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-secondary text-sm">صباح الخير،</p>
            <h1 className="text-2xl font-bold mt-1">
              {isAdmin ? 'أ. محمد' : 'أستاذ عبد الرحمن'}
            </h1>
          </div>
          <button className="bg-white/10 p-2 rounded-full relative">
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-gold rounded-full"></span>
          </button>
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 flex items-center text-secondary border border-white/10">
          <Search size={20} className="ml-2" />
          <span className="text-sm">ابحث عن طالب أو درس...</span>
        </div>
      </div>

      <div className="px-6 -mt-8 mb-8">
        <div className="grid grid-cols-2 gap-4">
          {teacherStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="flex flex-col items-center justify-center py-6">
                <div className={`p-3 rounded-full mb-3 ${stat.color} bg-opacity-20`}>
                  <Icon size={24} className={stat.color.split(' ')[1]} />
                </div>
                <h2 className="text-2xl font-bold text-dark">{stat.value}</h2>
                <p className="text-gray-500 text-xs font-semibold">{stat.label}</p>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="mb-8">
        <div className="px-6 flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-dark">حلقات جارية الآن</h2>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          </div>
        </div>
        <div className="flex overflow-x-auto gap-4 px-6 no-scrollbar pb-2">
          {[
            { id: 1, name: 'حلقة أبو بكر الصديق', time: '04:00 - 06:00 م', count: 12, teacher: 'أ. عبد الرحمن' },
            { id: 2, name: 'حلقة عمر بن الخطاب', time: '04:30 - 06:30 م', count: 15, teacher: 'أ. فاطمة' },
          ].map((circle) => (
            <div key={circle.id} className="min-w-[260px] bg-white p-4 rounded-2xl border border-primary/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-primary rounded-l-full"></div>
              <div className="flex justify-between items-start mb-3 pl-2">
                <div>
                   <h3 className="font-bold text-dark text-sm mb-1">{circle.name}</h3>
                   <p className="text-[10px] text-gray-500">{circle.teacher}</p>
                </div>
                <div className="bg-red-50 text-red-600 text-[10px] px-2 py-1 rounded-full font-bold flex items-center gap-1">
                   <Radio size={10} className="animate-pulse" /> مباشر
                </div>
              </div>
              <div className="flex justify-between items-center pl-2">
                 <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg">
                   <Clock size={12} className="text-gray-400" />
                   <span className="text-[10px] font-bold text-dark">{circle.time}</span>
                 </div>
                 <span className="text-[10px] text-primary font-bold">{circle.count} طالب</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;