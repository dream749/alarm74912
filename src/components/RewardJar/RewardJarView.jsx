import React, { useState, useEffect, useRef } from 'react';
import { JarPhysicsEngine } from './JarCanvas.js';
import { REWARD_ITEMS } from '../../data/defaultStudents.js';

export function RewardJarView({
  activeGrade,
  students,
  setStudents,
  onRewardStudent
}) {
  const jarCanvasRef = useRef(null);
  const jarEngineRef = useRef(null);

  const [viewMode, setViewMode] = useState('both'); // 'both', 'pockets', 'jar'
  const [selectedStudentForModal, setSelectedStudentForModal] = useState(null);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentAvatar, setNewStudentAvatar] = useState('🐱');
  const [goalCount, setGoalCount] = useState(50);
  const [selectedItemType, setSelectedItemType] = useState('star');

  const gradeStudents = students[activeGrade] || [];

  // 총 학급 수집 아이템 계산
  const totalClassItems = gradeStudents.reduce((acc, stu) => {
    return acc + Object.values(stu.items || {}).reduce((a, b) => a + b, 0);
  }, 0);

  // 유리병 캔버스 초기화
  useEffect(() => {
    const canvas = jarCanvasRef.current;
    if (!canvas) return;

    const engine = new JarPhysicsEngine(canvas);
    jarEngineRef.current = engine;

    // 기존 수집된 아이템들 초기 렌더링
    const initialList = [];
    gradeStudents.forEach(stu => {
      Object.entries(stu.items || {}).forEach(([type, count]) => {
        const itemDef = REWARD_ITEMS.find(i => i.type === type) || REWARD_ITEMS[0];
        for (let i = 0; i < Math.min(count, 4); i++) {
          initialList.push({ type, icon: itemDef.icon, color: itemDef.color });
        }
      });
    });

    engine.setItems(initialList.slice(0, 48));

    return () => {
      if (jarEngineRef.current) jarEngineRef.current.clear();
    };
  }, [activeGrade]);

  // 학생에게 칭찬 아이템 지급
  const handleGiveReward = (studentId, itemType) => {
    const itemDef = REWARD_ITEMS.find(i => i.type === itemType) || REWARD_ITEMS[0];

    const updatedGradeStudents = gradeStudents.map(stu => {
      if (stu.id === studentId) {
        const curCount = (stu.items && stu.items[itemType]) || 0;
        return {
          ...stu,
          items: {
            ...stu.items,
            [itemType]: curCount + 1
          }
        };
      }
      return stu;
    });

    setStudents(prev => ({
      ...prev,
      [activeGrade]: updatedGradeStudents
    }));

    // 사운드 & 파티클 & 유리병 물리 추가
    if (window.soundManager) window.soundManager.playCoin();
    if (jarEngineRef.current) {
      jarEngineRef.current.addItem(itemType, itemDef.icon, itemDef.color);
    }

    // 목표 도달 체크
    if (totalClassItems + 1 === goalCount && window.confetti) {
      if (window.soundManager) window.soundManager.playFanfare();
      window.confetti.fireworks();
    }
  };

  // 학생 추가
  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;

    const newStudent = {
      id: `s${activeGrade}-${Date.now()}`,
      name: newStudentName.trim(),
      avatar: newStudentAvatar,
      items: { star: 0, diamond: 0, heart: 0, candy: 0, medal: 0 }
    };

    setStudents(prev => ({
      ...prev,
      [activeGrade]: [...(prev[activeGrade] || []), newStudent]
    }));

    setNewStudentName('');
    if (window.soundManager) window.soundManager.playClick();
  };

  // 학생 삭제
  const handleDeleteStudent = (studentId) => {
    if (!confirm('정말 이 학생을 삭제하시겠습니까?')) return;
    setStudents(prev => ({
      ...prev,
      [activeGrade]: prev[activeGrade].filter(s => s.id !== studentId)
    }));
  };

  // 학년 전체 보석 1개씩 일괄 지급
  const handleGiveAllStudents = (itemType) => {
    const itemDef = REWARD_ITEMS.find(i => i.type === itemType) || REWARD_ITEMS[0];
    const updated = gradeStudents.map(s => ({
      ...s,
      items: {
        ...s.items,
        [itemType]: (s.items[itemType] || 0) + 1
      }
    }));
    setStudents(prev => ({ ...prev, [activeGrade]: updated }));
    if (window.soundManager) window.soundManager.playFanfare();
    if (window.confetti) window.confetti.fireworks();
  };

  const avatarList = ['🐱', '🐰', '🐶', '🐻', '🐼', '🦊', '🦁', '🐨', '🐯', '🦄', '🚀', '⭐', '⚡', '🎮', '📚', '👑'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      
      {/* 상단 헤더 & 컨트롤 바 */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-200/80 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🏺</span>
            <div>
              <h2 className="text-2xl font-black text-slate-800 font-jua">
                칭찬 아이템 수집 팟 & 개인 포켓
              </h2>
              <p className="text-sm text-slate-500 font-bold">
                {activeGrade}학년 학생들이 모은 총 칭찬 아이템: <span className="text-amber-500 font-black">{totalClassItems}개</span> / 목표 {goalCount}개
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* 뷰 모드 토글 */}
            <div className="bg-slate-100 p-1 rounded-2xl flex items-center space-x-1">
              <button
                onClick={() => setViewMode('both')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'both' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-600'
                }`}
              >
                전체 보기
              </button>
              <button
                onClick={() => setViewMode('pockets')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'pockets' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-600'
                }`}
              >
                👤 개인 포켓
              </button>
              <button
                onClick={() => setViewMode('jar')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'jar' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-600'
                }`}
              >
                🏺 학급 유리병
              </button>
            </div>

            {/* 학생 명단 관리 버튼 */}
            <button
              onClick={() => setIsManagerOpen(true)}
              className="px-4 py-2 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 font-bold text-xs flex items-center space-x-1.5 transition-all"
            >
              <span>👥</span>
              <span>학생 명단 관리</span>
            </button>

            {/* 전원 칭찬 버튼 */}
            <button
              onClick={() => handleGiveAllStudents('star')}
              className="px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black font-jua text-xs shadow-md flex items-center space-x-1.5 transition-all"
            >
              <span>⭐</span>
              <span>모두에게 별 선물!</span>
            </button>
          </div>

        </div>

        {/* 학급 목표 달성 프로그레스 바 */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span className="text-slate-600 flex items-center space-x-1">
              <span>🎉</span>
              <span>학급 파티 목표 달성도</span>
            </span>
            <span className="text-indigo-600 font-black">
              {Math.min(100, Math.round((totalClassItems / goalCount) * 100))}% ({totalClassItems}/{goalCount})
            </span>
          </div>
          <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (totalClassItems / goalCount) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* 메인 레이아웃: 학생 포켓 그리드 & 학급 물리 유리병 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 좌측: 학생별 칭찬 포켓 (2열 차지) */}
        {(viewMode === 'both' || viewMode === 'pockets') && (
          <div className={`${viewMode === 'pockets' ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {gradeStudents.map((student) => {
                const totalStudentScore = Object.entries(student.items || {}).reduce((acc, [type, count]) => {
                  const def = REWARD_ITEMS.find(i => i.type === type);
                  return acc + (count * (def ? def.score : 1));
                }, 0);

                return (
                  <div
                    key={student.id}
                    className="bg-white rounded-3xl p-4 shadow-md border border-slate-200/80 hover:shadow-xl hover:border-indigo-300 transition-all flex flex-col justify-between"
                  >
                    
                    {/* 상단 학생 프로필 및 총점 */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl shadow-inner">
                          {student.avatar || '🐱'}
                        </div>
                        <div>
                          <h4 className="text-base font-black text-slate-800 font-jua">
                            {student.name}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {activeGrade}학년 수학교실
                          </span>
                        </div>
                      </div>

                      <div className="px-2.5 py-1 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-black font-jua shadow-sm">
                        {totalStudentScore}점
                      </div>
                    </div>

                    {/* 보유 아이템 현황 배지 */}
                    <div className="bg-slate-50 rounded-2xl p-2 mb-3 grid grid-cols-5 gap-1 text-center border border-slate-100">
                      {REWARD_ITEMS.map((item) => (
                        <div key={item.type} className="flex flex-col items-center">
                          <span className="text-sm">{item.icon}</span>
                          <span className="text-xs font-black text-slate-700">
                            {student.items[item.type] || 0}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* 즉시 칭찬 지급 버튼들 */}
                    <div className="grid grid-cols-5 gap-1.5">
                      {REWARD_ITEMS.map((item) => (
                        <button
                          key={item.type}
                          onClick={() => handleGiveReward(student.id, item.type)}
                          title={`${item.name} +1개 선물`}
                          className="py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-400 text-xs font-bold transition-all transform active:scale-90 flex flex-col items-center shadow-xs"
                        >
                          <span>{item.icon}</span>
                          <span className="text-[10px] text-slate-500 font-bold">+1</span>
                        </button>
                      ))}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 우측: 학급 대형 칭찬 팟 캔버스 (1열 차지) */}
        {(viewMode === 'both' || viewMode === 'jar') && (
          <div className={`${viewMode === 'jar' ? 'lg:col-span-3 max-w-xl mx-auto' : 'lg:col-span-1'} space-y-4`}>
            <div className="bg-white rounded-3xl p-5 shadow-xl border border-slate-200 text-center flex flex-col items-center">
              
              <div className="flex items-center justify-between w-full mb-2">
                <span className="text-xs font-bold text-slate-500">
                  강동초 {activeGrade}학년 전용
                </span>
                <span className="text-xs font-black text-amber-500 bg-amber-50 px-2 py-0.5 rounded-md">
                  물리 보석 팟
                </span>
              </div>

              <h3 className="text-lg font-black text-slate-800 font-jua mb-2">
                🌟 반짝반짝 학급 수집 팟
              </h3>

              {/* 캔버스 뷰포트 */}
              <div className="w-full h-96 relative rounded-2xl overflow-hidden bg-gradient-to-b from-sky-50 to-indigo-50 border-2 border-indigo-100 shadow-inner">
                <canvas
                  ref={jarCanvasRef}
                  className="w-full h-full block"
                />
              </div>

              {/* 하단 팟 직접 투입 버튼 */}
              <div className="mt-4 w-full flex items-center justify-center space-x-2">
                {REWARD_ITEMS.map((item) => (
                  <button
                    key={item.type}
                    onClick={() => {
                      if (window.soundManager) window.soundManager.playCoin();
                      if (jarEngineRef.current) {
                        jarEngineRef.current.addItem(item.type, item.icon, item.color);
                      }
                    }}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-amber-100 border border-slate-200 text-base transition-all transform active:scale-95"
                    title={`팟에 ${item.name} 퐁당 넣기`}
                  >
                    {item.icon}
                  </button>
                ))}
              </div>

            </div>
          </div>
        )}

      </div>

      {/* 학생 명단 관리 모달 */}
      {isManagerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 animate-bounce-pop max-h-[90vh] flex flex-col">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-xl font-black text-slate-800 font-jua flex items-center space-x-2">
                <span>👥</span>
                <span>{activeGrade}학년 학생 명단 관리</span>
              </h3>
              <button
                onClick={() => setIsManagerOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 font-bold flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* 신규 학생 등록 폼 */}
            <form onSubmit={handleAddStudent} className="py-4 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-500 block mb-2">새 학생 추가</span>
              <div className="flex items-center space-x-2">
                
                {/* 아바타 선택 드롭다운 */}
                <select
                  value={newStudentAvatar}
                  onChange={(e) => setNewStudentAvatar(e.target.value)}
                  className="p-2.5 bg-slate-100 rounded-xl border border-slate-200 text-xl"
                >
                  {avatarList.map((av, idx) => (
                    <option key={idx} value={av}>{av}</option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="학생 이름 (예: 홍길동)"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:border-indigo-500"
                />

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md transition-all"
                >
                  ➕ 추가
                </button>
              </div>
            </form>

            {/* 학생 목록 리스트 */}
            <div className="flex-1 overflow-y-auto py-4 space-y-2 max-h-60">
              {gradeStudents.map((stu) => (
                <div
                  key={stu.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-200"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{stu.avatar}</span>
                    <span className="font-bold text-slate-800 text-sm">{stu.name}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleDeleteStudent(stu.id)}
                      className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs transition-all"
                    >
                      삭제
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 하단 닫기 */}
            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setIsManagerOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-sm"
              >
                완료
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
