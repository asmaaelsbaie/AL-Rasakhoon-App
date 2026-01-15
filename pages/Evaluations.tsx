import React from 'react';
import { ChevronRight, Award, Star, MessageSquare, ShieldCheck, Globe, Trophy, ExternalLink, FileCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';

const Evaluations: React.FC = () => {
  const navigate = useNavigate();

  const metrics = [
    { title: 'التفاعل مع الطلاب', score: 92, icon: Star, color: 'text-gold', bg: 'bg-gold/10' },
    { title: 'مهارات التواصل', score: 85, icon: MessageSquare, color: 'text-primary', bg: 'bg-primary/10' },
    { title: 'حل المشكلات', score: 78, icon: ShieldCheck, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'اللغة الإنجليزية', score: 95, icon: Globe, color: 'text-green-600', bg: 'bg-green-100' },
  ];

  const certificates = [
    { id: 1, name: 'دبلومة التجويد المتقدمة', issuer: 'الأزهر الشريف', date: 'سبتمبر 2023', type: 'certified' },
    { id: 2, name: 'أساسيات تدريس اللغة الإنجليزية', issuer: 'منصة الراسخون', date: 'يناير 2024', type: 'course' },
    { id: 3, name: 'شهادة إدارة الحلقات التربوية', issuer: 'مؤسسة إرتقاء', date: 'مارس 2024', type: 'certified' },
  ];

  return (
    <div className="min-h-full bg-cream pb-24">
      {/* Header */}
      <div className="bg-primary text-white p-6 pb-20 rounded-b-[3rem] shadow-lg relative">
        <div className="flex items-center gap-4 mb-8">
           <button onClick={() => navigate(-1)} className="p-2 bg-white/10 rounded-full">
             <ChevronRight size={24} />
           </button>
           <h1 className="text-xl font-bold">لوحة تقييم الأداء</h1>
        </div>
        
        <div className="flex flex-col items-center">
           <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30 shadow-2xl mb-3">
              <Award size={40} className="text-gold" />
           </div>
           <h2 className="text-lg font-bold">أداء المعلمة العام: ممتاز</h2>
           <p className="text-xs text-secondary opacity-80">أنتِ مؤهلة للانتقال للمرحلة التالية قريباً</p>
        </div>
      </div>

      <div className="px-6 -mt-10 space-y-8 relative z-10">
         
         {/* Performance Metrics Grid */}
         <div className="grid grid-cols-2 gap-4">
            {metrics.map((m, idx) => (
              <Card key={idx} className="bg-white border-none shadow-md p-4 flex flex-col items-center text-center">
                 <div className={`p-3 rounded-2xl ${m.bg} ${m.color} mb-3`}>
                    <m.icon size={24} />
                 </div>
                 <h3 className="text-[10px] font-bold text-gray-500 mb-2">{m.title}</h3>
                 <div className="text-lg font-bold text-dark">{m.score}%</div>
                 <div className="w-full h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div className={`h-full bg-current ${m.color}`} style={{ width: `${m.score}%` }} />
                 </div>
              </Card>
            ))}
         </div>

         {/* Certificates Section */}
         <section className="space-y-4">
            <h3 className="font-bold text-dark text-sm flex items-center gap-2">
               <Trophy size={18} className="text-gold" />
               الشهادات والإنجازات
            </h3>
            
            <div className="space-y-3">
               {certificates.map((cert) => (
                 <Card key={cert.id} className="bg-white border-none shadow-sm flex items-center gap-4 p-4 hover:shadow-md transition-all active:scale-[0.98]">
                    <div className="bg-gold/5 p-3 rounded-xl text-gold border border-gold/10">
                       <FileCheck size={28} />
                    </div>
                    <div className="flex-1">
                       <h4 className="font-bold text-dark text-xs">{cert.name}</h4>
                       <p className="text-[10px] text-gray-400 mt-1">{cert.issuer} • {cert.date}</p>
                    </div>
                    <button className="p-2 text-gray-300 hover:text-primary transition-colors">
                       <ExternalLink size={18} />
                    </button>
                 </Card>
               ))}
            </div>
         </section>

         {/* English Skills Promotion Card */}
         <div className="bg-gradient-to-br from-[#2A1E25] to-[#4a1f40] rounded-3xl p-6 text-white relative overflow-hidden shadow-xl">
            <div className="absolute right-0 bottom-0 opacity-10 -mr-6 -mb-6">
               <Globe size={120} />
            </div>
            <div className="flex items-center gap-3 mb-3">
               <div className="bg-green-500/20 p-2 rounded-xl border border-green-500/20">
                  <Globe className="text-green-400" size={20} />
               </div>
               <h3 className="font-bold text-sm">إتقان اللغة الإنجليزية</h3>
            </div>
            <p className="text-[10px] text-secondary/80 leading-relaxed mb-4">
               لقد حققتِ درجة متميزة (95%) في تقييم اللغة الإنجليزية. هذا يؤهلكِ لتدريس الطلاب الناطقين بغير العربية والحصول على مكافأة "التدريب الدولي" الإضافية.
            </p>
            <button className="bg-white text-primary text-[10px] font-bold px-4 py-2 rounded-lg shadow-lg active:scale-95 transition-all">
               عرض تفاصيل البرنامج الدولي
            </button>
         </div>
      </div>
    </div>
  );
};

export default Evaluations;