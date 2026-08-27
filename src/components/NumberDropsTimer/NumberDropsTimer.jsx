import React, { useState, useEffect, useRef } from 'react';
import { DropsEngine } from './DropsCanvas.js';

export function NumberDropsTimer({ activeGrade }) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  // 타이머 상태
  const [selectedDuration, setSelectedDuration] = useState(60); // 초 단위
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // 연산 모드 설정
  const [mode, setMode] = useState('sum10');
  const [customTarget, setCustomTarget] = useState(10);
  const [mergeCount, setMergeCount] = useState(0);
  const [recentMergedList, setRecentMergedList] = useState([]);
  const [finishedResult, setFinishedResult] = useState(null);

  // 학년 변경 시 기본 모드 동기화
  useEffect(() => {
    if (activeGrade === 2) {
      setMode('sum10');
    } else if (activeGrade === 4) {
      setMode('sum100');
    } else if (activeGrade === 6) {
      setMode('fraction');
    }
  }, [activeGrade]);

  // 캔버스 엔진 초기화 및 크기 조정
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const engine = new DropsEngine(canvas, {
      grade: activeGrade,
      mode: mode,
      customTarget: customTarget,
      onMerge: (merged, b1, b2) => {
        setMergeCount(prev => prev + 1);
        setRecentMergedList(prev => [
          { text: `${b1.label} + ${b2.label} ➔ ${merged.label}`, time: new Date().toLocaleTimeString() },
          ...prev.slice(0, 4)
        ]);
      }
    });

    engineRef.current = engine;

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (engineRef.current) {
        engineRef.current.reset();
      }
    };
  }, []);

  // 모드 변경 시 엔진에 반영
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setGrade(activeGrade);
      engineRef.current.setMode(mode, customTarget);
    }
  }, [activeGrade, mode, customTarget]);

  // 타이머 카운트다운 인터벌
  useEffect(() => {
    let timerId = null;
    if (isRunning && timeLeft > 0) {
      timerId = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimeEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isRunning, timeLeft]);

  // 타이머 종료 처리
  const handleTimeEnd = () => {
    setIsRunning(false);
    setIsFinished(true);

    if (engineRef.current) {
      const result = engineRef.current.explodeAll();
      setFinishedResult(result);
    }
  };

  const handleStart = () => {
    if (isFinished) {
      handleReset();
    }
    setIsRunning(true);
    if (engineRef.current) {
      engineRef.current.start();
    }
    if (window.soundManager) window.soundManager.playClick();
  };

  const handlePause = () => {
    setIsRunning(false);
    if (engineRef.current) {
      engineRef.current.pause();
    }
    if (window.soundManager) window.soundManager.playClick();
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsFinished(false);
    setTimeLeft(selectedDuration);
    setMergeCount(0);
    setRecentMergedList([]);
    setFinishedResult(null);
    if (engineRef.current) {
      engineRef.current.reset();
    }
    if (window.soundManager) window.soundManager.playClick();
  };

  const handleAddBubble = () => {
    if (engineRef.current) {
      engineRef.current.spawnBubble();
      if (window.soundManager) window.soundManager.playPop();
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // 모드 설명 텍스트
  const modeDescriptions = {
    sum10: '10 만들기: 1~9 방울이 만나 합이 10이 되면 합체!',
    sum20: '20 만들기: 방울들이 만나 합이 20이 되면 합체!',
    sum100: '100 만들기: 두 자리 수 방울들이 만나 100 완성!',
    mul: '곱셈구구: 두 방울이 만나 곱셈식으로 결합!',
    fraction: '분수 완성: 합쳐서 1.0(완전체) 만들기!',
    decimal: '소수 완성: 0.1~0.9 방울들이 만나 1.0 만들기!',
    custom: `커스텀 규칙: 합쳐서 ${customTarget} 만들기!`
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      
      {/* 상단 컨트롤 바 */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200/80 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          {/* 타이틀 및 규칙 설명 */}
          <div>
            <div className="flex items-center space-x-3">
              <span className="text-3xl">🎈</span>
              <div>
                <h2 className="text-2xl font-black text-slate-800 font-jua">
                  수 분해·합성 방울 타이머
                </h2>
                <p className="text-sm text-indigo-600 font-bold">
                  {modeDescriptions[mode] || '방울을 직접 터치/드래그하여 합성해보세요!'}
                </p>
              </div>
            </div>
          </div>

          {/* 연산 규칙 선택기 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 mr-1">합성 규칙:</span>
            {activeGrade === 2 && (
              <>
                <button
                  onClick={() => setMode('sum10')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    mode === 'sum10' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  🌱 10 만들기
                </button>
                <button
                  onClick={() => setMode('sum20')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    mode === 'sum20' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  🌟 20 만들기
                </button>
              </>
            )}

            {activeGrade === 4 && (
              <>
                <button
                  onClick={() => setMode('sum100')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    mode === 'sum100' ? 'bg-sky-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  💎 100 만들기
                </button>
                <button
                  onClick={() => setMode('mul')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    mode === 'mul' ? 'bg-sky-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  ⚡ 곱셈 결합
                </button>
              </>
            )}

            {activeGrade === 6 && (
              <>
                <button
                  onClick={() => setMode('fraction')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    mode === 'fraction' ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  ✨ 분수 완성 (1.0)
                </button>
                <button
                  onClick={() => setMode('decimal')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    mode === 'decimal' ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  🔮 소수 완성 (1.0)
                </button>
              </>
            )}

            <button
              onClick={() => {
                const target = prompt('합성할 목표 숫자를 입력하세요 (예: 50, 100):', '50');
                if (target && !isNaN(target)) {
                  setCustomTarget(parseInt(target, 10));
                  setMode('custom');
                }
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                mode === 'custom' ? 'bg-amber-500 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              ⚙️ 커스텀 {mode === 'custom' ? `(${customTarget})` : ''}
            </button>
          </div>

          {/* 시간 프리셋 선택 */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl">
            {[30, 60, 120, 180, 300].map((sec) => (
              <button
                key={sec}
                disabled={isRunning}
                onClick={() => {
                  setSelectedDuration(sec);
                  setTimeLeft(sec);
                  if (window.soundManager) window.soundManager.playClick();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedDuration === sec
                    ? 'bg-white text-indigo-600 shadow-sm font-black'
                    : 'text-slate-600 hover:text-slate-900 disabled:opacity-50'
                }`}
              >
                {sec < 60 ? `${sec}초` : `${sec / 60}분`}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* 메인 캔버스 뷰포트 & 컨트롤 패널 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* 중앙 인터랙티브 캔버스 (3열 차지) */}
        <div className="lg:col-span-3 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative border-4 border-slate-800 min-h-[560px] flex flex-col">
          
          {/* 캔버스 상단 오버레이 바 */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
            
            {/* 좌측: 타이머 대형 전광판 */}
            <div className="pointer-events-auto bg-slate-900/80 backdrop-blur-md border border-slate-700 px-6 py-3 rounded-2xl shadow-xl flex items-center space-x-4">
              <div className="w-4 h-4 rounded-full bg-red-500 animate-ping" />
              <div className="text-center">
                <span className="text-xs text-slate-400 font-bold block">남은 시간</span>
                <span className={`text-4xl font-black font-jua tracking-wider ${
                  timeLeft <= 10 ? 'text-rose-400 animate-pulse' : 'text-white'
                }`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>

            {/* 우측: 실시간 합성 통계 */}
            <div className="pointer-events-auto bg-slate-900/80 backdrop-blur-md border border-slate-700 px-5 py-2.5 rounded-2xl shadow-xl flex items-center space-x-3">
              <span className="text-2xl">✨</span>
              <div>
                <span className="text-xs text-slate-400 font-bold block">합성 성공</span>
                <span className="text-2xl font-black text-amber-400 font-jua">
                  {mergeCount} <span className="text-sm font-normal text-slate-300">회</span>
                </span>
              </div>
            </div>

          </div>

          {/* HTML5 Canvas */}
          <div className="flex-1 w-full h-full relative cursor-grab active:cursor-grabbing">
            <canvas
              ref={canvasRef}
              className="w-full h-full block touch-none"
            />

            {!isRunning && timeLeft === selectedDuration && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                <div className="w-20 h-20 rounded-full bg-indigo-500/20 border-2 border-indigo-400/40 flex items-center justify-center text-4xl mb-4 animate-bounce">
                  🎈
                </div>
                <h3 className="text-3xl font-black text-white font-jua mb-2">
                  수 분해·합성 타이머 준비 완료!
                </h3>
                <p className="text-slate-300 max-w-md text-sm">
                  아래 [시작] 버튼을 누르면 수 방울이 떠오르며 서로 합쳐집니다.<br />
                  전자칠판에서 직접 손으로 드래그해 합칠 수도 있어요!
                </p>
              </div>
            )}
          </div>

          {/* 하단 컨트롤 버튼 바 */}
          <div className="bg-slate-800/90 backdrop-blur-md p-4 border-t border-slate-700 flex flex-wrap items-center justify-between gap-3 z-20">
            <div className="flex items-center space-x-2">
              {!isRunning ? (
                <button
                  onClick={handleStart}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black font-jua text-lg shadow-lg shadow-emerald-900/40 flex items-center space-x-2 transition-all transform active:scale-95"
                >
                  <span>▶️</span>
                  <span>{timeLeft < selectedDuration ? '계속하기' : '타이머 시작'}</span>
                </button>
              ) : (
                <button
                  onClick={handlePause}
                  className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black font-jua text-lg shadow-lg shadow-amber-900/40 flex items-center space-x-2 transition-all transform active:scale-95"
                >
                  <span>⏸️</span>
                  <span>일시정지</span>
                </button>
              )}

              <button
                onClick={handleReset}
                className="px-5 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-sm transition-all"
              >
                🔄 다시하기
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleAddBubble}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md flex items-center space-x-1.5 transition-all"
              >
                <span>➕</span>
                <span>방울 즉시 생성</span>
              </button>
            </div>
          </div>

        </div>

        {/* 우측 실시간 합성 피드 & 수업 가이드 (1열 차지) */}
        <div className="space-y-6">
          
          {/* 최근 합성 기록 카드 */}
          <div className="bg-white rounded-3xl p-5 shadow-lg border border-slate-200">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <h3 className="text-base font-black text-slate-800 font-jua flex items-center space-x-1.5">
                <span>⚡</span>
                <span>실시간 수 합성 기록</span>
              </h3>
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                Live
              </span>
            </div>

            {recentMergedList.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                타이머가 시작되면<br />합성된 수식이 여기에 기록됩니다.
              </div>
            ) : (
              <div className="space-y-2">
                {recentMergedList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs font-bold text-amber-900 flex items-center justify-between animate-bounce-pop"
                  >
                    <span>{item.text}</span>
                    <span className="text-[10px] text-amber-600">{item.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 수업 활용 꿀팁 카드 */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-5 border border-indigo-100 shadow-sm">
            <h4 className="text-sm font-black text-indigo-900 font-jua mb-2 flex items-center space-x-1.5">
              <span>💡</span>
              <span>선생님의 수업 활용 꿀팁</span>
            </h4>
            <ul className="text-xs text-indigo-800 space-y-2 leading-relaxed">
              <li className="flex items-start space-x-1.5">
                <span>•</span>
                <span><b>암산 훈련</b>: 방울이 떠오를 때 짝이 되는 보수를 학생들이 소리 내어 외치게 하세요!</span>
              </li>
              <li className="flex items-start space-x-1.5">
                <span>•</span>
                <span><b>전자칠판 릴레이</b>: 학생들이 한 명씩 나와 지정된 수를 만들어 합체 터치하기!</span>
              </li>
              <li className="flex items-start space-x-1.5">
                <span>•</span>
                <span><b>최종 결과 맞히기</b>: 알람이 울릴 때 마지막에 남을 마스터 숫자를 예측해보는 퀴즈 진행!</span>
              </li>
            </ul>
          </div>

        </div>

      </div>

      {/* 타이머 완료 폭죽 축하 모달 */}
      {isFinished && finishedResult && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl text-center border-4 border-amber-400 animate-bounce-pop">
            
            <div className="w-24 h-24 rounded-full bg-amber-100 border-4 border-amber-400 flex items-center justify-center text-5xl mx-auto mb-4 animate-bounce">
              👑
            </div>

            <span className="px-4 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-800 uppercase tracking-widest">
              수 감각 마스터 완료!
            </span>

            <h3 className="text-3xl font-black text-slate-800 font-jua mt-2 mb-4">
              수 방울 타이머 종료!
            </h3>

            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl p-6 shadow-lg mb-6">
              <span className="text-sm font-bold text-amber-100 block mb-1">최종 완성된 마스터 수</span>
              <div className="text-6xl font-black font-jua tracking-wider">
                {finishedResult.grandTotal}
              </div>
              <p className="text-xs text-amber-200 mt-2">
                방울들이 팡! 터지며 모든 수의 합이 완성되었습니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 block">총 합성 성공</span>
                <span className="text-xl font-black text-indigo-600 font-jua">
                  {mergeCount}회
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 block">수업 집중도</span>
                <span className="text-xl font-black text-emerald-600 font-jua">
                  ⭐⭐⭐⭐⭐
                </span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleReset}
                className="flex-1 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black font-jua text-lg shadow-lg transition-all"
              >
                🎉 다시 도전하기
              </button>
              <button
                onClick={() => setIsFinished(false)}
                className="px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
              >
                닫기
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
