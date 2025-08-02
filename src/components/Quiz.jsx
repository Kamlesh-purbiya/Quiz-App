import React, { useState, useEffect } from 'react';
import questions from '../data/questions';
import './Quiz.css'; // Keep this if you have custom styles

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);

  useEffect(() => {
    if (showScore) return;

    setTimeLeft(20);

    const timerInterval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    const autoNextTimeout = setTimeout(() => {
      goToNextQuestion();
    }, 20000);

    return () => {
      clearInterval(timerInterval);
      clearTimeout(autoNextTimeout);
    };
  }, [currentQuestion, showScore]);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    goToNextQuestion();
  };

  const goToNextQuestion = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setTimeLeft(20);
  };

  return (
    <div className="container py-5">
      <div className="card shadow p-4">
        {showScore ? (
          <div className="text-center">
            <h2 className="mb-4">Your Score: {score} / {questions.length}</h2>
            <button className="btn btn-primary" onClick={restartQuiz}>Restart Quiz</button>
          </div>
        ) : (
          <div>
            <h4 className="mb-3">Question {currentQuestion + 1} of {questions.length}</h4>
            <p className="lead">{questions[currentQuestion].question}</p>
            <div className="d-grid gap-2 my-4">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className="btn btn-outline-primary"
                  onClick={() => handleAnswer(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="text-end text-muted">⏱️ Time left: {timeLeft} sec</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
