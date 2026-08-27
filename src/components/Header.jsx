// Main Application Header Component

export function Header({
  activeGrade,
  setActiveGrade,
  activeTab,
  setActiveTab,
  isMuted,
  onToggleMute,
  isFullscreen,
  onToggleFullscreen,
  onOpenSettings
}) {
  const gradeThemes = {
    2: {
      name: '2학년',
      badge: '초록새싹반',
      activeBg: 'bg-emerald-600 text-white shadow-emerald-200 shadow-lg',
      tabActive: 'bg-emerald-500 text-white',
      border: 'border-emerald-200'
    },
    4: {
      name: '4학년',
      badge: '파랑탐험반',
      activeBg: 'bg-sky-600 text-white shadow-sky-200 shadow-lg',
      tabActive: 'bg-sky-500 text-white',
      border: 'border-sky-200'
    },
    6: {
      name: '6학년',
      badge: '보라드림반',
      activeBg: 'bg-purple-600 text-white shadow-purple-200 shadow-lg',
      tabActive: 'bg-purple-500 text-white',
      border: 'border-purple-200'
    }
  };

  const currentTheme = gradeThemes[activeGrade];

  const navItems = [
    { id: 'drops', label: '수 방울 타이머', icon: '🎈' },
    { id: 'rewards', label: '칭찬 수집 팟', icon: '🏆' },
    { id: 'curriculum', label: '단원 개념 & 영상', icon: '📚' },
    { id: 'quiz', label: '무한 랜덤 퀴즈', icon: '🎲' },
    { id: 'toolbox', label: '수업 도구함', icon: '🛠️' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* 로고 & 타이틀 */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center text-white text-2xl shadow-md transform hover:rotate-6 transition-transform">
              📐
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-black text-slate-800 font-jua tracking-wide">
                  강동초 방과후수학교실
                </h1>
                <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                  {currentTheme.badge}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                수 감각 연산 타이머 · 칭찬 포켓 · 개념 영상 · 무한 퀴즈
              </p>
            </div>
          </div>

          {/* 학년 선택 탭 */}
          <div className="flex items-center bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
            {[2, 4, 6].map((g) => (
              <button
                key={g}
                onClick={() => {
                  setActiveGrade(g);
                  if (window.soundManager) window.soundManager.playClick();
                }}
                className={`px-4 py-2 rounded-xl text-sm font-black font-jua transition-all duration-200 flex items-center space-x-1.5 ${
                  activeGrade === g
                    ? gradeThemes[g].activeBg
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <span>{g === 2 ? '🌱' : g === 4 ? '🌊' : '🚀'}</span>
                <span>{g}학년</span>
              </button>
            ))}
          </div>

          {/* 우측 컨트롤 도구들 */}
          <div className="flex items-center space-x-2">
            {/* 소리 On/Off 버튼 */}
            <button
              onClick={onToggleMute}
              title={isMuted ? '음소거 해제' : '음소거'}
              className={`p-2.5 rounded-xl border text-base font-bold transition-all ${
                isMuted
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-600'
              }`}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>

            {/* 전체화면 버튼 */}
            <button
              onClick={onToggleFullscreen}
              title={isFullscreen ? '전체화면 종료' : '전자칠판 전체화면'}
              className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-base font-bold transition-all"
            >
              {isFullscreen ? '🗗' : '⛶'}
            </button>

            {/* 데이터 관리 / 설정 버튼 */}
            <button
              onClick={onOpenSettings}
              title="데이터 관리 및 설정"
              className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-base font-bold transition-all"
            >
              ⚙️
            </button>
          </div>

        </div>

        {/* 하위 네비게이션 탭 */}
        <div className="flex space-x-2 overflow-x-auto py-2.5 border-t border-slate-100 no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (window.soundManager) window.soundManager.playClick();
              }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === item.id
                  ? currentTheme.tabActive + ' shadow-md transform -translate-y-0.5'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

      </div>
    </header>
  );
}
