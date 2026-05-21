import { useState, useEffect, useMemo, useRef } from 'react';

export function useMathQuiz() {
  const [difficulty, setDifficulty] = useState('Easy');
  const [expressionString, setExpressionString] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [lastHookTriggered, setLastHookTriggered] = useState('useState (Initialized Stable Math Engine)');

  const inputRef = useRef(null);

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('math_history');
    return saved ? JSON.parse(saved) : [];
  });

  const generateExpression = (currentDiff = difficulty) => {
    const opsEasy = ['+', '-'];
    const opsHard = ['+', '-', '*', '/'];

    let countOfNumbers = 2;
    if (currentDiff === 'Medium') countOfNumbers = 3;
    if (currentDiff === 'Hard') countOfNumbers = Math.floor(Math.random() * 4) + 3; // 3 - 6 numere

    let tokens = [];

    tokens.push(Math.floor(Math.random() * 20) + 2);

    for (let i = 1; i < countOfNumbers; i++) {
      const availableOps = currentDiff === 'Easy' ? opsEasy : opsHard;
      const op = availableOps[Math.floor(Math.random() * availableOps.length)];

      let nextNum = Math.floor(Math.random() * 10) + 2;

      if (op === '/') {
        nextNum = Math.floor(Math.random() * 4) + 2;
        const currentLastNum = tokens[tokens.length - 1];

        tokens[tokens.length - 1] = currentLastNum * nextNum;
      } else if (op === '*') {
        nextNum = Math.floor(Math.random() * 8) + 2;
      } else {
        nextNum = Math.floor(Math.random() * 30) + 1;
      }

      tokens.push(op);
      tokens.push(nextNum);
    }

    const finalExpression = tokens.join(' ');
    setExpressionString(finalExpression);
    setLastHookTriggered(`useState (Generated ${currentDiff} quiz: ${countOfNumbers} numbers)`);
  };

  const handleDifficultyChange = (newDiff) => {
    setDifficulty(newDiff);
    generateExpression(newDiff);
    inputRef.current?.focus();
  };

  useEffect(() => {
    generateExpression();
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    localStorage.setItem('math_history', JSON.stringify(history));
    setLastHookTriggered(`useEffect (Logged items to LocalStorage: ${history.length})`);
  }, [history]);

  const correctAnswer = useMemo(() => {
    if (!expressionString) return 0;
    try {
      const result = new Function(`return Number(${expressionString})`)();
      return Math.round(result);
    } catch (e) {
      console.error("Evaluation error", e);
      return 0;
    }
  }, [expressionString]);

  const submitAnswer = (e) => {
    e.preventDefault();
    if (userAnswer === '') return;

    const isCorrect = parseInt(userAnswer, 10) === correctAnswer;

    if (isCorrect) setScore(prev => prev + 1);

    const newLog = {
      id: Date.now(),
      expression: expressionString + " = ?",
      yourAnswer: parseInt(userAnswer, 10),
      correctAnswer,
      isCorrect
    };

    setHistory([newLog, ...history]);
    setUserAnswer('');
    generateExpression();
    inputRef.current?.focus();
  };

  const clearStats = () => {
    setHistory([]);
    setScore(0);
    setLastHookTriggered('useState (Cleared performance statistics)');
  };

  return {
    difficulty,
    question: expressionString,
    userAnswer,
    setUserAnswer,
    score,
    history,
    lastHookTriggered,
    inputRef,
    handleDifficultyChange,
    submitAnswer,
    clearStats
  };
}