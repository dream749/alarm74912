// Infinite Procedural Math Quiz Generator for Grades 2, 4, 6

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateQuestion(grade, unitId) {
  const g = parseInt(grade, 10);
  
  if (g === 2) {
    return generateGrade2Question(unitId);
  } else if (g === 4) {
    return generateGrade4Question(unitId);
  } else {
    return generateGrade6Question(unitId);
  }
}

// ---------------- 2학년 문제 생성기 ----------------
function generateGrade2Question(unitId) {
  if (unitId === 'g2-u1' || !unitId) { // 세 자리 수
    const h = getRandomInt(2, 8);
    const t = getRandomInt(1, 9);
    const o = getRandomInt(1, 9);
    const num = h * 100 + t * 10 + o;
    const targetDigit = ['백', '십', '일'][getRandomInt(0, 2)];
    let ansVal = 0;
    if (targetDigit === '백') ansVal = h * 100;
    if (targetDigit === '십') ansVal = t * 10;
    if (targetDigit === '일') ansVal = o;

    const question = `수 **${num}**에서 **${targetDigit}의 자리** 숫자(${targetDigit === '백' ? h : targetDigit === '십' ? t : o})가 실제로 나타내는 값은 얼마일까요?`;
    const wrong1 = ansVal + 10;
    const wrong2 = (targetDigit === '백' ? h * 10 : targetDigit === '십' ? t : o * 10);
    const wrong3 = (targetDigit === '백' ? h : targetDigit === '십' ? t * 100 : o * 100);
    
    const rawOptions = [ansVal, wrong1, wrong2 === ansVal ? ansVal + 20 : wrong2, wrong3 === ansVal ? ansVal + 100 : wrong3];
    const uniqueOptions = Array.from(new Set(rawOptions));
    while (uniqueOptions.length < 4) {
      uniqueOptions.push(uniqueOptions[0] + uniqueOptions.length * 10);
    }
    const shuffled = shuffle(uniqueOptions);
    const correctIdx = shuffled.indexOf(ansVal);

    return {
      question,
      options: shuffled.map(String),
      correctIndex: correctIdx,
      correctValue: String(ansVal),
      explanation: `${num}에서 ${targetDigit}의 자리 숫자는 ${targetDigit === '백' ? h : targetDigit === '십' ? t : o}이므로 실제 나타내는 값은 ${ansVal}입니다.`,
      hint: `${targetDigit}의 자리에 있는 숫자에 1, 10, 100 중 무엇을 곱해야 하는지 생각해보세요!`
    };
  }

  if (unitId === 'g2-u2') { // 덧셈과 뺄셈
    const isAdd = Math.random() > 0.5;
    if (isAdd) {
      const a = getRandomInt(18, 59);
      const b = getRandomInt(15, 38);
      const ans = a + b;
      const question = `다음 두 자리 수의 덧셈을 계산하세요.\n\n**${a} + ${b} = ?**`;
      const opts = shuffle([ans, ans - 10, ans + 10, ans - 1]);
      return {
        question,
        options: opts.map(String),
        correctIndex: opts.indexOf(ans),
        correctValue: String(ans),
        explanation: `${a} + ${b} = (${Math.floor(a/10)*10} + ${Math.floor(b/10)*10}) + (${a%10} + ${b%10}) = ${ans} 입니다.`,
        hint: '일의 자리에서 10이 넘어가면 십의 자리에 1을 올려주세요!'
      };
    } else {
      const a = getRandomInt(42, 85);
      const b = getRandomInt(16, 39);
      const ans = a - b;
      const question = `다음 두 자리 수의 뺄셈을 계산하세요.\n\n**${a} - ${b} = ?**`;
      const opts = shuffle([ans, ans + 10, ans - 10, ans + 2]);
      return {
        question,
        options: opts.map(String),
        correctIndex: opts.indexOf(ans),
        correctValue: String(ans),
        explanation: `${a} - ${b} = ${ans} 입니다.`,
        hint: '일의 자리에서 뺄 수 없을 때는 십의 자리에서 10을 받아내림합니다.'
      };
    }
  }

  if (unitId === 'g2-u3') { // 시각과 시간
    const hour = getRandomInt(1, 11);
    const minBefore = [10, 15, 20, 5][getRandomInt(0, 3)];
    const currentMin = 60 - minBefore;
    const nextHour = hour + 1;
    const ans = `${nextHour}시 ${minBefore}분 전`;

    const question = `현재 시각이 **${hour}시 ${currentMin}분**일 때, 이 시각을 다르게 읽은 올바른 표현은 무엇일까요?`;
    const wrong1 = `${hour}시 ${minBefore}분 전`;
    const wrong2 = `${nextHour}시 ${currentMin}분 전`;
    const wrong3 = `${hour}시 ${60 - currentMin}분`;
    const opts = shuffle([ans, wrong1, wrong2, wrong3]);

    return {
      question,
      options: opts,
      correctIndex: opts.indexOf(ans),
      correctValue: ans,
      explanation: `${hour}시 ${currentMin}분은 1시간(60분)에서 ${minBefore}분이 모자라므로 [${nextHour}시 ${minBefore}분 전]이라고 읽습니다.`,
      hint: '다음 정각까지 몇 분이 남았는지(60 - 현재 분)를 생각해보세요!'
    };
  }

  if (unitId === 'g2-u4') { // 곱셈구구
    const a = getRandomInt(2, 9);
    const b = getRandomInt(3, 9);
    const ans = a * b;
    const question = `사과가 한 상자에 **${a}개씩 ${b}상자** 있습니다. 사과는 모두 몇 개일까요?\n\n(식: ${a} × ${b})`;
    const opts = shuffle([ans, ans + a, ans - a, (a + 1) * b]);
    return {
      question,
      options: opts.map(String),
      correctIndex: opts.indexOf(ans),
      correctValue: String(ans),
      explanation: `${a}개씩 ${b}묶음이므로 ${a} × ${b} = ${ans}개입니다.`,
      hint: `${a}단을 ${b}번 외워보세요!`
    };
  }

  if (unitId === 'g2-u5') { // 길이 재기
    const len1 = getRandomInt(4, 15);
    const len2 = getRandomInt(3, 12);
    const sum = len1 + len2;
    const question = `빨간 색연필의 길이는 **${len1} cm**이고, 파란 색연필의 길이는 **${len2} cm**입니다. 두 색연필 길이의 합은 몇 cm일까요?`;
    const opts = shuffle([sum, sum + 2, sum - 2, sum + 5]);
    return {
      question,
      options: opts.map(v => `${v} cm`),
      correctIndex: opts.indexOf(sum),
      correctValue: `${sum} cm`,
      explanation: `${len1} cm + ${len2} cm = ${sum} cm 입니다.`,
      hint: 'cm 단위끼리는 숫자만 덧셈해주면 돼요.'
    };
  }

  // g2-u6 표와 그래프
  const numA = getRandomInt(5, 12);
  const numB = getRandomInt(3, 9);
  const diff = Math.abs(numA - numB);
  const question = `우리 반 학생들이 좋아하는 과일을 조사했습니다.\n- 사과: ${numA}명\n- 바나나: ${numB}명\n사과를 좋아하는 학생은 바나나를 좋아하는 학생보다 몇 명 더 많을까요?`;
  const opts = shuffle([diff, diff + 1, diff + 2, diff + 3]);
  return {
    question,
    options: opts.map(v => `${v}명`),
    correctIndex: opts.indexOf(diff),
    correctValue: `${diff}명`,
    explanation: `${numA} - ${numB} = ${diff}명 더 많습니다.`,
    hint: '두 수의 차(큰 수 - 작은 수)를 구합니다.'
  };
}

