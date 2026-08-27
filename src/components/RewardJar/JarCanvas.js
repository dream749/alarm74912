// Physics Engine for Floating Reward Jar
// Simulates gems, stars, coins dropping and settling inside a glass container

export class JarPhysicsEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.items = [];
    this.animationId = null;
    this.gravity = 0.45;
    this.bounce = 0.4;
    this.friction = 0.96;
    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * (window.devicePixelRatio || 1);
    this.canvas.height = rect.height * (window.devicePixelRatio || 1);
    this.ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
  }

  addItem(type = 'star', icon = '⭐', color = '#FBBF24') {
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width;
    const size = 32;
    const x = w / 2 + (Math.random() - 0.5) * 80;
    const y = 30;

    this.items.push({
      id: Math.random().toString(36).substr(2, 9),
      type,
      icon,
      color,
      x,
      y,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 2 + 1,
      size,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.15,
      isSettled: false
    });

    if (!this.animationId) {
      this.loop();
    }
  }

  clear() {
    this.items = [];
    if (this.ctx) {
      const rect = this.canvas.getBoundingClientRect();
      this.ctx.clearRect(0, 0, rect.width, rect.height);
    }
  }

  setItems(itemList) {
    this.clear();
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    
    // 바닥부터 정적으로 안정되게 배치
    itemList.forEach((it, idx) => {
      const col = idx % 6;
      const row = Math.floor(idx / 6);
      this.items.push({
        id: Math.random().toString(36).substr(2, 9),
        type: it.type,
        icon: it.icon,
        color: it.color,
        x: (w * 0.22) + col * 32 + (row % 2) * 16,
        y: (h * 0.88) - row * 28,
        vx: 0,
        vy: 0,
        size: 30,
        rotation: (idx * 37) % (Math.PI * 2),
        vRot: 0,
        isSettled: true
      });
    });

    this.render();
  }

  loop() {
    this.update();
    this.render();
    
    const hasMoving = this.items.some(it => !it.isSettled);
    if (hasMoving) {
      this.animationId = requestAnimationFrame(() => this.loop());
    } else {
      this.animationId = null;
    }
  }

  update() {
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const jarLeft = w * 0.16;
    const jarRight = w * 0.84;
    const jarBottom = h * 0.90;

    this.items.forEach((it, idx) => {
      if (it.isSettled) return;

      it.vy += this.gravity;
      it.x += it.vx;
      it.y += it.vy;
      it.rotation += it.vRot;
      it.vx *= this.friction;

      // 바닥 충돌
      if (it.y + it.size / 2 > jarBottom) {
        it.y = jarBottom - it.size / 2;
        it.vy = -it.vy * this.bounce;
        it.vRot *= 0.5;

        if (Math.abs(it.vy) < 0.8 && Math.abs(it.vx) < 0.5) {
          it.isSettled = true;
        }
      }

      // 좌우 벽 충돌
      if (it.x - it.size / 2 < jarLeft) {
        it.x = jarLeft + it.size / 2;
        it.vx = -it.vx * this.bounce;
      } else if (it.x + it.size / 2 > jarRight) {
        it.x = jarRight - it.size / 2;
        it.vx = -it.vx * this.bounce;
      }

      // 다른 아이템과 충돌
      for (let j = idx + 1; j < this.items.length; j++) {
        const other = this.items[j];
        const dist = Math.hypot(other.x - it.x, other.y - it.y);
        const minDist = it.size * 0.85;

        if (dist < minDist && dist > 0) {
          const overlap = minDist - dist;
          const angle = Math.atan2(other.y - it.y, other.x - it.x);
          it.x -= Math.cos(angle) * overlap * 0.5;
          it.y -= Math.sin(angle) * overlap * 0.5;
          other.x += Math.cos(angle) * overlap * 0.5;
          other.y += Math.sin(angle) * overlap * 0.5;

          it.vy *= 0.8;
          other.vy *= 0.8;
        }
      }
    });
  }

  render() {
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, w, h);

    // 1. 유리병 뒷배경 음영
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(w * 0.12, h * 0.12, w * 0.76, h * 0.80, [15, 15, 30, 30]);
    ctx.fillStyle = 'rgba(240, 249, 255, 0.45)';
    ctx.fill();
    ctx.restore();

    // 2. 칭찬 아이템 그리기
    this.items.forEach((it) => {
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate(it.rotation);

      // 아이템 이모지 / 그래픽
      ctx.font = `${it.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = it.color;
      ctx.shadowBlur = 8;
      ctx.fillText(it.icon, 0, 0);

      ctx.restore();
    });

    // 3. 유리병 앞유리 반사 및 림 하이라이트
    ctx.save();
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.roundRect(w * 0.12, h * 0.12, w * 0.76, h * 0.80, [15, 15, 30, 30]);
    ctx.stroke();

    // 유리병 뚜껑
    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.roundRect(w * 0.28, h * 0.08, w * 0.44, h * 0.05, 6);
    ctx.fill();
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 유리병 사선 빛 반사
    ctx.beginPath();
    ctx.moveTo(w * 0.18, h * 0.2);
    ctx.lineTo(w * 0.28, h * 0.85);
    ctx.lineWidth = 8;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.stroke();

    ctx.restore();
  }
}
