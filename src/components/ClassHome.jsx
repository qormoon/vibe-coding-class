import React from 'react';
import './ClassHome.css';

const ClassHome = () => {
  return (
    <div className="class-home-wrapper">
      {/* Header Area */}
      <header className="class-header">
        <div className="logo-area">
          <span className="logo-icon">🏫</span>
          <div className="logo-text">✨ 5학년 2반 ✨</div>
        </div>
        
        <div className="search-bar-container">
          <input type="text" className="search-input" placeholder="우리 반의 소식을 검색해보세요!" />
          <button className="search-btn">🔍</button>
        </div>
        
        <div className="nav-icons">
          <div className="nav-item"><div className="icon">📝</div><span>알림장</span></div>
          <div className="nav-item"><div className="icon">📅</div><span>시간표</span></div>
          <div className="nav-item"><div className="icon">🖼️</div><span>사진첩</span></div>
          <div className="nav-item"><div className="icon">🍎</div><span>급식</span></div>
          <div className="nav-item"><div className="icon">💬</div><span>게시판</span></div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="class-main">
        <div className="main-left">
          {/* Banner */}
          <div className="banner">
            <div className="banner-content">
              <h2>🎉 환영합니다! 우주 최강 5학년 2반입니다! 🚀</h2>
              <p>서로 존중하고 배려하며 함께 성장하는 우리 반 홈페이지에 오신 것을 환영합니다.</p>
            </div>
          </div>

          {/* Schedule */}
          <div className="schedule-section card-box">
            <h3>📅 이번 주 학습 안내</h3>
            <div className="schedule-grid">
              <div className="day"><h4>월</h4><p>국어<br/>수학<br/>영어<br/>체육<br/>미술</p></div>
              <div className="day"><h4>화</h4><p>수학<br/>과학<br/>음악<br/>국어<br/>도덕</p></div>
              <div className="day"><h4>수</h4><p>영어<br/>수학<br/>사회<br/>실과</p></div>
              <div className="day"><h4>목</h4><p>국어<br/>사회<br/>체육<br/>과학<br/>미술</p></div>
              <div className="day"><h4>금</h4><p>수학<br/>국어<br/>영어<br/>음악<br/>창의적<br/>체험활동</p></div>
            </div>
          </div>

          {/* Notices */}
          <div className="notice-section card-box">
            <h3>📢 반짝 알림장</h3>
            <ul className="notice-list">
              <li>
                <span className="notice-content">
                  <span className="badge new">NEW</span> <strong>[필독]</strong> 5월 현장체험학습 안내장 배부 (내일까지 회신 부탁드립니다)
                </span>
                <span className="date">05.13</span>
              </li>
              <li>
                <span className="notice-content">
                  <span className="badge">안내</span> 다음 주 수요일은 단원평가(수학 3단원)가 있습니다.
                </span>
                <span className="date">05.11</span>
              </li>
              <li>
                <span className="notice-content">
                  <span className="badge">알림</span> 체육복은 매주 월, 목요일에 입고 옵니다.
                </span>
                <span className="date">05.08</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="main-right">
          {/* Teacher's Message */}
          <div className="teacher-card card-box">
            <div className="teacher-profile">
              <div className="teacher-avatar">👨‍🏫</div>
              <div className="teacher-info">
                <h4>담임 선생님</h4>
                <p>김선생님</p>
              </div>
            </div>
            <div className="teacher-message">
              "얘들아, 이번 주도 씩씩하게 잘 해내고 있어서 정말 자랑스러워! 모르는 것이 있다면 언제든 선생님에게 물어보렴. 사랑한다 우리 반! ❤️"
            </div>
            <button className="teacher-btn">선생님께 편지 쓰기 ✉️</button>
          </div>
          
          {/* Quick Links */}
          <div className="quick-links card-box">
            <h3>🔗 자주 가는 곳</h3>
            <div className="link-grid">
              <button className="link-btn digital">디지털 교과서</button>
              <button className="link-btn e-learn">e학습터</button>
              <button className="link-btn reading">독서기록장</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClassHome;
