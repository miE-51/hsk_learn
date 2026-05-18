import { LEVEL_INFO } from '../data/hskData';
import { LevelCard } from '../components/hsk/LevelCard';
import { useProgress } from '../hooks/useProgress';
import { motion } from 'motion/react';
import { HSKLevel } from '../types/hsk';

interface HomePageProps {
  onSelectLevel: (level: HSKLevel) => void;
}

export const HomePage = ({ onSelectLevel }: HomePageProps) => {
  const { progress } = useProgress();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 pb-32">
      <header className="mb-20 text-center md:text-left">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Educational Platform for Burmese Speakers
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-black font-sans tracking-tight text-slate-900 mb-8 leading-[0.9]"
        >
          HSK Myanmar <br/>
          <span className="text-slate-300">Learning Master</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-slate-500 max-w-2xl leading-relaxed mx-auto md:mx-0"
        >
          Master Chinese with our structured curriculum specifically designed for Burmese speakers. 
          Track your progress through all 5 levels with interactive tools.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {(Object.values(LEVEL_INFO) as any[]).map((info, index) => (
          <motion.div
            key={info.level}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 * index, duration: 0.4 }}
          >
            <LevelCard 
              info={info} 
              progress={progress.levelProgress[info.level as HSKLevel]}
              onClick={() => onSelectLevel(info.level as HSKLevel)}
            />
          </motion.div>
        ))}
      </div>

      <div className="mt-20 md:mt-32 p-8 md:p-20 bg-slate-900 rounded-[2.5rem] md:rounded-[4rem] text-white overflow-hidden relative shadow-2xl shadow-slate-900/20">
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-10 font-sans tracking-tighter leading-tight">
              Why <span className="text-indigo-400">HSK Myanmar</span>?
            </h2>
            <div className="grid gap-10">
              <BenefitItem 
                title="Burmese Translations" 
                description="Precise translations tailored for Burmese context and vocabulary."
              />
              <BenefitItem 
                title="Native Audio" 
                description="High-quality AI-powered pronunciation for every word and sentence."
              />
              <BenefitItem 
                title="Spaced Repetition" 
                description="Intelligent flashcards to help you memorize efficiently."
              />
            </div>
          </div>
          <div className="hidden lg:flex justify-center">
             <div className="relative bg-white/5 backdrop-blur-3xl p-12 rounded-[3.5rem] border border-white/10 max-w-md shadow-2xl">
                <div className="text-8xl font-black text-indigo-500/20 mb-6 font-mono">01</div>
                <h3 className="text-3xl font-bold mb-4 font-sans tracking-tight">Modern Pedagogy</h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">Our structured levels follow official HSK standards with a focus on practical daily communication.</p>
                <div className="flex gap-2">
                   {[1,2,3,4,5].map(i => <div key={i} className="w-8 h-1.5 bg-indigo-500/30 rounded-full" />)}
                </div>
             </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  );
};

const BenefitItem = ({ title, description }: { title: string; description: string }) => (
  <div className="flex gap-6 items-start group">
    <div className="mt-1 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
       <div className="w-2 h-2 rounded-full bg-indigo-400" />
    </div>
    <div>
      <h4 className="font-bold text-xl mb-2 font-sans tracking-tight">{title}</h4>
      <p className="text-slate-400 leading-relaxed text-lg">{description}</p>
    </div>
  </div>
);
