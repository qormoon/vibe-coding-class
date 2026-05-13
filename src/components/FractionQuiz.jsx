import React, { useState, useEffect } from 'react';
import PieChart from './PieChart';

const FractionQuiz = () => {
  const [targetNum, setTargetNum] = useState(1);
  const [targetDen, setTargetDen] = useState(2);
  const [inputNum, setInputNum] = useState('');
  const [inputDen, setInputDen] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);

  const generateNewQuiz = () => {
    const newDen = Math.floor(Math.random() * 9) + 2;
    const newNum = Math.floor(Math.random() * (newDen - 1)) + 1;
    setTargetDen(newDen);
    setTargetNum(newNum);
    setInputNum('');
    setInputDen('');
    setIsCorrect(null);
  };

  useEffect(() => {
    generateNewQuiz();
  }, []);

  const checkAnswer = () => {
    if (parseInt(inputNum, 10) === targetNum && parseInt(inputDen, 10) === targetDen) {
      setIsCorrect(true);
    } else {
      setIsCorrect(false);
    }
  };

  return (
    <div className="quiz-container">
      <h3>이 피자의 양은 분수로 얼마일까요?</h3>
      <div className="quiz-chart-wrapper">
        <PieChart numerator={targetNum} denominator={targetDen} />
      </div>
      
      <div className="quiz-input-area">
        <div className="fraction-input">
          <input 
            type="number" 
            value={inputNum} 
            onChange={(e) => setInputNum(e.target.value)}
            placeholder="분자"
            min="1"
          />
          <div className="fraction-line"></div>
          <input 
            type="number" 
            value={inputDen} 
            onChange={(e) => setInputDen(e.target.value)}
            placeholder="분모"
            min="1"
          />
        </div>
        <button className="check-btn" onClick={checkAnswer}>정답 확인</button>
      </div>

      {isCorrect === true && (
        <div className="feedback correct">
          <p>🎉 정답이에요! 참 잘했어요! 🎉</p>
          <button className="next-btn" onClick={generateNewQuiz}>다음 문제</button>
        </div>
      )}
      {isCorrect === false && (
        <div className="feedback incorrect">
          <p>아쉽지만 틀렸어요. 조각 수를 다시 세어보세요! 🤔</p>
        </div>
      )}
    </div>
  );
};

export default FractionQuiz;
