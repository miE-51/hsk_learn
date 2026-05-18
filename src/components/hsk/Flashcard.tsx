import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, RefreshCw } from 'lucide-react';
import { Word } from '../../types/hsk';
import { playText } from '../../lib/audio';

interface FlashcardProps {
  word: Word;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export const Flashcard = ({ word, onSwipeLeft, onSwipeRight }: FlashcardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="w-full max-w-sm mx-auto perspective-1000 touch-none">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        onDragEnd={(_, info) => {
          if (info.offset.x < -100 && onSwipeLeft) onSwipeLeft();
          if (info.offset.x > 100 && onSwipeRight) onSwipeRight();
        }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative w-full h-96 transition-all duration-500 preserve-3d cursor-grab active:cursor-grabbing"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front Side */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-[3rem] shadow-2xl flex flex-col items-center justify-center p-12 text-center border-4 border-blue-50">
           <div className="text-8xl font-black text-gray-900 mb-8">{word.hanzi}</div>
           <div className="text-gray-400 font-medium flex items-center gap-2">
             <RefreshCw className="w-4 h-4" />
             Tap to reveal
           </div>
        </div>

        {/* Back Side */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden bg-blue-600 rounded-[3rem] shadow-2xl flex flex-col items-center justify-center p-8 text-center text-white"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div className="mb-8">
            <h3 className="text-4xl font-bold mb-2">{word.hanzi}</h3>
            <p className="text-xl font-mono opacity-80">{word.pinyin}</p>
          </div>

          <div className="space-y-4 mb-8">
            <p className="text-2xl font-bold">{word.burmese}</p>
            <p className="text-lg opacity-70 italic">{word.english}</p>
          </div>

          <div className="flex gap-4">
             <button 
              onClick={(e) => {
                e.stopPropagation();
                playText(word.hanzi);
              }}
              className="p-4 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
            >
              <Volume2 className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
