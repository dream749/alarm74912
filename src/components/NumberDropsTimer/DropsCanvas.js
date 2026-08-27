// Canvas 2D Physics & Number Bubble Synthesis Engine

export class DropsEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.options = options;
    this.bubbles = [];
    this.particles = [];
    this.animationFrameId = null;
    this.isRunning = false;
    this.spawnTimer = null;
    this.draggedBubble = null;
    this.dragOffset = { x: 0, y: 0 };
    this.grade = options.grade || 2;
    this.mode = options.mode || 'sum10'; // sum10, sum20, mul, sum100, fraction, decimal, custom
    this.customTarget = options.customTarget || 10;
    this.onMergeCallback = options.onMerge || null;
    this.onPopCallback = options.onPop || null;

    this.initEvents();
  }

  setGrade(grade) {
    this.grade = parseInt(grade, 10);
    if (this.grade === 2) this.mode = 'sum10';
    else if (this.grade === 4) this.mode = 'sum100';
    else if (this.grade === 6) this.mode = 'fraction';
  }

  setMode(mode, customTarget = 10) {
    this.mode = mode;
    this.customTarget = customTarget;
  }

  initEvents() {
    const handlePointerDown = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const x = (clientX - rect.left) * (this.canvas.width / rect.width);
      const y = (clientY - rect.top) * (this.canvas.height / rect.height);

      for (let i = this.bubbles.length - 1; i >= 0; i--) {
        const b = this.bubbles[i];
        const dist = Math.hypot(b.x - x, b.y - y);
        if (dist <= b.radius) {
          this.draggedBubble = b;
          this.dragOffset = { x: b.x - x, y: b.y - y };
          b.isDragged = true;
          if (window.soundManager) window.soundManager.playPop();
          break;
        }
      }
    };

    const handlePointerMove = (e) => {
      if (!this.draggedBubble) return;
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const x = (clientX - rect.left) * (this.canvas.width / rect.width);
      const y = (clientY - rect.top) * (this.canvas.height / rect.height);

      this.draggedBubble.x = x + this.dragOffset.x;
      this.draggedBubble.y = y + this.dragOffset.y;

      // 드래그 중인 방울이 다른 방울과 닿으면 즉시 합성 시도
      this.checkMergeForBubble(this.draggedBubble);
    };

    const handlePointerUp = () => {
      if (this.draggedBubble) {
        this.draggedBubble.isDragged = false;
        this.draggedBubble = null;
      }
    };

    this.canvas.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);

    this.canvas.addEventListener('touchstart', handlePointerDown, { passive: false });
    window.addEventListener('touchmove', handlePointerMove, { passive: false });
    window.addEventListener('touchend', handlePointerUp);
  }

  // 방울 생성 알고리즘
  spawnBubble() {
    const w = this.canvas.width;
    const h = this.canvas.height;
    const radius = Math.floor(Math.random() * 8) + 38; // 38~46px
    const x = Math.random() * (w - radius * 2) + radius;
    const y = h + radius;

    let value = 1;
    let label = '1';
    let color = '#3B82F6';

    if (this.mode === 'sum10') {
      value = Math.floor(Math.random() * 9) + 1; // 1~9
      label = String(value);
      const colors = ['#EF4444', '#F97316', '#F59E0B', '#10B981', '#06B6D4', '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899'];
      color = colors[value - 1];
    } else if (this.mode === 'sum20') {
      value = Math.floor(Math.random() * 19) + 1; // 1~19
      label = String(value);
      color = '#10B981';
    } else if (this.mode === 'sum100') {
      const candidates = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90];
      value = candidates[Math.floor(Math.random() * candidates.length)];
      label = String(value);
      color = '#0284C7';
    } else if (this.mode === 'mul') {
      value = Math.floor(Math.random() * 8) + 2; // 2~9
      label = `×${value}`;
      color = '#8B5CF6';
    } else if (this.mode === 'fraction') {
      const fractions = [
        { label: '1/4', val: 0.25 },
        { label: '2/4', val: 0.5 },
        { label: '3/4', val: 0.75 },
        { label: '1/2', val: 0.5 },
        { label: '1/3', val: 0.333 },
        { label: '2/3', val: 0.667 },
        { label: '1/5', val: 0.2 },
        { label: '4/5', val: 0.8 }
      ];
      const item = fractions[Math.floor(Math.random() * fractions.length)];
      value = item.val;
      label = item.label;
      color = '#7C3AED';
    } else if (this.mode === 'decimal') {
      const decimals = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
      value = decimals[Math.floor(Math.random() * decimals.length)];
      label = String(value);
      color = '#DB2777';
    } else {
      // custom
      value = Math.floor(Math.random() * (this.customTarget - 1)) + 1;
      label = String(value);
      color = '#F59E0B';
    }

    this.bubbles.push({
      id: Math.random().toString(36).substr(2, 9),
      x,
      y,
      radius,
      vy: -(Math.random() * 1.2 + 0.8), // 위로 떠오르는 속도
      vx: (Math.random() - 0.5) * 1.2,
      wobbleOffset: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.03 + 0.02,
      value,
      label,
      color,
      isMerged: false,
      isDragged: false,
      pulse: 0
    });
  }

  // 두 방울의 합성 규칙 검증
  canMerge(b1, b2) {
    if (b1.id === b2.id) return false;

    if (this.mode === 'sum10') {
      return b1.value + b2.value === 10;
    }
    if (this.mode === 'sum20') {
      return b1.value + b2.value === 20;
    }
    if (this.mode === 'sum100') {
      return b1.value + b2.value === 100;
    }
    if (this.mode === 'fraction') {
      return Math.abs((b1.value + b2.value) - 1.0) < 0.05; // 합쳐서 1 완성
    }
    if (this.mode === 'decimal') {
      return Math.abs((b1.value + b2.value) - 1.0) < 0.01; // 0.3 + 0.7 = 1.0
    }
    if (this.mode === 'mul') {
      return true; // 곱셈 결합
    }
    // custom
    return b1.value + b2.value === this.customTarget;
  }

  // 두 방울 합체 실행
  mergeBubbles(b1, b2) {
    const idx1 = this.bubbles.indexOf(b1);
    const idx2 = this.bubbles.indexOf(b2);
    if (idx1 === -1 || idx2 === -1) return;

    const midX = (b1.x + b2.x) / 2;
    const midY = (b1.y + b2.y) / 2;
    let newLabel = '';
    let newValue = 0;
    let newColor = '#F59E0B'; // 골드

    if (this.mode === 'sum10') {
      newValue = 10;
      newLabel = '🌟 10';
      newColor = '#F59E0B';
    } else if (this.mode === 'sum20') {
      newValue = 20;
      newLabel = '🌟 20';
      newColor = '#10B981';
    } else if (this.mode === 'sum100') {
      newValue = 100;
      newLabel = '💎 100';
      newColor = '#3B82F6';
    } else if (this.mode === 'fraction' || this.mode === 'decimal') {
      newValue = 1;
      newLabel = '✨ 1.0 (완성)';
      newColor = '#8B5CF6';
    } else if (this.mode === 'mul') {
      newValue = b1.value * b2.value;
      newLabel = `⚡ ${newValue}`;
      newColor = '#EC4899';
    } else {
      newValue = this.customTarget;
      newLabel = `👑 ${this.customTarget}`;
      newColor = '#F59E0B';
    }

    // 파티클 생성
    this.createMergeParticles(midX, midY, newColor);

    // 새 방울 삽입
    const newBubble = {
      id: Math.random().toString(36).substr(2, 9),
      x: midX,
      y: midY,
      radius: Math.max(b1.radius, b2.radius) * 1.2,
      vy: -(Math.random() * 0.8 + 0.5),
      vx: (Math.random() - 0.5) * 0.8,
      wobbleOffset: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.03,
      value: newValue,
      label: newLabel,
      color: newColor,
      isMerged: true,
      isDragged: false,
      pulse: 1.0
    };

    // 기존 2개 제거 후 1개 추가
    this.bubbles = this.bubbles.filter(b => b.id !== b1.id && b.id !== b2.id);
    this.bubbles.push(newBubble);

    if (window.soundManager) window.soundManager.playMerge();
    if (this.onMergeCallback) {
      this.onMergeCallback(newBubble, b1, b2);
    }
  }

  checkMergeForBubble(target) {
    for (let i = 0; i < this.bubbles.length; i++) {
      const other = this.bubbles[i];
      if (other.id === target.id) continue;

      const dist = Math.hypot(other.x - target.x, other.y - target.y);
      if (dist < target.radius + other.radius + 15) {
        if (this.canMerge(target, other)) {
          this.mergeBubbles(target, other);
          break;
        }
      }
    }
  }

  createMergeParticles(x, y, color) {
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 6 + 3,
        color,
        alpha: 1,
        decay: Math.random() * 0.03 + 0.02
      });
    }
  }

  createPopParticles(x, y, color) {
    for (let i = 0; i < 15; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 8 + 4,
        color,
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015
      });
    }
  }

  // 타이머 종료 시 모든 방울 팡! 폭발 연출
  explodeAll() {
    let grandTotal = 0;
    let mergedCount = 0;

    this.bubbles.forEach((b) => {
      grandTotal += typeof b.value === 'number' ? b.value : 0;
      if (b.isMerged) mergedCount++;
      this.createPopParticles(b.x, b.y, b.color);
    });

    this.bubbles = [];
    if (window.soundManager) {
      window.soundManager.playAlarm();
      setTimeout(() => window.soundManager.playFanfare(), 300);
    }
    if (window.confetti) {
      window.confetti.fireworks();
    }

    return { grandTotal: Math.round(grandTotal * 10) / 10, mergedCount };
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.loop();

    // 1.8초마다 새 방울 부드럽게 등장
    this.spawnTimer = setInterval(() => {
      if (this.bubbles.length < 16) {
        this.spawnBubble();
      }
    }, 1800);
  }

  pause() {
    this.isRunning = false;
    if (this.spawnTimer) clearInterval(this.spawnTimer);
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
  }

  reset() {
    this.pause();
    this.bubbles = [];
    this.particles = [];
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  loop() {
    if (!this.isRunning) return;
    this.update();
    this.render();
    this.animationFrameId = requestAnimationFrame(() => this.loop());
  }

  update() {
    const w = this.canvas.width;
    const h = this.canvas.height;

    // 1. 방울 이동 및 물리 갱신
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];

      if (!b.isDragged) {
        b.wobbleOffset += b.wobbleSpeed;
        b.x += b.vx + Math.sin(b.wobbleOffset) * 0.7;
        b.y += b.vy;

        // 화면 벽 충돌 반사
        if (b.x - b.radius < 0) {
          b.x = b.radius;
          b.vx = Math.abs(b.vx);
        } else if (b.x + b.radius > w) {
          b.x = w - b.radius;
          b.vx = -Math.abs(b.vx);
        }

        // 상단 도달 시 부드럽게 튕기거나 반사
        if (b.y - b.radius < 10) {
          b.y = b.radius + 10;
          b.vy = Math.abs(b.vy) * 0.5;
        }
      }

      if (b.pulse > 0) {
        b.pulse -= 0.02;
      }

      // 방울 간 자동 인력 및 합성 검사
      for (let j = i - 1; j >= 0; j--) {
        const other = this.bubbles[j];
        const dist = Math.hypot(other.x - b.x, other.y - b.y);
        const minDist = b.radius + other.radius;

        if (this.canMerge(b, other)) {
          // 인력 (서로 끌어당김)
          if (dist < minDist + 80) {
            const pullForce = 0.08;
            const angle = Math.atan2(other.y - b.y, other.x - b.x);
            b.x += Math.cos(angle) * pullForce * 15;
            b.y += Math.sin(angle) * pullForce * 15;
            other.x -= Math.cos(angle) * pullForce * 15;
            other.y -= Math.sin(angle) * pullForce * 15;
          }

          if (dist < minDist + 10) {
            this.mergeBubbles(b, other);
            break;
          }
        } else if (dist < minDist) {
          // 합성 대상이 아니면 부드럽게 밀어냄 (탄성 충돌)
          const overlap = minDist - dist;
          const angle = Math.atan2(other.y - b.y, other.x - b.x);
          b.x -= Math.cos(angle) * overlap * 0.5;
          b.y -= Math.sin(angle) * overlap * 0.5;
          other.x += Math.cos(angle) * overlap * 0.5;
          other.y += Math.sin(angle) * overlap * 0.5;
        }
      }
    }

    // 2. 파티클 갱신
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    // 1. 방울 그리기
    this.bubbles.forEach((b) => {
      ctx.save();
      ctx.translate(b.x, b.y);

      // 펄스 확대 효과
      const scale = 1 + (b.pulse > 0 ? b.pulse * 0.25 : 0);
      ctx.scale(scale, scale);

      // 그림자
      ctx.shadowColor = b.color;
      ctx.shadowBlur = b.isMerged ? 25 : 12;

      // 방울 구체 그라데이션
      const grad = ctx.createRadialGradient(
        -b.radius * 0.3,
        -b.radius * 0.3,
        b.radius * 0.1,
        0,
        0,
        b.radius
      );
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.3, b.color);
      grad.addColorStop(1, '#1E293B');

      ctx.beginPath();
      ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.88;
      ctx.fill();

      // 테두리 빛 효과
      ctx.lineWidth = b.isMerged ? 4 : 2.5;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      // 상단 빛 반사 하이라이트
      ctx.beginPath();
      ctx.ellipse(-b.radius * 0.35, -b.radius * 0.35, b.radius * 0.35, b.radius * 0.18, -Math.PI / 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.fill();

      // 숫자 텍스트 표시
      ctx.shadowBlur = 4;
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold ${b.radius > 45 ? '26px' : '22px'} 'Jua', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.label, 0, 2);

      ctx.restore();
    });

    // 2. 파티클 그리기
    this.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }
}
