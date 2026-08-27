import React, { useState, useEffect } from 'react';
import { CURRICULUM_DATA } from '../../data/curriculumData.js';

export function CurriculumView({ activeGrade }) {
  const units = CURRICULUM_DATA[activeGrade] || [];
  const [selectedUnitId, setSelectedUnitId] = useState(units[0]?.id || 'g2-u1');
  const [customVideos, setCustomVideos] = useState({});
  const [isEditVideoOpen, setIsEditVideoOpen] = useState(false);
  const [newVideoInput, setNewVideoInput] = useState('');

  // 학년 변경 시 첫 번째 단원 자동 선택
  useEffect(() => {
    if (units.length > 0) {
      setSelectedUnitId(units[0].id);
    }
  }, [activeGrade]);

  // 로컬 저장소에서 커스텀 동영상 설정 로드
  useEffect(() => {
    const saved = localStorage.getItem('gd_custom_videos');
    if (saved) {
      try {
        setCustomVideos(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse custom videos', e);
      }
    }
  }, []);

  const currentUnit = units.find(u => u.id === selectedUnitId) || units[0];

  // 동영상 ID 파싱 (URL 또는 ID 지원)
  const extractVideoId = (input) => {
    if (!input) return '';
    const match = input.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    return match ? match[1] : input.trim();
  };

  const activeVideoId = customVideos[currentUnit?.id] || currentUnit?.videoId;

  const handleSaveVideo = (e) => {
    e.preventDefault();
    const vid = extractVideoId(newVideoInput);
    if (!vid) return;

    const updated = { ...customVideos, [currentUnit.id]: vid };
    setCustomVideos(updated);
    localStorage.setItem('gd_custom_videos', JSON.stringify(updated));
    setIsEditVideoOpen(false);
    setNewVideoInput('');
    if (window.soundManager) window.soundManager.playClick();
  };

  // 단원별 시각 다이어그램 렌더러
  const renderVisualDiagram = (unit) => {
    if (!unit) return null;

    if (unit.diagramType === 'placeValueBlocks') {
      return (
        <div className="bg-emerald-50/80 p-5 rounded-2xl border border-emerald-200">
          <span className="text-xs font-black text-emerald-800 block mb-3">수 모형 시각화</span>
          <div className="flex flex-wrap items-center gap-4 text-center">
            <div className="flex-1 bg-white p-3 rounded-xl border border-emerald-200 shadow-xs">
              <span className="text-2xl block mb-1">🟩🟩🟩</span>
              <span className="text-xs font-bold text-slate-600">백 모형 3개 (300)</span>
            </div>
            <div className="flex-1 bg-white p-3 rounded-xl border border-emerald-200 shadow-xs">
              <span className="text-2xl block mb-1">🟧🟧🟧🟧</span>
              <span className="text-xs font-bold text-slate-600">십 모형 4개 (40)</span>
            </div>
            <div className="flex-1 bg-white p-3 rounded-xl border border-emerald-200 shadow-xs">
              <span className="text-2xl block mb-1">🟨🟨🟨🟨🟨</span>
              <span className="text-xs font-bold text-slate-600">일 모형 5개 (5)</span>
            </div>
          </div>
        </div>
      );
    }

    if (unit.diagramType === 'clockDisplay') {
      return (
        <div className="bg-amber-50/80 p-5 rounded-2xl border border-amber-200 flex items-center justify-around">
          <div className="w-24 h-24 rounded-full bg-white border-4 border-amber-400 flex items-center justify-center text-4xl shadow-md">
            🕒
          </div>
          <div className="text-left">
            <span className="text-xs font-bold text-amber-700 block">3시 50분 = 4시 10분 전</span>
            <span className="text-lg font-black text-slate-800 font-jua">
              긴바늘: 10을 가리킴 (50분)<br />
              짧은바늘: 3과 4 사이(4에 가까움)
            </span>
          </div>
        </div>
      );
    }

    if (unit.diagramType === 'multiplicationGrid') {
      return (
        <div className="bg-sky-50/80 p-5 rounded-2xl border border-sky-200">
          <span className="text-xs font-black text-sky-800 block mb-2">4 × 3 = 12 (바둑판 배열 모델)</span>
          <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto py-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-xs">
                🍎
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (unit.diagramType === 'fractionBar') {
      return (
        <div className="bg-purple-50/80 p-5 rounded-2xl border border-purple-200">
          <span className="text-xs font-black text-purple-800 block mb-2">3/7 + 2/7 = 5/7 (분수 막대 모델)</span>
          <div className="w-full h-10 bg-white rounded-xl border border-purple-300 flex overflow-hidden p-1 gap-1">
            <div className="w-3/7 bg-purple-500 rounded text-white text-xs font-black flex items-center justify-center">3/7</div>
            <div className="w-2/7 bg-indigo-400 rounded text-white text-xs font-black flex items-center justify-center">2/7</div>
            <div className="flex-1 bg-slate-100 rounded text-slate-400 text-xs font-bold flex items-center justify-center">남은 2/7</div>
          </div>
        </div>
      );
    }

    if (unit.diagramType === 'angleProtractor') {
      return (
        <div className="bg-rose-50/80 p-5 rounded-2xl border border-rose-200 flex items-center justify-around">
          <div className="text-4xl">📐</div>
          <div className="text-left">
            <span className="text-xs font-bold text-rose-700 block">삼각형 내각의 합은 항상 180°</span>
            <span className="text-base font-black text-slate-800 font-jua">
              ∠A + ∠B + ∠C = 180° (일직선 평각)
            </span>
          </div>
        </div>
      );
    }

    if (unit.diagramType === 'prismNet3D') {
      return (
        <div className="bg-indigo-50/80 p-5 rounded-2xl border border-indigo-200">
          <span className="text-xs font-black text-indigo-800 block mb-2">삼각기둥의 구성 요소</span>
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
            <div className="bg-white p-2.5 rounded-xl border border-indigo-100">밑면 2개 (삼각형)</div>
            <div className="bg-white p-2.5 rounded-xl border border-indigo-100">옆면 3개 (직사각형)</div>
            <div className="bg-white p-2.5 rounded-xl border border-indigo-100">꼭짓점 6개, 모서리 9개</div>
          </div>
        </div>
      );
    }

    // 기본 시각 위젯
    return (
      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-center">
        <span className="text-xs font-bold text-slate-500 block mb-1">핵심 연산 공식</span>
        <span className="text-lg font-black text-indigo-600 font-jua">
          {unit.formula}
        </span>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      
      {/* 상단 단원 탭 바 */}
      <div className="bg-white rounded-3xl p-4 shadow-lg border border-slate-200/80 mb-6">
        <div className="flex items-center justify-between mb-3 px-2">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">📚</span>
            <h2 className="text-xl font-black text-slate-800 font-jua">
              {activeGrade}학년 수학 단원별 핵심 개념 & 영상
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-500">
            총 {units.length}개 단원
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {units.map((u) => (
            <button
              key={u.id}
              onClick={() => {
                setSelectedUnitId(u.id);
                if (window.soundManager) window.soundManager.playClick();
              }}
              className={`p-3 rounded-2xl text-left border transition-all ${
                selectedUnitId === u.id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md font-bold transform -translate-y-0.5'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span className={`text-[10px] px-1.5 py-0.5 rounded block mb-1 w-max ${
                selectedUnitId === u.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                {u.tag}
              </span>
              <span className="text-xs font-black font-jua line-clamp-1">
                {u.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 메인 콘텐츠 레이아웃: 개념 카드 (좌측 1열) & 유튜브 영상 플레이어 (우측 1열) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 좌측: 핵심 개념 상세 카드 */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 flex flex-col justify-between space-y-6">
          
          <div>
            {/* 단원 헤더 */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                  {currentUnit?.tag}
                </span>
                <h3 className="text-2xl font-black text-slate-800 font-jua mt-2">
                  {currentUnit?.title}
                </h3>
              </div>
              <span className="text-3xl">💡</span>
            </div>

            {/* 핵심 원리 설명 */}
            <div className="mb-4">
              <span className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1">
                핵심 학습 목표
              </span>
              <p className="text-slate-700 font-medium text-sm leading-relaxed">
                {currentUnit?.concept}
              </p>
            </div>

            {/* 인터랙티브 시각 다이어그램 */}
            <div className="my-5">
              {renderVisualDiagram(currentUnit)}
            </div>

            {/* 주요 체크 포인트 리스트 */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
              <span className="text-xs font-black text-slate-700 block mb-1">
                📌 꼭 기억해야 할 핵심 정리
              </span>
              {currentUnit?.keyPoints.map((pt, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-xs text-slate-600 leading-normal">
                  <span className="text-indigo-500 font-bold">✔</span>
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 선생님의 꿀팁 박스 */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start space-x-3">
            <span className="text-2xl">🍯</span>
            <div>
              <span className="text-xs font-black text-amber-800 font-jua block">선생님의 1분 꿀팁</span>
              <p className="text-xs font-bold text-amber-900 mt-0.5">
                {currentUnit?.tip}
              </p>
            </div>
          </div>

        </div>

        {/* 우측: 유튜브 영상 플레이어 */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 flex flex-col justify-between space-y-4">
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full">
                YouTube 강의
              </span>
              <h4 className="text-base font-black text-slate-800 font-jua mt-1.5 line-clamp-1">
                {currentUnit?.videoTitle}
              </h4>
            </div>

            {/* 교사용 동영상 링크 수정 버튼 */}
            <button
              onClick={() => {
                setNewVideoInput(activeVideoId);
                setIsEditVideoOpen(true);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center space-x-1"
            >
              <span>⚙️</span>
              <span>영상 링크 변경</span>
            </button>
          </div>

          {/* 유튜브 iFrame 컨테이너 */}
          <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-md bg-black border border-slate-800 relative">
            {activeVideoId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?rel=0&modestbranding=1`}
                title="Math Concept Video"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                <span className="text-4xl mb-2">🎬</span>
                <span>설정된 영상이 없습니다. 링크를 등록해주세요.</span>
              </div>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-800">
            <span className="font-bold block mb-1">📺 시청 안내</span>
            전자칠판 전체화면에서 영상을 크게 띄워 학생들과 함께 시청할 수 있습니다.
          </div>

        </div>

      </div>

      {/* 동영상 링크 변경 모달 */}
      {isEditVideoOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-bounce-pop">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-lg font-black text-slate-800 font-jua">
                🎬 단원 유튜브 영상 링크 변경
              </h3>
              <button onClick={() => setIsEditVideoOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleSaveVideo} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1.5">
                  YouTube URL 또는 동영상 ID
                </label>
                <input
                  type="text"
                  placeholder="예: https://www.youtube.com/watch?v=XXXX"
                  value={newVideoInput}
                  onChange={(e) => setNewVideoInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md"
                >
                  저장하기
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditVideoOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm"
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
