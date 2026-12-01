(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const introStage = document.getElementById('intro-stage');
  const lettersLayer = document.getElementById('letters-layer');
  const stringPath = document.getElementById('string-path');
  const knotLeft = document.getElementById('knot-left');
  const knotRight = document.getElementById('knot-right');
  const needleGroup = document.getElementById('needle-group');
  const cometCanvas = document.getElementById('comet-canvas');
  const cometCtx = cometCanvas ? cometCanvas.getContext('2d') : null;

  const siteShell = document.getElementById('site-shell');
  const clothCanvas = document.getElementById('cloth');
  const clothCtx = clothCanvas ? clothCanvas.getContext('2d') : null;
  const brandDock = document.getElementById('brand-dock');
  const dockChars = Array.from(document.querySelectorAll('#brand-dock .dock-char'));
  const replayBtn = document.getElementById('replay-btn');
  const taglineWrap = document.getElementById('intro-tagline-wrap');
  const taglineEl = document.getElementById('intro-tagline');
  const soundHint = document.getElementById('sound-hint');

  const TAGLINE_TEXT = 'Weaving ideas into reality';

  const SEQUENCE = [
    { char: 'L', word: 'loom' },
    { char: 'O', word: 'loom' },
    { char: 'O', word: 'loom' },
    { char: 'M', word: 'loom' },
    { char: ' ', word: 'space' },
    { char: 'S', word: 'studios' },
    { char: 'T', word: 'studios' },
    { char: 'U', word: 'studios' },
    { char: 'D', word: 'studios' },
    { char: 'I', word: 'studios' },
    { char: 'O', word: 'studios' },
    { char: 'S', word: 'studios' },
  ];

  // Build hanging white Times New Roman letter nodes
  const items = [];
  SEQUENCE.forEach((entry, idx) => {
    if (entry.char === ' ') return;

    const el = document.createElement('div');
    el.className = 'hanging-letter';
    el.innerHTML = `
      <div class="clothespin" aria-hidden="true"></div>
      <div class="stitch-loop" aria-hidden="true"></div>
      <div class="cloth-letter-wrap">
        <span class="cloth-char">${entry.char}</span>
      </div>
    `;
    lettersLayer.appendChild(el);

    items.push({
      el,
      charEl: el.querySelector('.cloth-char'),
      seqIndex: idx,
      t: 0,
      hung: false,
      angle: 0,
      angVel: 0,
      dropOffset: 0,
      dropVel: 0,
    });
  });

  // Geometry & Canvas sizing
  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let P0 = { x: 0, y: 0 };
  let P1 = { x: 0, y: 0 };
  let P2 = { x: 0, y: 0 };

  const computeLayout = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (cometCanvas && cometCtx) {
      cometCanvas.width = Math.floor(W * dpr);
      cometCanvas.height = Math.floor(H * dpr);
      cometCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const usableW = Math.min(W * 0.9, 1380);
    const slotW = usableW / 12.2;
    const charSize = Math.max(44, Math.min(148, slotW * 1.28));
    const boxW = Math.max(38, charSize * 0.92);

    document.documentElement.style.setProperty('--char-size', `${Math.round(charSize)}px`);
    document.documentElement.style.setProperty('--letter-box-w', `${Math.round(boxW)}px`);

    const padX = Math.max(20, W * 0.03);
    const topY = Math.max(48, H * 0.14);
    const sagControlY = Math.min(H * 0.72, topY + Math.max(200, H * 0.44));

    P0 = { x: padX, y: topY };
    P1 = { x: W * 0.5, y: sagControlY };
    P2 = { x: W - padX, y: topY };

    knotLeft.setAttribute('cx', P0.x);
    knotLeft.setAttribute('cy', P0.y);
    knotRight.setAttribute('cx', P2.x);
    knotRight.setAttribute('cy', P2.y);

    const totalSlots = SEQUENCE.length - 1;
    const tStart = 0.09;
    const tEnd = 0.91;
    items.forEach((item) => {
      item.t = tStart + (item.seqIndex / totalSlots) * (tEnd - tStart);
    });

    // Position tagline horizontally centered below the lowest hanging letter with generous space
    const vertexY = 0.25 * P0.y + 0.5 * P1.y + 0.25 * P2.y;
    const lowestLetterBottom = vertexY + 26 + charSize;
    const taglineTop = Math.min(H - 86, lowestLetterBottom + Math.max(64, H * 0.085));
    document.documentElement.style.setProperty('--tagline-top', `${Math.round(taglineTop)}px`);
  };

  computeLayout();
  window.addEventListener('resize', computeLayout, { passive: true });

  const bezierPoint = (t, sagExtra = 0) => {
    const mt = 1 - t;
    const ctrlY = P1.y + sagExtra;
    return {
      x: mt * mt * P0.x + 2 * mt * t * P1.x + t * t * P2.x,
      y: mt * mt * P0.y + 2 * mt * t * ctrlY + t * t * P2.y,
    };
  };

  const bezierTangent = (t, sagExtra = 0) => {
    const mt = 1 - t;
    const ctrlY = P1.y + sagExtra;
    return {
      dx: 2 * mt * (P1.x - P0.x) + 2 * t * (P2.x - P1.x),
      dy: 2 * mt * (ctrlY - P0.y) + 2 * t * (P2.y - ctrlY),
    };
  };

  const partialBezierPathD = (u, sagExtra = 0) => {
    const clamped = Math.max(0.001, Math.min(1, u));
    const ctrlY = P1.y + sagExtra;
    const Q0x = P0.x + (P1.x - P0.x) * clamped;
    const Q0y = P0.y + (ctrlY - P0.y) * clamped;
    const end = bezierPoint(clamped, sagExtra);
    return `M ${P0.x.toFixed(1)} ${P0.y.toFixed(1)} Q ${Q0x.toFixed(1)} ${Q0y.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
  };

  // Pointer interaction while swaying
  const pointer = { x: -9999, y: -9999, prevX: -9999, vx: 0 };
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.vx = Math.max(-45, Math.min(45, e.clientX - pointer.prevX));
      pointer.prevX = e.clientX;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    },
    { passive: true }
  );

  // Timeline constants (ms)
  const BLACK_HOLD_MS = 120;
  const BLINK_MS = 780;
  const WEAVE_MS = 2700;
  const EXIT_MS = 480;
  const TYPE_CHAR_MS = 115;
  const PAUSE_AFTER_ANIM_MS = 2000;
  const DOCK_DURATION_MS = 950;

  let startTime = performance.now();
  let anchoredLeft = false;
  let anchoredRight = false;
  let typingStarted = false;
  let typedCount = 0;
  let dockingStarted = false;
  let introCompleted = false;
  let stringSagOffset = 0;
  let stringSagVel = 0;
  let rafId = null;

  // Web Audio API mechanical typewriter synthesizer
  let audioCtx = null;
  let noiseBuffer = null;

  const ensureAudio = () => {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return null;

    if (!audioCtx) {
      audioCtx = new AudioContextCtor();
      const length = Math.floor(audioCtx.sampleRate * 0.085);
      noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.28));
      }
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume().then(() => {
        if (soundHint) soundHint.classList.remove('is-visible');
      }).catch(() => {});
    } else if (soundHint) {
      soundHint.classList.remove('is-visible');
    }

    return audioCtx;
  };

  const unlockAudio = () => {
    ensureAudio();
    if (audioCtx && audioCtx.state === 'running' && soundHint) {
      soundHint.classList.remove('is-visible');
    }
  };

  window.addEventListener('pointerdown', unlockAudio, { passive: true });
  window.addEventListener('keydown', unlockAudio, { passive: true });
  if (soundHint) {
    soundHint.addEventListener('click', (e) => {
      e.stopPropagation();
      unlockAudio();
    });
  }

  // Try initial audio creation (shows subtle hint if browser blocks autoplay before click)
  ensureAudio();
  if (audioCtx && audioCtx.state === 'suspended' && soundHint) {
    soundHint.classList.add('is-visible');
  }

  const playTypewriterKey = (isSpace) => {
    const ctx = ensureAudio();
    if (!ctx || ctx.state !== 'running' || !noiseBuffer) return;

    const now = ctx.currentTime;

    // 1. Crisp striker transient (filtered noise burst)
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(
      isSpace ? 950 : 2100 + Math.random() * 750,
      now
    );
    filter.Q.setValueAtTime(isSpace ? 1.4 : 2.2, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(isSpace ? 0.14 : 0.22 + Math.random() * 0.06, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + (isSpace ? 0.072 : 0.055));

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // 2. Mechanical chassis thud
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isSpace ? 110 : 170 + Math.random() * 35, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.058);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(isSpace ? 0.14 : 0.11, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.062);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  };

  const playCarriageBell = () => {
    const ctx = ensureAudio();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2150, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.66);
  };

  const cometTrail = [];
  const cometSparks = [];

  const spawnCometSparks = (x, y, angleRad, count) => {
    for (let i = 0; i < count; i++) {
      const backAngle = angleRad + Math.PI + (Math.random() - 0.5) * 0.9;
      const speed = 25 + Math.random() * 95;
      cometSparks.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(backAngle) * speed,
        vy: Math.sin(backAngle) * speed + (Math.random() - 0.5) * 20,
        life: 1,
        decay: 1.3 + Math.random() * 1.4,
        size: 1.0 + Math.random() * 2.4,
      });
    }
  };

  const renderCometCanvas = (dt, blinkPulse, blinkX, blinkY) => {
    if (!cometCtx) return;
    cometCtx.clearRect(0, 0, W, H);

    if (blinkPulse > 0) {
      const grad = cometCtx.createRadialGradient(blinkX, blinkY, 2, blinkX, blinkY, 72);
      grad.addColorStop(0, `rgba(255, 255, 255, ${(blinkPulse * 0.65).toFixed(3)})`);
      grad.addColorStop(0.4, `rgba(210, 225, 255, ${(blinkPulse * 0.22).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      cometCtx.fillStyle = grad;
      cometCtx.beginPath();
      cometCtx.arc(blinkX, blinkY, 72, 0, Math.PI * 2);
      cometCtx.fill();
    }

    for (let i = cometTrail.length - 1; i >= 0; i--) {
      cometTrail[i].life -= dt * 2.1;
      if (cometTrail[i].life <= 0) {
        cometTrail.splice(i, 1);
      }
    }

    if (cometTrail.length > 1) {
      for (let i = 1; i < cometTrail.length; i++) {
        const prev = cometTrail[i - 1];
        const curr = cometTrail[i];
        const alpha = Math.max(0, curr.life);

        cometCtx.beginPath();
        cometCtx.moveTo(prev.x, prev.y);
        cometCtx.lineTo(curr.x, curr.y);
        cometCtx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.55).toFixed(3)})`;
        cometCtx.lineWidth = Math.max(1, alpha * 14);
        cometCtx.lineCap = 'round';
        cometCtx.stroke();

        cometCtx.beginPath();
        cometCtx.moveTo(prev.x, prev.y);
        cometCtx.lineTo(curr.x, curr.y);
        cometCtx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.9).toFixed(3)})`;
        cometCtx.lineWidth = Math.max(0.5, alpha * 4.5);
        cometCtx.lineCap = 'round';
        cometCtx.stroke();
      }
    }

    for (let i = cometSparks.length - 1; i >= 0; i--) {
      const s = cometSparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.96;
      s.vy *= 0.96;
      s.life -= s.decay * dt;

      if (s.life <= 0) {
        cometSparks.splice(i, 1);
        continue;
      }

      cometCtx.beginPath();
      cometCtx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
      cometCtx.fillStyle = `rgba(255, 255, 255, ${(s.life * 0.85).toFixed(3)})`;
      cometCtx.fill();
    }
  };

  // Glide LOOM STUDIOS from clothesline into the top-left #brand-dock
  const dockLettersToTopLeft = () => {
    dockingStarted = true;
    introStage.classList.add('is-docking');
    siteShell.classList.add('is-revealed');
    if (clothCanvas) {
      clothCanvas.classList.add('is-visible');
      startClothReveal();
    }

    // Measure exact target position & scale of each letter in top-left dock
    items.forEach((item, idx) => {
      const targetEl = dockChars[idx];
      if (!targetEl || !item.charEl) return;

      const targetRect = targetEl.getBoundingClientRect();
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const targetCenterY = targetRect.top + targetRect.height / 2;

      const charH = item.charEl.offsetHeight || 100;
      const targetScale = targetRect.height / charH;

      const localCenterX = item.charEl.offsetLeft + item.charEl.offsetWidth / 2;
      const localCenterY = item.charEl.offsetTop + charH / 2;

      const tx = targetCenterX - targetScale * localCenterX;
      const ty = targetCenterY - targetScale * localCenterY;

      item.el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(0deg) scale(${targetScale.toFixed(4)})`;
    });

    setTimeout(() => {
      if (!dockingStarted) return;
      introCompleted = true;
      brandDock.classList.add('is-visible');
      introStage.classList.add('is-done');
      document.body.classList.remove('is-intro-locked');
    }, DOCK_DURATION_MS);
  };

  let resetWorkMarquee = () => {};

  const resetAnimation = () => {
    if (rafId) cancelAnimationFrame(rafId);

    window.scrollTo(0, 0);
    resetWorkMarquee();
    document.body.classList.add('is-intro-locked');
    siteShell.classList.remove('is-revealed');
    brandDock.classList.remove('is-visible');
    if (clothCanvas) {
      clothCanvas.classList.remove('is-visible');
      stopClothLoop();
    }

    introStage.classList.remove('is-docking', 'is-done');
    startTime = performance.now();
    anchoredLeft = false;
    anchoredRight = false;
    typingStarted = false;
    typedCount = 0;
    dockingStarted = false;
    introCompleted = false;
    stringSagOffset = 0;
    stringSagVel = 0;
    cometTrail.length = 0;
    cometSparks.length = 0;

    if (taglineWrap) taglineWrap.classList.remove('is-active');
    if (taglineEl) taglineEl.innerHTML = '';

    stringPath.classList.remove('is-visible');
    stringPath.setAttribute('d', '');
    knotLeft.classList.remove('is-visible');
    knotRight.classList.remove('is-visible');
    needleGroup.style.opacity = '0';

    items.forEach((item) => {
      item.hung = false;
      item.angle = 0;
      item.angVel = 0;
      item.dropOffset = 0;
      item.dropVel = 0;
      item.el.style.opacity = '0';
      item.el.style.transform = 'translate3d(0,0,0)';
    });

    lastFrame = performance.now();
    rafId = requestAnimationFrame(tick);
  };

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      unlockAudio();
      resetAnimation();
    });
  }

  items.forEach((item) => {
    item.el.addEventListener('click', () => {
      if (!item.hung || dockingStarted) return;
      item.angVel += (Math.random() > 0.5 ? 1 : -1) * 0.24;
      stringSagVel += 5;
    });
  });

  const easeInOutCubic = (x) =>
    x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

  // =========================================================
  // INTERACTIVE WOVEN CLOTH CANVAS ("They push back")
  // =========================================================
  const THREAD_GAP = 34;
  const SEG_STEP = 26;
  let clothRafId = null;
  let clothRevealStart = 0;
  let clothNodes = [];
  let clothCols = 0;
  let clothRows = 0;
  let clothLastNow = performance.now();
  let postIntroBound = false;

  const buildClothGrid = () => {
    if (!clothCanvas || !clothCtx) return;
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    const cdpr = Math.min(window.devicePixelRatio || 1, 2);

    clothCanvas.width = Math.floor(cw * cdpr);
    clothCanvas.height = Math.floor(ch * cdpr);
    clothCtx.setTransform(cdpr, 0, 0, cdpr, 0, 0);

    clothCols = Math.ceil(cw / THREAD_GAP) + 2;
    clothRows = Math.ceil(ch / SEG_STEP) + 2;
    clothNodes = [];

    for (let c = 0; c < clothCols; c++) {
      const baseX = c * THREAD_GAP - THREAD_GAP * 0.5;
      const col = [];
      for (let r = 0; r < clothRows; r++) {
        col.push({
          baseX,
          y: r * SEG_STEP,
          dx: 0,
          vx: 0,
        });
      }
      clothNodes.push(col);
    }
  };

  buildClothGrid();
  window.addEventListener('resize', () => {
    buildClothGrid();
    if (prefersReducedMotion && clothCanvas && clothCanvas.classList.contains('is-visible')) {
      drawStaticCloth();
    }
  }, { passive: true });

  function drawStaticCloth() {
    if (!clothCtx || !clothNodes.length) return;
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    clothCtx.clearRect(0, 0, cw, ch);

    clothCtx.lineWidth = 1;
    clothCtx.strokeStyle = 'rgba(220, 222, 226, 0.12)';
    for (let c = 0; c < clothCols; c++) {
      const x = clothNodes[c][0].baseX;
      clothCtx.beginPath();
      clothCtx.moveTo(x, 0);
      clothCtx.lineTo(x, ch);
      clothCtx.stroke();
    }

    clothCtx.strokeStyle = 'rgba(220, 222, 226, 0.08)';
    for (let r = 1; r < clothRows - 1; r++) {
      const y = r * SEG_STEP;
      for (let c = 0; c < clothCols - 1; c++) {
        if ((r + c) % 2 !== 0) continue;
        const x1 = clothNodes[c][r].baseX + 3;
        const x2 = clothNodes[c + 1][r].baseX - 3;
        clothCtx.beginPath();
        clothCtx.moveTo(x1, y);
        clothCtx.lineTo(x2, y);
        clothCtx.stroke();
      }
    }
  }

  function renderClothFrame(now) {
    if (!clothCtx || !clothNodes.length) return;
    const dt = Math.min(0.032, (now - clothLastNow) / 1000);
    clothLastNow = now;

    const cw = window.innerWidth;
    const ch = window.innerHeight;
    clothCtx.clearRect(0, 0, cw, ch);

    const pushRadius = 148;
    const pushRadiusSq = pushRadius * pushRadius;
    const px = pointer.x;
    const py = pointer.y;
    const weaveElapsed = Math.max(0, (now - clothRevealStart) / 1000);
    const maxDiag = cw + ch;
    const waveFront = Math.min(maxDiag * 1.25, weaveElapsed * maxDiag * 0.62);

    // Spring physics on vertical warp threads
    for (let c = 0; c < clothCols; c++) {
      const col = clothNodes[c];
      for (let r = 0; r < clothRows; r++) {
        const node = col[r];
        const currX = node.baseX + node.dx;
        const rx = currX - px;
        const ry = node.y - py;
        const distSq = rx * rx + ry * ry;

        let targetDx = 0;
        if (distSq < pushRadiusSq && px > -1000) {
          const dist = Math.sqrt(distSq) || 1;
          const falloff = 1 - dist / pushRadius;
          const dir = rx >= 0 ? 1 : -1;
          const strength = falloff * falloff * 38;
          targetDx = dir * strength + pointer.vx * falloff * 0.35;
        }

        const neighborAvg =
          ((r > 0 ? col[r - 1].dx : 0) + (r < clothRows - 1 ? col[r + 1].dx : 0)) * 0.5;
        const springForce = -72 * (node.dx - targetDx) + 28 * (neighborAvg - node.dx) - 9.5 * node.vx;
        node.vx += springForce * dt;
        node.dx += node.vx * dt;
      }
    }

    // Draw vertical warp threads
    clothCtx.lineWidth = 1;
    clothCtx.strokeStyle = 'rgba(220, 222, 226, 0.13)';
    for (let c = 0; c < clothCols; c++) {
      const col = clothNodes[c];
      clothCtx.beginPath();
      for (let r = 0; r < clothRows; r++) {
        const n = col[r];
        const x = n.baseX + n.dx;
        if (r === 0) {
          clothCtx.moveTo(x, n.y);
        } else {
          const prev = col[r - 1];
          const midY = (prev.y + n.y) * 0.5;
          clothCtx.quadraticCurveTo(prev.baseX + prev.dx, prev.y, (prev.baseX + prev.dx + x) * 0.5, midY);
        }
      }
      clothCtx.stroke();
    }

    // Draw horizontal plain-weave weft threads (progressively weaving in from top-left)
    clothCtx.lineWidth = 1;
    for (let r = 1; r < clothRows - 1; r++) {
      const y = r * SEG_STEP;
      for (let c = 0; c < clothCols - 1; c++) {
        if ((r + c) % 2 !== 0) continue;
        const leftNode = clothNodes[c][r];
        const rightNode = clothNodes[c + 1][r];
        const x1 = leftNode.baseX + leftNode.dx;
        const x2 = rightNode.baseX + rightNode.dx;
        const diag = x1 + y;
        if (diag > waveFront) continue;

        const fade = Math.min(1, (waveFront - diag) / 140);
        const tensionGlow = Math.min(0.18, (Math.abs(leftNode.dx) + Math.abs(rightNode.dx)) * 0.004);
        clothCtx.strokeStyle = `rgba(220, 222, 226, ${(0.095 * fade + tensionGlow).toFixed(3)})`;
        clothCtx.beginPath();
        clothCtx.moveTo(x1 + 3, y);
        clothCtx.lineTo(x2 - 3, y);
        clothCtx.stroke();
      }
    }

    clothRafId = requestAnimationFrame(renderClothFrame);
  }

  function startClothReveal() {
    if (prefersReducedMotion || !clothCanvas || !clothCtx) return;
    stopClothLoop();
    clothRevealStart = performance.now();
    clothLastNow = clothRevealStart;
    clothRafId = requestAnimationFrame(renderClothFrame);
  }

  function stopClothLoop() {
    if (clothRafId) {
      cancelAnimationFrame(clothRafId);
      clothRafId = null;
    }
  }

  function initPostIntroInteractions() {
    if (postIntroBound) return;
    postIntroBound = true;

    // 1. Scroll-driven process timeline fill
    const tl = document.getElementById('tl');
    const fill = document.getElementById('fill');
    const tlItems = tl ? Array.from(tl.querySelectorAll('li')) : [];

    const updateTimeline = () => {
      if (!tl || !fill || !tlItems.length) return;
      const tlRect = tl.getBoundingClientRect();
      const trackStart = tlRect.top + 8;
      const trackEnd = tlRect.bottom - 16;
      const trackLen = Math.max(1, trackEnd - trackStart);
      const triggerY = window.innerHeight * 0.62;
      const rawFill = Math.max(0, Math.min(trackLen, triggerY - trackStart));

      fill.style.height = `${Math.round(rawFill)}px`;

      tlItems.forEach((li, idx) => {
        if (idx === 0) {
          li.classList.add('on');
          return;
        }
        const liTop = li.getBoundingClientRect().top;
        if (liTop <= triggerY + 12) {
          li.classList.add('on');
        } else {
          li.classList.remove('on');
        }
      });
    };

    window.addEventListener('scroll', updateTimeline, { passive: true });
    window.addEventListener('resize', updateTimeline, { passive: true });
    updateTimeline();

    // 2. FAQ accordion
    const faqTriggers = Array.from(document.querySelectorAll('.faq-trigger'));
    faqTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panel = btn.nextElementSibling;
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) {
          panel.hidden = expanded;
        }
      });
    });

    // 3. Contact topic selector + copy email
    const topicChips = Array.from(document.querySelectorAll('.topic-chip'));
    const mailLink = document.getElementById('contact-mail');
    const copyBtn = document.getElementById('copy-email-btn');
    const copyStatus = document.getElementById('copy-status');
    let statusTimer = null;

    topicChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        topicChips.forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');
        if (mailLink) {
          const topic = chip.getAttribute('data-topic') || 'New project';
          mailLink.href = `mailto:connect.loomstudios@gmail.com?subject=${encodeURIComponent(
            `${topic} with Loom Studios`
          )}`;
        }
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = 'connect.loomstudios@gmail.com';
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          const temp = document.createElement('input');
          temp.value = email;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }

        if (copyStatus) {
          copyStatus.textContent = 'Copied to clipboard';
          clearTimeout(statusTimer);
          statusTimer = setTimeout(() => {
            copyStatus.textContent = '';
          }, 2400);
        }
      });
    }

    // 4. Recent client builds circular right-to-left marquee (only moves while on screen)
    const workMarquee = document.getElementById('work-marquee');
    const workTrack = document.getElementById('work-track');
    const workPrevBtn = document.getElementById('work-prev');
    const workNextBtn = document.getElementById('work-next');

    const getCardStep = () => {
      if (!workTrack) return 392;
      const cards = workTrack.querySelectorAll('.work-card');
      if (cards.length >= 2) {
        const delta = cards[1].offsetLeft - cards[0].offsetLeft;
        if (delta > 0) return delta;
      }
      return cards.length ? cards[0].offsetWidth + 22 : 392;
    };

    if (workMarquee && workTrack && !prefersReducedMotion) {
      const SPEED_PX_PER_SEC = 42;
      const initialOrder = Array.from(workTrack.children);
      let offsetX = 0;
      let nudgeRemaining = 0;
      let cardStep = 0;
      let isHovered = false;
      let isFocused = false;
      let lastMarqueeTs = 0;

      const measureStep = () => {
        const s = getCardStep();
        if (s > 0) cardStep = s;
      };

      const isMarqueeOnScreen = () => {
        const r = workMarquee.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      };

      const normalizeCircularOffset = () => {
        if (cardStep <= 0) measureStep();
        if (cardStep <= 0 || workTrack.children.length < 2) return;

        while (offsetX >= cardStep) {
          workTrack.appendChild(workTrack.firstElementChild);
          offsetX -= cardStep;
        }
        while (offsetX < 0) {
          workTrack.prepend(workTrack.lastElementChild);
          offsetX += cardStep;
        }
      };

      resetWorkMarquee = () => {
        offsetX = 0;
        nudgeRemaining = 0;
        lastMarqueeTs = 0;
        initialOrder.forEach((card) => workTrack.appendChild(card));
        workTrack.style.transform = 'translate3d(0, 0, 0)';
      };

      workMarquee.addEventListener('mouseenter', () => {
        isHovered = true;
      });
      workMarquee.addEventListener('mouseleave', () => {
        isHovered = false;
      });
      workMarquee.addEventListener('focusin', () => {
        isFocused = true;
      });
      workMarquee.addEventListener('focusout', () => {
        isFocused = false;
      });

      if (workPrevBtn) {
        workPrevBtn.addEventListener('click', () => {
          measureStep();
          nudgeRemaining -= cardStep;
        });
      }

      if (workNextBtn) {
        workNextBtn.addEventListener('click', () => {
          measureStep();
          nudgeRemaining += cardStep;
        });
      }

      window.addEventListener('resize', measureStep, { passive: true });
      measureStep();

      const stepMarquee = (now) => {
        if (!lastMarqueeTs) lastMarqueeTs = now;
        const dt = Math.min(0.05, (now - lastMarqueeTs) / 1000);
        lastMarqueeTs = now;

        const introLocked = document.body.classList.contains('is-intro-locked');
        if (!introLocked) {
          if (cardStep <= 0) measureStep();
          if (cardStep > 0) {
            let changed = false;

            if (Math.abs(nudgeRemaining) > 0.25) {
              const step = nudgeRemaining * Math.min(1, dt * 12);
              offsetX += step;
              nudgeRemaining -= step;
              changed = true;
            } else if (nudgeRemaining !== 0) {
              offsetX += nudgeRemaining;
              nudgeRemaining = 0;
              changed = true;
            }

            if (!isHovered && !isFocused && isMarqueeOnScreen()) {
              offsetX += SPEED_PX_PER_SEC * dt;
              changed = true;
            }

            if (changed) {
              normalizeCircularOffset();
              workTrack.style.transform = `translate3d(${-offsetX.toFixed(2)}px, 0, 0)`;
            }
          }
        }

        requestAnimationFrame(stepMarquee);
      };

      requestAnimationFrame(stepMarquee);
    } else if (workTrack && prefersReducedMotion) {
      if (workPrevBtn) {
        workPrevBtn.addEventListener('click', () => {
          if (workTrack.lastElementChild) {
            workTrack.prepend(workTrack.lastElementChild);
          }
        });
      }
      if (workNextBtn) {
        workNextBtn.addEventListener('click', () => {
          if (workTrack.firstElementChild) {
            workTrack.appendChild(workTrack.firstElementChild);
          }
        });
      }
    }
  }

  if (prefersReducedMotion) {
    document.body.classList.remove('is-intro-locked');
    introStage.classList.add('is-done');
    siteShell.classList.add('is-revealed');
    brandDock.classList.add('is-visible');
    if (clothCanvas) {
      clothCanvas.classList.add('is-visible');
      drawStaticCloth();
    }
    initPostIntroInteractions();
    return;
  }

  let lastFrame = performance.now();

  function tick(now) {
    if (introCompleted || dockingStarted) return;

    const dt = Math.min(0.032, (now - lastFrame) / 1000);
    lastFrame = now;

    const elapsed = now - startTime;
    const startTan = bezierTangent(0, 0);
    const startAngleDeg = (Math.atan2(startTan.dy, startTan.dx) * 180) / Math.PI;

    // PHASE 0: Brief matte black pause
    if (elapsed < BLACK_HOLD_MS) {
      needleGroup.style.opacity = '0';
      renderCometCanvas(dt, 0, P0.x, P0.y);
      rafId = requestAnimationFrame(tick);
      return;
    }

    // PHASE 1: Needle blinks at starting position
    if (elapsed < BLACK_HOLD_MS + BLINK_MS) {
      const blinkElapsed = elapsed - BLACK_HOLD_MS;
      const blinkNorm = blinkElapsed / BLINK_MS;
      const pulse = Math.pow(Math.abs(Math.sin(blinkNorm * Math.PI * 3)), 1.6);

      needleGroup.setAttribute(
        'transform',
        `translate(${P0.x.toFixed(1)}, ${P0.y.toFixed(1)}) rotate(${startAngleDeg.toFixed(2)})`
      );
      needleGroup.style.opacity = (0.12 + pulse * 0.88).toFixed(2);

      renderCometCanvas(dt, pulse, P0.x, P0.y);
      rafId = requestAnimationFrame(tick);
      return;
    }

    // PHASE 2: Parabolic needle flight + comet trail + hanging letters
    if (!anchoredLeft) {
      anchoredLeft = true;
      knotLeft.classList.add('is-visible');
      stringPath.classList.add('is-visible');
    }

    const moveElapsed = elapsed - BLACK_HOLD_MS - BLINK_MS;
    const rawProgress = Math.min(1, moveElapsed / WEAVE_MS);
    const p = easeInOutCubic(rawProgress);

    const weaveFade = rawProgress < 1 ? Math.sin(rawProgress * Math.PI) : 0;
    const weaveY = Math.sin(rawProgress * Math.PI * 16) * 8 * weaveFade;

    if (rawProgress >= 1 && !anchoredRight) {
      anchoredRight = true;
      knotRight.classList.add('is-visible');
      stringSagVel = -22;
    }

    const stringForce = -38 * stringSagOffset - 4.2 * stringSagVel;
    stringSagVel += stringForce * dt;
    stringSagOffset += stringSagVel * dt;

    const lineProgress = rawProgress < 1 ? Math.max(0.01, p) : 1;
    stringPath.setAttribute('d', partialBezierPathD(lineProgress, stringSagOffset));

    const needlePos = bezierPoint(lineProgress, stringSagOffset);
    const tan = bezierTangent(lineProgress, stringSagOffset);
    const tangentAngleRad = Math.atan2(tan.dy, tan.dx);
    const tangentAngleDeg = (tangentAngleRad * 180) / Math.PI;
    const weavePitchDeg = Math.cos(rawProgress * Math.PI * 16) * 11 * weaveFade;

    if (rawProgress < 1) {
      const nx = needlePos.x;
      const ny = needlePos.y + weaveY;

      needleGroup.setAttribute(
        'transform',
        `translate(${nx.toFixed(1)}, ${ny.toFixed(1)}) rotate(${(tangentAngleDeg + weavePitchDeg).toFixed(2)})`
      );
      needleGroup.style.opacity = '1';

      const tailX = nx - Math.cos(tangentAngleRad) * 60;
      const tailY = ny - Math.sin(tangentAngleRad) * 60;
      cometTrail.push({ x: tailX, y: tailY, life: 1 });
      if (cometTrail.length > 36) cometTrail.shift();

      spawnCometSparks(tailX, tailY, tangentAngleRad, 2);
    } else {
      const exitElapsed = Math.min(1, (moveElapsed - WEAVE_MS) / EXIT_MS);
      const exitX = P2.x + exitElapsed * 170;
      const exitY = P2.y - exitElapsed * 68;

      needleGroup.setAttribute(
        'transform',
        `translate(${exitX.toFixed(1)}, ${exitY.toFixed(1)}) rotate(${tangentAngleDeg.toFixed(2)})`
      );
      needleGroup.style.opacity = `${Math.max(0, 1 - exitElapsed).toFixed(2)}`;

      if (exitElapsed < 0.85) {
        const tailX = exitX - Math.cos(tangentAngleRad) * 60;
        const tailY = exitY - Math.sin(tangentAngleRad) * 60;
        cometTrail.push({ x: tailX, y: tailY, life: 1 - exitElapsed });
        spawnCometSparks(tailX, tailY, tangentAngleRad, 1);
      }
    }

    renderCometCanvas(dt, 0, P0.x, P0.y);

    // Update letters
    let unhungRank = 0;

    items.forEach((item, idx) => {
      if (!item.hung && p >= item.t) {
        item.hung = true;
        item.angVel = 0.28;
        item.angle = -0.2;
        item.dropOffset = -16;
        item.dropVel = 48;
      }

      if (!item.hung) {
        const stackOffset = unhungRank * 0.008;
        const carryT = Math.max(0.005, lineProgress - 0.032 - stackOffset);
        const carryPt = bezierPoint(carryT, stringSagOffset);
        const carryScale = Math.max(0.62, 0.8 - unhungRank * 0.015);
        const carryTilt = -18 + Math.sin(now * 0.012 + idx) * 6;

        item.el.style.opacity = rawProgress < 0.03 ? `${(rawProgress / 0.03).toFixed(2)}` : '1';
        item.el.style.zIndex = `${20 - unhungRank}`;
        item.el.style.transform = `translate3d(${carryPt.x.toFixed(1)}px, ${(carryPt.y + weaveY * 0.5).toFixed(1)}px, 0) rotate(${carryTilt.toFixed(1)}deg) scale(${carryScale.toFixed(3)})`;

        unhungRank += 1;
      } else {
        const pt = bezierPoint(item.t, stringSagOffset);

        const wind =
          Math.sin(now * 0.0016 + idx * 0.55) * 0.03 +
          Math.cos(now * 0.0009 + idx * 0.9) * 0.014;

        const distX = pointer.x - pt.x;
        const distY = pointer.y - (pt.y + 55);
        if (Math.abs(distX) < 54 && Math.abs(distY) < 75) {
          item.angVel += pointer.vx * 0.00055;
        }

        const angAcc = -18 * (item.angle - wind) - 2.6 * item.angVel;
        item.angVel += angAcc * dt;
        item.angle += item.angVel * dt;

        const dropAcc = -85 * item.dropOffset - 8.5 * item.dropVel;
        item.dropVel += dropAcc * dt;
        item.dropOffset += item.dropVel * dt;

        const angleDeg = (item.angle * 180) / Math.PI;
        item.el.style.opacity = '1';
        item.el.style.zIndex = `${idx + 1}`;
        item.el.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${(pt.y + item.dropOffset).toFixed(1)}px, 0) rotate(${angleDeg.toFixed(2)}deg) scale(1)`;
      }
    });

    pointer.vx *= 0.85;

    // PHASE 3: After needle finishes, type tagline centered below title with typewriter audio
    const animEndMs = WEAVE_MS + EXIT_MS;
    const typeDurationMs = TAGLINE_TEXT.length * TYPE_CHAR_MS;

    if (moveElapsed >= animEndMs) {
      if (!typingStarted) {
        typingStarted = true;
        if (taglineWrap) taglineWrap.classList.add('is-active');
      }

      const typeElapsed = moveElapsed - animEndMs;
      const targetChars = Math.min(
        TAGLINE_TEXT.length,
        Math.floor(typeElapsed / TYPE_CHAR_MS) + 1
      );

      while (typedCount < targetChars) {
        const ch = TAGLINE_TEXT[typedCount];
        if (taglineEl) {
          const span = document.createElement('span');
          span.className = 'type-char';
          span.textContent = ch === ' ' ? '\u00A0' : ch;
          taglineEl.appendChild(span);
        }
        playTypewriterKey(ch === ' ');
        typedCount += 1;

        if (typedCount === TAGLINE_TEXT.length) {
          playCarriageBell();
        }
      }
    }

    // PHASE 4: Wait 2 seconds after tagline finishes typing, then dock to top-left
    if (moveElapsed >= animEndMs + typeDurationMs + PAUSE_AFTER_ANIM_MS) {
      dockLettersToTopLeft();
      return;
    }

    rafId = requestAnimationFrame(tick);
  }

  initPostIntroInteractions();
  resetAnimation();
})();