// ---------------- 4학년 문제 생성기 ----------------
function generateGrade4Question(unitId) {
  if (unitId === 'g4-u1' || !unitId) { // 큰 수
    const eok = getRandomInt(12, 85);
    const man = getRandomInt(1000, 9500);
    const question = `**1억이 ${eok}개**, **1만이 ${man}개**인 수는 얼마일까요?`;
    const ans = `${eok}억 ${man}만`;
    const wrong1 = `${eok * 10}억 ${man}만`;
    const wrong2 = `${eok}억 ${man * 10}만`;
    const wrong3 = `${eok + 5}억 ${man}만`;
    const opts = shuffle([ans, wrong1, wrong2, wrong3]);
    return {
      question,
      options: opts,
      correctIndex: opts.indexOf(ans),
      correctValue: ans,
      explanation: `1억이 ${eok}개면 ${eok}억, 1만이 ${man}개면 ${man}만이므로 합치면 [${eok}억 ${man}만]입니다.`,
      hint: '억과 만 단위의 개수를 각각 그대로 붙여서 읽어보세요.'
    };
  }

  if (unitId === 'g4-u2') { // 각도
    const angle1 = getRandomInt(35, 75);
    const angle2 = getRandomInt(40, 65);
    const angle3 = 180 - angle1 - angle2;
    const question = `삼각형의 두 각의 크기가 각각 **${angle1}°**, **${angle2}°**일 때, 나머지 한 각의 크기는 몇 도일까요?`;
    const opts = shuffle([angle3, angle3 + 10, angle3 - 10, 180 - angle1]);
    return {
      question,
      options: opts.map(v => `${v}°`),
      correctIndex: opts.indexOf(angle3),
      correctValue: `${angle3}°`,
      explanation: `삼각형의 세 각의 크기의 합은 항상 180°입니다. 따라서 180° - (${angle1}° + ${angle2}°) = ${angle3}° 입니다.`,
      hint: '삼각형의 세 각의 합은 180°라는 점을 이용하세요!'
    };
  }

  if (unitId === 'g4-u3') { // 곱셈과 나눗셈
    const divisor = getRandomInt(12, 28);
    const quotient = getRandomInt(14, 35);
    const remainder = getRandomInt(1, divisor - 1);
    const dividend = divisor * quotient + remainder;
    const question = `어떤 수를 **${divisor}**로 나누었더니 몫이 **${quotient}**이고 나머지가 **${remainder}**였습니다. 어떤 수는 얼마일까요?`;
    const ans = dividend;
    const opts = shuffle([ans, ans + divisor, ans - remainder, divisor * quotient]);
    return {
      question,
      options: opts.map(String),
      correctIndex: opts.indexOf(ans),
      correctValue: String(ans),
      explanation: `검산식: (나누는 수 ${divisor}) × (몫 ${quotient}) + (나머지 ${remainder}) = ${divisor * quotient} + ${remainder} = ${ans} 입니다.`,
      hint: '(나누는 수 × 몫)에 나머지를 더해주면 원래 수를 구할 수 있어요.'
    };
  }

  if (unitId === 'g4-u4') { // 평면도형의 이동
    const turns = [90, 180, 270][getRandomInt(0, 2)];
    const question = `시계 바늘이 돌아가는 방향으로 **${turns}°**만큼 돌리는 것은 시계 반대 방향으로 몇 도 돌리는 것과 모양이 같을까요?`;
    const ans = 360 - turns;
    const opts = shuffle([ans, turns, 180, 360]);
    return {
      question,
      options: opts.map(v => `${v}°`),
      correctIndex: opts.indexOf(ans),
      correctValue: `${ans}°`,
      explanation: `한 바퀴는 360°이므로 시계 방향 ${turns}° 회전은 시계 반대 방향 (360° - ${turns}°) = ${ans}° 회전과 같습니다.`,
      hint: '시계 방향 회전 각도와 시계 반대 방향 회전 각도를 더하면 한 바퀴(360°)가 됩니다.'
    };
  }

  if (unitId === 'g4-u5') { // 분수의 덧셈과 뺄셈
    const den = getRandomInt(5, 12);
    const n1 = getRandomInt(2, den - 2);
    const n2 = getRandomInt(1, den - n1);
    const sum = n1 + n2;
    const question = `분수의 덧셈을 계산하세요.\n\n**\\(\\frac{${n1}}{${den}} + \\frac{${n2}}{${den}} = ?\\)**`;
    const ans = `${sum}/${den}`;
    const wrong1 = `${sum}/${den * 2}`;
    const wrong2 = `${sum + 1}/${den}`;
    const wrong3 = `${Math.abs(n1 - n2)}/${den}`;
    const opts = shuffle([ans, wrong1, wrong2, wrong3]);
    return {
      question,
      options: opts,
      correctIndex: opts.indexOf(ans),
      correctValue: ans,
      explanation: `분모(${den})가 같으므로 분자끼리 더합니다: ${n1} + ${n2} = ${sum} -> ${sum}/${den}`,
      hint: '분모는 그대로 두고 분자끼리만 더합니다!'
    };
  }

  // g4-u6 소수
  const v1 = (getRandomInt(12, 45) / 10).toFixed(1);
  const v2 = (getRandomInt(15, 38) / 10).toFixed(1);
  const ansSum = (parseFloat(v1) + parseFloat(v2)).toFixed(1);
  const question = `소수의 덧셈을 계산하세요.\n\n**${v1} + ${v2} = ?**`;
  const opts = shuffle([ansSum, (parseFloat(ansSum) + 0.1).toFixed(1), (parseFloat(ansSum) - 0.1).toFixed(1), (parseFloat(ansSum) + 1.0).toFixed(1)]);
  return {
    question,
    options: opts,
    correctIndex: opts.indexOf(ansSum),
    correctValue: ansSum,
    explanation: `${v1} + ${v2} = ${ansSum} 입니다. 소수점을 일직선으로 맞추어 계산합니다.`,
    hint: '소수점의 위치를 잘 맞추어 각 자릿수끼리 더합니다.'
  };
}

