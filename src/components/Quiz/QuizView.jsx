import React, { useState, useEffect, useRef } from 'react';
import { CURRICULUM_DATA } from '../../data/curriculumData.js';
import { generateQuestion } from '../../utils/questionGenerator.js';
import { REWARD_ITEMS } from '../../data/defaultStudents.js';

export function QuizView({
  activeGrade,
  students,
  setStudents
}) {
  const units = CURRICULUM_DATA[activeGrade] || [];
  const [selectedUnitId, setSelectedUnitId] = useState(units[0]?.id || 'g2-u1');
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHint, setShowHint] = useState(false);
  
  // 판서 캔버스 상태
  const [isScratchpadOpen, setIsScratchpadOpen] = useState(false);
  const [penColor, setPenColor] = useState('#EF4444');
  const [penSize, setPenSize] = useState(4);
  const scratchCanvasRef = useRef(null);
  const isDrawingRef = useRef(false);

  // 정답자 칭찬 보석 지급 모달
  const [isRewardModalOpen, setIsRewardModalOpen] = useState(false);
  const [lastRewardedStudent, setLastRewardedStudent] = useState(null);

  const gradeStudents = students[activeGrade] || [];

  // 새 문제 생성
  const loadNewQuestion = (unitId = selectedUnitId) => {
    const q = generateQuestion(activeGrade, unitId);
    setCurrentQuestion(q);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setShowExplanation(false);
    setShowHint(false);
    clearScratchpad();
  };

  useEffect(() => {
    if (units.length > 0) {
      setSelectedUnitId(units[0].id);
      loadNewQuestion(units[0].id);
    }
  }, [activeGrade]);

  const handleUnitChange = (unitId) => {
    setSelectedUnitId(unitId);
    loadNewQuestion(unitId);
    if (window.soundManager) window.soundManager.playClick();
  };

  // 보기 선택 및 채점
  const handleSelectOption = (idx) => {
    if (isAnswered) return;

    setSelectedOption(idx);
    setIsAnswered(true);

    const correct = idx === currentQuestion.correctIndex;
    setIsCorrect(correct);

    if (correct) {
      if (window.soundManager) window.soundManager.playCorrect();
      if (window.confetti) window.confetti.fire({ count: 60 });
      setShowExplanation(true);
      // 정답 맞힌 경우 칭찬 모달 추천
      setTimeout(() => {
        setIsRewardModalOpen(true);
      }, 600);
    } else {
      if (window.soundManager) window.soundManager.playWrong();
      setShowHint(true);
    }
  };

  // 정답 학생에게 보석 지급
  const handleRewardStudent = (studentId) => {
    const student = gradeStudents.find(s => s.id === studentId);
    if (!student) return;

    const updated = gradeStudents.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          items: {
            ...s.items,
            diamond: (s.items.diamond || 0) + 1
          }
        };
      }
      return s;
    });

    setStudents(prev => ({ ...prev, [activeGrade]: updated }));
    setLastRewardedStudent(student.name);

    if (window.soundManager) window.soundManager.playFanfare();
    if (window.confetti) window.confetti.fireworks();

    setTimeout(() => {
      setIsRewardModalOpen(false);
      setLastRewardedStudent(null);
    }, 1200);
  };

  // 판서 캔버스 이벤트 초기화
  useEffect(() => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();

    const ctx = canvas.getContext('2d');

    const startDraw = (e) => {
      isDrawingRef.current = true;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      ctx.beginPath();
      ctx.moveTo(clientX - rect.left, clientY - rect.top);
    };

    const draw = (e) => {
      if (!isDrawingRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      ctx.lineTo(clientX - rect.left, clientY - rect.top);
      ctx.strokeStyle = penColor;
      ctx.lineWidth = penSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    };

    const stopDraw = () => {
      isDrawingRef.current = false;
      ctx.closePath();
    };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);

    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDraw);
  }, [isScratchpadOpen, penColor, penSize]);

  const clearScratchpad = () => {
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      
      {/* 상단 단원 선택 및 퀴즈 헤더 */}
      <div className="bg-white rounded-3xl p-5 shadow-lg border border-slate-200/80 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🎲</span>
            <div>
              <h2 className="text-2xl font-black text-slate-800 font-jua">
                {activeGrade}학년 단원별 무한 랜덤 퀴즈
              </h2>
              <p className="text-xs text-slate-500 font-bold">
                전자칠판에서 풀고 맞힌 학생에게 즉시 다이아몬드 💎를 선물하세요!
              </p>
            </div>
          </div>

          {/* 도구 버튼들 */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsScratchpadOpen(!isScratchpadOpen)}
              className={`px-4 py-2 rounded-2xl border text-xs font-bold transition-all flex items-center space-x-1.5 ${
                isScratchpadOpen
                  ? 'bg-rose-500 text-white border-rose-500 shadow-md'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <span>🖍️</span>
              <span>{isScratchpadOpen ? '판서 펜 닫기' : '전자칠판 판서 펜'}</span>
            </button>

            <button
              onClick={() => loadNewQuestion()}
              className="px-5 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black font-jua text-sm shadow-md transition-all flex items-center space-x-1.5 transform active:scale-95"
            >
              <span>✨</span>
              <span>다음 랜덤 문제 생성</span>
            </button>
          </div>
        </div>

        {/* 단원 탭 */}
        <div className="flex space-x-2 overflow-x-auto pt-4 border-t border-slate-100 mt-4 no-scrollbar">
          {units.map((u) => (
            <button
              key={u.id}
              onClick={() => handleUnitChange(u.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedUnitId === u.id
                  ? 'bg-slate-800 text-white shadow-sm font-black'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {u.title}
            </button>
          ))}
        </div>
      </div>

      {/* 메인 퀴즈 대화면 카드 */}
      <div className="relative bg-white rounded-3xl p-8 shadow-2xl border-4 border-slate-100 mb-6">
        
        {/* 전자칠판 투명 판서 오버레이 캔버스 */}
        {isScratchpadOpen && (
          <div className="absolute inset-0 z-30 rounded-3xl overflow-hidden pointer-events-auto bg-slate-900/5">
            <canvas ref={scratchCanvasRef} className="w-full h-full block cursor-crosshair touch-none" />
            
            {/* 판서 펜 툴바 */}
            <div className="absolute top-4 right-4 z-40 bg-white/90 backdrop-blur-md p-2 rounded-2xl border border-slate-200 shadow-xl flex items-center space-x-2">
              {['#EF4444', '#3B82F6', '#10B981', '#F59E0B', '#000000'].map(color => (
                <button
                  key={color}
                  onClick={() => setPenColor(color)}
                  style={{ backgroundColor: color }}
                  className={`w-6 h-6 rounded-full border-2 transition-transform ${
                    penColor === color ? 'scale-125 border-slate-800' : 'border-white'
                  }`}
                />
              ))}
              <div className="h-4 w-px bg-slate-200" />
              <button
                onClick={clearScratchpad}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                지우기
              </button>
            </div>
          </div>
        )}

        {currentQuestion && (
          <div className="space-y-8">
            
            {/* 문제 헤더 & 텍스트 */}
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-indigo-100 text-indigo-800">
                  {units.find(u => u.id === selectedUnitId)?.title}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  무한 랜덤 출제
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-800 font-jua leading-relaxed">
                {currentQuestion.question}
              </h3>
            </div>

            {/* 4지 선다형 보기 버튼 그리드 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((opt, idx) => {
                let btnStyle = 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800';
                
                if (isAnswered) {
                  if (idx === currentQuestion.correctIndex) {
                    btnStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-lg scale-[1.02]';
                  } else if (selectedOption === idx) {
                    btnStyle = 'bg-rose-500 border-rose-600 text-white shadow-md';
                  } else {
                    btnStyle = 'bg-slate-100 border-slate-200 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`p-5 rounded-2xl border-2 text-left font-black font-jua text-xl sm:text-2xl transition-all flex items-center space-x-4 ${btnStyle}`}
                  >
                    <span className="w-10 h-10 rounded-xl bg-black/10 flex items-center justify-center text-lg">
                      {['①', '②', '③', '④'][idx]}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {isAnswered && idx === currentQuestion.correctIndex && (
                      <span className="text-2xl">🎉 정답!</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* 정답 해설 및 힌트 섹션 */}
            {isAnswered && (
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200 animate-bounce-pop flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-black text-emerald-900 font-jua flex items-center space-x-2 mb-1">
                    <span>{isCorrect ? '🌟 완벽한 정답입니다!' : '💡 아쉬워요! 풀이를 확인해보세요.'}</span>
                  </h4>
                  <p className="text-sm text-emerald-800 font-bold leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>

                <div className="flex space-x-3 w-full md:w-auto">
                  <button
                    onClick={() => setIsRewardModalOpen(true)}
                    className="flex-1 md:flex-none px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black font-jua text-sm shadow-md flex items-center justify-center space-x-1.5"
                  >
                    <span>💎</span>
                    <span>정답자 칭찬 보석 주기</span>
                  </button>

                  <button
                    onClick={() => loadNewQuestion()}
                    className="flex-1 md:flex-none px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black font-jua text-sm shadow-md flex items-center justify-center space-x-1.5"
                  >
                    <span>▶️ 다음 문제</span>
                  </button>
                </div>
              </div>
            )}

            {/* 힌트 표시 */}
            {showHint && !isAnswered && (
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-amber-900 text-xs font-bold">
                💡 <b>선생님의 힌트:</b> {currentQuestion.hint}
              </div>
            )}

          </div>
        )}

      </div>

      {/* 정답 맞힌 학생에게 보석 지급 모달 */}
      {isRewardModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-400 animate-bounce-pop text-center">
            
            <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-4xl mx-auto mb-3 animate-bounce">
              💎
            </div>

            <h3 className="text-2xl font-black text-slate-800 font-jua mb-1">
              정답 맞힌 학생을 선택하세요!
            </h3>
            <p className="text-xs text-slate-500 font-bold mb-4">
              선택한 학생의 칭찬 포켓에 <b>다이아몬드 💎 +1개</b>가 퐁당 들어갑니다.
            </p>

            {lastRewardedStudent ? (
              <div className="py-8 text-2xl font-black text-emerald-600 font-jua animate-pulse">
                🎉 {lastRewardedStudent} 학생에게 보석 지급 완료!
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto p-1">
                {gradeStudents.map((stu) => (
                  <button
                    key={stu.id}
                    onClick={() => handleRewardStudent(stu.id)}
                    className="p-3 rounded-2xl bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-400 text-slate-800 font-black font-jua text-sm flex items-center space-x-2 transition-all transform active:scale-95 shadow-xs"
                  >
                    <span className="text-xl">{stu.avatar}</span>
                    <span>{stu.name}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setIsRewardModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold text-xs"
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
