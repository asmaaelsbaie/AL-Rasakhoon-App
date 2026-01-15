import React from 'react';
import { ChevronRight, Clock, BookOpen, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

const StudentProfile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-full bg-cream pb-24 relative">
       {/* Background Header */}
       <div className="h-48 bg-primary rounded-b-[40px] w-full absolute top-0 z-0"></div>

       {/* Top Nav */}
       <div className="relative z-10 px-6 pt-6 flex items-center justify-between text-white mb-8">
         <button onClick={() => navigate(-1)} className="p-2 bg-white/10 rounded-full hover:bg-white/20">
           <ChevronRight size={24} />
         </button>
         <h2 className="font-bold text-lg">ملف الطالب</h2>
         <div className="w-10"></div> {/* Spacer */}
       </div>

       {/* Profile Content */}
       <div className="relative z-10 px-6 flex flex-col items-center">
         <div className="relative mb-4">
           <img src="https://picsum.photos/seed/1/120/120" alt="Student" className="w-28 h-28 rounded-full border-4 border-white shadow-xl object-cover" />
           <div className="absolute bottom-1 right-1 bg-gold text-white text-xs font-bold px-3 py-1 rounded-full border border-white">
             مميز
           </div>
         </div>
         
         <h1 className="text-2xl font-bold text-dark mb-1">أحمد محمد علي</h1>
         <p className="text-gray-500 mb-6">المستوى الثالث - حلقة أبو بكر الصديق</p>

         {/* Stats Row */}
         <div className="flex w-full gap-4 mb-8">
           <Card className="flex-1 flex flex-col items-center py-4 bg-white">
             <BookOpen className="text-primary mb-2" size={24} />
             <span className="text-2xl font-bold text-dark">42</span>
             <span className="text-xs text-gray-400">درس مكتمل</span>
           </Card>
           <Card className="flex-1 flex flex-col items-center py-4 bg-white">
             <Clock className="text-gold mb-2" size={24} />
             <span className="text-2xl font-bold text-dark">85</span>
             <span className="text-xs text-gray-400">ساعة تعلم</span>
           </Card>
         </div>

         <Button fullWidth onClick={() => navigate('/add-lesson')} className="mb-8 shadow-primary/30 shadow-lg">
           إضافة درس جديد
         </Button>

         {/* History */}
         <div className="w-full">
           <h3 className="font-bold text-lg mb-4 text-dark flex items-center gap-2">
             <Calendar size={18} className="text-primary" />
             سجل الدروس
           </h3>
           <div className="space-y-4">
             {[1, 2, 3].map((i) => (
               <div key={i} className="flex gap-4 items-start">
                 <div className="flex flex-col items-center pt-1">
                   <div className="w-3 h-3 bg-primary rounded-full"></div>
                   <div className="w-0.5 h-16 bg-gray-200 mt-1"></div>
                 </div>
                 <div className="bg-white p-4 rounded-xl flex-1 shadow-sm border border-gray-100 mb-2">
                   <div className="flex justify-between items-start mb-2">
                     <span className="font-bold text-dark text-sm">سورة البقرة (10-20)</span>
                     <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-md">حفظ ممتاز</span>
                   </div>
                   <div className="flex justify-between items-center text-xs text-gray-400">
                     <span>10 أكتوبر 2023</span>
                     <span>45 دقيقة</span>
                   </div>
                 </div>
               </div>
             ))}
           </div>
         </div>
       </div>
    </div>
  );
};

export default StudentProfile;