// ---------------- 6학년 문제 생성기 ----------------
function generateGrade6Question(unitId) {
  if (unitId === 'g6-u1' || !unitId) { // 분수의 나눗셈
    const den1 = getRandomInt(3, 8);
    const num1 = getRandomInt(1, den1 - 1);
    const den2 = getRandomInt(2, 5);
    const num2 = 1;
    // (num1/den1) / (1/den2) = (num1 * den2) / den1
    const top = num1 * den2;
    const bot = den1;
    const question = `분수의 나눗셈을 계산하세요.\n\n**\\(\\frac{${num1}}{${den1}} \\div \\frac{${num2}}{${den2}} = ?\\)**`;
    const ans = `${top}/${bot}`;
    const wrong1 = `${num1 * num2}/${den1 * den2}`;
    const wrong2 = `${top + 1}/${bot}`;
    const wrong3 = `${top}/${bot + 1}`;
    const opts = shuffle([ans, wrong1, wrong2, wrong3]);
    return {
      question,
      options: opts,
      correctIndex: opts.indexOf(ans),
      correctValue: ans,
      explanation: `나눗셈을 역수의 곱셈으로 바꾸면 \\(\\frac{${num1}}{${den1}} \\times \\frac{${den2}}{${num2}} = \\frac{${top}}{${bot}}\\) 입니다.`,
      hint: '나누는 분수의 분자와 분모를 바꾼(역수) 후 곱해주세요!'
    };
  }

  if (unitId === 'g6-u2') { // 각기둥과 각뿔
    const n = getRandomInt(4, 8);
    const names = ['', '', '', '', '사각', '오각', '육각', '칠각', '팔각'];
    const shapeName = `${names[n]}기둥`;
    const edges = 3 * n;
    const faces = n + 2;
    const vertices = 2 * n;
    const targetProp = ['모서리', '꼭짓점', '면'][getRandomInt(0, 2)];
    let ansVal = edges;
    if (targetProp === '꼭짓점') ansVal = vertices;
    if (targetProp === '면') ansVal = faces;

    const question = `**${shapeName}**의 **${targetProp}의 개수**는 모두 몇 개일까요?`;
    const opts = shuffle([ansVal, ansVal + 2, ansVal - 2, n]);
    return {
      question,
      options: opts.map(v => `${v}개`),
      correctIndex: opts.indexOf(ansVal),
      correctValue: `${ansVal}개`,
      explanation: `n각기둥의 면은 (n+2)개, 꼭짓점은 2n개, 모서리는 3n개입니다. 따라서 ${shapeName}(n=${n})의 ${targetProp}은 ${ansVal}개입니다.`,
      hint: `${shapeName}의 밑면 모양이 몇각형인지 먼저 생각해보세요!`
    };
  }

  if (unitId === 'g6-u3') { // 소수의 나눗셈
    const div = getRandomInt(2, 6);
    const quo = getRandomInt(12, 35);
    const dividend = (div * quo / 10).toFixed(1);
    const ans = (quo / 10).toFixed(1);
    const question = `다음 소수의 나눗셈을 계산하세요.\n\n**${dividend} ÷ ${div} = ?**`;
    const opts = shuffle([ans, (parseFloat(ans) * 10).toFixed(1), (parseFloat(ans) + 0.2).toFixed(1), (parseFloat(ans) - 0.2).toFixed(1)]);
    return {
      question,
      options: opts,
      correctIndex: opts.indexOf(ans),
      correctValue: ans,
      explanation: `${dividend} ÷ ${div} = ${ans} 입니다. 소수점의 위치를 몫에 그대로 올려 찍습니다.`,
      hint: '자연수 나눗셈처럼 계산한 뒤 소수점 위치를 맞추어 찍으세요.'
    };
  }

  if (unitId === 'g6-u4') { // 비와 비율 & 백분율
    const total = [20, 25, 40, 50, 100][getRandomInt(0, 4)];
    const part = getRandomInt(2, total / 2);
    const percent = (part / total) * 100;
    const question = `어떤 시험에서 전체 **${total}문제** 중 **${part}문제**를 맞혔습니다. 맞힌 문제의 **백분율(%)**은 얼마일까요?`;
    const ans = `${percent}%`;
    const wrong1 = `${percent + 10}%`;
    const wrong2 = `${(part / total).toFixed(2)}%`;
    const wrong3 = `${percent - 5}%`;
    const opts = shuffle([ans, wrong1, wrong2, wrong3]);
    return {
      question,
      options: opts,
      correctIndex: opts.indexOf(ans),
      correctValue: ans,
      explanation: `백분율 = (비교하는 양 ÷ 기준량) × 100 = (${part} ÷ ${total}) × 100 = ${percent}% 입니다.`,
      hint: '맞힌 개수를 전체 개수로 나눈 뒤 100을 곱해보세요.'
    };
  }

  if (unitId === 'g6-u5') { // 원의 넓이
    const r = [2, 3, 4, 5, 10][getRandomInt(0, 4)];
    const pi = 3.14;
    const area = (r * r * pi).toFixed(2);
    const question = `**반지름이 ${r} cm**인 원의 넓이를 구하세요. (원주율: 3.14)`;
    const ans = `${parseFloat(area)} cm²`;
    const wrong1 = `${(2 * r * pi).toFixed(2)} cm²`;
    const wrong2 = `${(r * r * 3).toFixed(2)} cm²`;
    const wrong3 = `${(r * pi).toFixed(2)} cm²`;
    const opts = shuffle([ans, wrong1, wrong2, wrong3]);
    return {
      question,
      options: opts,
      correctIndex: opts.indexOf(ans),
      correctValue: ans,
      explanation: `원의 넓이 = 반지름 × 반지름 × 원주율 = ${r} × ${r} × 3.14 = ${parseFloat(area)} cm² 입니다.`,
      hint: '원의 넓이 공식은 (반지름 × 반지름 × 3.14)입니다. 지름이 아닌 반지름을 넣어야 해요!'
    };
  }

  // g6-u6 직육면체의 겉넓이와 부피
  const w = getRandomInt(3, 6);
  const l = getRandomInt(4, 7);
  const h = getRandomInt(2, 5);
  const vol = w * l * h;
  const question = `가로 **${w} cm**, 세로 **${l} cm**, 높이 **${h} cm**인 직육면체의 **부피**는 몇 cm³일까요?`;
  const opts = shuffle([vol, vol + 10, (w + l + h) * 4, (w * l + l * h + w * h) * 2]);
  return {
    question,
    options: opts.map(v => `${v} cm³`),
    correctIndex: opts.indexOf(vol),
    correctValue: `${vol} cm³`,
    explanation: `직육면체의 부피 = 가로 × 세로 × 높이 = ${w} × ${l} × ${h} = ${vol} cm³ 입니다.`,
    hint: '부피는 세 모서리의 길이(가로, 세로, 높이)를 모두 곱합니다.'
  };
}
