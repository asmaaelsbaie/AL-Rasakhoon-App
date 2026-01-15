import React from 'react';
import { Search, Filter, Clock } from 'lucide-react';
import Card from '../components/Card';
import { useNavigate } from 'react-router-dom';

const Students: React.FC = () => {
  const navigate = useNavigate();
  
  const students = [
    { id: '1', name: 'أحمد محمد علي', level: 'المستوى الثالث', hours: 45, image: 'https://picsum.photos/seed/1/60/60' },
    { id: '2', name: 'عمر خالد حسن', level: 'المستوى الأول', hours: 12, image: 'https://picsum.photos/seed/2/60/60' },
    { id: '3', name: 'يوسف إبراهيم', level: 'المستوى الخامس', hours: 89, image: 'https://picsum.photos/seed/3/60/60' },
    { id: '4', name: 'عبد الله محمود', level: 'المستوى الثاني', hours: 24, image: 'https://picsum.photos/seed/4/60/60' },
    { id: '5', name: 'كريم عادل', level: 'المستوى الرابع', hours: 60, image: 'https://picsum.photos/seed/5/60/60' },
  ];

  return (
    <div className="min-h-full bg-cream pb-24">
      {/* Header */}
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl shadow-md sticky top-0 z-40">
        <h1 className="text-xl font-bold text-center mb-6">قائمة الطلاب</h1>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="ابحث باسم الطالب..." 
            className="w-full h-12 pr-12 pl-4 rounded-xl bg-white text-dark placeholder-gray-400 focus:outline-none shadow-inner"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <button className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-gray-100 rounded-lg text-primary">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="px-6 mt-6 space-y-4">
        {students.map((student) => (
          <Card 
            key={student.id} 
            className="flex items-center gap-4 animate-fade-in-up"
            onClick={() => navigate('/profile-student')}
          >
            <div className="relative">
               <img src={student.image} alt={student.name} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" />
               <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            
            <div className="flex-1">
              <h3 className="font-bold text-dark text-base">{student.name}</h3>
              <p className="text-gray-500 text-xs mt-1">{student.level}</p>
            </div>
            
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1 bg-gold/10 px-2 py-1 rounded-lg">
                <Clock size={12} className="text-gold" />
                <span className="text-xs font-bold text-gold">{student.hours} س</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Students;