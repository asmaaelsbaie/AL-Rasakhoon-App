import React from 'react';
import { ChevronRight, Users, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';

const TeacherDetails: React.FC = () => {
  const navigate = useNavigate();

  // Mock data
  const teacher = {
    name: 'أ. عبد الرحمن أحمد',
    image: 'https://picsum.photos/seed/teacher1/120/120',
    totalStudents: 45,
    totalCircles: 3
  };

  const circles = [
    { id: 1, name: 'حلقة أبو بكر الصديق', level: 'المستوى الثالث', studentsCount: 15, time: '4:00 م' },
    { id: 2, name: 'حلقة عمر بن الخطاب', level: 'المستوى الثاني', studentsCount: 18, time: '5:30 م' },
    { id: 3, name: 'حلقة عثمان بن عفان', level: 'المستوى الأول', studentsCount: 12, time: '7:00 م' },
  ];

  const students = [
    { id: 1, name: 'أحمد محمد', circle: 'حلقة أبو بكر الصديق' },
    { id: 2, name: 'يوسف علي', circle: 'حلقة أبو بكر الصديق' },
    { id: 3, name: 'كريم حسن', circle: 'حلقة عمر بن الخطاب' },
    { id: 4, name: 'سامي عادل', circle: 'حلقة عثمان بن عفان' },
    { id: 5, name: 'عمر محمود', circle: 'حلقة عمر بن الخطاب' },
  ];

  return (
    <div className="min-h-full bg-cream pb-24 relative">
        {/* Header Background */}
       <div className="h-40 bg-primary rounded-b-[40px] w-full absolute top-0 z-0"></div>

       {/* Navbar */}
       <div className="relative z-10 px-6 pt-6 flex items-center gap-4 text-white mb-6">
         <button onClick={() => navigate(-1)} className="p-2 bg-white/10 rounded-full hover:bg-white/20">
           <ChevronRight size={24} />
         </button>
         <h2 className="font-bold text-lg">تفاصيل المعلم</h2>
       </div>

       {/* Profile Card */}
       <div className="relative z-10 px-6 flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden mb-3">
             <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
          </div>
          <h1 className="text-xl font-bold text-dark">{teacher.name}</h1>
          <p className="text-gray-500 text-sm mb-6">معلم قرآن كريم</p>

          <div className="flex w-full gap-4">
             <Card className="flex-1 flex flex-col items-center py-3 bg-white">
                <span className="text-2xl font-bold text-primary">{teacher.totalCircles}</span>
                <span className="text-xs text-gray-400">حلقات</span>
             </Card>
             <Card className="flex-1 flex flex-col items-center py-3 bg-white">
                <span className="text-2xl font-bold text-gold">{teacher.totalStudents}</span>
                <span className="text-xs text-gray-400">طالب</span>
             </Card>
          </div>
       </div>

       {/* Circles List */}
       <div className="px-6 relative z-10">
          <h3 className="font-bold text-dark mb-4 flex items-center gap-2">
            <BookOpen size={18} className="text-primary" />
            الحلقات الموكلة ({circles.length})
          </h3>
          <div className="space-y-3 mb-8">
             {circles.map(c => (
               <Card key={c.id} className="bg-white">
                  <div className="flex justify-between items-start mb-2">
                     <h4 className="font-bold text-dark">{c.name}</h4>
                     <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded">{c.time}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                     <span>{c.level}</span>
                     <span className="flex items-center gap-1">
                        <Users size={12} />
                        {c.studentsCount} طالب
                     </span>
                  </div>
               </Card>
             ))}
          </div>
          
          <h3 className="font-bold text-dark mb-4 flex items-center gap-2">
            <Users size={18} className="text-primary" />
            الطلاب ({students.length})
          </h3>
          <div className="bg-white rounded-2xl p-2 shadow-sm border border-secondary/20">
             {students.map((s, idx) => (
                <div key={s.id} className="flex items-center justify-between p-3 border-b border-gray-50 last:border-none">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                         {idx + 1}
                      </div>
                      <div>
                         <p className="text-sm font-bold text-dark">{s.name}</p>
                         <p className="text-[10px] text-gray-400">{s.circle}</p>
                      </div>
                   </div>
                </div>
             ))}
             <button className="w-full py-3 text-center text-xs font-bold text-primary">عرض كل الطلاب</button>
          </div>
       </div>
    </div>
  );
}
export default TeacherDetails;