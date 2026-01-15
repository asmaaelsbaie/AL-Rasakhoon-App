import React, { useState } from 'react';
import { Trophy, Star, ChevronRight, CheckCircle2, XCircle, Gift, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

const StudentQuizzes: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [score, setScore] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);

  const questions = [
    {
      q: "ما هي السورة التي تسمى عروس القرآن؟",
      options: ["سورة الرحمن", "سورة يس", "سورة الملك", "سورة الواقعة"],
      answer: 0
    },
    {
      q: "كم عدد أجزاء القرآن الكريم؟",
      options: ["20 جزء", "30 جزء", "40 جزء", "60 جزء"],
      answer: 1
    }
  ];

  const handleAnswer = (idx: number) => {
    if (idx === questions[questionIdx].answer) {
      setScore(score + 25);
    }
    
    if (questionIdx < questions.length - 1) {
      setQuestionIdx(questionIdx + 1);
    } else {
      setCurrentStep('result');
    }
  };

  return (
    <div className="min-h-full bg-cream pb-24">
      {/* Top Banner */}
      <div className="bg-primary p-6 pb-12 rounded-b-[2rem] text-center text-white">
        <h1 className="text-xl font-bold mb-1">تحديات الراسخون</h1>
        <p className="text-secondary text-xs">تعلم، أجب، واكسب النقاط!</p>
      </div>

      <div className="px-6 -mt-6">
        {currentStep === 'intro' && (
          <div className="space-y-6 animate-fade-in-up">
            <Card className="bg-white p-6 flex flex-col items-center text-center shadow-xl">
               <div className="bg-gold/20 p-4 rounded-full mb-4">
                 <Trophy className="text-gold" size={48} />
               </div>
               <h2 className="text-lg font-bold text-dark mb-2">تحدي سورة الرحمن</h2>
               <p className="text-sm text-gray-500 mb-6">أجب على الأسئلة لاختبار معلوماتك حول السورة واكسب مكافآت جديدة لملفك الشخصي.</p>
               <div className="flex gap-4 w-full mb-6">
                  <div className="flex-1 bg-cream rounded-xl p-3">
                    <span className="block text-xs text-gray-400">عدد الأسئلة</span>
                    <span className="font-bold text-primary">5 أسئلة</span>
                  </div>
                  <div className="flex-1 bg-cream rounded-xl p-3">
                    <span className="block text-xs text-gray-400">الجائزة المتوقعة</span>
                    <span className="font-bold text-gold">50 نقطة</span>
                  </div>
               </div>
               <Button fullWidth onClick={() => setCurrentStep('quiz')}>ابدأ التحدي الآن</Button>
            </Card>

            <h3 className="font-bold text-dark mt-8 mb-4">تحديات سابقة</h3>
            <div className="space-y-3 opacity-60">
              <div className="bg-white p-4 rounded-xl flex items-center justify-between border border-gray-100">
                <span className="text-sm font-bold text-dark">تحدي أحكام التجويد</span>
                <CheckCircle2 className="text-green-500" size={20} />
              </div>
              <div className="bg-white p-4 rounded-xl flex items-center justify-between border border-gray-100">
                <span className="text-sm font-bold text-dark">تحدي قصص الأنبياء</span>
                <CheckCircle2 className="text-green-500" size={20} />
              </div>
            </div>
          </div>
        )}

        {currentStep === 'quiz' && (
          <div className="animate-fade-in">
             <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold text-primary">سؤال {questionIdx + 1} من {questions.length}</span>
                <div className="flex gap-1">
                   {[...Array(questions.length)].map((_, i) => (
                     <div key={i} className={`h-1.5 w-8 rounded-full ${i <= questionIdx ? 'bg-primary' : 'bg-gray-200'}`} />
                   ))}
                </div>
             </div>
             
             <Card className="bg-white p-6 mb-6 shadow-md border-primary/10 border-2">
                <h2 className="text-lg font-bold text-dark text-center leading-relaxed">
                   {questions[questionIdx].q}
                </h2>
             </Card>

             <div className="space-y-3">
                {questions[questionIdx].options.map((opt, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    className="w-full bg-white hover:bg-primary/5 p-4 rounded-xl text-right font-bold text-sm text-dark border border-gray-100 transition-all active:scale-95 shadow-sm"
                  >
                    {opt}
                  </button>
                ))}
             </div>
          </div>
        )}

        {currentStep === 'result' && (
          <div className="text-center animate-fade-in-up py-10">
             <div className="relative inline-block mb-6">
                <Sparkles className="absolute -top-4 -right-4 text-gold animate-bounce" size={32} />
                <div className="bg-white p-8 rounded-full shadow-2xl border-4 border-gold/30">
                   <Gift className="text-gold" size={64} />
                </div>
             </div>
             
             <h2 className="text-2xl font-bold text-dark mb-2">عمل رائع يا بطل!</h2>
             <p className="text-gray-500 mb-8 px-6 text-sm">لقد حصلت على <span className="text-primary font-bold text-lg">{score}</span> نقطة ستضاف إلى رصيدك التحفيزي.</p>
             
             <div className="space-y-4">
                <Button fullWidth onClick={() => navigate('/home')}>العودة للرئيسية</Button>
                <Button variant="outline" fullWidth onClick={() => {
                  setQuestionIdx(0);
                  setScore(0);
                  setCurrentStep('intro');
                }}>تحدي آخر</Button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentQuizzes;