import React, { useState, useEffect, useRef } from 'react';

export function ToolboxView({ activeGrade, students }) {
  const [activeTool, setActiveTool] = useState('picker'); // 'picker', 'group', 'timer', 'board'
  const gradeStudents = students[activeGrade] || [];

  // 1. 발표자 뽑기 상태
  const [isPicking, setIsPicking] = useState(false);
  const [pickedStudent, setPickedStudent] = useState(null);
  const [pickerDisplay, setPickerDisplay] = useState('?');

  // 2. 모둠 편성 상태
  const [groupSize, setGroupSize] = useState(2);
  const [groups, setGroups] = useState([]);

  // 3. 미니 타이머 상태
  const [miniTime, setMiniTime] = useState(30);
  const [isMiniRunning, setIsMiniRunning] = useState(false);

  // 4. 판서 보드 캔버스
  const boardCanvasRef = useRef(null);
  const isDrawingBoardRef = useRef(false);
  const [boardColor, setBoardColor] = useState('#FFFFFF');
  const [boardSize, setBoardSize] = useState(4);
  const [isEraser, setIsEraser] = useState(false);

  // 발표자 뽑기 실행
  const handlePickStudent = () => {
    if (gradeStudents.length === 0 || isPicking) return;
    setIsPicking(true);
    setPickedStudent(null);

    let counter = 0;
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * gradeStudents.length);
      setPickerDisplay(gradeStudents[randomIdx].name);
      if (window.soundManager) window.soundManager.playPop();
      counter++;

      if (counter > 25) {
        clearInterval(interval);
        const finalStudent = gradeStudents[Math.floor(Math.random() * gradeStudents.length)];
        setPickedStudent(finalStudent);
        setPickerDisplay(finalStudent.name);
        setIsPicking(false);

        if (window.soundManager) window.soundManager.playFanfare();
        if (window.confetti) window.confetti.fireworks();
      }
    }, 80);
  };

  // 모둠 편성 실행
  const handleMakeGroups = () => {
    if (gradeStudents.length === 0) return;
    const shuffled = [...gradeStudents].sort(() => Math.random() - 0.5);
    const result = [];
    
    for (let i = 0; i < shuffled.length; i += groupSize) {
      result.push(shuffled.slice(i, i + groupSize));
    }

    setGroups(result);
    if (window.soundManager) window.soundManager.playCorrect();
  };

  // 미니 타이머 인터벌
  useEffect(() => {
    let id = null;
    if (isMiniRunning && miniTime > 0) {
      id = setInterval(() => {
        setMiniTime(prev => {
          if (prev <= 1) {
            setIsMiniRunning(false);
            if (window.soundManager) window.soundManager.playAlarm();
            if (window.confetti) window.confetti.fire();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (id) clearInterval(id);
    };
  }, [isMiniRunning, miniTime]);

  // 판서 보드 캔버스 초기화
  useEffect(() => {
    if (activeTool !== 'board') return;
    const canvas = boardCanvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();

    const ctx = canvas.getContext('2d');

    const startDraw = (e) => {
      isDrawingBoardRef.current = true;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      ctx.beginPath();
      ctx.moveTo(clientX - rect.left, clientY - rect.top);
    };

    const draw = (e) => {
      if (!isDrawingBoardRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      ctx.lineTo(clientX - rect.left, clientY - rect.top);
      ctx.strokeStyle = isEraser ? '#1E293B' : boardColor;
      ctx.lineWidth = isEraser ? boardSize * 3 : boardSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    };

    const stopDraw = () => {
      isDrawingBoardRef.current = false;
      ctx.closePath();
    };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);

    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDraw);
  }, [activeTool, boardColor, boardSize, isEraser]);

  const clearBoard = () => {
    const canvas = boardCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      
      {/* 도구 탭 선택 바 */}
      <div className="bg-white rounded-3xl p-4 shadow-lg border border-slate-200/80 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🛠️</span>
            <div>
              <h2 className="text-2xl font-black text-slate-800 font-jua">
                전자칠판 수업 보조 도구함
              </h2>
              <p className="text-xs text-slate-500 font-bold">
                발표자 뽑기, 모둠 편성, 스피드 턴 타이머, 자유 칠판 판서
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl">
            {[
              { id: 'picker', label: '🎯 발표자 뽑기' },
              { id: 'group', label: '👥 모둠 편성기' },
              { id: 'timer', label: '⏱️ 스피드 타이머' },
              { id: 'board', label: '🖍️ 자유 칠판' }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => {
                  setActiveTool(t.id);
                  if (window.soundManager) window.soundManager.playClick();
                }}
                className={`px-4 py-2 rounded-xl text-xs font-black font-jua transition-all ${
                  activeTool === t.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* 1. 발표자 랜덤 뽑기 뷰 */}
      {activeTool === 'picker' && (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 text-center max-w-2xl mx-auto">
          <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase">
            강동초 {activeGrade}학년 전용 럭키 룰렛
          </span>

          <h3 className="text-3xl font-black text-slate-800 font-jua mt-3 mb-6">
            오늘의 수학 발표자는 누구?
          </h3>

          {/* 룰렛 디스플레이 카드 */}
          <div className="w-64 h-64 mx-auto rounded-3xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 p-2 shadow-2xl flex items-center justify-center mb-8 transform hover:scale-105 transition-transform">
            <div className="w-full h-full bg-white rounded-2xl flex flex-col items-center justify-center p-4">
              <span className="text-6xl mb-2 animate-bounce">
                {pickedStudent ? pickedStudent.avatar : '🎲'}
              </span>
              <span className={`text-4xl font-black font-jua ${
                isPicking ? 'text-indigo-600 animate-pulse' : pickedStudent ? 'text-amber-600' : 'text-slate-400'
              }`}>
                {pickerDisplay}
              </span>
            </div>
          </div>

          <button
            disabled={isPicking}
            onClick={handlePickStudent}
            className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black font-jua text-2xl shadow-xl transition-all transform active:scale-95 flex items-center space-x-3 mx-auto"
          >
            <span>🎯</span>
            <span>{isPicking ? '두구두구 추첨 중...' : '발표자 랜덤 뽑기!'}</span>
          </button>
        </div>
      )}

      {/* 2. 모둠 / 짝꿍 편성기 뷰 */}
      {activeTool === 'group' && (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-2xl font-black text-slate-800 font-jua">
                👥 {activeGrade}학년 랜덤 모둠 & 짝꿍 편성
              </h3>
              <p className="text-xs text-slate-500 font-bold">
                전체 학생 {gradeStudents.length}명을 균등하게 모둠으로 나눕니다.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-slate-600">편성 단위:</span>
              {[2, 3, 4, 5].map(size => (
                <button
                  key={size}
                  onClick={() => setGroupSize(size)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    groupSize === size ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {size === 2 ? '2인 짝꿍' : `${size}인 모둠`}
                </button>
              ))}

              <button
                onClick={handleMakeGroups}
                className="px-5 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black font-jua text-sm shadow-md transition-all flex items-center space-x-1.5"
              >
                <span>🎲</span>
                <span>랜덤 편성하기</span>
              </button>
            </div>
          </div>

          {groups.length === 0 ? (
            <div className="text-center py-16 text-slate-400 font-bold">
              [랜덤 편성하기] 버튼을 누르면 모둠이 자동 생성됩니다.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {groups.map((grp, gIdx) => (
                <div
                  key={gIdx}
                  className="bg-slate-50 rounded-2xl p-4 border-2 border-indigo-100 shadow-sm animate-bounce-pop"
                >
                  <div className="flex items-center justify-between mb-3 border-b border-slate-200 pb-1.5">
                    <span className="text-sm font-black text-indigo-700 font-jua">
                      {groupSize === 2 ? `🤝 ${gIdx + 1}번째 짝꿍` : `🌟 ${gIdx + 1}모둠`}
                    </span>
                    <span className="text-xs font-bold text-slate-400">{grp.length}명</span>
                  </div>

                  <div className="space-y-2">
                    {grp.map(stu => (
                      <div key={stu.id} className="flex items-center space-x-2 bg-white p-2 rounded-xl border border-slate-200">
                        <span className="text-lg">{stu.avatar}</span>
                        <span className="text-xs font-black text-slate-800">{stu.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. 미니 스피드 타이머 뷰 */}
      {activeTool === 'timer' && (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 max-w-xl mx-auto text-center">
          <h3 className="text-2xl font-black text-slate-800 font-jua mb-2">
            ⏱️ 수업 턴 & 스피드 타이머
          </h3>
          <p className="text-xs text-slate-500 font-bold mb-6">
            10초 / 30초 / 60초 빠르게 진행하는 교실 집중 스피드 게임용
          </p>

          <div className="text-7xl font-black text-slate-800 font-jua my-8 tracking-wider bg-slate-100 py-8 rounded-3xl border-2 border-slate-200">
            {miniTime} <span className="text-3xl text-slate-400 font-normal">초</span>
          </div>

          <div className="flex justify-center gap-2 mb-6">
            {[10, 30, 60, 90].map(s => (
              <button
                key={s}
                disabled={isMiniRunning}
                onClick={() => setMiniTime(s)}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${
                  miniTime === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {s}초
              </button>
            ))}
          </div>

          <div className="flex justify-center space-x-3">
            {!isMiniRunning ? (
              <button
                onClick={() => setIsMiniRunning(true)}
                className="px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black font-jua text-xl shadow-lg"
              >
                ▶️ 시작
              </button>
            ) : (
              <button
                onClick={() => setIsMiniRunning(false)}
                className="px-8 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black font-jua text-xl shadow-lg"
              >
                ⏸️ 일시정지
              </button>
            )}

            <button
              onClick={() => {
                setIsMiniRunning(false);
                setMiniTime(30);
              }}
              className="px-6 py-3.5 rounded-2xl bg-slate-200 text-slate-700 font-bold text-sm"
            >
              🔄 리셋
            </button>
          </div>
        </div>
      )}

      {/* 4. 자유 칠판 판서 보드 뷰 */}
      {activeTool === 'board' && (
        <div className="bg-slate-900 rounded-3xl p-4 shadow-2xl border-4 border-slate-800 flex flex-col h-[580px]">
          
          {/* 판서 상단 툴바 */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="text-white font-black font-jua text-base">🖍️ 전자칠판 판서보드</span>
              
              <div className="flex items-center space-x-1.5 ml-4">
                {['#FFFFFF', '#FACC15', '#4ADE80', '#60A5FA', '#F87171'].map(c => (
                  <button
                    key={c}
                    onClick={() => {
                      setBoardColor(c);
                      setIsEraser(false);
                    }}
                    style={{ backgroundColor: c }}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      !isEraser && boardColor === c ? 'scale-125 border-white shadow-md' : 'border-transparent'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsEraser(!isEraser)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  isEraser ? 'bg-amber-500 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                🧽 지우개
              </button>

              <button
                onClick={clearBoard}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
              >
                전체 지우기
              </button>
            </div>
          </div>

          {/* 칠판 캔버스 영역 */}
          <div className="flex-1 w-full h-full relative cursor-crosshair touch-none overflow-hidden">
            <canvas ref={boardCanvasRef} className="w-full h-full block" />
          </div>

        </div>
      )}

    </div>
  );
}
