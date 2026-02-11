import { useRef } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEvasiveNoButton } from '../hooks/useEvasiveNoButton';

interface ValentinePromptProps {
  onAccept: () => void;
}

export default function ValentinePrompt({ onAccept }: ValentinePromptProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const questionRef = useRef<HTMLDivElement>(null);
  
  const { noButtonStyle, noButtonHandlers } = useEvasiveNoButton({
    containerRef,
    yesButtonRef,
    questionRef,
  });

  return (
    <div 
      ref={containerRef}
      className="relative min-h-[500px] flex flex-col items-center justify-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-pink-100"
    >
      {/* Floating hearts decoration */}
      <div className="absolute top-8 left-8 text-pink-300 animate-pulse">
        <Heart className="w-8 h-8 fill-current" />
      </div>
      <div className="absolute top-12 right-12 text-rose-300 animate-pulse delay-150">
        <Heart className="w-6 h-6 fill-current" />
      </div>
      <div className="absolute bottom-12 left-16 text-pink-200 animate-pulse delay-300">
        <Heart className="w-7 h-7 fill-current" />
      </div>
      
      {/* Main question */}
      <div ref={questionRef} className="text-center mb-12 space-y-4">
        <div className="flex justify-center mb-6">
          <Heart className="w-20 h-20 text-rose-500 fill-current animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4">
          Will you be my Valentine?
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          I have something special to ask you... 💕
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-6 items-center justify-center z-10">
        <Button
          ref={yesButtonRef}
          onClick={onAccept}
          size="lg"
          className="bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xl px-12 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
        >
          Yes! 💖
        </Button>
      </div>

      {/* Evasive No button */}
      <button
        style={noButtonStyle}
        {...noButtonHandlers}
        className="absolute bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold text-xl px-12 py-6 rounded-full shadow-lg transition-all duration-200"
      >
        No
      </button>
    </div>
  );
}
