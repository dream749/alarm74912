// Mathematics Curriculum Data for Grades 2, 4, 6
// Contains core concepts, interactive formulas/diagrams, video recommendations, and quiz generators

export const CURRICULUM_DATA = {
  2: [
    {
      id: 'g2-u1',
      title: '1. 세 자리 수',
      tag: '수와 연산',
      concept: '백(100), 십(10), 일(1)의 자릿값을 이해하고 100씩, 10씩, 1씩 뛰어세기를 배웁니다.',
      formula: '345 = 300(백의 자리) + 40(십의 자리) + 5(일의 자리)',
      keyPoints: [
        '100이 3개, 10이 4개, 1이 5개이면 345입니다.',
        '자릿값의 위치에 따라 숫자가 나타내는 실제 값이 달라집니다.',
        '세 자리 수의 크기를 비교할 때는 백의 자리 → 십의 자리 → 일의 자리 순서로 비교합니다.'
      ],
      diagramType: 'placeValueBlocks',
      diagramData: { hundreds: 3, tens: 4, ones: 5 },
      videoId: 'e-gC36W6N6Y', // 초등 2학년 수학 세 자리 수
      videoTitle: '[EBS 초등] 2학년 수학 - 세 자리 수의 자릿값과 크기 비교',
      tip: '백 모형 1개는 십 모형 10개, 일 모형 100개와 같아요!'
    },
    {
      id: 'g2-u2',
      title: '2. 덧셈과 뺄셈 (두 자리 수)',
      tag: '수와 연산',
      concept: '받아올림이 있는 덧셈과 받아내림이 있는 뺄셈을 10의 보수를 활용하여 해결합니다.',
      formula: '28 + 15 = (20 + 10) + (8 + 5) = 30 + 13 = 43',
      keyPoints: [
        '일의 자리 수끼리의 합이 10이 되거나 넘으면 십의 자리로 1을 받아올립니다.',
        '일의 자리에서 뺄 수 없을 때는 십의 자리에서 10을 받아내려 계산합니다.',
        '10 만들기(보수)를 이용하면 암산도 쉬워집니다. (예: 8+7 = 8+2+5 = 15)'
      ],
      diagramType: 'additionTenFrame',
      diagramData: { num1: 28, num2: 15, sum: 43 },
      videoId: 'pX5B_bK0K6s',
      videoTitle: '[초등 수학] 받아올림이 있는 두 자리 수 덧셈 완전 정복',
      tip: '일의 자리를 먼저 더하고 10이 넘으면 십의 자리에 1을 쏙 올려주세요!'
    },
    {
      id: 'g2-u3',
      title: '3. 시각과 시간',
      tag: '측정',
      concept: '시계의 짧은바늘(시)과 긴바늘(분)을 읽고, 몇 시 몇 분 전과 걸린 시간을 구합니다.',
      formula: '1시간 = 60분 / 하루 = 24시간 (오전 12시간 + 오후 12시간)',
      keyPoints: [
        '짧은바늘이 가리키는 숫자는 [시], 긴바늘이 가리키는 작은 눈금은 [분]입니다.',
        '긴바늘이 숫자 1칸(5분) 갈 때마다 5씩 뛰어셉니다.',
        '3시 50분은 [4시 10분 전]이라고도 읽습니다.'
      ],
      diagramType: 'clockDisplay',
      diagramData: { hours: 3, minutes: 50 },
      videoId: 'FmUv5Z8D9m0',
      videoTitle: '[초등 2학년] 시계 보기와 몇 시 몇 분 전 완벽 정리',
      tip: '긴바늘이 12를 가리키면 정각! 긴바늘이 6을 가리키면 30분(반)이에요.'
    },
    {
      id: 'g2-u4',
      title: '4. 곱셈구구',
      tag: '수와 연산',
      concept: '같은 수를 여러 번 더하는 묶어 세기를 곱셈식으로 나타내고 2~9단을 익힙니다.',
      formula: '4씩 3묶음 = 4 + 4 + 4 = 4 × 3 = 12',
      keyPoints: [
        '곱셈은 같은 수를 여러 번 반복해서 더하는 것(동수누가)입니다.',
        '4의 3배는 4 × 3으로 씁니다.',
        '곱하는 순서가 바뀌어도 결과는 같습니다. (4 × 3 = 3 × 4 = 12)'
      ],
      diagramType: 'multiplicationGrid',
      diagramData: { rows: 3, cols: 4, val: 12 },
      videoId: '9K5Z-V8KkHw',
      videoTitle: '[구구단송] 신나게 외우는 2단부터 9단 곱셈구구',
      tip: '곱셈은 "몇 개씩 몇 묶음"인지 생각하면 쉬워요!'
    },
    {
      id: 'g2-u5',
      title: '5. 길이 재기 (cm 단위)',
      tag: '측정',
      concept: '자를 이용하여 1 cm 단위를 알고 여러 가지 물건의 길이를 바르게 측정합니다.',
      formula: '물건의 끝을 자의 눈금 0에 맞추고 다른 쪽 끝의 눈금을 읽습니다.',
      keyPoints: [
        '1 cm(센티미터)는 작은 길이의 기본 단위입니다.',
        '길이를 잴 때는 물건의 한쪽 끝을 자의 0 눈금에 정확히 맞춥니다.',
        '눈금 사이에 있을 때는 "약 몇 cm"라고 어림하여 읽습니다.'
      ],
      diagramType: 'rulerMeasure',
      diagramData: { lengthCm: 7 },
      videoId: 'dQw4w9WgXcQ',
      videoTitle: '[초등 2학년 수학] 자로 길이 재기 및 어림하기',
      tip: '자의 0부터 시작하는 걸 잊지 마세요!'
    },
    {
      id: 'g2-u6',
      title: '6. 표와 그래프',
      tag: '자료와 가능성',
      concept: '자료를 기준에 따라 분류하여 표로 정리하고 O, X 또는 그림 그래프로 나타냅니다.',
      formula: '표: 항목별 개수를 숫자로 정리 / 그래프: 한눈에 크기를 비교하기 쉽게 그림으로 표시',
      keyPoints: [
        '자료를 겹치거나 빠뜨리지 않고 세기 위해 표를 만듭니다.',
        '그래프로 나타내면 어떤 항목이 가장 많고 적은지 한눈에 알 수 있습니다.',
        '합계가 전체 자료의 개수와 일치하는지 꼭 확인합니다.'
      ],
      diagramType: 'simpleGraph',
      diagramData: { items: [{ name: '사과', count: 5 }, { name: '바나나', count: 8 }, { name: '포도', count: 4 }] },
      videoId: 'kJQP7kiw5Fk',
      videoTitle: '[초등 2학년] 표와 그래프 쉽게 그리기',
      tip: '센 것은 선을 그어가며 지우면 빠뜨리지 않아요!'
    }
  ],

  4: [
    {
      id: 'g4-u1',
      title: '1. 큰 수 (만, 억, 조)',
      tag: '수와 연산',
      concept: '1000이 10개인 만(10,000)부터 억, 조 단위의 큰 수를 읽고 쓰고 자릿값을 이해합니다.',
      formula: '1조 = 10,000억 = 100,000,000만 = 1,000,000,000,000',
      keyPoints: [
        '우리나라 수 단위는 뒤에서부터 4자리(일, 만, 억, 조)씩 끊어 읽습니다.',
        '10배씩 커질 때마다 자리수가 왼쪽으로 한 칸씩 올라갑니다.',
        '큰 수의 크기를 비교할 때는 자릿수가 많은 수가 더 큽니다.'
      ],
      diagramType: 'bigPlaceValue',
      diagramData: { value: '45,820,000,000', read: '458억 2000만' },
      videoId: '5qap5aO4i9A',
      videoTitle: '[EBS 초등] 4학년 수학 - 큰 수(만, 억, 조) 4자리씩 끊어 읽기',
      tip: '뒤에서부터 네 자리마다 쉼표나 띄어쓰기를 하면 절대 안 틀려요!'
    },
    {
      id: 'g4-u2',
      title: '2. 각도와 삼각형',
      tag: '도형과 측정',
      concept: '각도기로 각의 크기를 재고, 예각·직각·둔각을 구분하며 삼각형의 세 각의 합을 구합니다.',
      formula: '삼각형의 세 각의 크기의 합 = 180° / 사각형의 네 각의 합 = 360°',
      keyPoints: [
        '직각(90°)보다 작은 각은 예각, 90°보다 크고 180°보다 작은 각은 둔각입니다.',
        '삼각형을 세 조각으로 잘라 모으면 일직선(180°)이 됩니다.',
        '각도기의 밑금과 꼭짓점을 정확히 맞추고 밑금이 닿은 0쪽 눈금을 읽습니다.'
      ],
      diagramType: 'angleProtractor',
      diagramData: { angle: 120, type: '둔각' },
      videoId: 'kXYiU_JCYtU',
      videoTitle: '[초등 4학년] 각도 재기와 삼각형 내각의 합 180도',
      tip: '0도 눈금이 안쪽에 있는지 바깥쪽에 있는지 꼭 확인하세요!'
    },
    {
      id: 'g4-u3',
      title: '3. 곱셈과 나눗셈',
      tag: '수와 연산',
      concept: '세 자리 수 × 두 자리 수와 (두·세 자리 수) ÷ (두 자리 수)의 계산 원리를 이해합니다.',
      formula: '검산식: (나누는 수) × (몫) + (나머지) = (나누어지는 수)',
      keyPoints: [
        '나눗셈의 나머지는 항상 나누는 수보다 작아야 합니다. (나머지 < 나누는 수)',
        '몫을 어림해 본 후 곱셈을 통해 알맞은 몫을 찾습니다.',
        '검산식을 이용해 계산이 바르게 되었는지 스스로 점검합니다.'
      ],
      diagramType: 'divisionModel',
      diagramData: { dividend: 468, divisor: 15, quotient: 31, remainder: 3 },
      videoId: 'OPf0YTMRnyw',
      videoTitle: '[초등 4학년 수학] 두 자리 수로 나누기 꿀팁과 검산법',
      tip: '나머지가 나누는 수보다 크다면 몫을 1 더 크게 올려야 해요!'
    },
    {
      id: 'g4-u4',
      title: '4. 평면도형의 이동',
      tag: '도형',
      concept: '도형을 밀기(평행이동), 뒤집기(대칭), 돌리기(회전) 했을 때의 모양과 위치 변화를 파악합니다.',
      formula: '90° 돌리기: 시계방향 1/4바퀴 / 180° 돌리기: 반바퀴 / 360° 돌리기: 제자리',
      keyPoints: [
        '밀기: 모양과 방향은 그대로이고 위치만 이동합니다.',
        '뒤집기: 왼쪽↔오른쪽 또는 위↔아래 방향이 바뀝니다.',
        '돌리기: 도형의 기준점을 중심으로 각도만큼 회전합니다.'
      ],
      diagramType: 'transformShape',
      diagramData: { shape: 'F', operation: 'rotate90' },
      videoId: 'fJ9rUzIMcZQ',
      videoTitle: '[초등 4학년] 평면도형 밀기, 뒤집기, 돌리기 쉽게 푸는 비법',
      tip: '도형의 특정 꼭짓점 하나를 정해서 그 점이 어디로 이동했는지 따라가 보세요!'
    },
    {
      id: 'g4-u5',
      title: '5. 분수의 덧셈과 뺄셈',
      tag: '수와 연산',
      concept: '분모가 같은 분수의 덧셈과 뺄셈, 대분수와 가분수의 변환 및 계산 원리를 익힙니다.',
      formula: '대분수 덧셈: (자연수는 자연수끼리) + (분수는 분수끼리)',
      keyPoints: [
        '분모가 같은 분수는 분자끼리만 더하거나 뺍니다.',
        '분자의 합이 분모보다 크면 가분수를 대분수로 바꾸어 자연수 부분에 1을 더합니다.',
        '대분수의 뺄셈에서 분자끼리 뺄 수 없을 때는 자연수에서 1을 가분수로 받아내림합니다.'
      ],
      diagramType: 'fractionBar',
      diagramData: { den: 7, num1: 3, num2: 2, sum: 5 },
      videoId: '7wtfhZwyrcc',
      videoTitle: '[초등 4학년] 분모가 같은 분수의 덧셈과 뺄셈 완성',
      tip: '분모는 그대로 두고 분자만 계산한다는 점을 꼭 기억해요!'
    },
    {
      id: 'g4-u6',
      title: '6. 소수의 덧셈과 뺄셈',
      tag: '수와 연산',
      concept: '소수 두 자리 수와 소수 세 자리 수를 이해하고 소수점 자리를 맞추어 계산합니다.',
      formula: '1.25 + 0.8 = 1.25 + 0.80 = 2.05 (소수점 맞추기)',
      keyPoints: [
        '소수는 소수점을 기준으로 같은 자리의 수끼리 계산합니다.',
        '빈 자리에는 0이 있다고 생각하고 계산합니다.',
        '계산 결과의 끝자리 0은 생략할 수 있습니다. (예: 2.50 = 2.5)'
      ],
      diagramType: 'decimalGrid',
      diagramData: { val1: '1.25', val2: '0.80', sum: '2.05' },
      videoId: 'ZbZSe6N_BXs',
      videoTitle: '[초등 4학년] 소수 두 자리 수와 소수의 덧셈 뺄셈',
      tip: '소수점 위치를 일직선으로 딱 맞추고 시작하세요!'
    }
  ],

  6: [
    {
      id: 'g6-u1',
      title: '1. 분수의 나눗셈',
      tag: '수와 연산',
      concept: '분수 나누기 분수를 분수의 곱셈으로 바꾸어 역수를 곱해 해결하는 원리를 마스터합니다.',
      formula: '$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} = \\frac{a \\times d}{b \\times c}$',
      keyPoints: [
        '나누는 분수의 분모와 분자를 맞바꾼 역수를 곱합니다.',
        '대분수는 반드시 가분수로 먼저 바꾼 후 역수를 취합니다.',
        '약분이 가능한 것은 곱하기 전에 미리 약분하면 계산이 훨씬 간단해집니다.'
      ],
      diagramType: 'fractionDivisionModel',
      diagramData: { num1: '3/4', num2: '1/8', result: '6' },
      videoId: 'RgKAFK5djSk',
      videoTitle: '[EBS 초등] 6학년 수학 - 분수의 나눗셈 역수 곱셈 원리',
      tip: '나눗셈 기호는 곱하기로, 뒤의 분수는 위아래를 뒤집어요!'
    },
    {
      id: 'g6-u2',
      title: '2. 각기둥과 각뿔',
      tag: '도형',
      concept: '입체도형인 각기둥과 각뿔의 밑면, 옆면, 꼭짓점, 모서리의 개수 및 전개도를 탐구합니다.',
      formula: 'n각기둥: 면 = n+2개, 꼭짓점 = 2n개, 모서리 = 3n개 / n각뿔: 면 = n+1개, 꼭짓점 = n+1개, 모서리 = 2n개',
      keyPoints: [
        '각기둥은 서로 평행하고 합동인 두 밑면을 가지며 옆면은 모두 직사각형입니다.',
        '각뿔은 밑면이 1개이고 옆면은 모두 삼각형입니다.',
        '전개도를 접었을 때 서로 맞닿는 모서리의 길이는 같아야 합니다.'
      ],
      diagramType: 'prismNet3D',
      diagramData: { type: '삼각기둥', faces: 5, vertices: 6, edges: 9 },
      videoId: 'JGwWNGJdvx8',
      videoTitle: '[초등 6학년] 각기둥과 각뿔 완벽 구별 및 전개도 분석',
      tip: '밑면의 모양(삼각형, 사각형, 오각형...)에 따라 기둥과 뿔의 이름이 결정돼요!'
    },
    {
      id: 'g6-u3',
      title: '3. 소수의 나눗셈',
      tag: '수와 연산',
      concept: '소수점 위치를 자연수의 나눗셈처럼 10배, 100배 이동하여 몫과 나머지를 정확히 구합니다.',
      formula: '$7.56 \\div 1.8 = 75.6 \\div 18 = 4.2$',
      keyPoints: [
        '나누는 수와 나누어지는 수의 소수점을 똑같이 오른쪽으로 옮깁니다.',
        '몫의 소수점은 옮겨진 소수점의 위치에 맞추어 찍습니다.',
        '남는 나머지의 소수점은 원래 처음 소수점 위치를 그대로 내려서 찍습니다.'
      ],
      diagramType: 'decimalDivisionShift',
      diagramData: { val1: 7.56, val2: 1.8, quotient: 4.2 },
      videoId: 'C0DPdy98e4c',
      videoTitle: '[초등 6학년] 소수의 나눗셈 소수점 이동과 나머지 구하기',
      tip: '몫의 소수점은 옮긴 자리, 나머지의 소수점은 원래 자리에 찍는 것이 핵심!'
    },
    {
      id: 'g6-u4',
      title: '4. 비와 비율 & 백분율',
      tag: '규칙성과 문제해결',
      concept: '두 양의 크기를 비교하는 비(A:B), 비율(기준량에 대한 비교하는 양), 백분율(%)을 배웁니다.',
      formula: '비율 = $\\frac{\\text{비교하는 양}}{\\text{기준량}}$, 백분율(\\%) = 비율 $\\times 100$',
      keyPoints: [
        '"A 대 B"에서 뒤에 있는 B가 기준량, 앞에 있는 A가 비교하는 양입니다.',
        '기준량에 대한 비교하는 양의 비 = A : B',
        '백분율(%)은 기준량을 100으로 볼 때의 비율입니다.'
      ],
      diagramType: 'ratioBar',
      diagramData: { compare: 3, base: 4, ratio: 0.75, percent: 75 },
      videoId: 'kffacxfA7G4',
      videoTitle: '[초등 6학년] 비와 비율, 백분율 한 번에 끝내기',
      tip: '~에 대한 이라는 말이 붙은 쪽이 언제나 뒤(기준량, 분모)로 갑니다!'
    },
    {
      id: 'g6-u5',
      title: '5. 원의 넓이',
      tag: '측정',
      concept: '원주(원의 둘레), 원주율($\\pi \\approx 3.14$), 그리고 원의 넓이 공식을 유도하고 계산합니다.',
      formula: '원주 = 지름 $\\times$ 원주율 / 원의 넓이 = 반지름 $\\times$ 반지름 $\\times$ 원주율($\\approx 3.14$)',
      keyPoints: [
        '원주율은 지름에 대한 원주의 비율로 약 3.14입니다.',
        '원을 한없이 잘게 잘라 이어붙이면 가로가 (원주의 반), 세로가 (반지름)인 직사각형이 됩니다.',
        '지름과 반지름을 혼동하지 않도록 문제를 꼼꼼히 읽습니다.'
      ],
      diagramType: 'circleToRect',
      diagramData: { radius: 5, pi: 3.14, area: 78.5 },
      videoId: 'M7lc1UVf-VE',
      videoTitle: '[초등 6학년 수학] 원주율과 원의 넓이 공식 유도 완벽 이해',
      tip: '지름이 주어졌다면 꼭 2로 나누어 반지름을 구한 후 계산하세요!'
    },
    {
      id: 'g6-u6',
      title: '6. 직육면체의 겉넓이와 부피',
      tag: '측정',
      concept: '직육면체와 정육면체의 겉넓이(여섯 면의 합)와 부피($1\\text{ cm}^3, 1\\text{ m}^3$)를 계산합니다.',
      formula: '겉넓이 = $(가로\\times세로 + 세로\\times높이 + 가로\\times높이) \\times 2$ / 부피 = 가로 $\\times$ 세로 $\\times$ 높이',
      keyPoints: [
        '마주보는 세 쌍의 면이 각각 합동이므로 세 면의 넓이를 더한 후 2배 합니다.',
        '부피 단위: $1\\text{ m}^3 = 1,000,000\\text{ cm}^3$ (100만 배)',
        '정육면체의 부피 = 한 모서리의 길이 $\\times$ 한 모서리 $\\times$ 한 모서리'
      ],
      diagramType: 'cuboid3D',
      diagramData: { w: 4, l: 5, h: 6, vol: 120, surface: 148 },
      videoId: 'fRh_vgS2dFE',
      videoTitle: '[초등 6학년] 직육면체 겉넓이와 부피 쉽게 구하는 꿀공식',
      tip: '단위가 cm인지 m인지 꼭 확인하고 계산하세요!'
    }
  ]
};
