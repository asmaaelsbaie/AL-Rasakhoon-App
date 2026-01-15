import React from 'react';
import { Search, ChevronRight } from 'lucide-react';
import Card from '../components/Card';
import { useNavigate } from 'react-router-dom';

const Teachers: React.FC = () => {
  const navigate = useNavigate();

  const teachers = [
    { id: '1', name: 'أ. عبد الرحمن أحمد', circles: 3, students: 45, image: 'https://picsum.photos/seed/teacher1/60/60' },
    { id: '2', name: 'أ. فاطمة محمد', circles: 2, students: 28, image: 'https://picsum.photos/seed/teacher2/60/60' },
    { id: '3', name: 'أ. خالد حسن', circles: 4, students: 52, image: 'https://picsum.photos/seed/teacher3/60/60' },
    { id: '4', name: 'أ. مريم علي', circles: 1, students: 15, image: 'https://picsum.photos/seed/teacher4/60/60' },
  ];

  return (
    <div className="min-h-full bg-cream pb-24">
      {/* Header */}
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl shadow-md sticky top-0 z-40">
        <h1 className="text-xl font-bold text-center mb-6">قائمة المعلمين</h1>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="ابحث عن معلم..." 
            className="w-full h-12 pr-12 pl-4 rounded-xl bg-white text-dark placeholder-gray-400 focus:outline-none shadow-inner"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      <div className="px-6 mt-6 space-y-4">
        {teachers.map((teacher) => (
          <Card 
            key={teacher.id} 
            className="flex items-center gap-4 animate-fade-in-up"
            onClick={() => navigate(`/teacher-details`)}
          >
            <div className="relative">
               <img src={teacher.image} alt={teacher.name} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" />
            </div>
            
            <div className="flex-1">
              <h3 className="font-bold text-dark text-base">{teacher.name}</h3>
              <div className="flex gap-2 mt-2">
                <span className="text-[10px] font-bold bg-secondary/20 text-primary px-2 py-1 rounded-md">
                   {teacher.circles} حلقات
                </span>
                <span className="text-[10px] font-bold bg-gold/10 text-dark px-2 py-1 rounded-md">
                   {teacher.students} طالب
                </span>
              </div>
            </div>
            
            <ChevronRight className="text-gray-300" size={20} />
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Teachers;