
import React, { useState } from 'react';
// Added Clock to the imports from lucide-react
import { ChevronRight, PlayCircle, CheckCircle, HelpCircle, Trophy, Sparkles, X, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

const Training: React.FC = () => {
  const navigate = useNavigate();
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [quizScore, setQuizScore] = useState(0);

  const trainingModules = [
    { 
      id: 1, 
      title: 'مقدمة في علوم القرآن', 
      duration: '15:20', 
      status: 'completed', 
      thumbnail: 'https://picsum.photos/seed/tr1/400/200',
      score: 100
    },
    { 
      id: 2, 
      title: 'أحكام التجويد الأساسية', 
      duration: '45:00', 
      status: 'active', 
      thumbnail: 'https://picsum.photos/seed/tr2/400/200',
      score: 0
    },
    { 
      id: 3, 
      title: 'طرق التدريس التفاعلية', 
      duration: '30:00', 
      status: 'locked', 
      thumbnail: 'https://picsum.photos/seed/tr3/400/200',
      score: 0
    },
  ];

  const handleVideoClick = (module: any) => {
    if (module.status === 'locked') return;
    setSelectedVideo(module);
    setShowQuiz(true);
  };

  return (
    <div className="min-h-full bg-cream pb-24">
      {/* Header */}
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl shadow-lg flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white/10 rounded-full">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-xl font-bold">دورة تأهيل المعلمين</h1>
      </div>

      <div className="p-6 space-y-6">
        {/* Progress Overview */}
        <Card className="bg-white border-none shadow-md p-5 flex items-center justify-between overflow-hidden relative">
           <div className="absolute right-0 top-0 opacity-5 -mr-4 -mt-4">
              <Sparkles size={100} />
           </div>
           <div className="flex-1">
              <h3 className="font-bold text-dark text-sm mb-1">تقدمك في الدورة</h3>
              <p className="text-[10px] text-gray-400 mb-3">لقد أكملت 1 من أصل 10 دروس</p>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                 <div className="bg-primary h-full w-[10%]" />
              </div>
           </div>
           <div className="ml-4 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-sm border border-gold/20">
                 10%
              </div>
           </div>
        </Card>

        {/* Video List */}
        <div className="space-y-4">
           <h3 className="font-bold text-dark text-sm mb-2">قائمة الدروس التدريبية</h3>
           {trainingModules.map((module) => (
             <Card 
               key={module.id} 
               onClick={() => handleVideoClick(module)}
               className={`p-0 overflow-hidden border-none shadow-sm transition-all active:scale-95 ${module.status === 'locked' ? 'opacity-60 grayscale' : 'hover:shadow-md'}`}
             >
                <div className="relative aspect-video">
                   <img src={module.thumbnail} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <PlayCircle size={48} className="text-white opacity-80" />
                   </div>
                   {module.status === 'completed' && (
                     <div className="absolute top-3 left-3 bg-green-500 text-white p-1 rounded-full">
                        <CheckCircle size={16} />
                     </div>
                   )}
                </div>
                <div className="p-4 flex justify-between items-center">
                   <div>
                      <h4 className="font-bold text-dark text-sm">{module.title}</h4>
                      <div className="flex items-center gap-3 mt-1">
                         <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            <Clock size={12} /> {module.duration}
                         </span>
                         {module.score > 0 && (
                           <span className="text-[10px] text-gold font-bold flex items-center gap-1">
                              <Trophy size={12} /> {module.score}/100
                           </span>
                         )}
                      </div>
                   </div>
                   <button className={`p-2 rounded-lg ${module.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-primary text-white'}`}>
                      {module.status === 'completed' ? 'أعد المشاهدة' : 'ابدأ الآن'}
                   </button>
                </div>
             </Card>
           ))}
        </div>
      </div>

      {/* Quiz Modal Mock */}
      {showQuiz && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
           <div className="bg-white w-full max-w-sm rounded-[2rem] overflow-hidden animate-fade-in-up">
              <div className="bg-primary p-6 text-white relative">
                 <button onClick={() => setShowQuiz(false)} className="absolute left-6 top-6 bg-white/10 p-1.5 rounded-lg">
                    <X size={20} />
                 </button>
                 <div className="flex flex-col items-center pt-4">
                    <HelpCircle size={48} className="text-gold mb-3" />
                    <h3 className="font-bold text-lg">اختبار: {selectedVideo?.title}</h3>
                    <p className="text-xs text-secondary opacity-80 mt-1 text-center">أجب على 3 أسئلة لتأكيد استيعابك للمحتوى</p>
                 </div>
              </div>
              <div className="p-8 space-y-4">
                 <div className="bg-cream p-4 rounded-xl border border-primary/5">
                    <p className="font-bold text-sm text-dark text-center">ما هي أهمية تطبيق أحكام التجويد في الحلقات القرآنية؟</p>
                 </div>
                 <button onClick={() => setShowQuiz(false)} className="w-full bg-white border-2 border-primary/10 p-4 rounded-xl text-right font-bold text-xs text-dark hover:border-primary transition-all">لحفظ اللسان من اللحن في القرآن</button>
                 <button onClick={() => setShowQuiz(false)} className="w-full bg-white border-2 border-primary/10 p-4 rounded-xl text-right font-bold text-xs text-dark hover:border-primary transition-all">لتحسين جودة الصوت فقط</button>
                 <button onClick={() => setShowQuiz(false)} className="w-full bg-white border-2 border-primary/10 p-4 rounded-xl text-right font-bold text-xs text-dark hover:border-primary transition-all">لا توجد أهمية كبيرة</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Training;
