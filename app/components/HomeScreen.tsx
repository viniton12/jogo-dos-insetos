"use client";
import { Screen, GameState } from "../page";

interface Props {
  gameState: GameState;
  onNavigate: (tela: Screen) => void;
}

export default function HomeScreen({ gameState, onNavigate }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1628] via-[#0d2137] to-[#071220] relative overflow-hidden flex flex-col items-center justify-center px-4">
      {/* Animated bg particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {["🦋","🐝","🕷️","🦀","🐌","⭐","🪼","🧽","🐙","🪱","🦂","🐜"].map((emoji, i) => (
          <div
            key={i}
            className="absolute text-2xl opacity-10 animate-float"
            style={{
              left: `${(i * 8.3) % 100}%`,
              top: `${(i * 13) % 100}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${4 + (i % 3)}s`,
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Badge/score display */}
        {gameState.pontos > 0 && (
          <div className="mb-6 inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/40 rounded-full px-4 py-1.5">
            <span className="text-yellow-400 font-bold">⭐ {gameState.pontos} pts</span>
            {gameState.badges.length > 0 && (
              <span className="text-white/60 text-sm">• {gameState.badges.length} badges</span>
            )}
          </div>
        )}

        {/* Logo */}
        <div className="mb-4">
          <div className="text-8xl mb-2 drop-shadow-2xl">🦋</div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight">
            INVERT<span className="text-emerald-400">EBRA</span>DOS
          </h1>
          <p className="text-lg md:text-xl text-white/60 mt-3 font-light tracking-wide">
            O mundo incrível dos animais sem espinha
          </p>
        </div>

        {/* Stats bar */}
        <div className="flex items-center justify-center gap-6 my-8 text-sm text-white/50">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">{gameState.animaisVistos.length}</div>
            <div>animais vistos</div>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">{gameState.gruposVisitados.length}/8</div>
            <div>grupos</div>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">{gameState.badges.length}</div>
            <div>conquistas</div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <button
            onClick={() => onNavigate("grupos")}
            className="w-full py-4 px-6 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-lg rounded-2xl transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center gap-2"
          >
            <span>🔬</span> Explorar Grupos
          </button>
          <button
            onClick={() => onNavigate("explore")}
            className="w-full py-4 px-6 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 font-bold text-lg rounded-2xl transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>🐾</span> Ver Todos os Animais
          </button>
          <button
            onClick={() => onNavigate("quiz")}
            className="w-full py-4 px-6 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 font-bold text-lg rounded-2xl transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2"
          >
            <span>🧠</span> Quiz Interativo
            {gameState.quizCompleto && (
              <span className="ml-1 text-xs bg-yellow-500 text-black rounded-full px-2 py-0.5">
                {gameState.ultimaPontuacaoQuiz}%
              </span>
            )}
          </button>
        </div>

        <p className="mt-8 text-white/30 text-sm">
          Descubra curiosidades incríveis • Responda desafios • Colecione conquistas
        </p>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
