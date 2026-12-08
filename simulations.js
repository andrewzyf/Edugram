/* ==========================================================================
   Edugram — Interactive Canvas Labs (Carousel Slide 2) & Animated Reels
   Pure HTML5 Canvas 2D educational simulations running smoothly at 60fps.
   ========================================================================== */

window.EduSimulations = (function () {
  const activeRafs = new Map();

  function stopAll(prefix) {
    for (const [key, id] of activeRafs.entries()) {
      if (!prefix || key.startsWith(prefix)) {
        cancelAnimationFrame(id);
        activeRafs.delete(key);
      }
    }
  }

  function prepCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(260, Math.round(rect.width || 460));
    const h = Math.max(220, Math.round(rect.height || 340));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  /* ------------------------------------------------------------------------
     1. Pantheon Dome Sunbeam & Force Vector Lab
     ------------------------------------------------------------------------ */
  function drawPantheon(canvas, state, readoutEl) {
    const { ctx, w, h } = prepCanvas(canvas);
    const sunDeg = Number(state.sunAngle ?? 48);
    const showVec = Boolean(state.showVectors ?? true);

    ctx.fillStyle = "#14110f";
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const floorY = h * 0.86;
    const R = Math.min(w * 0.4, h * 0.56);
    const springY = floorY - R * 0.52;

    // Drum walls (tapered)
    ctx.fillStyle = "#3a3128";
    ctx.fillRect(cx - R - 20, springY, 22, floorY - springY);
    ctx.fillRect(cx + R - 2, springY, 22, floorY - springY);

    // Dome shell cross section
    ctx.beginPath();
    ctx.arc(cx, springY, R + 18, Math.PI, 0, false);
    ctx.arc(cx, springY, R - 4, 0, Math.PI, true);
    ctx.closePath();
    const grad = ctx.createLinearGradient(cx, springY - R, cx, springY);
    grad.addColorStop(0, "#a89882"); // lightweight pumice top
    grad.addColorStop(0.55, "#6e5c4a");
    grad.addColorStop(1, "#3f352b"); // heavy basalt base
    ctx.fillStyle = grad;
    ctx.fill();

    // Oculus opening cutout
    const ocW = R * 0.22;
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(cx - ocW * 0.5, springY - R - 20, ocW, 24);
    ctx.fillStyle = "#14110f";
    ctx.fillRect(cx - ocW * 0.5, springY - R - 4, ocW, 12);

    // Interior sky glow
    const rad = (sunDeg * Math.PI) / 180;
    const ocY = springY - R + 2;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    const dist = (floorY - ocY) / Math.max(0.25, dy);
    const hitX = cx + dx * dist;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - ocW * 0.48, ocY);
    ctx.lineTo(cx + ocW * 0.48, ocY);
    ctx.lineTo(Math.min(cx + R - 4, hitX + ocW * 0.65), floorY);
    ctx.lineTo(Math.min(cx + R - 4, hitX - ocW * 0.55), floorY);
    ctx.closePath();
    const beam = ctx.createLinearGradient(cx, ocY, hitX, floorY);
    beam.addColorStop(0, "rgba(255, 241, 189, 0.52)");
    beam.addColorStop(1, "rgba(255, 224, 140, 0.10)");
    ctx.fillStyle = beam;
    ctx.fill();
    ctx.restore();

    // Floor line
    ctx.fillStyle = "#52463a";
    ctx.fillRect(cx - R - 24, floorY, (R + 24) * 2, 10);

    // Coffer notches along inner dome
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.5;
    for (let a = 15; a <= 165; a += 15) {
      if (a > 78 && a < 102) continue;
      const ar = (a * Math.PI) / 180;
      const x1 = cx + Math.cos(ar) * (R - 4);
      const y1 = springY - Math.sin(ar) * (R - 4);
      const x2 = cx + Math.cos(ar) * (R + 5);
      const y2 = springY - Math.sin(ar) * (R + 5);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Force vectors
    if (showVec) {
      ctx.strokeStyle = "#38bdf8";
      ctx.fillStyle = "#38bdf8";
      ctx.lineWidth = 2;
      const angles = [28, 52, 128, 152];
      angles.forEach((deg) => {
        const ar = (deg * Math.PI) / 180;
        const px = cx + Math.cos(ar) * (R + 7);
        const py = springY - Math.sin(ar) * (R + 7);
        const dir = deg < 90 ? 1 : -1;
        const tx = px + dir * Math.sin(ar) * 24;
        const ty = py + Math.cos(ar) * 24;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(tx, ty, 3, 0, Math.PI * 2);
        ctx.fill();
      });
      // Legend labels
      ctx.font = "600 11px -apple-system, sans-serif";
      ctx.fillStyle = "#e2c792";
      ctx.fillText("Pumice (1350 kg/m³)", 14, 24);
      ctx.fillStyle = "#94a3b8";
      ctx.fillText("Basalt Base (2200 kg/m³)", 14, h - 14);
      ctx.fillStyle = "#38bdf8";
      ctx.fillText("● Compression Thrust", w - 134, 24);
    }

    if (readoutEl) {
      const season = sunDeg > 64 ? "Summer Solstice" : sunDeg < 34 ? "Winter Solstice" : "Equinox Sweep";
      readoutEl.textContent = `${sunDeg}° • ${season}`;
    }
  }

  /* ------------------------------------------------------------------------
     2. Snell's Law Optical Prism Dispersion Lab
     ------------------------------------------------------------------------ */
  function drawPrism(canvas, state, readoutEl) {
    const { ctx, w, h } = prepCanvas(canvas);
    const incDeg = Number(state.angle ?? 42);
    const baseN = Number(state.index ?? 155) * 0.01;

    ctx.fillStyle = "#0a0e16";
    ctx.fillRect(0, 0, w, h);

    // Prism vertices (equilateral)
    const cx = w * 0.44;
    const cy = h * 0.56;
    const size = Math.min(w, h) * 0.34;
    const top = { x: cx, y: cy - size };
    const left = { x: cx - size * 0.88, y: cy + size * 0.62 };
    const right = { x: cx + size * 0.88, y: cy + size * 0.62 };

    // Glass body
    const glassGrad = ctx.createLinearGradient(left.x, top.y, right.x, right.y);
    glassGrad.addColorStop(0, "rgba(180, 225, 255, 0.22)");
    glassGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.08)");
    glassGrad.addColorStop(1, "rgba(130, 195, 255, 0.24)");
    ctx.beginPath();
    ctx.moveTo(top.x, top.y);
    ctx.lineTo(right.x, right.y);
    ctx.lineTo(left.x, left.y);
    ctx.closePath();
    ctx.fillStyle = glassGrad;
    ctx.fill();
    ctx.strokeStyle = "rgba(210, 238, 255, 0.68)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Entry point on left face
    const entry = {
      x: left.x + (top.x - left.x) * 0.54,
      y: left.y + (top.y - left.y) * 0.54
    };

    // Incident beam
    const incRad = ((incDeg - 30) * Math.PI) / 180;
    const startX = 0;
    const startY = entry.y - Math.tan(incRad) * entry.x;

    ctx.save();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3.5;
    ctx.shadowColor = "#ffffff";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(entry.x, entry.y);
    ctx.stroke();
    ctx.restore();

    // Spectral dispersion rays (Red -> Violet)
    const colors = [
      { name: "700nm", hex: "#ff3b30", dn: -0.025 },
      { name: "620nm", hex: "#ff9500", dn: -0.012 },
      { name: "580nm", hex: "#ffd60a", dn: 0.0 },
      { name: "525nm", hex: "#30d158", dn: 0.014 },
      { name: "475nm", hex: "#0a84ff", dn: 0.032 },
      { name: "410nm", hex: "#bf5af2", dn: 0.052 }
    ];

    let spreadDeg = 0;
    colors.forEach((c, idx) => {
      const n = baseN + c.dn * (baseN - 1.0) * 1.4;
      const theta1 = (incDeg * Math.PI) / 180;
      const sinT2 = Math.min(0.95, Math.sin(theta1) / n);
      const t2 = Math.asin(sinT2);

      // Inside prism travel to right face
      const internalSlope = (t2 - 0.52) * 0.72;
      const exitX = right.x - (right.x - top.x) * (0.44 - idx * 0.014);
      const exitY = entry.y + (exitX - entry.x) * internalSlope + idx * 1.4;

      // Exit angle
      const dev = (n - 1) * 0.92 + (incDeg - 35) * 0.008;
      if (idx === 0) spreadDeg = -dev;
      if (idx === colors.length - 1) spreadDeg = ((dev + spreadDeg) * 180) / Math.PI;

      const outX = w + 10;
      const outY = exitY + Math.tan(dev) * (outX - exitX);

      ctx.strokeStyle = c.hex;
      ctx.lineWidth = 2.4;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(entry.x, entry.y);
      ctx.lineTo(exitX, exitY);
      ctx.lineTo(outX, outY);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "500 11px ui-monospace, monospace";
    ctx.fillText(`n(crown)≈1.52 | n(flint)≈1.65`, 12, h - 12);

    if (readoutEl) {
      readoutEl.textContent = `θ=${incDeg}° • n=${baseN.toFixed(2)} • Δθ≈${Math.abs(spreadDeg).toFixed(1)}°`;
    }
  }

  /* ------------------------------------------------------------------------
     3. ATP Synthase Live Proton Pump Simulator
     ------------------------------------------------------------------------ */
  function startAtpLab(key, canvas, state, readoutEl) {
    let angle = 0;
    const protons = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(),
      y: Math.random() * 0.38,
      speed: 0.4 + Math.random() * 0.7,
      inChannel: i % 5 === 0
    }));
    const atps = [];

    function tick() {
      const { ctx, w, h } = prepCanvas(canvas);
      const gradPct = Number(state.gradient ?? 68);
      const rpm = Math.round(1200 + gradPct * 78);
      angle += 0.015 + (gradPct / 100) * 0.14;

      ctx.fillStyle = "#061518";
      ctx.fillRect(0, 0, w, h);

      // Intermembrane space (top) vs Matrix (bottom)
      const memY = h * 0.44;
      const memH = 26;
      ctx.fillStyle = "rgba(20, 184, 166, 0.10)";
      ctx.fillRect(0, 0, w, memY);

      // Lipid bilayer dots
      for (let x = 8; x < w; x += 14) {
        if (Math.abs(x - w * 0.5) < 34) continue;
        ctx.fillStyle = "#14b8a6";
        ctx.beginPath();
        ctx.arc(x, memY, 4.5, 0, Math.PI * 2);
        ctx.arc(x, memY + memH, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(45, 212, 191, 0.35)";
        ctx.beginPath();
        ctx.moveTo(x, memY + 4);
        ctx.lineTo(x, memY + memH - 4);
        ctx.stroke();
      }

      // F0 channel + F1 rotary catalytic head
      const cx = w * 0.5;
      ctx.fillStyle = "#0f766e";
      ctx.fillRect(cx - 26, memY - 6, 52, memH + 12);
      ctx.fillStyle = "#061518";
      ctx.fillRect(cx - 8, memY - 6, 16, memH + 12);

      // Rotating stalk & F1 head
      const headY = memY + memH + 46;
      ctx.strokeStyle = "#99f6e4";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx, memY + memH + 4);
      ctx.lineTo(cx, headY);
      ctx.stroke();

      for (let i = 0; i < 6; i++) {
        const a = angle + (i * Math.PI) / 3;
        const px = cx + Math.cos(a) * 26;
        const py = headY + Math.sin(a) * 18;
        ctx.fillStyle = i % 2 === 0 ? "#2dd4bf" : "#0d9488";
        ctx.beginPath();
        ctx.arc(px, py, 12, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#f0fdfa";
      ctx.font = "700 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("F₁ ROTOR", cx, headY + 3);
      ctx.textAlign = "left";

      // Animate H+ protons
      const flowSpeed = 0.004 + (gradPct / 100) * 0.016;
      protons.forEach((p) => {
        if (p.inChannel) {
          p.y += flowSpeed * p.speed;
          const px = cx + Math.sin(p.y * 25) * 4;
          const py = p.y * h;
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();
          if (p.y > 0.72) {
            p.y = 0.1;
            if (atps.length < 18) {
              atps.push({
                x: cx + (Math.random() - 0.5) * 30,
                y: headY + 18,
                vx: (Math.random() - 0.5) * 2.2,
                vy: 0.6 + Math.random() * 1.1,
                life: 1
              });
            }
          }
        } else {
          p.x = (p.x + flowSpeed * 0.25 * p.speed) % 1;
          const px = p.x * w;
          const py = p.y * h + 14;
          ctx.fillStyle = "rgba(56, 189, 248, 0.8)";
          ctx.beginPath();
          ctx.arc(px, py, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Glowing ATP molecules synthesized
      for (let i = atps.length - 1; i >= 0; i--) {
        const a = atps[i];
        a.x += a.vx;
        a.y += a.vy;
        a.life -= 0.016;
        if (a.life <= 0) {
          atps.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = a.life;
        ctx.fillStyle = "#fbbf24";
        ctx.shadowColor = "#fbbf24";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#111827";
        ctx.font = "700 7px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("ATP", a.x, a.y + 2.5);
        ctx.restore();
      }

      ctx.fillStyle = "#7dd3fc";
      ctx.font = "600 11px sans-serif";
      ctx.fillText("High [H⁺] Intermembrane Space", 12, 22);
      ctx.fillStyle = "#fcd34d";
      ctx.fillText("Mitochondrial Matrix (ADP + Pᵢ → ATP)", 12, h - 12);

      if (readoutEl) {
        readoutEl.textContent = `${rpm.toLocaleString()} RPM • ${Math.round(rpm / 20)} ATP/s`;
      }
      activeRafs.set(key, requestAnimationFrame(tick));
    }
    tick();
  }

  /* ------------------------------------------------------------------------
     4. Binary Half-Adder Logic Gate Sandbox
     ------------------------------------------------------------------------ */
  function drawAdder(canvas, state, readoutEl) {
    const { ctx, w, h } = prepCanvas(canvas);
    const A = state.bitA ? 1 : 0;
    const B = state.bitB ? 1 : 0;
    const SUM = A ^ B;
    const CARRY = A & B;

    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, w, h);

    const onCol = "#38bdf8";
    const offCol = "#334155";
    const sumCol = SUM ? "#1cd14f" : offCol;
    const carCol = CARRY ? "#fbbf24" : offCol;

    const yA = h * 0.30;
    const yB = h * 0.70;
    const xIn = w * 0.16;
    const xGate = w * 0.50;
    const xOut = w * 0.84;

    function wire(pts, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    }

    // Input wires branching to XOR (top) & AND (bottom)
    wire([[xIn, yA], [xGate - 34, yA]], A ? onCol : offCol);
    wire([[xIn + 56, yA], [xIn + 56, h * 0.64], [xGate - 34, h * 0.64]], A ? onCol : offCol);

    wire([[xIn, yB], [xGate - 34, yB]], B ? onCol : offCol);
    wire([[xIn + 82, yB], [xIn + 82, h * 0.38], [xGate - 34, h * 0.38]], B ? onCol : offCol);

    // Output wires
    wire([[xGate + 36, h * 0.34], [xOut, h * 0.34]], sumCol);
    wire([[xGate + 36, h * 0.67], [xOut, h * 0.67]], carCol);

    // Gate boxes
    function drawGate(gx, gy, label, active, col) {
      ctx.fillStyle = active ? "rgba(56, 189, 248, 0.16)" : "#1e293b";
      ctx.strokeStyle = active ? col : "#475569";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(gx - 34, gy - 22, 70, 44, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 13px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText(label, gx + 1, gy + 5);
    }

    drawGate(xGate, h * 0.34, "XOR", SUM, "#1cd14f");
    drawGate(xGate, h * 0.67, "AND", CARRY, "#fbbf24");

    // Input & output nodes
    function node(x, y, val, title, col) {
      ctx.fillStyle = val ? col : "#1e293b";
      ctx.strokeStyle = val ? "#ffffff" : "#64748b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = val ? "#090d16" : "#cbd5e1";
      ctx.font = "800 14px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(val), x, y + 5);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 11px sans-serif";
      ctx.fillText(title, x, y - 26);
    }

    node(xIn, yA, A, "BIT A", onCol);
    node(xIn, yB, B, "BIT B", onCol);
    node(xOut, h * 0.34, SUM, "SUM", "#1cd14f");
    node(xOut, h * 0.67, CARRY, "CARRY", "#fbbf24");

    ctx.textAlign = "center";
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 13px ui-monospace, monospace";
    ctx.fillText(`${A} + ${B} = ${CARRY}${SUM}₂  (decimal ${A + B})`, w * 0.5, h - 16);
    ctx.textAlign = "left";

    if (readoutEl) {
      readoutEl.textContent = `${A} + ${B} → Carry ${CARRY}, Sum ${SUM}`;
    }
  }

  /* ------------------------------------------------------------------------
     5. Infrared vs. Visible Cosmic Dust Reveal Lab
     ------------------------------------------------------------------------ */
  function drawInfrared(canvas, state, readoutEl) {
    const { ctx, w, h } = prepCanvas(canvas);
    const lam = Number(state.wavelength ?? 210) * 0.01; // 0.45 -> 4.40 um
    const irFactor = Math.min(1, Math.max(0, (lam - 0.5) / 3.8));

    // Deep space background
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#040a18");
    bg.addColorStop(1, "#180d08");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Background & embedded protostars (become bright in IR!)
    for (let i = 0; i < 65; i++) {
      const sx = ((i * 73 + 19) % 97) / 97 * w;
      const sy = ((i * 41 + 11) % 89) / 89 * h;
      const embedded = sy > h * 0.38;
      const alpha = embedded ? 0.08 + irFactor * 0.92 : 0.7;
      const r = embedded ? 1.5 + irFactor * 2.5 : 1.3;
      ctx.fillStyle = embedded ? `rgba(255, 200, 120, ${alpha})` : `rgba(210, 235, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
      if (embedded && irFactor > 0.45 && i % 5 === 0) {
        // 6-point JWST spike
        ctx.strokeStyle = `rgba(255, 210, 135, ${irFactor * 0.75})`;
        ctx.lineWidth = 1;
        for (let k = 0; k < 3; k++) {
          const ang = (k * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(sx - Math.cos(ang) * 11, sy - Math.sin(ang) * 11);
          ctx.lineTo(sx + Math.cos(ang) * 11, sy + Math.sin(ang) * 11);
          ctx.stroke();
        }
      }
    }

    // Cosmic dust mountain (turns translucent in IR!)
    const dustOpacity = 0.95 - irFactor * 0.65;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.46);
    ctx.bezierCurveTo(w * 0.22, h * 0.25, w * 0.36, h * 0.62, w * 0.56, h * 0.42);
    ctx.bezierCurveTo(w * 0.76, h * 0.24, w * 0.88, h * 0.48, w, h * 0.36);
    ctx.lineTo(w, h);
    ctx.closePath();
    const dustGrad = ctx.createLinearGradient(0, h * 0.28, 0, h);
    dustGrad.addColorStop(0, `rgba(217, 119, 6, ${dustOpacity * 0.8})`);
    dustGrad.addColorStop(0.4, `rgba(74, 34, 15, ${dustOpacity})`);
    dustGrad.addColorStop(1, `rgba(18, 9, 6, ${dustOpacity})`);
    ctx.fillStyle = dustGrad;
    ctx.fill();

    // Label
    const band = lam < 0.75 ? "Visible Optical (Dust Opaque)" : lam < 2.2 ? "Near-Infrared (Dust Thinning)" : "Mid-Infrared (Protostars Revealed!)";
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(12, 12, 232, 24);
    ctx.fillStyle = "#fde68a";
    ctx.font = "600 11px sans-serif";
    ctx.fillText(band, 20, 28);

    if (readoutEl) {
      readoutEl.textContent = `λ = ${lam.toFixed(2)} μm • Opacity ${Math.round(dustOpacity * 100)}%`;
    }
  }

  /* ------------------------------------------------------------------------
     6. Logarithmic Spiral & Golden Ratio Lab
     ------------------------------------------------------------------------ */
  function drawSpiral(canvas, state, readoutEl) {
    const { ctx, w, h } = prepCanvas(canvas);
    const b = Number(state.growth ?? 18) * 0.01;
    const showGolden = Boolean(state.showGolden ?? true);

    ctx.fillStyle = "#161412";
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.52;

    // Subtle polar grid
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1;
    for (let r = 28; r < Math.min(w, h) * 0.48; r += 28) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    function plotSpiral(growthB, color, width, dash) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash || []);
      ctx.beginPath();
      for (let t = 0; t < Math.PI * 5.6; t += 0.05) {
        const r = 4.2 * Math.exp(growthB * t);
        if (r > Math.min(w, h) * 0.48) break;
        const x = cx + Math.cos(t) * r;
        const y = cy + Math.sin(t) * r;
        if (t === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (showGolden) {
      const goldenB = Math.log(1.6180339) / (Math.PI / 2); // ~0.3063
      plotSpiral(goldenB, "rgba(250, 204, 21, 0.72)", 2, [5, 4]);
    }
    plotSpiral(b, "#38bdf8", 3);

    // Quarter-turn ratio
    const qRatio = Math.exp(b * (Math.PI / 2));

    ctx.font = "600 11px sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText(`━ Your Spiral (ratio ${qRatio.toFixed(2)}× / 90°)`, 12, 22);
    if (showGolden) {
      ctx.fillStyle = "#facc15";
      ctx.fillText(`┄ Golden Spiral (φ = 1.62× / 90°)`, 12, 40);
    }

    if (readoutEl) {
      readoutEl.textContent = `b=${b.toFixed(2)} • ratio=${qRatio.toFixed(2)}`;
    }
  }

  /* ------------------------------------------------------------------------
     7. Impressionist Optical Color Mixing Lab
     ------------------------------------------------------------------------ */
  function drawImpressionism(canvas, state, readoutEl) {
    const { ctx, w, h } = prepCanvas(canvas);
    const dist = Number(state.distance ?? 18); // 1 -> 100
    const blurPx = (dist / 100) * 11;

    ctx.fillStyle = "#182438";
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.filter = `blur(${blurPx.toFixed(1)}px)`;

    const paletteTop = ["#1d4ed8", "#3b82f6", "#fde047", "#fb923c", "#93c5fd"];
    const paletteBot = ["#0f766e", "#2563eb", "#eab308", "#86efac", "#f59e0b"];

    for (let row = 0; row < 20; row++) {
      for (let col = 0; col < 18; col++) {
        const idx = (row * 7 + col * 3) % 5;
        const pal = row < 9 ? paletteTop : paletteBot;
        const bx = (col / 18) * w + ((row % 2) * 8);
        const by = (row / 20) * h;
        ctx.fillStyle = pal[idx];
        ctx.beginPath();
        ctx.ellipse(bx + 12, by + 8, 16, 6.5, ((col + row) % 3 - 1) * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    ctx.fillStyle = "rgba(0,0,0,0.62)";
    ctx.fillRect(12, h - 34, 248, 22);
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 11px sans-serif";
    ctx.fillText(dist < 30 ? "Close-up: Raw unmixed paint strokes" : "Gallery distance: Eye blends optically!", 18, h - 19);

    if (readoutEl) {
      readoutEl.textContent = `Distance ${(dist * 0.1).toFixed(1)}m`;
    }
  }

  /* ------------------------------------------------------------------------
     8. Japanese Kanawa-tsugi Timber Joinery Assembly Lab
     ------------------------------------------------------------------------ */
  function drawJoinery(canvas, state, readoutEl) {
    const { ctx, w, h } = prepCanvas(canvas);
    const pct = Number(state.assemble ?? 35); // 0..100
    const slidePhase = Math.min(1, pct / 72);
    const wedgePhase = Math.max(0, (pct - 72) / 28);

    ctx.fillStyle = "#1c1815";
    ctx.fillRect(0, 0, w, h);

    const midY = h * 0.54;
    const beamH = 74;
    const sep = (1 - slidePhase) * (w * 0.16);
    const cx = w * 0.5;

    // Left beam (Hinoki)
    ctx.fillStyle = "#e4c59e";
    ctx.strokeStyle = "#8c6d46";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, midY - beamH / 2);
    ctx.lineTo(cx - sep + 26, midY - beamH / 2);
    ctx.lineTo(cx - sep + 26, midY - 12);
    ctx.lineTo(cx - sep - 12, midY - 12);
    ctx.lineTo(cx - sep - 12, midY + 12);
    ctx.lineTo(cx - sep + 42, midY + 12);
    ctx.lineTo(cx - sep + 42, midY + beamH / 2);
    ctx.lineTo(24, midY + beamH / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right beam
    ctx.fillStyle = "#d2ad80";
    ctx.beginPath();
    ctx.moveTo(w - 24, midY - beamH / 2);
    ctx.lineTo(cx + sep - 42, midY - beamH / 2);
    ctx.lineTo(cx + sep - 42, midY - 12);
    ctx.lineTo(cx + sep + 12, midY - 12);
    ctx.lineTo(cx + sep + 12, midY + 12);
    ctx.lineTo(cx + sep - 26, midY + 12);
    ctx.lineTo(cx + sep - 26, midY + beamH / 2);
    ctx.lineTo(w - 24, midY + beamH / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tapered Wedge Pin (shachi-sen) dropping in
    const pinY = (midY - beamH - 28) + wedgePhase * (beamH + 16);
    ctx.fillStyle = wedgePhase > 0.85 ? "#1cd14f" : "#b45309";
    ctx.strokeStyle = "#fff7ed";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx - 10, pinY, 20, 24, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f5e6d3";
    ctx.font = "600 12px sans-serif";
    ctx.textAlign = "center";
    const status = pct < 70 ? "1. Slide mirrored mortises together" : pct < 98 ? "2. Drive shachi-sen locking wedge" : "Locked! Zero nails required";
    ctx.fillText(status, cx, h - 22);
    ctx.textAlign = "left";

    if (readoutEl) {
      readoutEl.textContent = pct >= 98 ? "LOCKED • Axial Strength 100%" : `Assembly ${pct}%`;
    }
  }

  /* ------------------------------------------------------------------------
     9. Ocean Depth & Light Attenuation Explorer
     ------------------------------------------------------------------------ */
  function drawOcean(canvas, state, readoutEl) {
    const { ctx, w, h } = prepCanvas(canvas);
    const depth = Number(state.depth ?? 45); // 0..1000 m

    // Background darkens with depth
    const lightRatio = Math.exp(-depth / 180);
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, `rgb(${Math.round(8 + 20 * lightRatio)}, ${Math.round(28 + 115 * lightRatio)}, ${Math.round(52 + 135 * lightRatio)})`);
    bg.addColorStop(1, "#020814");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Wavelength survival bars (Beer-Lambert Law)
    const bands = [
      { label: "Red 650nm", k: 0.35, color: "#ff3b30" },
      { label: "Orange 600nm", k: 0.14, color: "#ff9500" },
      { label: "Yellow 575nm", k: 0.08, color: "#ffd60a" },
      { label: "Green 525nm", k: 0.04, color: "#30d158" },
      { label: "Blue 470nm", k: 0.015, color: "#38bdf8" }
    ];

    const startY = 34;
    const barW = w - 150;
    bands.forEach((b, i) => {
      const y = startY + i * 38;
      const pct = Math.exp(-b.k * depth);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 11px sans-serif";
      ctx.fillText(b.label, 16, y + 14);

      ctx.fillStyle = "rgba(255,255,255,0.1)";
      ctx.fillRect(108, y + 3, barW, 14);

      ctx.fillStyle = b.color;
      ctx.fillRect(108, y + 3, Math.max(2, barW * pct), 14);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 11px ui-monospace, monospace";
      ctx.fillText(`${Math.round(pct * 100)}%`, 114 + barW, y + 14);
    });

    const pressure = (1 + depth / 10).toFixed(1);
    const temp = Math.max(2, 22 - depth * 0.045).toFixed(1);
    const zone = depth < 200 ? "Epipelagic (Sunlight)" : "Mesopelagic (Twilight)";

    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(16, h - 46, w - 32, 32);
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "600 12px ui-monospace, monospace";
    ctx.fillText(`${zone}  •  ${pressure} atm  •  ${temp}°C`, 26, h - 26);

    if (readoutEl) {
      readoutEl.textContent = `${depth}m • ${pressure} atm`;
    }
  }

  /* ------------------------------------------------------------------------
     Mount Lab Dispatch
     ------------------------------------------------------------------------ */
  function renderLab(key, type, canvas, state, readoutEl) {
    if (activeRafs.has(key)) {
      cancelAnimationFrame(activeRafs.get(key));
      activeRafs.delete(key);
    }
    switch (type) {
      case "pantheon": drawPantheon(canvas, state, readoutEl); break;
      case "prism": drawPrism(canvas, state, readoutEl); break;
      case "atp": startAtpLab(key, canvas, state, readoutEl); break;
      case "adder": drawAdder(canvas, state, readoutEl); break;
      case "infrared": drawInfrared(canvas, state, readoutEl); break;
      case "spiral": drawSpiral(canvas, state, readoutEl); break;
      case "impressionism": drawImpressionism(canvas, state, readoutEl); break;
      case "joinery": drawJoinery(canvas, state, readoutEl); break;
      case "ocean": drawOcean(canvas, state, readoutEl); break;
      default: drawPrism(canvas, state, readoutEl);
    }
  }

  /* ------------------------------------------------------------------------
     Animated 9:16 Reels Micro-Lecture Renderers
     ------------------------------------------------------------------------ */
  function startReel(canvas, simType, getPaused, getSpeed, onProgress) {
    stopAll("reel-");
    let t = 0;
    const key = "reel-active";

    function loop() {
      const { ctx, w, h } = prepCanvas(canvas);
      if (!getPaused()) {
        t += 0.018 * getSpeed();
        if (onProgress) onProgress((t % 12) / 12);
      }

      ctx.fillStyle = "#080c14";
      ctx.fillRect(0, 0, w, h);

      if (simType === "doubleSlit") {
        // Two wave sources interfering
        const s1y = h * 0.34;
        const s2y = h * 0.48;
        const sx = w * 0.28;
        for (let r = 8; r < w * 0.85; r += 16) {
          const rad = r + (t * 28) % 16;
          ctx.strokeStyle = "rgba(56, 189, 248, 0.34)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sx, s1y, rad, -Math.PI / 2, Math.PI / 2);
          ctx.stroke();
          ctx.strokeStyle = "rgba(168, 85, 247, 0.34)";
          ctx.beginPath();
          ctx.arc(sx, s2y, rad, -Math.PI / 2, Math.PI / 2);
          ctx.stroke();
        }
        // Barrier with two slits
        ctx.fillStyle = "#334155";
        ctx.fillRect(sx - 4, h * 0.14, 8, s1y - h * 0.14 - 10);
        ctx.fillRect(sx - 4, s1y + 10, 8, s2y - s1y - 20);
        ctx.fillRect(sx - 4, s2y + 10, 8, h * 0.64 - s2y);
        // Interference intensity curve on right detector
        const detX = w * 0.86;
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let y = h * 0.16; y < h * 0.64; y += 3) {
          const dy = (y - h * 0.41) * 0.095;
          const intensity = Math.pow(Math.cos(dy), 2) * Math.exp(-dy * dy * 0.03);
          const px = detX - intensity * 44;
          if (y === h * 0.16) ctx.moveTo(px, y);
          else ctx.lineTo(px, y);
        }
        ctx.stroke();
      } else if (simType === "bigO") {
        const ox = 42, oy = h * 0.56, gw = w - 74, gh = h * 0.36;
        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.beginPath();
        ctx.moveTo(ox, oy - gh);
        ctx.lineTo(ox, oy);
        ctx.lineTo(ox + gw, oy);
        ctx.stroke();

        const prog = ((t * 0.3) % 1);
        const curves = [
          { name: "O(log n)", col: "#1cd14f", fn: (x) => Math.log2(1 + x * 15) / 10 },
          { name: "O(n)", col: "#38bdf8", fn: (x) => x * 0.42 },
          { name: "O(n log n)", col: "#fbbf24", fn: (x) => x * Math.log2(1 + x * 6) * 0.25 },
          { name: "O(n²)", col: "#ff3040", fn: (x) => Math.min(1, x * x * 1.15) }
        ];
        curves.forEach((c, idx) => {
          ctx.strokeStyle = c.col;
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let i = 0; i <= 40; i++) {
            const x = (i / 40) * prog;
            const px = ox + x * gw;
            const py = oy - c.fn(x) * gh;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.fillStyle = c.col;
          ctx.font = "700 12px ui-monospace, monospace";
          ctx.fillText(c.name, ox + 12, oy - gh + 22 + idx * 20);
        });
      } else if (simType === "fourier") {
        let x = w * 0.34, y = h * 0.37;
        for (let k = 0; k < 5; k++) {
          const n = k * 2 + 1;
          const rad = 58 * (4 / (n * Math.PI));
          ctx.strokeStyle = "rgba(255,255,255,0.24)";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.stroke();
          const nx = x + rad * Math.cos(n * t * 1.4);
          const ny = y + rad * Math.sin(n * t * 1.4);
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(nx, ny);
          ctx.stroke();
          x = nx; y = ny;
        }
        // Projected square-ish wave on right
        const waveX = w * 0.62;
        ctx.strokeStyle = "rgba(250, 204, 21, 0.45)";
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(waveX, y);
        ctx.stroke();

        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let i = 0; i < 120; i++) {
          let wy = h * 0.37;
          const tt = t * 1.4 - i * 0.04;
          for (let k = 0; k < 5; k++) {
            const n = k * 2 + 1;
            wy += 58 * (4 / (n * Math.PI)) * Math.sin(n * tt);
          }
          const px = waveX + i * ((w - waveX - 18) / 120);
          if (i === 0) ctx.moveTo(px, wy);
          else ctx.lineTo(px, wy);
        }
        ctx.stroke();
      } else if (simType === "immune") {
        const cx = w * 0.5, cy = h * 0.38;
        // Pathogen core
        ctx.fillStyle = "rgba(255, 48, 64, 0.25)";
        ctx.strokeStyle = "#ff3040";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 46 + Math.sin(t * 2) * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Docking Y-shaped antibodies
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4 + t * 0.35;
          const d = 76 - Math.sin(t * 1.5 + i) * 14;
          const ax = cx + Math.cos(ang) * d;
          const ay = cy + Math.sin(ang) * d;
          ctx.strokeStyle = "#1cd14f";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(ax + Math.cos(ang) * 16, ay + Math.sin(ang) * 16);
          ctx.lineTo(ax, ay);
          ctx.lineTo(ax - Math.cos(ang - 0.5) * 12, ay - Math.sin(ang - 0.5) * 12);
          ctx.moveTo(ax, ay);
          ctx.lineTo(ax - Math.cos(ang + 0.5) * 12, ay - Math.sin(ang + 0.5) * 12);
          ctx.stroke();
        }
      } else {
        // Compound growth
        const ox = 38, oy = h * 0.56, gw = w - 72, gh = h * 0.36;
        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.beginPath();
        ctx.moveTo(ox, oy - gh);
        ctx.lineTo(ox, oy);
        ctx.lineTo(ox + gw, oy);
        ctx.stroke();

        const p = (t * 0.22) % 1;
        // Linear
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + gw * p, oy - gh * 0.3 * p);
        ctx.stroke();

        // Exponential
        ctx.strokeStyle = "#1cd14f";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const x = (i / 40) * p;
          const y = (Math.pow(1.08, x * 36) - 1) / 15;
          const px = ox + x * gw;
          const py = oy - Math.min(1, y) * gh;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      activeRafs.set(key, requestAnimationFrame(loop));
    }
    loop();
  }

  return { renderLab, startReel, stopAll };
})();
