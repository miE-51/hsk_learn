import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HomePage } from './pages/HomePage';
import { LevelPage } from './pages/LevelPage';
import { Navbar } from './components/layout/Navbar';
import { HSKLevel } from './types/hsk';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedLevel, setSelectedLevel] = useState<HSKLevel | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedLevel(null);
  };

  const handleSelectLevel = (level: HSKLevel) => {
    setSelectedLevel(level);
    setCurrentPage('level');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main className="md:ml-24 lg:ml-72 transition-all duration-300">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomePage onSelectLevel={handleSelectLevel} />
            </motion.div>
          )}

          {currentPage === 'level' && selectedLevel && (
            <motion.div
              key="level"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <LevelPage level={selectedLevel} onBack={() => handleNavigate('home')} />
            </motion.div>
          )}

          {currentPage === 'stats' && (
             <motion.div
              key="stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-5xl mx-auto px-6 py-20"
             >
                <h1 className="text-5xl font-black mb-12 italic font-sans underline decoration-blue-500 underline-offset-8">Progress Stats</h1>
                <div className="bg-gray-50 p-20 rounded-[3rem] text-center border-2 border-dashed border-gray-200">
                   <p className="text-xl text-gray-400 font-medium whitespace-pre-wrap">
                     {`ကျောင်းသားအတွက် အသေးစိတ် progress charts များအား မကြာမီ ထပ်မံဖြည့်စွက်ပေးပါမည်။\nဆက်လက်လေ့လာပါ။`}
                   </p>
                </div>
             </motion.div>
          )}

          {currentPage === 'profile' && (
             <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-5xl mx-auto px-6 py-20"
             >
                <div className="flex items-center gap-8 mb-12">
                   <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl" />
                   <div>
                     <h1 className="text-4xl font-black">HSK Learner</h1>
                     <p className="text-gray-400 font-medium text-lg">Burmese Student</p>
                   </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                      <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter opacity-50">Daily Streak</h3>
                      <div className="flex items-end gap-2">
                         <p className="text-7xl font-black text-orange-500">1</p>
                         <p className="text-xl font-bold text-gray-400 mb-2">Day</p>
                      </div>
                   </div>
                   <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center flex items-center justify-center italic text-gray-500 text-lg leading-relaxed">
                      "စိတ်ရှည်သည်းခံနိုင်ခြင်းသည် တရုတ်စာလေ့လာရာတွင် အောင်မြင်မှု၏သော့ချက်ဖြစ်သည်။"
                   </div>
                </div>
             </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
