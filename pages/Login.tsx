import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Lock, User } from 'lucide-react';
import Button from '../components/Button';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Role Logic: admin, student, pre_teacher, or teacher (default)
    let role = 'teacher';
    const lowerUser = username.toLowerCase();
    
    if (lowerUser.includes('admin')) {
      role = 'admin';
    } else if (lowerUser.includes('student') || lowerUser.includes('طالب')) {
      role = 'student';
    } else if (lowerUser.includes('pre') || lowerUser.includes('متدرب')) {
      role = 'pre_teacher';
    }
    
    localStorage.setItem('userRole', role);

    setTimeout(() => {
      setLoading(false);
      navigate('/home');
    }, 1000);
  };

  return (
    <div className="min-h-full bg-cream p-6 flex flex-col justify-center relative overflow-hidden">
      <div className="absolute top-[-50px] left-[-50px] w-40 h-40 bg-secondary/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-[-20px] right-[-20px] w-60 h-60 bg-gold/10 rounded-full blur-3xl"></div>

      <div className="flex flex-col items-center mb-10 z-10">
        <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-lg mb-4">
          <BookOpen size={40} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-primary mb-1">تسجيل الدخول</h1>
        <p className="text-gray-500 text-center text-sm">مرحباً بك في منصة الراسخون التعليمية</p>
        
        <div className="grid grid-cols-2 gap-2 mt-6 w-full max-w-[280px]">
          <div className="bg-white/50 p-2 rounded-lg border border-primary/10 text-[9px] text-gray-500 text-center">
            إدارة: <span className="font-bold text-primary">admin</span>
          </div>
          <div className="bg-white/50 p-2 rounded-lg border border-primary/10 text-[9px] text-gray-500 text-center">
            طالب: <span className="font-bold text-primary">student</span>
          </div>
          <div className="bg-white/50 p-2 rounded-lg border border-primary/10 text-[9px] text-gray-500 text-center col-span-2">
            معلمة متدربة: <span className="font-bold text-primary">pre_teacher</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleLogin} className="space-y-6 z-10">
        <div className="space-y-4">
          <div className="relative">
            <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="اسم المستخدم" 
              className="w-full h-14 pr-12 pl-4 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          
          <div className="relative">
            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="password" 
              placeholder="كلمة المرور" 
              className="w-full h-14 pr-12 pl-4 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              required
            />
          </div>
        </div>

        <Button type="submit" fullWidth disabled={loading}>
          {loading ? 'جاري التحقق...' : 'دخول'}
        </Button>
      </form>
    </div>
  );
};

export default Login;