import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.jsx';
import { NumberDropsTimer } from './components/NumberDropsTimer/NumberDropsTimer.jsx';
import { RewardJarView } from './components/RewardJar/RewardJarView.jsx';
import { CurriculumView } from './components/Curriculum/CurriculumView.jsx';
import { QuizView } from './components/Quiz/QuizView.jsx';
import { ToolboxView } from './components/Toolbox/ToolboxView.jsx';
import { DEFAULT_STUDENTS } from './data/defaultStudents.js';

export function App() {
  // 학년 상태 (2, 4, 6학년)
  const [activeGrade, setActiveGrade] = useState(() => {
    const saved = localStorage.getItem('gd_active_grade');
    return saved ? parseInt(saved, 10) : 2;
  });

  // 서브 메뉴 탭 상태: 'drops', 'rewards', 'curriculum', 'quiz', 'toolbox'
  const [activeTab, setActiveTab] = useState('drops');

  // 학생 데이터 상태 (학년별)
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('gd_students_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved students', e);
      }
    }
    return DEFAULT_STUDENTS;
  });

  // 사운드 음소거 상태
  const [isMuted, setIsMuted] = useState(false);

  // 전체화면 상태
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 데이터 관리 설정 모달 상태
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 학생 데이터 변경 시 localStorage 저장
  useEffect(() => {
    localStorage.setItem('gd_students_data', JSON.stringify(students));
  }, [students]);

  // 학년 변경 시 localStorage 저장
  useEffect(() => {
    localStorage.setItem('gd_active_grade', String(activeGrade));
  }, [activeGrade]);

  // 사운드 토글
  const handleToggleMute = () => {
    if (window.soundManager) {
      const muted = window.soundManager.toggleMute();
      setIsMuted(muted);
    }
  };

  // 전체화면 토글
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => console.log(err));
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch(err => console.log(err));
    }
  };

  // 데이터 초기화
  const handleResetAllData = () => {
    if (!confirm('모든 학생 데이터와 칭찬 점수를 초기 기본값으로 리셋하시겠습니까?')) return;
    setStudents(DEFAULT_STUDENTS);
    localStorage.removeItem('gd_students_data');
    localStorage.removeItem('gd_custom_videos');
    setIsSettingsOpen(false);
    if (window.soundManager) window.soundManager.playFanfare();
  };

  // 배경 테마 클래스
  const themeClass = `theme-grade-${activeGrade}`;

  return (
    <div className={`min-h-screen ${themeClass} transition-colors duration-500 flex flex-col text-slate-800`}>
      
      {/* 고정 상단 헤더 */}
      <Header
        activeGrade={activeGrade}
        setActiveGrade={setActiveGrade}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* 메인 뷰포트 영역 */}
      <main className="flex-1 pb-12">
        {activeTab === 'drops' && (
          <NumberDropsTimer
            activeGrade={activeGrade}
          />
        )}

        {activeTab === 'rewards' && (
          <RewardJarView
            activeGrade={activeGrade}
            students={students}
            setStudents={setStudents}
          />
        )}

        {activeTab === 'curriculum' && (
          <CurriculumView
            activeGrade={activeGrade}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            activeGrade={activeGrade}
            students={students}
            setStudents={setStudents}
          />
        )}

        {activeTab === 'toolbox' && (
          <ToolboxView
            activeGrade={activeGrade}
            students={students}
          />
        )}
      </main>

      {/* 푸터 */}
      <footer className="py-4 border-t border-slate-200/60 text-center text-xs text-slate-400 font-medium">
        강동초등학교 방과후수학교실 · 인터랙티브 수 감각 & 칭찬 스마트 대시보드
      </footer>

      {/* 데이터 관리 / 설정 모달 */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-bounce-pop">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-xl font-black text-slate-800 font-jua flex items-center space-x-2">
                <span>⚙️</span>
                <span>수학교실 데이터 관리 & 설정</span>
              </h3>
              <button onClick={() => setIsSettingsOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600">
                <span className="font-black text-slate-800 block mb-1">💾 데이터 자동 저장 안내</span>
                학생 명단, 칭찬 수집 점수, 커스텀 동영상 링크는 브라우저(`localStorage`)에 실시간으로 안전하게 자동 저장됩니다.
              </div>

              <div className="pt-2">
                <button
                  onClick={handleResetAllData}
                  className="w-full py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-black font-jua text-sm transition-all flex items-center justify-center space-x-2"
                >
                  <span>⚠️</span>
                  <span>모든 학생 및 칭찬 데이터 초기화</span>
                </button>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setIsSettingsOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-sm"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
