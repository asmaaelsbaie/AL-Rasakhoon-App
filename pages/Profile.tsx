import React from 'react';
import { LogOut, Settings, HelpCircle, ChevronLeft, User, ShieldCheck, GraduationCap, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole') || 'teacher';

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  // Profile data based on role
  const getProfileData = () => {
    switch (userRole) {
      case 'admin':
        return {
          name: 'أ. محمد',
          title: 'مدير النظام',
          avatar: 'https://picsum.photos/seed/admin/200/200',
          stats: [
            { label: 'معلم', value: '15' },
            { label: 'طالب', value: '124' }
          ],
          icon: ShieldCheck
        };
      case 'student':
        return {
          name: 'أحمد محمد',
          title: 'طالب بحلقة أبو بكر الصديق',
          avatar: 'https://picsum.photos/seed/student/200/200',
          stats: [
            { label: 'أجزاء', value: '12' },
            { label: 'نقاط', value: '850' }
          ],
          icon: User
        };
      case 'pre_teacher':
        return {
          name: 'أ. سارة أحمد',
          title: 'معلمة متدربة (قيد التأهيل)',
          avatar: 'https://picsum.photos/seed/pre/200/200',
          stats: [
            { label: 'دروس التدريب', value: '10/15' },
            { label: 'أيام التدريب', value: '4' }
          ],
          icon: Award
        };
      default:
        return {
          name: 'أ. عبد الرحمن أحمد',
          title: 'معلم حلقة أبو بكر الصديق',
          avatar: 'https://picsum.photos/seed/teacher/200/200',
          stats: [
            { label: 'طالب', value: '24' },
            { label: 'ساعة', value: '156' }
          ],
          icon: GraduationCap
        };
    }
  };

  const data = getProfileData();

  return (
    <div className="min-h-full bg-cream pb-24">
      {/* Header Container containing Info inside */}
      <div className="bg-primary p-6 pb-20 rounded-b-[3rem] text-center relative shadow-lg">
        <h1 className="text-white font-bold text-xl mb-6">حسابي</h1>
        
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white p-1 rounded-full shadow-lg mb-3 relative overflow-hidden border-2 border-gold">
            <img src={data.avatar} alt="Profile" className="w-full h-full rounded-full object-cover" />
          </div>
          
          <h2 className="text-xl font-bold text-white mb-1">{data.name}</h2>
          <div className="flex items-center gap-1.5 text-secondary text-[11px] font-semibold bg-white/10 px-3 py-1 rounded-full">
            <data.icon size={14} className="text-gold" />
            <span>{data.title}</span>
          </div>
        </div>
      </div>

      {/* Stats Cards - Pulling up slightly to overlap */}
      <div className="px-6 -mt-12 relative z-10 flex flex-col items-center mb-8">
        <div className="flex w-full gap-4">
           {data.stats.map((stat, idx) => (
             <Card key={idx} className="flex-1 flex flex-col items-center py-4 bg-white shadow-md">
               <span className={`text-xl font-bold ${idx === 0 ? 'text-primary' : 'text-gold'}`}>{stat.value}</span>
               <span className="text-[10px] text-gray-400 font-bold">{stat.label}</span>
             </Card>
           ))}
        </div>
      </div>

      <div className="px-6 space-y-3">
        <button className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm border border-gray-100 transition-colors hover:bg-gray-50">
           <div className="flex items-center gap-3">
             <div className="bg-gray-100 p-2 rounded-lg text-gray-600">
               <Settings size={20} />
             </div>
             <span className="font-bold text-dark text-sm">الإعدادات</span>
           </div>
           <ChevronLeft size={18} className="text-gray-400" />
        </button>

        <button className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm border border-gray-100 transition-colors hover:bg-gray-50">
           <div className="flex items-center gap-3">
             <div className="bg-gray-100 p-2 rounded-lg text-gray-600">
               <HelpCircle size={20} />
             </div>
             <span className="font-bold text-dark text-sm">المساعدة والدعم</span>
           </div>
           <ChevronLeft size={18} className="text-gray-400" />
        </button>

        <button 
          onClick={handleLogout}
          className="w-full bg-red-50 p-4 rounded-xl flex items-center justify-center gap-2 mt-8 text-red-600 font-bold transition-all hover:bg-red-100 active:scale-95"
        >
           <LogOut size={20} />
           تسجيل الخروج
        </button>
      </div>
    </div>
  );
};

export default Profile;