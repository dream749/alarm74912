// Default Student Rosters for Grades 2, 4, 6
// Teachers can add, edit, remove students or modify praise counts anytime

export const DEFAULT_STUDENTS = {
  2: [
    { id: 's2-1', name: '김민준', avatar: '🐱', items: { star: 4, diamond: 2, heart: 5, candy: 3, medal: 1 } },
    { id: 's2-2', name: '이서연', avatar: '🐰', items: { star: 6, diamond: 3, heart: 4, candy: 5, medal: 2 } },
    { id: 's2-3', name: '박도윤', avatar: '🐶', items: { star: 3, diamond: 1, heart: 6, candy: 4, medal: 1 } },
    { id: 's2-4', name: '최하은', avatar: '🐻', items: { star: 5, diamond: 4, heart: 3, candy: 6, medal: 2 } },
    { id: 's2-5', name: '정지호', avatar: '🐼', items: { star: 7, diamond: 2, heart: 5, candy: 3, medal: 1 } },
    { id: 's2-6', name: '강수아', avatar: '🦊', items: { star: 4, diamond: 5, heart: 4, candy: 5, medal: 3 } },
    { id: 's2-7', name: '조예준', avatar: '🦁', items: { star: 5, diamond: 2, heart: 3, candy: 4, medal: 1 } },
    { id: 's2-8', name: '윤지우', avatar: '🐨', items: { star: 6, diamond: 3, heart: 6, candy: 5, medal: 2 } },
    { id: 's2-9', name: '장유준', avatar: '🐯', items: { star: 3, diamond: 2, heart: 4, candy: 3, medal: 1 } },
    { id: 's2-10', name: '임채원', avatar: '🦄', items: { star: 8, diamond: 4, heart: 7, candy: 6, medal: 3 } }
  ],
  4: [
    { id: 's4-1', name: '김태윤', avatar: '🚀', items: { star: 5, diamond: 3, heart: 4, candy: 2, medal: 2 } },
    { id: 's4-2', name: '박시은', avatar: '⭐', items: { star: 7, diamond: 5, heart: 6, candy: 4, medal: 3 } },
    { id: 's4-3', name: '이현우', avatar: '⚡', items: { star: 4, diamond: 2, heart: 5, candy: 3, medal: 1 } },
    { id: 's4-4', name: '정다은', avatar: '🎨', items: { star: 6, diamond: 4, heart: 5, candy: 5, medal: 2 } },
    { id: 's4-5', name: '최우진', avatar: '🎮', items: { star: 5, diamond: 3, heart: 4, candy: 6, medal: 2 } },
    { id: 's4-6', name: '한소율', avatar: '📚', items: { star: 8, diamond: 6, heart: 7, candy: 5, medal: 4 } },
    { id: 's4-7', name: '송민재', avatar: '⚽', items: { star: 4, diamond: 3, heart: 3, candy: 4, medal: 1 } },
    { id: 's4-8', name: '오유나', avatar: '🎵', items: { star: 6, diamond: 4, heart: 6, candy: 5, medal: 2 } }
  ],
  6: [
    { id: 's6-1', name: '강동원', avatar: '🌟', items: { star: 7, diamond: 5, heart: 6, candy: 4, medal: 3 } },
    { id: 's6-2', name: '문채영', avatar: '🏆', items: { star: 9, diamond: 7, heart: 8, candy: 6, medal: 5 } },
    { id: 's6-3', name: '서준혁', avatar: '🎯', items: { star: 6, diamond: 4, heart: 5, candy: 3, medal: 2 } },
    { id: 's6-4', name: '안지민', avatar: '🧩', items: { star: 8, diamond: 6, heart: 7, candy: 5, medal: 4 } },
    { id: 's6-5', name: '류성민', avatar: '🔬', items: { star: 5, diamond: 3, heart: 4, candy: 4, medal: 2 } },
    { id: 's6-6', name: '황은서', avatar: '🪐', items: { star: 7, diamond: 5, heart: 6, candy: 5, medal: 3 } },
    { id: 's6-7', name: '배진호', avatar: '💡', items: { star: 6, diamond: 4, heart: 5, candy: 4, medal: 2 } },
    { id: 's6-8', name: '고가은', avatar: '👑', items: { star: 10, diamond: 8, heart: 9, candy: 7, medal: 6 } }
  ]
};

export const REWARD_ITEMS = [
  { type: 'star', name: '별똥별', icon: '⭐', color: '#FBBF24', score: 1 },
  { type: 'diamond', name: '빛나는 다이아', icon: '💎', color: '#38BDF8', score: 2 },
  { type: 'heart', name: '따뜻한 하트', icon: '❤️', color: '#F43F5E', score: 1 },
  { type: 'candy', name: '달콤한 사탕', icon: '🍬', color: '#EC4899', score: 1 },
  { type: 'medal', name: '황금 메달', icon: '🥇', color: '#EAB308', score: 3 }
];
