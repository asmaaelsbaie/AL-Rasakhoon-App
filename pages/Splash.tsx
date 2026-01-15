import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-full w-full bg-gradient-to-br from-[#4a1f40] to-primary flex flex-col items-center justify-center text-white">
      <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-sm mb-6 animate-pulse">
        <BookOpen size={64} className="text-gold" />
      </div>
      <h1 className="text-3xl font-bold mb-2">الراسخون</h1>
      <p className="text-secondary text-lg">إدارة الحلقات القرآنية</p>
      
      <div className="absolute bottom-10 w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

export default Splash;