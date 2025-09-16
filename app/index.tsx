import QuizScreen from '../components/QuizScreen';
import { useState, useEffect, useRef } from 'react';
import ResultScreen from '@/components/ResultScreen';
import questions from '@/questions.json';
import { Audio } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';
import StartScreen from '@/components/HomeScreen';

// Importe seus arquivos de áudio
const soundCorrect = require('@/assets/audio/correct.wav');
const soundIncorrect = require('@/assets/audio/incorrect.wav');

const HIGH_SCORE_KEY = '@quiz_high_score';
const TOTAL_TIMER = 15;

// --- MUDANÇA AQUI: Adiciona a função para embaralhar o array ---
const shuffleArray = (array: any[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function HomePage() {
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isOptionsDisabled, setIsOptionsDisabled] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [timer, setTimer] = useState(TOTAL_TIMER);
  const [highScore, setHighScore] = useState(0);

  
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof questions>([]);

  
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  
  const timerIntervalRef = useRef<number | null>(null);

  // Função para carregar a maior pontuação do AsyncStorage
  const loadHighScore = async () => {
    try {
      const storedHighScore = await AsyncStorage.getItem(HIGH_SCORE_KEY);
      if (storedHighScore !== null) {
        setHighScore(parseInt(storedHighScore, 10));
      }
    } catch (error) {
      console.log('Erro ao carregar a maior pontuação:', error);
    }
  };

  // Função para salvar a maior pontuação no AsyncStorage
  const saveHighScore = async (newHighScore: number) => {
    try {
      await AsyncStorage.setItem(HIGH_SCORE_KEY, newHighScore.toString());
      setHighScore(newHighScore);
    } catch (error) {
      console.log('Erro ao salvar a maior pontuação:', error);
    }
  };

  useEffect(() => {
    loadHighScore();
  }, []);

  const playSound = async (soundFile: any) => {
    try {
      const { sound } = await Audio.Sound.createAsync(soundFile);
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync(); // Descarrega o som após tocar
        }
      });
    } catch (error) {
      console.log('Erro ao tocar o som:', error);
    }
  };

  const handleOptionPress = (option: string) => {
    if (isOptionsDisabled) return;

    if (timerIntervalRef.current !== null) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    setIsOptionsDisabled(true);
    setSelectedOption(option);

    if (option === currentQuestion.correctAnswer) {
      setScore(prevScore => prevScore + 1);
      playSound(soundCorrect);
    } else {
      playSound(soundIncorrect);
    }
  };

  const handleTimeout = () => {
    if (!isOptionsDisabled) {
      console.log("Tempo esgotado!");
      setIsOptionsDisabled(true);
      setSelectedOption('timeout');
    }
  };

  const handleNextQuestion = () => {
    if (selectedOption === 'timeout' || selectedOption !== null) {
      // --- MUDANÇA AQUI: Usa o tamanho do array embaralhado ---
      if (currentQuestionIndex < shuffledQuestions.length - 1) {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
        setSelectedOption(null);
        setIsOptionsDisabled(false);
        setTimer(TOTAL_TIMER);
      } else {
        setIsQuizFinished(true);
        if (score > highScore) {
          saveHighScore(score);
        }
      }
    }
  };

  // Efeito para o timer (seu código original mantido)
  useEffect(() => {
    if (isQuizStarted && !isQuizFinished && !isOptionsDisabled) {
      timerIntervalRef.current = setInterval(() => {
        setTimer(prevTimer => {
          if (prevTimer <= 1) {
            if (typeof timerIntervalRef.current === 'number') {
              clearInterval(timerIntervalRef.current);
              timerIntervalRef.current = null;
            }
            handleTimeout();
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);
    } else if (timerIntervalRef.current !== null) {
      if (typeof timerIntervalRef.current === 'number') {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }

    return () => {
      if (timerIntervalRef.current !== null) {
        if (typeof timerIntervalRef.current === 'number') {
          clearInterval(timerIntervalRef.current);
          timerIntervalRef.current = null;
        }
      }
    };
  }, [timer, isOptionsDisabled, isQuizStarted, isQuizFinished, currentQuestionIndex]);

  // Resetar o timer (seu código original mantido)
  useEffect(() => {
    if (isQuizStarted && !isQuizFinished && !isOptionsDisabled && timer !== TOTAL_TIMER) {
      setTimer(TOTAL_TIMER);
    }
  }, [currentQuestionIndex]);

  const handleStartQuiz = () => {
    // --- MUDANÇA AQUI: Embaralha as perguntas ao iniciar o quiz ---
    setShuffledQuestions(shuffleArray(questions));
    
    setIsQuizStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsOptionsDisabled(false);
    setTimer(TOTAL_TIMER);
    setIsQuizFinished(false);
  };

  const handlePlayAgain = () => {
    handleStartQuiz();
    console.log("Reiniciando o jogo...");
  };

  const handleGoHome = () => {
    setIsQuizStarted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsOptionsDisabled(false);
    setTimer(TOTAL_TIMER);
    setIsQuizFinished(false);
    console.log("Voltando para a página inicial...");
  };

  if (!isQuizStarted && !isQuizFinished) {
    return <StartScreen onStartQuiz={handleStartQuiz} />;
  }

  if (isQuizFinished) {
    return (
      <ResultScreen
        score={score}
        // --- MUDANÇA AQUI: Usa o tamanho do array embaralhado ---
        totalQuestions={shuffledQuestions.length}
        onPlayAgain={handlePlayAgain}
        highScore={highScore}
        onGoHome={handleGoHome}
      />
    );
  }
  
  // --- MUDANÇA AQUI: Adiciona uma verificação para evitar erro na primeira renderização ---
  if (!currentQuestion) {
    return null; // ou <ActivityIndicator /> se preferir
  }

  return (
    <QuizScreen
      currentQuestion={currentQuestion}
      selectedOption={selectedOption}
      isOptionsDisabled={isOptionsDisabled}
      onOptionPress={handleOptionPress}
      onNextQuestion={handleNextQuestion}
      timer={timer}
      score={score}
      highScore={highScore}
    />
  );
}