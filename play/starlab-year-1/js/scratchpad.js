/* ==========================================================================
   ZERO-LAG PEN-TABLET WORKING-OUT SCRATCHPAD
   Uses desynchronized 2D context + coalesced PointerEvents for smooth
   low-latency stylus drawing in Chrome (Huion / Wacom / touch / mouse).
   ========================================================================== */

const STORAGE_PREFIX = 'starlab_yr1_ink_';

export class WorkingOutPad {
  constructor({ canvas, wrap, inkDotEl }) {
    this.canvas = canvas;
    this.wrap = wrap;
    this.inkDotEl = inkDotEl;
    this.ctx = null;

    this.tool = 'pen'; // 'pen' | 'highlighter' | 'eraser'
    this.color = '#111827';
    this.isDrawing = false;
    this.lastPt = null;
    this.currentProblemId = null;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.initContext();
    this.bindEvents();
  }

  initContext() {
    if (!this.canvas) return;
    try {
      this.ctx = this.canvas.getContext('2d', { desynchronized: true }) || this.canvas.getContext('2d');
    } catch (_) {
      this.ctx = this.canvas.getContext('2d');
    }
  }

  resizeAndRestore() {
    if (!this.canvas || !this.wrap || !this.ctx) return;
    const rect = this.wrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const targetW = Math.floor(rect.width * this.dpr);
    const targetH = Math.floor(rect.height * this.dpr);

    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.scale(this.dpr, this.dpr);
      this.loadForProblem(this.currentProblemId);
    }
  }

  setTool(tool, color = null) {
    this.tool = tool;
    if (color) this.color = color;
  }

  togglePaperGrid() {
    if (!this.wrap) return true;
    this.wrap.classList.toggle('paper-grid');
    return this.wrap.classList.contains('paper-grid');
  }

  pointFromEvent(ev) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top,
      pressure: ev.pointerType === 'pen' && ev.pressure > 0 ? ev.pressure : 0.55
    };
  }

  applyBrushStyle(pressure = 0.55) {
    const ctx = this.ctx;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (this.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = 22;
      ctx.globalAlpha = 1;
    } else if (this.tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.28)';
      ctx.lineWidth = 18;
      ctx.globalAlpha = 1;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = this.color;
      ctx.lineWidth = Math.max(2.2, Math.min(6.5, 1.6 + pressure * 4.4));
      ctx.globalAlpha = 1;
    }
  }

  bindEvents() {
    if (!this.canvas) return;

    this.canvas.addEventListener('pointerdown', (ev) => {
      if (ev.button !== undefined && ev.button !== 0 && ev.pointerType === 'mouse') return;
      ev.preventDefault();
      this.canvas.setPointerCapture(ev.pointerId);
      this.isDrawing = true;
      const pt = this.pointFromEvent(ev);
      this.lastPt = pt;
      this.applyBrushStyle(pt.pressure);

      this.ctx.beginPath();
      this.ctx.arc(pt.x, pt.y, this.ctx.lineWidth * 0.45, 0, Math.PI * 2);
      this.ctx.fillStyle = this.tool === 'eraser' ? 'rgba(0,0,0,1)' : this.ctx.strokeStyle;
      this.ctx.fill();
    });

    this.canvas.addEventListener('pointermove', (ev) => {
      if (!this.isDrawing || !this.lastPt) return;
      ev.preventDefault();
      const events = typeof ev.getCoalescedEvents === 'function' ? ev.getCoalescedEvents() : [ev];
      for (const sample of events) {
        const pt = this.pointFromEvent(sample);
        this.applyBrushStyle(pt.pressure);
        this.ctx.beginPath();
        this.ctx.moveTo(this.lastPt.x, this.lastPt.y);
        this.ctx.lineTo(pt.x, pt.y);
        this.ctx.stroke();
        this.lastPt = pt;
      }
    });

    const finishStroke = (ev) => {
      if (!this.isDrawing) return;
      this.isDrawing = false;
      this.lastPt = null;
      try {
        if (ev && ev.pointerId !== undefined && this.canvas.hasPointerCapture(ev.pointerId)) {
          this.canvas.releasePointerCapture(ev.pointerId);
        }
      } catch (_) {}
      this.ctx.globalCompositeOperation = 'source-over';
      this.saveCurrent();
    };

    this.canvas.addEventListener('pointerup', finishStroke);
    this.canvas.addEventListener('pointercancel', finishStroke);

    window.addEventListener('resize', () => {
      if (!this.canvas.closest('[hidden]')) {
        this.resizeAndRestore();
      }
    });
  }

  clear(persist = true) {
    if (!this.ctx || !this.canvas) return;
    this.ctx.save();
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.restore();
    if (persist && this.currentProblemId) {
      try {
        localStorage.removeItem(STORAGE_PREFIX + this.currentProblemId);
      } catch (_) {}
      this.updateInkBadge(false);
    }
  }

  saveCurrent() {
    if (!this.currentProblemId || !this.canvas) return;
    try {
      const dataUrl = this.canvas.toDataURL('image/png');
      localStorage.setItem(STORAGE_PREFIX + this.currentProblemId, dataUrl);
      this.updateInkBadge(true);
    } catch (_) {}
  }

  loadForProblem(problemId) {
    this.currentProblemId = problemId;
    if (!problemId) return;
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_PREFIX + problemId);
    } catch (_) {}

    this.updateInkBadge(Boolean(saved));
    if (!this.ctx || !this.canvas || this.canvas.width === 0) return;

    this.clear(false);
    if (saved) {
      const img = new Image();
      img.onload = () => {
        if (this.currentProblemId !== problemId) return;
        this.ctx.save();
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
        this.ctx.restore();
      };
      img.src = saved;
    }
  }

  clearAllSaved() {
    try {
      const keys = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && k.startsWith(STORAGE_PREFIX)) keys.push(k);
      }
      keys.forEach((k) => localStorage.removeItem(k));
    } catch (_) {}
    this.clear(false);
    this.updateInkBadge(false);
  }

  updateInkBadge(hasInk) {
    if (this.inkDotEl) {
      this.inkDotEl.hidden = !hasInk;
    }
  }
}
