import React, { useState } from 'react';
import PieChart from './components/PieChart';
import FractionQuiz from './components/FractionQuiz';
import ClassHome from './components/ClassHome';

function App() {
  const [currentApp, setCurrentApp] = useState('classHome');
  const [activeTab, setActiveTab] = useState('learn');
  const [learnNum, setLearnNum] = useState(1);
  const [learnDen, setLearnDen] = useState(4);

  return (
    <>
      <nav style={{ background: 'rgba(255,255,255,0.2)', padding: '15px 30px', display: 'flex', gap: '20px', width: '100%', position: 'absolute', top: 0, left: 0 }}>
        <button 
          onClick={() => setCurrentApp('classHome')} 
          style={{ background: currentApp === 'classHome' ? 'white' : 'transparent', border: 'none', color: currentApp === 'classHome' ? '#a18cd1' : 'white', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', padding: '8px 16px', borderRadius: '20px', transition: 'all 0.3s' }}
        >
          🏫 학급 홈페이지
        </button>
        <button 
          onClick={() => setCurrentApp('fractionApp')}
          style={{ background: currentApp === 'fractionApp' ? 'white' : 'transparent', border: 'none', color: currentApp === 'fractionApp' ? '#a18cd1' : 'white', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', padding: '8px 16px', borderRadius: '20px', transition: 'all 0.3s' }}
        >
          🍕 분수 놀이
        </button>
      </nav>

      <div style={{ marginTop: '80px', width: '100%', display: 'flex', justifyContent: 'center' }}>
        {currentApp === 'classHome' && <ClassHome />}

        {currentApp === 'fractionApp' && (
          <div className="app-container">
            <header className="header">
              <h1>🍰 신나는 분수 놀이 🍕</h1>
              <p>재미있게 그림으로 분수를 배워보아요!</p>
            </header>

            <div className="tab-container">
              <button 
                className={`tab-btn ${activeTab === 'learn' ? 'active' : ''}`}
                onClick={() => setActiveTab('learn')}
              >
                직접 만들어보기
              </button>
              <button 
                className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
                onClick={() => setActiveTab('quiz')}
              >
                분수 퀴즈
              </button>
            </div>

            <main className="main-content">
              {activeTab === 'learn' && (
                <div className="learn-section card">
                  <h2>분수를 입력해 보아요!</h2>
                  <p className="subtitle">분자와 분모에 숫자를 넣어 피자 조각을 만들어보세요.</p>
                  
                  <div className="learn-interactive">
                    <div className="learn-input-area">
                      <div className="fraction-input large">
                        <input 
                          type="number" 
                          value={learnNum} 
                          onChange={(e) => setLearnNum(e.target.value === '' ? '' : parseInt(e.target.value))}
                          min="0"
                        />
                        <div className="fraction-line"></div>
                        <input 
                          type="number" 
                          value={learnDen} 
                          onChange={(e) => setLearnDen(e.target.value === '' ? '' : parseInt(e.target.value))}
                          min="1"
                        />
                      </div>
                    </div>
                    <div className="chart-display-area">
                      <PieChart numerator={learnNum === '' ? 0 : learnNum} denominator={learnDen === '' || learnDen <= 0 ? 1 : learnDen} />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'quiz' && (
                <div className="card">
                  <FractionQuiz />
                </div>
              )}
            </main>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
