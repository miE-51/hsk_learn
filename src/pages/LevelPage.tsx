import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Book, Layers, SwatchBook, CheckCircle2, ChevronRight, Volume2, Search, SlidersHorizontal, ChevronLeft } from 'lucide-react';
import { HSKLevel, Word } from '../types/hsk';
import { LEVEL_INFO, getWordsByLevel } from '../data/hskData';
import { WordCard } from '../components/hsk/WordCard';
import { Flashcard } from '../components/hsk/Flashcard';
import { useProgress } from '../hooks/useProgress';
import { playText } from '../lib/audio';

interface LevelPageProps {
  level: HSKLevel;
  onBack: () => void;
}

type Tab = 'words' | 'flashcards' | 'quiz';

const WORDS_PER_PAGE = 50;

export const LevelPage = ({ level, onBack }: LevelPageProps) => {
  const [activeTab, setActiveTab] = useState<Tab>('words');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [filterLearned, setFilterLearned] = useState<'all' | 'learned' | 'unlearned'>('all');

  const info = LEVEL_INFO[level];
  const allWords = useMemo(() => getWordsByLevel(level), [level]);
  const { progress, markAsLearned, isLearned } = useProgress();

  const filteredWords = useMemo(() => {
    let result = allWords.filter(word => {
      // Safety check for word properties
      const hanzi = word.hanzi || '';
      const pinyin = word.pinyin || '';
      const english = word.english || '';
      const burmese = word.burmese || '';
      
      const query = searchQuery.toLowerCase();
      const matchSearch = 
        hanzi.toLowerCase().includes(query) ||
        pinyin.toLowerCase().includes(query) ||
        english.toLowerCase().includes(query) ||
        burmese.includes(searchQuery);
      
      const learned = isLearned(word.id);
      const matchFilter = 
        filterLearned === 'all' || 
        (filterLearned === 'learned' && learned) || 
        (filterLearned === 'unlearned' && !learned);

      return matchSearch && matchFilter;
    });
    return result;
  }, [allWords, searchQuery, filterLearned, isLearned]);

  const totalPages = Math.ceil(filteredWords.length / WORDS_PER_PAGE);
  const paginatedWords = useMemo(() => {
    const start = (currentPage - 1) * WORDS_PER_PAGE;
    return filteredWords.slice(start, start + WORDS_PER_PAGE);
  }, [filteredWords, currentPage]);

  // Reset page when search or filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterLearned]);

  return (
    <div className="min-h-screen bg-slate-50/50 pb-40">
      {/* Header Banner */}
      <div className={`pt-16 pb-32 px-6 bg-gradient-to-br ${info.color} text-white relative overflow-hidden`}>
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col min-h-[300px]">
           <button 
            onClick={onBack}
            className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all active:scale-90 mb-auto shadow-lg backdrop-blur-md border border-white/20"
           >
            <ArrowLeft className="w-6 h-6" />
           </button>
           
           <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mt-12">
             <div className="max-w-2xl">
               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="inline-flex px-4 py-1.5 bg-white/20 rounded-full backdrop-blur-md mb-6"
               >
                 <p className="text-xs font-black uppercase tracking-[0.3em]">Mastery Program</p>
               </motion.div>
               <motion.h1 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="text-7xl md:text-9xl font-black font-sans tracking-tighter mb-4 leading-none"
               >
                 HSK {level}
               </motion.h1>
               <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.1 }}
                 className="text-xl md:text-2xl opacity-90 font-medium leading-relaxed"
               >
                 {info.description}
               </motion.p>
             </div>
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.2 }}
               className="bg-white/10 backdrop-blur-3xl p-8 rounded-[3.5rem] border border-white/20 flex gap-12 shadow-2xl"
             >
                <Stat label="Words" value={allWords.length} />
                <Stat label="Total Progress" value={`${progress.levelProgress[level]}%`} />
             </motion.div>
           </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-full bg-white/5 skew-x-[-30deg] translate-x-1/2 blur-2xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black/10 rounded-full blur-[100px]" />
      </div>

      {/* Tabs */}
      <div className="max-w-4xl mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white/80 backdrop-blur-xl p-3 rounded-[3rem] shadow-2xl shadow-slate-200/50 flex gap-2 border border-white">
           <TabButton 
             active={activeTab === 'words'} 
             onClick={() => setActiveTab('words')} 
             icon={<Book className="w-5 h-5 shadow-sm" />} 
             label="Glossary" 
           />
           <TabButton 
             active={activeTab === 'flashcards'} 
             onClick={() => setActiveTab('flashcards')} 
             icon={<Layers className="w-5 h-5 shadow-sm" />} 
             label="Flashcards" 
           />
           <TabButton 
             active={activeTab === 'quiz'} 
             onClick={() => setActiveTab('quiz')} 
             icon={<SwatchBook className="w-5 h-5 shadow-sm" />} 
             label="Daily Trial" 
           />
        </div>
      </div>

      {/* Search & Filter Bar */}
      {activeTab === 'words' && (
        <div className="max-w-5xl mx-auto px-6 mt-12 mb-8">
           <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1 group">
                 <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                 <input 
                   type="text"
                   placeholder="Search hanzi, pinyin, english or burmese..."
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   className="w-full pl-14 pr-6 py-4 bg-white rounded-[2rem] border border-gray-100 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
                 />
              </div>
              <div className="flex gap-2 p-1.5 bg-gray-100 rounded-[2rem] border border-gray-200">
                 {(['all', 'unlearned', 'learned'] as const).map((f) => (
                   <button
                     key={f}
                     onClick={() => setFilterLearned(f)}
                     className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                       filterLearned === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                     }`}
                   >
                     {f}
                   </button>
                 ))}
              </div>
           </div>
        </div>
      )}

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-4">
        <AnimatePresence mode="wait">
          {activeTab === 'words' && (
            <motion.div 
               key="words"
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
            >
              <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {paginatedWords.map(word => (
                  <WordCard 
                    key={word.id} 
                    word={word} 
                    isLearned={isLearned(word.id)}
                    onToggleLearned={() => markAsLearned(word.id, level, info.wordCount)}
                  />
                ))}
              </div>

              <div className="hidden lg:block overflow-hidden bg-white rounded-[3rem] border border-slate-100 shadow-sm mb-12">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="p-8 text-xs font-black uppercase tracking-widest text-slate-400">Hanzi</th>
                      <th className="p-8 text-xs font-black uppercase tracking-widest text-slate-400">Pinyin</th>
                      <th className="p-8 text-xs font-black uppercase tracking-widest text-slate-400">English</th>
                      <th className="p-8 text-xs font-black uppercase tracking-widest text-indigo-400 font-burmese text-center">Burmese</th>
                      <th className="p-8 text-xs font-black uppercase tracking-widest text-slate-400 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {paginatedWords.map(word => (
                      <tr key={word.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="p-8">
                          <div className="flex items-center gap-4">
                            <span className="text-4xl font-black text-slate-900 leading-none">{word.hanzi}</span>
                            <button 
                              onClick={() => playText(word.hanzi)}
                              className="p-3 bg-indigo-50 text-indigo-600 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-indigo-100 active:scale-95 shadow-sm"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                        <td className="p-8">
                          <span className="text-base font-bold text-indigo-500 font-mono tracking-widest uppercase">{word.pinyin}</span>
                        </td>
                        <td className="p-8">
                          <span className="text-slate-600 font-bold tracking-tight">{word.english}</span>
                        </td>
                        <td className="p-8 text-center">
                          <span className="text-xl font-black text-slate-900 font-burmese">{word.burmese}</span>
                        </td>
                        <td className="p-8 text-center">
                          <button 
                            onClick={() => markAsLearned(word.id, level, info.wordCount)}
                            className={`p-4 rounded-[1.25rem] transition-all duration-300 ${
                              isLearned(word.id)
                                ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-200'
                                : 'bg-slate-50 text-slate-300 hover:text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            <CheckCircle2 className="w-6 h-6" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredWords.length === 0 ? (
                <div className="py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-gray-200">
                   <p className="text-gray-400 font-medium">No words found matching your criteria.</p>
                </div>
              ) : totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mt-12">
                   <PaginationButton 
                     disabled={currentPage === 1} 
                     onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                     icon={<ChevronLeft className="w-5 h-5" />}
                   />
                   <div className="flex gap-2">
                     {[...Array(Math.min(5, totalPages))].map((_, i) => {
                       let pageNum = i + 1;
                       if (totalPages > 5 && currentPage > 3) {
                         pageNum = Math.min(currentPage - 2 + i, totalPages - 4 + i);
                       }
                       return (
                         <button
                           key={pageNum}
                           onClick={() => setCurrentPage(pageNum)}
                           className={`w-12 h-12 rounded-2xl font-bold transition-all ${
                             currentPage === pageNum ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-400 hover:bg-gray-50'
                           }`}
                         >
                           {pageNum}
                         </button>
                       );
                     })}
                   </div>
                   <PaginationButton 
                     disabled={currentPage === totalPages} 
                     onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                     icon={<ChevronRight className="w-5 h-5" />}
                   />
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'flashcards' && (
             <motion.div 
               key="flashcards"
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               className="py-12"
             >
                <FlashcardSection words={allWords} />
             </motion.div>
          )}

          {activeTab === 'quiz' && (
             <motion.div 
               key="quiz"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
             >
                <QuizSection words={allWords} />
             </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

const PaginationButton = ({ disabled, onClick, icon }: { disabled: boolean; onClick: () => void; icon: React.ReactNode }) => (
  <button 
    disabled={disabled}
    onClick={onClick}
    className={`w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 transition-all ${
      disabled ? 'opacity-30 cursor-not-allowed' : 'hover:bg-slate-900 hover:text-white hover:scale-110 active:scale-95'
    }`}
  >
    {icon}
  </button>
);

const Stat = ({ label, value }: { label: string; value: string | number }) => (
  <div>
    <p className="text-xs uppercase font-bold opacity-60 mb-1">{label}</p>
    <p className="text-2xl font-black">{value}</p>
  </div>
);

const TabButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
  <button 
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 py-5 rounded-[2rem] font-bold transition-all duration-300 ${
      active ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'
    }`}
  >
    {icon}
    <span className="hidden sm:inline tracking-tight">{label}</span>
  </button>
);

const FlashcardSection = ({ words }: { words: Word[] }) => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex(i => (i + 1) % words.length);
  const prev = () => setIndex(i => (i - 1 + words.length) % words.length);

  if (words.length === 0) return <p className="text-center text-gray-400">No words available for practice yet.</p>;

  return (
    <div className="flex flex-col items-center">
      <Flashcard 
        word={words[index]} 
        onSwipeLeft={next}
        onSwipeRight={prev}
      />
      
      <div className="mt-12 flex items-center gap-8">
        <button 
          onClick={prev}
          className="p-4 bg-white rounded-2xl shadow-sm hover:shadow-md hover:-translate-x-1 transition-all"
        >
          <ArrowLeft className="w-6 h-6 text-gray-400" />
        </button>
        <span className="text-gray-400 font-mono font-bold text-lg">
          {index + 1} <span className="opacity-30">/</span> {words.length}
        </span>
        <button 
          onClick={next}
          className="p-4 bg-white rounded-2xl shadow-sm hover:shadow-md hover:translate-x-1 transition-all"
        >
          <ChevronRight className="w-6 h-6 text-gray-900" />
        </button>
      </div>
      <p className="mt-6 text-xs text-slate-400 font-bold uppercase tracking-widest animate-pulse">Swipe to change card</p>
    </div>
  );
};

const QuizSection = ({ words }: { words: Word[] }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isWrong, setIsWrong] = useState(false);

  // Generate 10 random questions
  const quizWords = useMemo(() => {
    if (words.length < 4) return [];
    return [...words].sort(() => Math.random() - 0.5).slice(0, 10);
  }, [words]);

  const currentWord = quizWords[step];
  
  const options = useMemo(() => {
    if (!currentWord) return [];
    const wrong = words.filter(w => w.id !== currentWord.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const all = [currentWord, ...wrong].sort(() => Math.random() - 0.5);
    return all.map(w => w.burmese);
  }, [currentWord, words]);

  const handleSelect = (opt: string) => {
    if (selectedOption) return;
    setSelectedOption(opt);
    if (opt === currentWord.burmese) {
      setScore(s => s + 1);
    } else {
      setIsWrong(true);
    }

    setTimeout(() => {
      setSelectedOption(null);
      setIsWrong(false);
      if (step < quizWords.length - 1) {
        setStep(s => s + 1);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (words.length < 4) return <p className="text-center py-10">Need at least 4 words in this level for a quiz!</p>;

  if (showResult) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto text-center py-20 bg-white rounded-[3rem] shadow-xl border border-gray-100"
      >
        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
           <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-4xl font-black mb-2">Quiz Finished!</h2>
        <p className="text-gray-400 mb-8 font-medium">You scored {score} out of {quizWords.length}</p>
        <div className="text-6xl font-black text-blue-600 mb-12">{Math.round((score/quizWords.length)*100)}%</div>
        <button 
          onClick={() => {
            setStep(0);
            setScore(0);
            setShowResult(false);
          }}
          className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all"
        >
          Try Again
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-12 flex justify-between items-center">
         <div className="h-2 flex-1 bg-gray-200 rounded-full overflow-hidden mr-6">
            <motion.div 
              animate={{ width: `${(step / quizWords.length) * 100}%` }}
              className="h-full bg-blue-600"
            />
         </div>
         <span className="font-mono font-bold text-gray-400">{step + 1} / {quizWords.length}</span>
      </div>

      <div className="bg-white p-12 rounded-[3rem] shadow-xl text-center border border-gray-100 mb-8 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-4">
           <button onClick={() => playText(currentWord.hanzi)} className="p-3 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors">
             <Volume2 className="w-6 h-6" />
           </button>
         </div>
         <span className="text-sm uppercase font-bold tracking-[0.2em] text-gray-400 mb-4 block">Meaning of</span>
         <h2 className="text-8xl font-black text-gray-900 mb-2">{currentWord.hanzi}</h2>
         <p className="text-2xl font-mono text-blue-600 font-medium">{currentWord.pinyin}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
         {options.map((opt, i) => {
           let bgColor = 'bg-white hover:bg-gray-50';
           let textColor = 'text-gray-900';
           let borderColor = 'border-gray-100';

           if (selectedOption === opt) {
             if (opt === currentWord.burmese) {
               bgColor = 'bg-green-500';
               textColor = 'text-white';
               borderColor = 'border-green-500';
             } else {
               bgColor = 'bg-red-500';
               textColor = 'text-white';
               borderColor = 'border-red-500';
             }
           } else if (selectedOption && opt === currentWord.burmese) {
             bgColor = 'bg-green-100';
             borderColor = 'border-green-200';
           }

           return (
             <motion.button
               key={i}
               whileTap={{ scale: 0.98 }}
               onClick={() => handleSelect(opt)}
               disabled={!!selectedOption}
               className={`p-6 rounded-3xl text-xl font-bold border-2 transition-all text-left flex justify-between items-center ${bgColor} ${textColor} ${borderColor}`}
             >
                {opt}
                {selectedOption === opt && opt === currentWord.burmese && <CheckCircle2 className="w-6 h-6" />}
             </motion.button>
           );
         })}
      </div>
    </div>
  );
};
