import { Heart, Sparkles } from 'lucide-react';

export default function ValentineSuccess() {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-pink-100 text-center space-y-8">
      {/* Celebration icons */}
      <div className="relative">
        <div className="absolute -top-4 -left-4 text-yellow-400 animate-bounce">
          <Sparkles className="w-8 h-8 fill-current" />
        </div>
        <div className="absolute -top-4 -right-4 text-yellow-400 animate-bounce delay-150">
          <Sparkles className="w-8 h-8 fill-current" />
        </div>
        <Heart className="w-24 h-24 text-rose-500 fill-current animate-pulse" />
      </div>

      {/* Success message */}
      <div className="space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold text-rose-600">
          Good choice
        </h1>
        <p className="text-xl md:text-2xl text-gray-600">
          I knew you'd say yes! 💕
        </p>
      </div>

      {/* Meme image */}
      <div className="w-full max-w-md mt-8">
        <img
          src="/assets/generated/valentine-good-choice-meme.dim_1024x1024.png"
          alt="Good choice meme"
          className="w-full h-auto rounded-2xl shadow-xl border-4 border-pink-200"
        />
      </div>

      {/* Additional hearts decoration */}
      <div className="flex gap-4 mt-6">
        <Heart className="w-6 h-6 text-pink-400 fill-current animate-pulse" />
        <Heart className="w-6 h-6 text-rose-400 fill-current animate-pulse delay-100" />
        <Heart className="w-6 h-6 text-red-400 fill-current animate-pulse delay-200" />
      </div>
    </div>
  );
}
