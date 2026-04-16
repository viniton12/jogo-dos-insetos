"use client";
import { useState } from "react";
import HomeScreen from "./components/HomeScreen";
import ExploreScreen from "./components/ExploreScreen";
import QuizScreen from "./components/QuizScreen";
import AnimalDetailScreen from "./components/AnimalDetailScreen";
import GruposScreen from "./components/GruposScreen";
import { Animal } from "./data/gameData";

export type Screen = "home" | "explore" | "quiz" | "animal" | "grupos";

export interface GameState {
  pontos: number;
  badges: string[];
  animaisVistos: string[];
  gruposVisitados: string[];
  quizCompleto: boolean;
  ultimaPontuacaoQuiz: number;
  streak: number;
}

export default function Home() {
  const [tela, setTela] = useState<Screen>("home");
  const [animalSelecionado, setAnimalSelecionado] = useState<Animal | null>(null);
  const [gameState, setGameState] = useState<GameState>({
    pontos: 0,
    badges: [],
    animaisVistos: [],
    gruposVisitados: [],
    quizCompleto: false,
    ultimaPontuacaoQuiz: 0,
    streak: 0,
  });

  const navegarPara = (tela: Screen, animal?: Animal) => {
    setTela(tela);
    if (animal) setAnimalSelecionado(animal);
  };

  const atualizarEstado = (novoEstado: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...novoEstado }));
  };

  return (
    <main className="min-h-screen">
      {tela === "home" && (
        <HomeScreen gameState={gameState} onNavigate={navegarPara} />
      )}
      {tela === "grupos" && (
        <GruposScreen gameState={gameState} onNavigate={navegarPara} onUpdateState={atualizarEstado} />
      )}
      {tela === "explore" && (
        <ExploreScreen gameState={gameState} onNavigate={navegarPara} onUpdateState={atualizarEstado} />
      )}
      {tela === "quiz" && (
        <QuizScreen gameState={gameState} onNavigate={navegarPara} onUpdateState={atualizarEstado} />
      )}
      {tela === "animal" && animalSelecionado && (
        <AnimalDetailScreen animal={animalSelecionado} gameState={gameState} onNavigate={navegarPara} onUpdateState={atualizarEstado} />
      )}
    </main>
  );
}
