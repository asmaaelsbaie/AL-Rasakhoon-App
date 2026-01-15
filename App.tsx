import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import Students from './pages/Students';
import StudentProfile from './pages/StudentProfile';
import AddLesson from './pages/AddLesson';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import Teachers from './pages/Teachers';
import TeacherDetails from './pages/TeacherDetails';
import MeetingRoom from './pages/MeetingRoom';
import StudentQuizzes from './pages/StudentQuizzes';
import Training from './pages/Training';
import Evaluations from './pages/Evaluations';

const AppContent: React.FC = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/teacher-details" element={<TeacherDetails />} />
        <Route path="/students" element={<Students />} />
        <Route path="/profile-student" element={<StudentProfile />} />
        <Route path="/add-lesson" element={<AddLesson />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/meeting" element={<MeetingRoom />} />
        <Route path="/student-quizzes" element={<StudentQuizzes />} />
        <Route path="/training" element={<Training />} />
        <Route path="/evaluations" element={<Evaluations />} />
        <Route path="/trial-sessions" element={<Home />} />
      </Routes>
      <BottomNav />
    </>
  );
};

function App() {
  return (
    <div className="max-w-md mx-auto h-screen bg-cream shadow-2xl overflow-y-auto no-scrollbar relative font-cairo">
      <HashRouter>
        <AppContent />
      </HashRouter>
    </div>
  );
}

export default App;