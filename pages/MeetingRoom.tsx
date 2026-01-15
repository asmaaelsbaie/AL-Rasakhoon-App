import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Hand, MessageSquare, ChevronRight } from 'lucide-react';

const MeetingRoom: React.FC = () => {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isHandRaised, setIsHandRaised] = useState(false);

  return (
    <div className="h-screen bg-black flex flex-col relative overflow-hidden">
      {/* Teacher Video Stream (Main View) */}
      <div className="flex-1 relative">
         <img 
           src="https://images.unsplash.com/photo-1544161515-4af6b1d8d16c?q=80&w=2070&auto=format&fit=crop" 
           alt="Teacher Stream" 
           className="w-full h-full object-cover opacity-60"
         />
         
         {/* Top Overlay: Teacher Info (As seen in your screenshot) */}
         <div className="absolute top-8 right-6 pointer-events-none">
            <div className="bg-[#0D0D0D]/80 backdrop-blur-md p-3 pr-4 rounded-2xl border border-white/10 flex flex-col items-end pointer-events-auto shadow-2xl">
               <h3 className="text-white font-bold text-base">أ. عبد الرحمن أحمد</h3>
               <div className="flex items-center gap-2 mt-1">
                 <span className="text-white text-[10px] font-bold">مباشر الآن</span>
                 <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                 <div className="bg-primary px-2 py-0.5 rounded text-[10px] text-white">أ. عبد الرحمن أحمد</div>
               </div>
            </div>
         </div>

         {/* Navigation back button */}
         <div className="absolute top-8 left-6">
            <button 
              onClick={() => navigate('/home')}
              className="bg-white/10 backdrop-blur-md p-3 rounded-full text-white"
            >
              <ChevronRight size={20} />
            </button>
         </div>

         {/* Self View (Student) - Blue overlay styling as in your screenshot */}
         <div className="absolute bottom-32 left-6 w-36 h-52 rounded-3xl bg-blue-600/40 border-2 border-white/20 overflow-hidden shadow-2xl relative">
            <img 
              src="https://picsum.photos/seed/student/300/400" 
              className="w-full h-full object-cover mix-blend-overlay opacity-90" 
            />
            {isVideoOff && (
              <div className="absolute inset-0 bg-gray-900/80 flex items-center justify-center text-white/30">
                <VideoOff size={40} />
              </div>
            )}
            <div className="absolute bottom-3 right-3 text-white bg-black/60 px-2 py-0.5 rounded-lg text-[10px] font-bold border border-white/10">أنت</div>
         </div>
         
         {/* Hand Raise Indicator */}
         {isHandRaised && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold p-6 rounded-full shadow-gold/50 shadow-2xl animate-bounce">
               <Hand className="text-white" size={48} />
            </div>
         )}
      </div>

      {/* Meeting Controls Bar (The bar you requested in the screenshot) */}
      <div className="bg-[#1A1C1E] p-6 pb-28 flex justify-around items-center rounded-t-[2.5rem] border-t border-white/5">
         <button 
           onClick={() => setIsMuted(!isMuted)}
           className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isMuted ? 'bg-red-500 text-white' : 'bg-white/10 text-white'}`}
         >
           {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
         </button>
         
         <button 
           onClick={() => setIsVideoOff(!isVideoOff)}
           className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isVideoOff ? 'bg-red-500 text-white' : 'bg-white/10 text-white'}`}
         >
           {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
         </button>

         <button 
            onClick={() => setIsHandRaised(!isHandRaised)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isHandRaised ? 'bg-gold text-white' : 'bg-white/10 text-white'}`}
         >
           <Hand size={24} />
         </button>

         <button className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/10 text-white">
           <MessageSquare size={24} />
         </button>

         <button 
           onClick={() => navigate('/home')}
           className="w-14 h-14 rounded-2xl flex items-center justify-center bg-red-600 text-white shadow-lg active:scale-90 transition-transform"
         >
           <PhoneOff size={24} />
         </button>
      </div>
    </div>
  );
};

export default MeetingRoom;