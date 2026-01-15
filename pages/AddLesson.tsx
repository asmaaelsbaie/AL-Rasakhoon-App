import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Calendar as CalendarIcon, Clock, BookOpen, Check, UserCircle, Radio } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { LessonType } from '../types';

const AddLesson: React.FC = () => {
  const navigate = useNavigate();
  const [selectedDuration, setSelectedDuration] = useState<number>(45);
  const [selectedType, setSelectedType] = useState<LessonType>(LessonType.MEMORIZATION);

  return (
    <div className="min-h-full bg-cream pb-24">
      {/* Header */}
      <div className="bg-white p-6 pt-4 shadow-sm mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
              <ChevronRight className="text-dark" size={24} />
            </button>
            <h1 className="text-xl font-bold text-dark">تسجيل درس جديد</h1>
          </div>
          <div className="bg-primary/10 p-2 rounded-xl text-primary">
            <Radio size={20} />
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Teacher Select - KEPT as requested previously */}
        <section>
          <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
            <UserCircle size={16} className="text-primary" />
            المعلم المسؤول
          </label>
          <div className="relative">
            <select className="w-full h-14 px-4 rounded-xl bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary appearance-none outline-none text-dark">
              <option>اختر المعلم...</option>
              <option>أ. عبد الرحمن أحمد</option>
              <option>أ. فاطمة محمد</option>
              <option>أ. سارة أحمد</option>
            </select>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronRight className="rotate-90 text-gray-400" size={20} />
            </div>
          </div>
        </section>

        {/* Student Select */}
        <section>
          <label className="block text-sm font-bold text-gray-700 mb-2">الطالب</label>
          <div className="relative">
            <select className="w-full h-14 px-4 rounded-xl bg-white border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary appearance-none outline-none text-dark">
              <option>اختر الطالب...</option>
              <option>أحمد محمد علي</option>
              <option>عمر خالد حسن</option>
              <option>يوسف إبراهيم</option>
            </select>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronRight className="rotate-90 text-gray-400" size={20} />
            </div>
          </div>
        </section>

        {/* Date Picker */}
        <section>
          <label className="block text-sm font-bold text-gray-700 mb-2">تاريخ الدرس</label>
          <div className="relative">
            <input 
              type="date" 
              className="w-full h-14 px-4 pl-12 rounded-xl bg-white border border-gray-200 focus:border-primary outline-none text-dark"
              defaultValue={new Date().toISOString().split('T')[0]}
            />
            <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </section>

        {/* Duration Chips */}
        <section>
          <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
            <Clock size={16} className="text-gold" />
            مدة الدرس
          </label>
          <div className="flex gap-3">
            {[30, 45, 60].map((mins) => (
              <button
                key={mins}
                onClick={() => setSelectedDuration(mins)}
                className={`flex-1 h-12 rounded-xl border font-bold transition-all ${
                  selectedDuration === mins 
                    ? 'bg-primary text-white border-primary shadow-md' 
                    : 'bg-white text-gray-500 border-gray-200 hover:border-primary/50'
                }`}
              >
                {mins} دقيقة
              </button>
            ))}
          </div>
        </section>

        {/* Lesson Type */}
        <section>
          <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
            <BookOpen size={16} className="text-gold" />
            نوع الدرس
          </label>
          <div className="grid grid-cols-3 gap-3">
            {Object.values(LessonType).map((type) => (
              <div 
                key={type}
                onClick={() => setSelectedType(type)}
                className={`cursor-pointer rounded-xl border p-3 flex flex-col items-center justify-center gap-2 transition-all ${
                  selectedType === type
                    ? 'bg-secondary/30 border-primary text-primary'
                    : 'bg-white border-gray-200 text-gray-400'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                   selectedType === type ? 'border-primary bg-primary' : 'border-gray-300'
                }`}>
                  {selectedType === type && <Check size={12} className="text-white" />}
                </div>
                <span className="font-bold text-sm">{type}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Notes */}
        <section>
          <label className="block text-sm font-bold text-gray-700 mb-2">ملاحظات (اختياري)</label>
          <textarea 
            className="w-full h-32 p-4 rounded-xl bg-white border border-gray-200 focus:border-primary outline-none resize-none"
            placeholder="اكتب ملاحظاتك عن أداء الطالب..."
          ></textarea>
        </section>
      </div>

      {/* Floating Action Button area - Removed Plus Icon */}
      <div className="fixed bottom-24 left-0 right-0 px-6 max-w-md mx-auto">
        <Button 
          fullWidth 
          className="shadow-xl h-14"
          onClick={() => {
            alert('تم حفظ الدرس بنجاح!');
            navigate('/home');
          }}
        >
          حفظ الدرس
        </Button>
      </div>
    </div>
  );
};

export default AddLesson;