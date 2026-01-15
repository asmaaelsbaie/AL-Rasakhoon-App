import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, User, GraduationCap, Trophy, BookMarked, Award, Video, Plus, Users } from 'lucide-react';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Hide bottom nav on splash and login screens
  const hideOnPaths = ['/', '/login'];
  if (hideOnPaths.includes(location.pathname)) {
    return null;
  }

  const userRole = localStorage.getItem('userRole') || 'teacher';
  const isStudent = userRole === 'student';
  const isPreTeacher = userRole === 'pre_teacher';
  const isAdmin = userRole === 'admin';

  // Define tabs per role
  let navItems = [];

  if (isAdmin) {
    // Admin View: Home, Teachers, Plus (Add), Reports, Profile
    navItems = [
      { label: 'الرئيسية', icon: Home, path: '/home' },
      { label: 'المعلمين', icon: Users, path: '/teachers' }, 
      { label: '', icon: Plus, path: '/add-lesson', isMain: true }, 
      { label: 'التقارير', icon: Award, path: '/reports' },
      { label: 'حسابي', icon: User, path: '/profile' },
    ];
  } else if (isPreTeacher) {
    navItems = [
      { label: 'رحلتي', icon: Home, path: '/home' },
      { label: 'التدريب', icon: BookMarked, path: '/training' },
      { label: '', icon: GraduationCap, path: '/meeting', isMain: true },
      { label: 'تقييمي', icon: Award, path: '/evaluations' },
      { label: 'حسابي', icon: User, path: '/profile' },
    ];
  } else if (isStudent) {
    navItems = [
      { label: 'الرئيسية', icon: Home, path: '/home' },
      { label: 'الاختبارات', icon: Trophy, path: '/student-quizzes' },
      { label: '', icon: Video, path: '/meeting', isMain: true },
      { label: 'إنجازاتي', icon: Award, path: '/reports' },
      { label: 'حسابي', icon: User, path: '/profile' },
    ];
  } else {
    // Teacher View: Home, Students, Plus (Add), Reports, Profile
    navItems = [
      { label: 'الرئيسية', icon: Home, path: '/home' },
      { label: 'الطلاب', icon: GraduationCap, path: '/students' },
      { label: '', icon: Plus, path: '/add-lesson', isMain: true }, 
      { label: 'التقارير', icon: Award, path: '/reports' },
      { label: 'حسابي', icon: User, path: '/profile' },
    ];
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50">
      <div className="bg-white border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] h-20 flex items-center justify-around px-4 relative">
        
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          if (item.isMain) {
            return (
              <div key={index} className="relative -top-6 flex flex-col items-center">
                <button
                  onClick={() => navigate(item.path)}
                  className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 active:scale-90 bg-primary text-white border-4 border-white`}
                >
                  <Icon size={32} strokeWidth={2.5} />
                </button>
              </div>
            );
          }

          return (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 min-w-[64px] h-[64px] transition-all duration-300 active:scale-95 rounded-xl border-2 ${
                isActive ? 'border-dark/90 text-primary' : 'border-transparent text-gray-400'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 1.5} className={isActive ? 'text-primary' : 'text-gray-400'} />
              <span className={`text-[11px] font-bold ${isActive ? 'text-primary' : 'text-gray-400 opacity-80'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;