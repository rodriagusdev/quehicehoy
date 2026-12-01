/**
 * ==============================================================================
 * 🏛️ MOTOR DE EXPERIENCIAS DIARIAS & REBOBINADO - "HOLA NICKY" ❤️
 * ==============================================================================
 * Maneja el sistema histórico de rebobinado (Rewind), la Galería de Museo (Día 1),
 * la Tarjeta Mágica de Raspar (Día 2), audio sintetizado, partículas y el cajón
 * de recuerdos.
 */

(function () {
  'use strict';

  // ----------------------------------------------------------------------------
  // ESTADO GLOBAL
  // ----------------------------------------------------------------------------
  const historial = window.HISTORIAL_DIAS || [];
  let currentIndex = historial.length > 0 ? historial.length - 1 : 0; // Por defecto: el día más reciente (HOY)
  let audioEnabled = true;
  let audioCtx = null;
  let scratchInitialized = false;
  let scratchRevealed = false;
  let lastScratchSoundTime = 0;

  // ----------------------------------------------------------------------------
  // SINTETIZADOR DE AUDIO (Web Audio API - Sin archivos externos)
  // ----------------------------------------------------------------------------
  function initAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Campanitas románticas pentatónicas suaves
  const CHIME_FREQUENCIES = [554.37, 659.25, 830.61, 987.77, 1108.73, 1318.51];
  let chimeIndex = 0;

  function playRomanticChime() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      const freq = CHIME_FREQUENCIES[chimeIndex % CHIME_FREQUENCIES.length];
      chimeIndex++;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 1.25);
    } catch (e) {
      console.warn("Audio no disponible:", e);
    }
  }

  // Sonido suave de roce / raspado
  function playScratchTick() {
    if (!audioEnabled) return;
    const now = Date.now();
    if (now - lastScratchSoundTime < 80) return; // Limitar frecuencia de audio
    lastScratchSoundTime = now;

    initAudio();
    if (!audioCtx) return;

    try {
      const audioNow = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'triangle';
      // Tono crujiente sutil
      osc.frequency.setValueAtTime(1200 + Math.random() * 400, audioNow);
      osc.frequency.exponentialRampToValueAtTime(400, audioNow + 0.04);

      gain.gain.setValueAtTime(0.025, audioNow);
      gain.gain.exponentialRampToValueAtTime(0.001, audioNow + 0.04);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(audioNow);
      osc.stop(audioNow + 0.05);
    } catch (e) {}
  }

  // Acorde triunfal de celebración al revelar el cupón o abrazo
  function playCelebrationChord() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Do Mayor radiante)
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const startTime = audioCtx.currentTime + idx * 0.09;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.07, startTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.8);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + 1.9);
      });
    } catch (e) {}
  }

  // Latido del corazón cálido sintetizado para el abrazo sostenido
  function playHeartbeatSound() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;

      // Primer latido (lub)
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(85, now);
      osc1.frequency.exponentialRampToValueAtTime(45, now + 0.09);
      gain1.gain.setValueAtTime(0.12, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      osc1.start(now);
      osc1.stop(now + 0.1);

      // Segundo latido (dub)
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(72, now + 0.13);
      osc2.frequency.exponentialRampToValueAtTime(38, now + 0.22);
      gain2.gain.setValueAtTime(0.08, now + 0.13);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      osc2.start(now + 0.13);
      osc2.stop(now + 0.23);
    } catch (e) {}
  }

  // Sonido dulce de beso / extracción de mimo del frasco
  function playKissSound() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(650, now);
      osc.frequency.exponentialRampToValueAtTime(1150, now + 0.07);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.22);
    } catch (e) {}
  }

  // Sonido de burbujeo mágico del caldero de Halloween
  function playCauldronBubbleSound() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      for (let i = 0; i < 4; i++) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const startTime = now + i * 0.07;
        const startFreq = 260 + Math.random() * 200;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(startFreq, startTime);
        osc.frequency.exponentialRampToValueAtTime(startFreq + 350, startTime + 0.06);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.05, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.06);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.07);
      }
    } catch (e) {}
  }

  // Campanita misteriosa y mágica de Halloween
  function playSpookyMagicChime() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const notes = [587.33, 698.46, 830.61, 987.77, 1174.66]; // D5, F5, G#5, B5, D6
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const startTime = audioCtx.currentTime + idx * 0.07;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.06, startTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.2);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + 1.25);
      });
    } catch (e) {}
  }

  // Sonido de fantasma juguetón / travesura
  function playGhostBooSound() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.15);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.35);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.07, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.4);
    } catch (e) {}
  }

  // Sonido de estrella fugaz cruzando la distancia
  function playStarlightWhoosh() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.3);
      osc.frequency.exponentialRampToValueAtTime(750, now + 0.55);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.6);
    } catch (e) {}
  }

  // Campanitas celestiales cósmicas
  function playCosmicChime() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const notes = [659.25, 830.61, 987.77, 1318.51, 1661.22]; // E5, G#5, B5, E6, G#6
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const startTime = audioCtx.currentTime + idx * 0.08;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.06, startTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.4);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + 1.45);
      });
    } catch (e) {}
  }

  // Sonido de descarga / recarga de amor acumulado
  function playRechargeSound() {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const notes = [440, 554.37, 659.25, 880, 1108.73];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const startTime = now + idx * 0.04;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.05, startTime + 0.12);

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.06, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.35);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.38);
      });
    } catch (e) {}
  }

  // ----------------------------------------------------------------------------
  // GESTOR DE DÍAS Y NAVEGACIÓN (REWIND ENGINE)
  // ----------------------------------------------------------------------------
  function getCurrentDay() {
    return historial[currentIndex] || historial[0];
  }

  function goToDay(index) {
    if (index < 0 || index >= historial.length) return;
    currentIndex = index;
    const day = getCurrentDay();
    const isLatest = currentIndex === historial.length - 1;

    // 1. Alternar vistas en el DOM
    const galleryWall = document.querySelector('.gallery-wall');
    const sceneMuseo = document.getElementById('scene-museo');
    const sceneScratch = document.getElementById('scene-scratch');
    const sceneFrasco = document.getElementById('scene-frasco');
    const sceneHalloween = document.getElementById('scene-halloween');
    const sceneAniversario = document.getElementById('scene-aniversario');
    const sceneDistancia = document.getElementById('scene-distancia');
    const sceneReactivacion = document.getElementById('scene-reactivacion');
    const sceneSinfonia = document.getElementById('scene-sinfonia');

    if (galleryWall) {
      galleryWall.classList.toggle('theme-sinfonia', day.experiencia === 'sinfonia-nocturna');
    }

    if (sceneMuseo) sceneMuseo.classList.add('hidden');
    if (sceneScratch) sceneScratch.classList.add('hidden');
    if (sceneFrasco) sceneFrasco.classList.add('hidden');
    if (sceneHalloween) sceneHalloween.classList.add('hidden');
    if (sceneAniversario) sceneAniversario.classList.add('hidden');
    if (sceneDistancia) sceneDistancia.classList.add('hidden');
    if (sceneReactivacion) sceneReactivacion.classList.add('hidden');
    if (sceneSinfonia) sceneSinfonia.classList.add('hidden');

    if (day.experiencia !== 'sinfonia-nocturna') {
      stopSinfoniaExperience();
    }

    if (day.experiencia === 'sinfonia-nocturna') {
      if (sceneSinfonia) {
        sceneSinfonia.classList.remove('hidden');
        initSinfoniaNocturna(day);
      }
    } else if (day.experiencia === 'reactivacion-amor') {
      if (sceneReactivacion) {
        sceneReactivacion.classList.remove('hidden');
        initReactivacionAmor(day);
      }
    } else if (day.experiencia === 'cielo-distancia') {
      if (sceneDistancia) {
        sceneDistancia.classList.remove('hidden');
        initCieloDistancia(day);
      }
    } else if (day.experiencia === 'album-aniversario') {
      if (sceneAniversario) {
        sceneAniversario.classList.remove('hidden');
        initAlbumAniversario(day);
      }
    } else if (day.experiencia === 'halloween-caldero') {
      if (sceneHalloween) {
        sceneHalloween.classList.remove('hidden');
        initHalloweenCaldero(day);
      }
    } else if (day.experiencia === 'frasco-abrazos') {
      if (sceneFrasco) {
        sceneFrasco.classList.remove('hidden');
        initFrascoAbrazos(day);
      }
    } else if (day.experiencia === 'raspa-y-gana') {
      if (sceneScratch) {
        sceneScratch.classList.remove('hidden');
        initScratchCard(day);
      }
    } else {
      // Por defecto escena museo (Día 1 u otros de galería)
      if (sceneMuseo) {
        sceneMuseo.classList.remove('hidden');
        renderMuseumScene(day);
      }
    }

    // 2. Actualizar la barra flotante de rebobinado
    const btnPrev = document.getElementById('btn-prev-day');
    const btnNext = document.getElementById('btn-next-day');
    const pillText = document.getElementById('pill-text');

    if (btnPrev) btnPrev.disabled = currentIndex === 0;
    if (btnNext) btnNext.disabled = isLatest;

    if (pillText) {
      pillText.textContent = `Día ${day.numero} ${isLatest ? '• Hoy' : ''}`;
    }

    // 3. Ambient Glow adaptado al color del día
    const ambientGlow = document.getElementById('ambient-glow');
    if (ambientGlow) {
      if (day.temaColor === 'sinfonia-noche') {
        ambientGlow.style.background = 'radial-gradient(circle, rgba(250, 204, 21, 0.16) 0%, rgba(56, 189, 248, 0.18) 40%, rgba(4, 8, 20, 0.85) 80%, transparent 95%)';
      } else if (day.temaColor === 'reactivacion-blue') {
        ambientGlow.style.background = 'radial-gradient(circle, rgba(234, 179, 8, 0.22) 0%, rgba(56, 189, 248, 0.25) 35%, rgba(12, 22, 48, 0.8) 75%, transparent 90%)';
      } else if (day.temaColor === 'midnight-stars') {
        ambientGlow.style.background = 'radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(30, 58, 138, 0.3) 40%, rgba(7, 11, 25, 0.75) 75%, transparent 90%)';
      } else if (day.temaColor === 'anniversary') {
        ambientGlow.style.background = 'radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(244, 63, 94, 0.16) 45%, transparent 70%)';
      } else if (day.temaColor === 'halloween') {
        ambientGlow.style.background = 'radial-gradient(circle, rgba(168, 85, 247, 0.24) 0%, rgba(249, 115, 22, 0.18) 45%, transparent 70%)';
      } else if (day.temaColor === 'gold') {
        ambientGlow.style.background = 'radial-gradient(circle, rgba(235, 185, 90, 0.18) 0%, transparent 70%)';
      } else if (day.temaColor === 'warm-rose') {
        ambientGlow.style.background = 'radial-gradient(circle, rgba(244, 114, 182, 0.22) 0%, transparent 70%)';
      } else {
        ambientGlow.style.background = 'radial-gradient(circle, rgba(235, 110, 140, 0.16) 0%, transparent 70%)';
      }
    }

    // 4. Actualizar estado en la lista del cajón de recuerdos
    updateCapsuleListActive();

    // 5. Actualizar URL con deep-link sin recargar la página (solo para días pasados, para que al recargar siempre abra el día más reciente)
    try {
      const url = new URL(window.location);
      if (isLatest) {
        url.searchParams.delete('dia');
      } else {
        url.searchParams.set('dia', day.numero);
      }
      const newRelativePathQuery = url.pathname + (url.search ? url.search : '') + url.hash;
      window.history.replaceState({}, '', newRelativePathQuery);
    } catch (e) {}

    playRomanticChime();
  }

  // ----------------------------------------------------------------------------
  // DÍA 1: RENDERIZADO DE LA ESCENA DE MUSEO
  // ----------------------------------------------------------------------------
  function renderMuseumScene(day) {
    const elTitle = document.getElementById('plaque-title');
    const elDate = document.getElementById('plaque-date');
    const elTechnique = document.getElementById('plaque-technique');
    const elArtist = document.getElementById('gallery-artist-label');

    if (elTitle) elTitle.textContent = day.titulo || 'DECLARACIÓN N° 1';
    if (elDate) elDate.textContent = day.fechaLegible || day.fecha || '25 de Octubre, 2026';
    if (elTechnique) elTechnique.textContent = day.tecnica || 'Amor puro sobre lienzo digital';
    if (elArtist) elArtist.textContent = `Para ${window.CONFIG_MUSEO?.dedicadoA || 'Nicky'}`;
  }

  // ----------------------------------------------------------------------------
  // DÍA 2: TARJETA MÁGICA DE RASPAR (Scratch Card Engine)
  // ----------------------------------------------------------------------------
  function initScratchCard(day) {
    const canvas = document.getElementById('scratch-canvas');
    if (!canvas) return;

    // Si ya fue revelado previamente en esta sesión, mantener descubierto
    if (scratchRevealed) {
      canvas.style.opacity = '0';
      canvas.style.pointerEvents = 'none';
      const hint = document.getElementById('scratch-instruction-text');
      if (hint) hint.textContent = '✨ ¡Cupón canjeado con éxito! Toca 💌 para tu carta';
      const bar = document.getElementById('scratch-progress-bar');
      if (bar) bar.style.width = '100%';
      return;
    }

    const ctx = canvas.getContext('2d');
    const box = canvas.parentElement;
    const rect = box.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    const width = rect.width || 340;
    const height = rect.height || 230;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.scale(dpr, dpr);

    // Pintar Foil Dorado Metálico con Textura de Brillos
    drawGoldenFoil(ctx, width, height, day);

    // Configurar raspado
    setupScratchEvents(canvas, ctx, width, height, dpr);
    scratchInitialized = true;
  }

  function drawGoldenFoil(ctx, width, height, day) {
    // Fondo base degradado metálico dorado
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#f2d484');
    grad.addColorStop(0.25, '#d4af37');
    grad.addColorStop(0.5, '#fef0cd');
    grad.addColorStop(0.75, '#b88a38');
    grad.addColorStop(1, '#deb85a');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Destellos dorados y filigrana sutil
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (let i = 0; i < 45; i++) {
      const rx = (Math.sin(i * 99) * 0.5 + 0.5) * width;
      const ry = (Math.cos(i * 33) * 0.5 + 0.5) * height;
      const r = (i % 3) + 1;
      ctx.beginPath();
      ctx.arc(rx, ry, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Marco ornamental en el foil
    ctx.strokeStyle = 'rgba(122, 82, 35, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(10, 10, width - 20, height - 20);
    ctx.setLineDash([]);

    // Textos de invitación sobre el foil
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Emoji o icono central
    ctx.font = '28px sans-serif';
    ctx.fillText('✨ 💎 ✨', width / 2, height / 2 - 28);

    // Título principal
    ctx.fillStyle = '#4a3311';
    ctx.font = 'bold 15px "Cinzel", Georgia, serif';
    ctx.fillText('FROTA AQUÍ CON TU DEDO', width / 2, height / 2 + 8);

    // Subtítulo
    ctx.fillStyle = '#6b4d1b';
    ctx.font = 'italic 12px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Raspa para revelar tu premio de hoy', width / 2, height / 2 + 28);
  }

  function setupScratchEvents(canvas, ctx, width, height, dpr) {
    let isDrawing = false;
    let totalPixels = 0;
    let checkThrottle = 0;

    const brushRadius = 26; // Radio del raspador con el dedo

    function getCoords(e) {
      const rect = canvas.getBoundingClientRect();
      let clientX = e.clientX;
      let clientY = e.clientY;

      if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      }

      return {
        x: (clientX - rect.left),
        y: (clientY - rect.top)
      };
    }

    function scratch(x, y) {
      if (scratchRevealed) return;

      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Audio feedback sutil
      playScratchTick();

      // Calcular porcentaje periódicamente (cada ~12 movimientos)
      checkThrottle++;
      if (checkThrottle % 12 === 0) {
        calculateScratchProgress();
      }
    }

    function calculateScratchProgress() {
      if (scratchRevealed) return;

      const sampleStep = 8; // Muestreo eficiente para no congelar móviles
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      let transparentCount = 0;
      let sampledCount = 0;

      for (let y = 0; y < canvas.height; y += sampleStep) {
        for (let x = 0; x < canvas.width; x += sampleStep) {
          const index = (y * canvas.width + x) * 4;
          const alpha = data[index + 3];
          if (alpha < 128) {
            transparentCount++;
          }
          sampledCount++;
        }
      }

      const percent = Math.min(100, Math.round((transparentCount / sampledCount) * 100));
      const progressBar = document.getElementById('scratch-progress-bar');
      const hintText = document.getElementById('scratch-instruction-text');

      if (progressBar) {
        progressBar.style.width = `${percent}%`;
      }

      if (hintText && percent > 5 && percent < 50) {
        hintText.textContent = `✨ Raspado: ${percent}%... ¡Sigue frotando!`;
      }

      // Si se raspa más del 48%, auto-revelar con celebración
      if (percent >= 48) {
        revealPrizeCelebration();
      }
    }

    function revealPrizeCelebration() {
      if (scratchRevealed) return;
      scratchRevealed = true;

      // Desvanecer el lienzo restante
      canvas.style.opacity = '0';
      canvas.style.pointerEvents = 'none';

      const progressBar = document.getElementById('scratch-progress-bar');
      const hintText = document.getElementById('scratch-instruction-text');

      if (progressBar) progressBar.style.width = '100%';
      if (hintText) {
        hintText.innerHTML = '🎉 <strong>¡PREMIO DESBLOQUEADO CON ÉXITO!</strong> 💖';
      }

      // Vibración háptica en móvil (si soportado)
      if (navigator.vibrate) {
        try { navigator.vibrate([100, 50, 150]); } catch (e) {}
      }

      // Música triunfal y lluvia de confeti
      playCelebrationChord();
      launchConfettiBurst();
    }

    // Handlers
    function start(e) {
      if (scratchRevealed) return;
      isDrawing = true;
      initAudio();
      const coords = getCoords(e);
      scratch(coords.x, coords.y);
    }

    function move(e) {
      if (!isDrawing || scratchRevealed) return;
      e.preventDefault(); // Prevenir scroll en móviles
      const coords = getCoords(e);
      scratch(coords.x, coords.y);
    }

    function end() {
      isDrawing = false;
    }

    // Touch events (Móvil)
    canvas.addEventListener('touchstart', start, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    canvas.addEventListener('touchend', end);

    // Mouse events (Desktop)
    canvas.addEventListener('mousedown', start);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
  }

  // ----------------------------------------------------------------------------
  // LLUVIA DE CONFETI Y CORAZONES DE CELEBRACIÓN
  // ----------------------------------------------------------------------------
  function launchConfettiBurst(customSymbols) {
    const symbols = customSymbols || ['💖', '✨', '🎟️', '🌸', '💕', '⭐', '🌹', '💛'];
    const count = 35;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-particle';
      p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      const startX = window.innerWidth / 2 + (Math.random() - 0.5) * 160;
      const startY = window.innerHeight * 0.42;

      const destX = (Math.random() - 0.5) * window.innerWidth * 0.9;
      const destY = (Math.random() * 350) + 180;
      const rot = (Math.random() - 0.5) * 720;
      const size = 0.9 + Math.random() * 0.9;

      p.style.left = `${startX}px`;
      p.style.top = `${startY}px`;
      p.style.fontSize = `${size}rem`;
      p.style.setProperty('--cf-x', `${destX}px`);
      p.style.setProperty('--cf-y', `${destY}px`);
      p.style.setProperty('--cf-rot', `${rot}deg`);

      document.body.appendChild(p);

      setTimeout(() => {
        if (p.parentNode) p.parentNode.removeChild(p);
      }, 2300);
    }
  }

  // ----------------------------------------------------------------------------
  // DÍA 3: FRASCO DE BESOS & ABRAZOS INFINITOS (Engine)
  // ----------------------------------------------------------------------------
  let frascoInitialized = false;
  let currentMimoIndex = 0;
  let mimosGivenCount = 1;
  let isHoldingHug = false;
  let hugStartTime = 0;
  let hugHeartbeatTimer = null;
  let hugAnimFrame = null;
  const HUG_TOTAL_DURATION = 2300; // ms para completar el abrazo
  const RING_CIRCUMFERENCE = 326.72; // 2 * PI * 52

  function initFrascoAbrazos(day) {
    const mimosList = day.mimos || [];
    const elNoteDisplay = document.getElementById('jar-note-display');
    const elIcon = document.getElementById('note-icon');
    const elBadge = document.getElementById('note-badge');
    const elTitle = document.getElementById('note-title');
    const elDesc = document.getElementById('note-desc');
    const elCounter = document.getElementById('mimos-count');
    const jarClickable = document.getElementById('jar-clickable');
    const btnDrawKiss = document.getElementById('btn-draw-kiss');
    const btnAnotherKiss = document.getElementById('btn-another-kiss');
    const btnHugHold = document.getElementById('btn-hug-hold');
    const progressCircle = document.getElementById('hug-progress-circle');
    const statusText = document.getElementById('hug-status-text');

    // Inicializar primer mimo en la tarjeta si aún no tiene
    function displayMimo(mimo, triggerAnimation = true) {
      if (!mimo) return;
      if (elIcon) elIcon.textContent = mimo.icono || '🫂';
      if (elBadge) {
        elBadge.textContent = mimo.tipo === 'abrazo' ? 'Abrazo Especial' : (mimo.tipo === 'beso' ? 'Beso Incondicional' : 'Mimo del Alma');
      }
      if (elTitle) elTitle.textContent = mimo.titulo || 'Mimo para ti';
      if (elDesc) elDesc.textContent = mimo.descripcion || '';

      if (triggerAnimation && elNoteDisplay) {
        elNoteDisplay.style.animation = 'none';
        void elNoteDisplay.offsetWidth; // Reflow
        elNoteDisplay.style.animation = 'noteSlidePop 0.45s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards';
      }
    }

    // Sacar siguiente mimo
    function drawNextMimo(userAction = true) {
      if (mimosList.length === 0) return;
      currentMimoIndex = (currentMimoIndex + 1) % mimosList.length;
      const mimo = mimosList[currentMimoIndex];
      displayMimo(mimo, true);

      if (userAction) {
        mimosGivenCount++;
        if (elCounter) elCounter.textContent = mimosGivenCount;
        playKissSound();

        // Lanzar partículas desde el frasco
        const jarRect = jarClickable ? jarClickable.getBoundingClientRect() : null;
        if (jarRect) {
          spawnJarParticles(jarRect.left + jarRect.width / 2, jarRect.top + jarRect.height / 2);
        }
      }
    }

    // Partículas que flotan desde el frasco al sacar un mimo
    function spawnJarParticles(centerX, centerY) {
      const jarSymbols = ['💋', '💖', '✨', '🌸', '🫂', '🤍'];
      for (let i = 0; i < 7; i++) {
        const p = document.createElement('span');
        p.className = 'floating-heart-particle';
        p.textContent = jarSymbols[Math.floor(Math.random() * jarSymbols.length)];

        const dx = (Math.random() - 0.5) * 120;
        const rot = (Math.random() - 0.5) * 50;
        const size = 1.1 + Math.random() * 0.7;

        p.style.position = 'fixed';
        p.style.left = `${centerX}px`;
        p.style.top = `${centerY}px`;
        p.style.fontSize = `${size}rem`;
        p.style.setProperty('--dx', `${dx}px`);
        p.style.setProperty('--rot', `${rot}deg`);

        document.body.appendChild(p);

        setTimeout(() => {
          if (p.parentNode) p.parentNode.removeChild(p);
        }, 1600);
      }
    }

    // Mostrar el primer mimo inicial sin contar como acción nueva
    if (!frascoInitialized && mimosList.length > 0) {
      displayMimo(mimosList[0], false);
    }

    // Si ya vinculamos eventos, no repetir
    if (frascoInitialized) return;
    frascoInitialized = true;

    if (jarClickable) {
      jarClickable.addEventListener('click', () => drawNextMimo(true));
      jarClickable.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          drawNextMimo(true);
        }
      });
    }

    if (btnDrawKiss) {
      btnDrawKiss.addEventListener('click', () => drawNextMimo(true));
    }

    if (btnAnotherKiss) {
      btnAnotherKiss.addEventListener('click', () => drawNextMimo(true));
    }

    // --------------------------------------------------------------------------
    // LÓGICA DE ABRAZO SOSTENIDO (Hold to Hug)
    // --------------------------------------------------------------------------
    function updateProgressRing(fraction) {
      if (!progressCircle) return;
      const offset = RING_CIRCUMFERENCE * (1 - fraction);
      progressCircle.style.strokeDashoffset = offset;
    }

    function onHugHeartbeat() {
      playHeartbeatSound();
      if (navigator.vibrate) {
        try { navigator.vibrate(40); } catch(e) {}
      }
    }

    function stepHugAnimation() {
      if (!isHoldingHug) return;
      const elapsed = Date.now() - hugStartTime;
      const progress = Math.min(elapsed / HUG_TOTAL_DURATION, 1);
      updateProgressRing(progress);

      if (statusText) {
        if (progress < 0.28) {
          statusText.textContent = 'Sintiendo tu calorcito... 💓';
        } else if (progress < 0.65) {
          statusText.textContent = 'Abrazándote bien fuerte... 🤗';
        } else if (progress < 0.95) {
          statusText.textContent = 'Llenando tu corazón de amor y paz... ✨';
        }
      }

      if (progress >= 1) {
        completeHugHold();
      } else {
        hugAnimFrame = requestAnimationFrame(stepHugAnimation);
      }
    }

    function startHugHold(e) {
      if (e) e.preventDefault();
      if (isHoldingHug) return;
      isHoldingHug = true;
      hugStartTime = Date.now();

      if (btnHugHold) btnHugHold.classList.add('holding');

      // Primer latido instantáneo
      onHugHeartbeat();

      // Latidos regulares cada 680ms
      hugHeartbeatTimer = setInterval(onHugHeartbeat, 680);

      // Iniciar animación de anillo
      hugAnimFrame = requestAnimationFrame(stepHugAnimation);
    }

    function cancelHugHold() {
      if (!isHoldingHug) return;
      isHoldingHug = false;

      if (btnHugHold) btnHugHold.classList.remove('holding');
      if (hugHeartbeatTimer) clearInterval(hugHeartbeatTimer);
      if (hugAnimFrame) cancelAnimationFrame(hugAnimFrame);

      // Retroceder anillo suavemente
      updateProgressRing(0);

      if (statusText) {
        statusText.textContent = '¡No te sueltes tan rápido! Mantén presionado 🤗';
      }
    }

    function completeHugHold() {
      isHoldingHug = false;
      if (btnHugHold) btnHugHold.classList.remove('holding');
      if (hugHeartbeatTimer) clearInterval(hugHeartbeatTimer);
      if (hugAnimFrame) cancelAnimationFrame(hugAnimFrame);

      updateProgressRing(1);

      playCelebrationChord();
      if (navigator.vibrate) {
        try { navigator.vibrate([60, 50, 90]); } catch(e) {}
      }

      launchConfettiBurst(['🫂', '💋', '❤️', '💖', '✨', '🌸', '🤍', '🧸']);

      if (statusText) {
        statusText.textContent = '¡ABRAZO ENORME ENTREGADO! Te tengo en mis brazos 💕';
      }

      mimosGivenCount++;
      if (elCounter) elCounter.textContent = mimosGivenCount;

      setTimeout(() => {
        updateProgressRing(0);
        if (statusText && !isHoldingHug) {
          statusText.textContent = 'Apoya tu dedo y no lo sueltes...';
        }
      }, 4000);
    }

    if (btnHugHold) {
      // Pointer Events (soporta touch y mouse sin conflicto)
      btnHugHold.addEventListener('pointerdown', startHugHold);
      btnHugHold.addEventListener('pointerup', cancelHugHold);
      btnHugHold.addEventListener('pointercancel', cancelHugHold);
      btnHugHold.addEventListener('pointerleave', cancelHugHold);
    }
  }

  // ----------------------------------------------------------------------------
  // DÍA 4: EL CALDERO ENCANTADO DE HALLOWEEN (Engine)
  // ----------------------------------------------------------------------------
  let halloweenInitialized = false;
  let currentSpellIndex = 0;
  const LIQUID_COLORS = [
    'radial-gradient(ellipse at 50% 50%, #34d399 0%, #10b981 35%, #8b5cf6 75%, #4c1d95 100%)',
    'radial-gradient(ellipse at 50% 50%, #f97316 0%, #ea580c 40%, #7e22ce 80%, #3b0764 100%)',
    'radial-gradient(ellipse at 50% 50%, #ec4899 0%, #db2777 40%, #9333ea 75%, #4c1d95 100%)',
    'radial-gradient(ellipse at 50% 50%, #38bdf8 0%, #0284c7 35%, #8b5cf6 75%, #312e81 100%)'
  ];
  let liquidColorIndex = 0;

  function initHalloweenCaldero(day) {
    const hechizosList = day.hechizos || [];
    const elNoteDisplay = document.getElementById('spell-note-display');
    const elIcon = document.getElementById('spell-icon');
    const elBadge = document.getElementById('spell-badge');
    const elTitle = document.getElementById('spell-title');
    const elDesc = document.getElementById('spell-desc');
    const elLiquid = document.getElementById('cauldron-liquid');
    const cauldronClickable = document.getElementById('cauldron-clickable');
    const btnStirCauldron = document.getElementById('btn-stir-cauldron');
    const btnAnotherSpell = document.getElementById('btn-another-spell');
    const btnTreat = document.getElementById('btn-tot-treat');
    const btnTrick = document.getElementById('btn-tot-trick');
    const totMsgBox = document.getElementById('tot-message-box');

    function displaySpell(spell, triggerAnimation = true) {
      if (!spell) return;
      if (elIcon) elIcon.textContent = spell.icono || '🎃';
      if (elBadge) elBadge.textContent = 'Hechizo de Amor';
      if (elTitle) elTitle.textContent = spell.titulo || 'Hechizo Mágico';
      if (elDesc) elDesc.textContent = spell.descripcion || '';

      if (triggerAnimation && elNoteDisplay) {
        elNoteDisplay.style.animation = 'none';
        void elNoteDisplay.offsetWidth; // Reflow
        elNoteDisplay.style.animation = 'spellSlidePop 0.45s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards';
      }
    }

    function stirCauldron(userAction = true) {
      if (hechizosList.length === 0) return;
      currentSpellIndex = (currentSpellIndex + 1) % hechizosList.length;
      const spell = hechizosList[currentSpellIndex];
      displaySpell(spell, true);

      // Cambiar color del líquido resplandeciente
      liquidColorIndex = (liquidColorIndex + 1) % LIQUID_COLORS.length;
      if (elLiquid) {
        elLiquid.style.background = LIQUID_COLORS[liquidColorIndex];
      }

      if (userAction) {
        playCauldronBubbleSound();
        setTimeout(playSpookyMagicChime, 150);

        if (navigator.vibrate) {
          try { navigator.vibrate(35); } catch (e) {}
        }

        // Partículas mágicas desde el caldero
        const rect = cauldronClickable ? cauldronClickable.getBoundingClientRect() : null;
        if (rect) {
          spawnCauldronParticles(rect.left + rect.width / 2, rect.top + 30);
        }
      }
    }

    function spawnCauldronParticles(centerX, centerY) {
      const magicSymbols = ['🎃', '✨', '🔮', '🦇', '🍬', '💜', '🧡', '👻'];
      for (let i = 0; i < 7; i++) {
        const p = document.createElement('span');
        p.className = 'floating-heart-particle';
        p.textContent = magicSymbols[Math.floor(Math.random() * magicSymbols.length)];

        const dx = (Math.random() - 0.5) * 140;
        const rot = (Math.random() - 0.5) * 60;
        const size = 1.1 + Math.random() * 0.7;

        p.style.position = 'fixed';
        p.style.left = `${centerX}px`;
        p.style.top = `${centerY}px`;
        p.style.fontSize = `${size}rem`;
        p.style.setProperty('--dx', `${dx}px`);
        p.style.setProperty('--rot', `${rot}deg`);

        document.body.appendChild(p);

        setTimeout(() => {
          if (p.parentNode) p.parentNode.removeChild(p);
        }, 1600);
      }
    }

    // Inicializar primer hechizo
    if (!halloweenInitialized && hechizosList.length > 0) {
      displaySpell(hechizosList[0], false);
    }

    if (halloweenInitialized) return;
    halloweenInitialized = true;

    if (cauldronClickable) {
      cauldronClickable.addEventListener('click', () => stirCauldron(true));
      cauldronClickable.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          stirCauldron(true);
        }
      });
    }

    if (btnStirCauldron) {
      btnStirCauldron.addEventListener('click', () => stirCauldron(true));
    }

    if (btnAnotherSpell) {
      btnAnotherSpell.addEventListener('click', () => stirCauldron(true));
    }

    // Mecánica Dulce
    if (btnTreat) {
      btnTreat.addEventListener('click', () => {
        const dulces = day.dulces || ["🍬 ¡Eres la persona más dulce del mundo entero!"];
        const msg = dulces[Math.floor(Math.random() * dulces.length)];
        if (totMsgBox) totMsgBox.textContent = msg;

        playRomanticChime();
        if (navigator.vibrate) {
          try { navigator.vibrate(30); } catch (e) {}
        }
        launchConfettiBurst(['🍬', '🍭', '🍫', '💖', '✨', '🧁', '🧡']);
      });
    }

    // Mecánica Travesura
    if (btnTrick) {
      btnTrick.addEventListener('click', () => {
        const travesuras = day.travesuras || ["🎃 ¡Buuu! Estoy perdidamente embrujado de ti."];
        const msg = travesuras[Math.floor(Math.random() * travesuras.length)];
        if (totMsgBox) totMsgBox.textContent = msg;

        playGhostBooSound();
        if (navigator.vibrate) {
          try { navigator.vibrate([40, 40, 60]); } catch (e) {}
        }
        launchConfettiBurst(['🦇', '🎃', '👻', '🕸️', '✨', '🕷️', '💜']);
      });
    }
  }

  // ----------------------------------------------------------------------------
  // 🥂 DÍA 5: ANIVERSARIO 2 AÑOS Y 10 MESES - ÁLBUM POLAROID (Engine)
  // ----------------------------------------------------------------------------
  let aniversarioInitialized = false;
  let currentMomentStep = 0; // 0 = Momento 1, 1 = Momento 2, 2 = Momento 3

  function initAlbumAniversario(day) {
    const momentos = day.momentos || [];
    const polaroidFrame = document.getElementById('polaroid-frame');
    const polaroidImg = document.getElementById('polaroid-img');
    const captionText = document.getElementById('polaroid-caption-text');
    const dateTag = document.getElementById('polaroid-date-tag');
    const noteDisplay = document.getElementById('moment-note-display');
    const noteTitle = document.getElementById('moment-title');
    const noteMsg = document.getElementById('moment-message');
    const progressFill = document.getElementById('stepper-progress-fill');
    const btnPrev = document.getElementById('btn-prev-moment');
    const btnNext = document.getElementById('btn-next-moment');
    const nextLabel = document.getElementById('next-moment-label');
    const celebrationBox = document.getElementById('anniversary-celebration-box');
    const btnReCelebrate = document.getElementById('btn-re-celebrate');
    const stepBtns = [
      document.getElementById('step-btn-1'),
      document.getElementById('step-btn-2'),
      document.getElementById('step-btn-3')
    ];

    function showMoment(stepIndex, userAction = true) {
      if (stepIndex < 0 || stepIndex >= momentos.length) return;
      currentMomentStep = stepIndex;
      const m = momentos[currentMomentStep];

      // 1. Actualizar foto con transición de opacidad
      if (polaroidImg) {
        polaroidImg.style.opacity = '0';
        polaroidImg.style.transform = 'scale(0.96)';
        setTimeout(() => {
          polaroidImg.src = m.foto;
          polaroidImg.style.opacity = '1';
          polaroidImg.style.transform = 'scale(1)';
        }, 120);
      }

      // 2. Actualizar textos
      if (captionText) captionText.textContent = m.pieFoto || '';
      if (dateTag) dateTag.textContent = `Momento ${m.numero} de 3 • ${m.fechaMomento || ''}`;
      if (noteTitle) noteTitle.textContent = m.titulo || '';
      if (noteMsg) noteMsg.textContent = m.mensaje || '';

      // Animación de la tarjeta descriptiva
      if (noteDisplay) {
        noteDisplay.style.animation = 'none';
        void noteDisplay.offsetWidth; // Reflow
        noteDisplay.style.animation = 'momentSlidePop 0.4s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards';
      }

      // 3. Actualizar stepper (1 al 3)
      stepBtns.forEach((btn, idx) => {
        if (!btn) return;
        if (idx === currentMomentStep) {
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
        } else {
          btn.classList.remove('active');
          btn.setAttribute('aria-selected', 'false');
        }
      });

      // Línea de progreso (0%, 50%, 100%)
      if (progressFill) {
        const percent = (currentMomentStep / (momentos.length - 1)) * 100;
        progressFill.style.width = `${percent}%`;
      }

      // 4. Actualizar botones de navegación
      if (btnPrev) {
        btnPrev.disabled = currentMomentStep === 0;
      }

      if (nextLabel) {
        if (currentMomentStep === 2) {
          nextLabel.textContent = '🎉 ¡Festejar Nuestro Aniversario!';
          if (btnNext) btnNext.classList.add('highlight');
        } else {
          nextLabel.textContent = 'Siguiente Momento ▶';
        }
      }

      // 5. Clímax en el Paso 3 (2 años y 10 meses)
      if (currentMomentStep === 2) {
        if (celebrationBox) celebrationBox.classList.remove('hidden');
        if (userAction) {
          playCelebrationChord();
          if (navigator.vibrate) {
            try { navigator.vibrate([70, 50, 90, 50, 120]); } catch (e) {}
          }
          launchConfettiBurst(['🥂', '💖', '💍', '✨', '🎉', '🍾', '❤️', '⭐', '🌹']);
        }
      } else {
        if (celebrationBox) celebrationBox.classList.add('hidden');
        if (userAction) {
          playRomanticChime();
        }
      }
    }

    // Partículas al tocar la foto polaroid
    function spawnPhotoParticles(centerX, centerY) {
      const symbols = ['🥂', '💖', '✨', '⭐', '❤️', '🥰'];
      for (let i = 0; i < 7; i++) {
        const p = document.createElement('span');
        p.className = 'floating-heart-particle';
        p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const dx = (Math.random() - 0.5) * 120;
        const rot = (Math.random() - 0.5) * 50;
        const size = 1.1 + Math.random() * 0.7;

        p.style.position = 'fixed';
        p.style.left = `${centerX}px`;
        p.style.top = `${centerY}px`;
        p.style.fontSize = `${size}rem`;
        p.style.setProperty('--dx', `${dx}px`);
        p.style.setProperty('--rot', `${rot}deg`);

        document.body.appendChild(p);

        setTimeout(() => {
          if (p.parentNode) p.parentNode.removeChild(p);
        }, 1600);
      }
    }

    // Mostrar momento actual
    showMoment(currentMomentStep, false);

    if (aniversarioInitialized) return;
    aniversarioInitialized = true;

    // Clics en los botones 1, 2, 3
    stepBtns.forEach((btn, idx) => {
      if (btn) {
        btn.addEventListener('click', () => showMoment(idx, true));
      }
    });

    // Clic en foto Polaroid
    if (polaroidFrame) {
      polaroidFrame.addEventListener('click', () => {
        playRomanticChime();
        const rect = polaroidFrame.getBoundingClientRect();
        spawnPhotoParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
      });
    }

    // Navegación anterior / siguiente
    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        if (currentMomentStep > 0) showMoment(currentMomentStep - 1, true);
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        if (currentMomentStep < momentos.length - 1) {
          showMoment(currentMomentStep + 1, true);
        } else {
          // Si ya está en el paso 3 y pulsa festejar, detona más fiesta
          playCelebrationChord();
          if (navigator.vibrate) {
            try { navigator.vibrate([70, 50, 90, 50, 120]); } catch (e) {}
          }
          launchConfettiBurst(['🥂', '💖', '💍', '✨', '🎉', '🍾', '❤️', '⭐', '🌹']);
        }
      });
    }

    // Botón de re-celebrar
    if (btnReCelebrate) {
      btnReCelebrate.addEventListener('click', () => {
        playCelebrationChord();
        launchConfettiBurst(['🥂', '💖', '💍', '✨', '🎉', '🍾', '❤️', '⭐', '🌹']);
      });
    }
  }

  // ----------------------------------------------------------------------------
  // 🌌 DÍA 6: 500+ KM DE DISTANCIA (Engine)
  // ----------------------------------------------------------------------------
  let distanciaInitialized = false;
  let currentSignalIndex = 0;
  let signalsSentCount = 1;
  let isHoldingSync = false;
  let syncStartTime = 0;
  let syncHeartbeatTimer = null;
  let syncAnimFrame = null;
  const SYNC_TOTAL_DURATION = 2400; // ms

  function initCieloDistancia(day) {
    const mensajes = day.mensajesEstelares || [];
    const beam = document.getElementById('shooting-star-beam');
    const beaconNicky = document.getElementById('beacon-nicky');
    const btnSendSignal = document.getElementById('btn-send-signal');
    const btnAnotherSignal = document.getElementById('btn-another-signal');
    const msgCard = document.getElementById('starlight-message-display');
    const msgIcon = document.getElementById('starlight-msg-icon');
    const msgBadge = document.getElementById('starlight-msg-badge');
    const msgTitle = document.getElementById('starlight-msg-title');
    const msgText = document.getElementById('starlight-msg-text');
    const distDisplay = document.getElementById('distance-number-display');
    const signalsCounter = document.getElementById('signals-count');
    const btnSync = document.getElementById('btn-sync-distance');
    const syncRing = document.getElementById('sync-progress-circle');
    const syncStatus = document.getElementById('sync-status-text');

    function displayMessage(msg, triggerAnimation = true) {
      if (!msg) return;
      if (msgIcon) msgIcon.textContent = msg.icono || '💫';
      if (msgBadge) msgBadge.textContent = 'Señal Recibida a 500+ km';
      if (msgTitle) msgTitle.textContent = msg.titulo || '';
      if (msgText) msgText.textContent = msg.texto || '';

      if (triggerAnimation && msgCard) {
        msgCard.style.animation = 'none';
        void msgCard.offsetWidth; // Reflow
        msgCard.style.animation = 'starlightSlidePop 0.42s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards';
      }
    }

    function sendSignal(userAction = true) {
      if (mensajes.length === 0) return;
      currentSignalIndex = (currentSignalIndex + 1) % mensajes.length;
      const nextMsg = mensajes[currentSignalIndex];

      if (userAction) {
        // 1. Sonido cósmico y haz de luz
        playStarlightWhoosh();
        if (beam) {
          beam.classList.remove('travelling');
          void beam.offsetWidth;
          beam.classList.add('travelling');
        }

        if (navigator.vibrate) {
          try { navigator.vibrate(30); } catch(e) {}
        }

        // 2. Al llegar la señal a destino (~550ms)
        setTimeout(() => {
          playCosmicChime();
          displayMessage(nextMsg, true);

          if (beaconNicky) {
            const rect = beaconNicky.getBoundingClientRect();
            spawnStarlightParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
          }

          if (navigator.vibrate) {
            try { navigator.vibrate([40, 30, 70]); } catch(e) {}
          }

          signalsSentCount++;
          if (signalsCounter) signalsCounter.textContent = signalsSentCount;
        }, 550);
      } else {
        displayMessage(nextMsg, false);
      }
    }

    function spawnStarlightParticles(centerX, centerY) {
      const symbols = ['🌌', '✨', '💫', '🌠', '❤️', '⭐', '🪐'];
      for (let i = 0; i < 7; i++) {
        const p = document.createElement('span');
        p.className = 'floating-heart-particle';
        p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const dx = (Math.random() - 0.5) * 120;
        const rot = (Math.random() - 0.5) * 60;
        const size = 1.1 + Math.random() * 0.7;

        p.style.position = 'fixed';
        p.style.left = `${centerX}px`;
        p.style.top = `${centerY}px`;
        p.style.fontSize = `${size}rem`;
        p.style.setProperty('--dx', `${dx}px`);
        p.style.setProperty('--rot', `${rot}deg`);

        document.body.appendChild(p);

        setTimeout(() => {
          if (p.parentNode) p.parentNode.removeChild(p);
        }, 1600);
      }
    }

    // Inicializar primer mensaje
    if (!distanciaInitialized && mensajes.length > 0) {
      displayMessage(mensajes[0], false);
    }

    if (distanciaInitialized) return;
    distanciaInitialized = true;

    if (btnSendSignal) btnSendSignal.addEventListener('click', () => sendSignal(true));
    if (btnAnotherSignal) btnAnotherSignal.addEventListener('click', () => sendSignal(true));
    if (beaconNicky) beaconNicky.addEventListener('click', () => sendSignal(true));

    // --------------------------------------------------------------------------
    // LÓGICA DE SINCRONIZACIÓN A LA DISTANCIA (Touch & Hold)
    // --------------------------------------------------------------------------
    function updateSyncRing(fraction) {
      if (!syncRing) return;
      const offset = 326.72 * (1 - fraction);
      syncRing.style.strokeDashoffset = offset;
    }

    function stepSyncAnimation() {
      if (!isHoldingSync) return;
      const elapsed = Date.now() - syncStartTime;
      const progress = Math.min(elapsed / SYNC_TOTAL_DURATION, 1);
      updateSyncRing(progress);

      // Countdown visual de distancia: 500+ -> 0 km
      const remainingKm = Math.round(540 * (1 - progress));
      if (distDisplay) {
        distDisplay.textContent = remainingKm > 0 ? `${remainingKm} KM` : '¡0 KM! ❤️';
      }

      if (syncStatus) {
        if (progress < 0.3) {
          syncStatus.textContent = 'Conectando almas a 500 km... 📡';
        } else if (progress < 0.7) {
          syncStatus.textContent = 'Acortando distancias en el cielo... ✨';
        } else if (progress < 0.95) {
          syncStatus.textContent = '¡Sintiendo tu latido acá cerquita!... 💓';
        }
      }

      if (progress >= 1) {
        completeDistanceSync();
      } else {
        syncAnimFrame = requestAnimationFrame(stepSyncAnimation);
      }
    }

    function startDistanceSync(e) {
      if (e) e.preventDefault();
      if (isHoldingSync) return;
      isHoldingSync = true;
      syncStartTime = Date.now();

      if (btnSync) btnSync.classList.add('holding');

      playHeartbeatSound();
      if (navigator.vibrate) {
        try { navigator.vibrate(35); } catch(e) {}
      }

      syncHeartbeatTimer = setInterval(() => {
        playHeartbeatSound();
        if (navigator.vibrate) {
          try { navigator.vibrate(35); } catch(e) {}
        }
      }, 650);

      syncAnimFrame = requestAnimationFrame(stepSyncAnimation);
    }

    function cancelDistanceSync() {
      if (!isHoldingSync) return;
      isHoldingSync = false;

      if (btnSync) btnSync.classList.remove('holding');
      if (syncHeartbeatTimer) clearInterval(syncHeartbeatTimer);
      if (syncAnimFrame) cancelAnimationFrame(syncAnimFrame);

      updateSyncRing(0);
      if (distDisplay) distDisplay.textContent = '500+ KM';

      if (syncStatus) {
        syncStatus.textContent = '¡No sueltes! Mantené presionado para conectar 🤗';
      }
    }

    function completeDistanceSync() {
      isHoldingSync = false;
      if (btnSync) btnSync.classList.remove('holding');
      if (syncHeartbeatTimer) clearInterval(syncHeartbeatTimer);
      if (syncAnimFrame) cancelAnimationFrame(syncAnimFrame);

      updateSyncRing(1);
      if (distDisplay) distDisplay.textContent = '¡0 KM! ❤️';

      playCelebrationChord();
      setTimeout(playCosmicChime, 250);

      if (navigator.vibrate) {
        try { navigator.vibrate([60, 40, 80, 40, 100]); } catch(e) {}
      }

      launchConfettiBurst(['🌌', '✨', '💫', '🌠', '❤️', '⭐', '🚀', '💖']);

      if (syncStatus) {
        syncStatus.textContent = '¡CERO DISTANCIA! Estamos juntos en el corazón 💕';
      }

      signalsSentCount++;
      if (signalsCounter) signalsCounter.textContent = signalsSentCount;

      setTimeout(() => {
        updateSyncRing(0);
        if (distDisplay && !isHoldingSync) distDisplay.textContent = '500+ KM';
        if (syncStatus && !isHoldingSync) {
          syncStatus.textContent = 'Apoyá tu dedo para conectar nuestras estrellas...';
        }
      }, 4500);
    }

    if (btnSync) {
      btnSync.addEventListener('pointerdown', startDistanceSync);
      btnSync.addEventListener('pointerup', cancelDistanceSync);
      btnSync.addEventListener('pointercancel', cancelDistanceSync);
      btnSync.addEventListener('pointerleave', cancelDistanceSync);
    }
  }

  // ----------------------------------------------------------------------------
  // DÍA 7: REACTIVANDO EL AMOR (Batería y compensación de mimos acumulados)
  // ----------------------------------------------------------------------------
  let reactivacionInitialized = false;
  let currentDischargeIndex = 0;
  let rechargesClaimedCount = 1;
  let isHoldingRecharge = false;
  let rechargeStartTime = 0;
  let rechargeAnimFrame = null;
  let rechargeHeartbeatTimer = null;
  const RECHARGE_TOTAL_DURATION = 2200; // 2.2 segundos para cargar

  function initReactivacionAmor(day) {
    const btnDischarge = document.getElementById('btn-discharge-love');
    const btnAnotherDischarge = document.getElementById('btn-another-discharge');
    const msgIcon = document.getElementById('reactivation-msg-icon');
    const msgBadge = document.getElementById('reactivation-msg-badge');
    const msgTitle = document.getElementById('reactivation-msg-title');
    const msgText = document.getElementById('reactivation-msg-text');
    const msgDisplay = document.getElementById('reactivation-message-display');

    const btnHoldRecharge = document.getElementById('btn-recharge-hold');
    const rechargeRing = document.getElementById('recharge-progress-circle');
    const rechargeStatus = document.getElementById('recharge-status-text');
    const rechargeCountEl = document.getElementById('recharge-count');

    const descargas = day.descargas || [];

    function triggerDischarge(withSound = true) {
      if (!descargas.length) return;

      currentDischargeIndex = (currentDischargeIndex + 1) % descargas.length;
      const item = descargas[currentDischargeIndex];

      if (msgIcon) msgIcon.textContent = item.icono || '⚡';
      if (msgBadge) msgBadge.textContent = `Compensación #${currentDischargeIndex + 1}`;
      if (msgTitle) msgTitle.textContent = item.titulo;
      if (msgText) msgText.textContent = item.texto;

      if (msgDisplay) {
        msgDisplay.classList.remove('pulse-highlight');
        void msgDisplay.offsetWidth; // Forzar reflow
        msgDisplay.classList.add('pulse-highlight');
      }

      rechargesClaimedCount++;
      if (rechargeCountEl) rechargeCountEl.textContent = rechargesClaimedCount;

      if (withSound) {
        playRechargeSound();
        if (navigator.vibrate) {
          try { navigator.vibrate([30, 20, 50]); } catch (e) {}
        }
      }

      // Generar chispas de energía y corazones
      const btnRef = btnAnotherDischarge || btnDischarge;
      if (btnRef) {
        const rect = btnRef.getBoundingClientRect();
        spawnRechargeParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    }

    function spawnRechargeParticles(x, y) {
      const symbols = ['⚡', '💖', '🥰', '✨', '🔋', '❤️', '💫'];
      const scene = document.getElementById('scene-reactivacion');
      if (!scene) return;

      const rect = scene.getBoundingClientRect();
      const localX = x - rect.left;
      const localY = y - rect.top;

      for (let i = 0; i < 5; i++) {
        const p = document.createElement('span');
        p.className = 'floating-heart-particle';
        p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const dx = (Math.random() - 0.5) * 100;
        const rot = (Math.random() - 0.5) * 60;
        const size = 0.9 + Math.random() * 0.7;

        p.style.left = `${localX}px`;
        p.style.top = `${localY}px`;
        p.style.fontSize = `${size}rem`;
        p.style.setProperty('--dx', `${dx}px`);
        p.style.setProperty('--rot', `${rot}deg`);

        scene.appendChild(p);

        setTimeout(() => {
          if (p.parentNode) p.parentNode.removeChild(p);
        }, 1500);
      }
    }

    // Touch & Hold Recharger
    function updateRechargeRing(fraction) {
      if (!rechargeRing) return;
      const offset = 326.72 * (1 - fraction);
      rechargeRing.style.strokeDashoffset = offset;
    }

    function stepRechargeAnimation() {
      if (!isHoldingRecharge) return;
      const elapsed = Date.now() - rechargeStartTime;
      const progress = Math.min(elapsed / RECHARGE_TOTAL_DURATION, 1);
      updateRechargeRing(progress);

      if (rechargeStatus) {
        if (progress < 0.3) {
          rechargeStatus.textContent = 'Canalizando ganas acumuladas... ⚡';
        } else if (progress < 0.7) {
          rechargeStatus.textContent = 'Sobrecargando batería de besos... 🔋';
        } else if (progress < 0.95) {
          rechargeStatus.textContent = '¡Energía al 1000%! A punto de estallar... 💥';
        }
      }

      if (progress >= 1) {
        completeRecharge();
      } else {
        rechargeAnimFrame = requestAnimationFrame(stepRechargeAnimation);
      }
    }

    function startRecharge(e) {
      if (e) e.preventDefault();
      if (isHoldingRecharge) return;
      isHoldingRecharge = true;
      rechargeStartTime = Date.now();

      if (btnHoldRecharge) btnHoldRecharge.classList.add('holding');

      playHeartbeatSound();
      if (navigator.vibrate) {
        try { navigator.vibrate(35); } catch (e) {}
      }

      rechargeHeartbeatTimer = setInterval(() => {
        playHeartbeatSound();
        if (navigator.vibrate) {
          try { navigator.vibrate(35); } catch (e) {}
        }
      }, 340);

      rechargeAnimFrame = requestAnimationFrame(stepRechargeAnimation);
    }

    function cancelRecharge() {
      if (!isHoldingRecharge) return;
      isHoldingRecharge = false;

      if (btnHoldRecharge) btnHoldRecharge.classList.remove('holding');
      if (rechargeHeartbeatTimer) clearInterval(rechargeHeartbeatTimer);
      if (rechargeAnimFrame) cancelAnimationFrame(rechargeAnimFrame);

      updateRechargeRing(0);
      if (rechargeStatus) {
        rechargeStatus.textContent = 'Mantené presionado para reactivar los mimos...';
      }
    }

    function completeRecharge() {
      isHoldingRecharge = false;
      if (btnHoldRecharge) btnHoldRecharge.classList.remove('holding');
      if (rechargeHeartbeatTimer) clearInterval(rechargeHeartbeatTimer);
      if (rechargeAnimFrame) cancelAnimationFrame(rechargeAnimFrame);

      updateRechargeRing(1);
      playCelebrationChord();
      setTimeout(playRechargeSound, 300);

      if (navigator.vibrate) {
        try { navigator.vibrate([60, 40, 80, 40, 120]); } catch (e) {}
      }

      launchConfettiBurst(['⚡', '💖', '🥰', '✨', '🔋', '❤️', '🚀', '💫']);

      if (rechargeStatus) {
        rechargeStatus.textContent = '¡SISTEMA REACTIVADO! Te amo con locura ❤️⚡';
      }

      rechargesClaimedCount += 5;
      if (rechargeCountEl) rechargeCountEl.textContent = rechargesClaimedCount;

      setTimeout(() => {
        updateRechargeRing(0);
        if (rechargeStatus && !isHoldingRecharge) {
          rechargeStatus.textContent = 'Mantené presionado para reactivar los mimos...';
        }
      }, 4500);
    }

    if (!reactivacionInitialized) {
      reactivacionInitialized = true;

      if (btnDischarge) {
        btnDischarge.addEventListener('click', () => triggerDischarge(true));
      }
      if (btnAnotherDischarge) {
        btnAnotherDischarge.addEventListener('click', () => triggerDischarge(true));
      }

      if (btnHoldRecharge) {
        btnHoldRecharge.addEventListener('pointerdown', startRecharge);
        btnHoldRecharge.addEventListener('pointerup', cancelRecharge);
        btnHoldRecharge.addEventListener('pointercancel', cancelRecharge);
        btnHoldRecharge.addEventListener('pointerleave', cancelRecharge);
      }
    }
  }

  // ----------------------------------------------------------------------------
  // DÍA 8: SINFONÍA EN AZUL NOCHE (Arte, Pintura & Música Generativa — 35 Meses)
  // ----------------------------------------------------------------------------
  let sinfoniaInitialized = false;
  let sinfoniaCanvasFrame = null;
  let sinfoniaMusicPlaying = false;
  let sinfoniaMusicTimer = null;
  let sinfoniaStepIndex = 0;
  let sinfoniaActiveMovement = 0;
  const sinfoniaDiscoveredSet = new Set([0]);
  let sinfoniaCelebratedAll = false;
  let lastPaintNoteTime = 0;

  // Escala pentatónica dulce en Re Mayor (D, E, F#, A, B, D5, F#5, A5)
  const SINFONIA_PAINT_NOTES = [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 739.99, 880.00];

  // Progresión nocturna suave para la melodía continua (D -> Bm7 -> Gmaj9 -> A6)
  const NOCTURNE_ARPEGGIO = [
    293.66, 440.00, 587.33, 739.99, 587.33, 440.00, // Dmaj7
    246.94, 369.99, 493.88, 587.33, 493.88, 369.99, // Bm7
    196.00, 293.66, 440.00, 493.88, 440.00, 293.66, // Gmaj9
    220.00, 329.63, 440.00, 554.37, 440.00, 329.63  // A6
  ];

  function playSinfoniaNote(freq, duration = 1.4, volume = 0.045, type = 'sine') {
    if (!audioEnabled) return;
    initAudio();
    if (!audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const oscOver = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      oscOver.type = 'triangle';
      oscOver.frequency.setValueAtTime(freq * 2, now);

      const overGain = audioCtx.createGain();
      overGain.gain.setValueAtTime(0.08, now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      oscOver.connect(overGain);
      overGain.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      oscOver.start(now);
      osc.stop(now + duration + 0.05);
      oscOver.stop(now + duration + 0.05);
    } catch (e) {}
  }

  function playMovementArpeggio(freqs) {
    if (!audioEnabled || !Array.isArray(freqs)) return;
    freqs.forEach((f, idx) => {
      setTimeout(() => {
        playSinfoniaNote(f, 1.8, 0.055, 'sine');
      }, idx * 110);
    });
  }

  function startNocturneLoop() {
    if (sinfoniaMusicPlaying) return;
    if (!audioEnabled) return;
    initAudio();
    sinfoniaMusicPlaying = true;
    sinfoniaStepIndex = 0;

    const btn = document.getElementById('btn-sinfonia-music');
    const label = document.getElementById('baton-label');
    const icon = document.getElementById('baton-icon');
    if (btn) {
      btn.classList.add('playing');
      btn.setAttribute('aria-pressed', 'true');
    }
    if (label) label.textContent = 'Pausar nuestro nocturno';
    if (icon) icon.textContent = '❚❚';

    const playStep = () => {
      if (!sinfoniaMusicPlaying || !audioEnabled) return;
      const freq = NOCTURNE_ARPEGGIO[sinfoniaStepIndex % NOCTURNE_ARPEGGIO.length];
      playSinfoniaNote(freq, 1.9, 0.038, 'sine');

      // Bajo cálido al inicio de cada compás (cada 6 notas)
      if (sinfoniaStepIndex % 6 === 0) {
        playSinfoniaNote(freq * 0.5, 2.8, 0.03, 'triangle');
      }
      sinfoniaStepIndex++;
    };

    playStep();
    sinfoniaMusicTimer = setInterval(playStep, 430);
  }

  function stopNocturneLoop() {
    sinfoniaMusicPlaying = false;
    if (sinfoniaMusicTimer) {
      clearInterval(sinfoniaMusicTimer);
      sinfoniaMusicTimer = null;
    }
    const btn = document.getElementById('btn-sinfonia-music');
    const label = document.getElementById('baton-label');
    const icon = document.getElementById('baton-icon');
    if (btn) {
      btn.classList.remove('playing');
      btn.setAttribute('aria-pressed', 'false');
    }
    if (label) label.textContent = 'Escuchar nuestro nocturno';
    if (icon) icon.textContent = '♫';
  }

  function stopSinfoniaExperience() {
    stopNocturneLoop();
    if (sinfoniaCanvasFrame) {
      cancelAnimationFrame(sinfoniaCanvasFrame);
      sinfoniaCanvasFrame = null;
    }
  }

  function initSinfoniaNocturna(day) {
    const canvas = document.getElementById('sinfonia-sky-canvas');
    const orbsLayer = document.getElementById('sinfonia-orbs-layer');
    const btnMusic = document.getElementById('btn-sinfonia-music');

    const movimientos = day.movimientos || [];

    function selectMovement(index, withAudio = true) {
      const mov = movimientos[index];
      if (!mov) return;

      sinfoniaActiveMovement = index;
      sinfoniaDiscoveredSet.add(index);

      // Actualizar orbes
      if (orbsLayer) {
        const orbBtns = orbsLayer.querySelectorAll('.sinfonia-paint-orb');
        orbBtns.forEach((btn, i) => {
          btn.classList.toggle('active', i === index);
          if (sinfoniaDiscoveredSet.has(i)) {
            btn.classList.add('discovered');
          }
        });
      }

      if (withAudio) {
        playMovementArpeggio(mov.acorde);
        if (navigator.vibrate) {
          try { navigator.vibrate(25); } catch (e) {}
        }
      }

      // Celebración cuando descubre las 4 pinturas
      if (sinfoniaDiscoveredSet.size === movimientos.length && !sinfoniaCelebratedAll) {
        sinfoniaCelebratedAll = true;
        setTimeout(() => {
          playCelebrationChord();
          launchConfettiBurst(['✨', '🎼', '🌟', '💙', '💛', '♫', '❤️']);
        }, 450);
      }
    }

    // Renderizar las 4 fotos como orbes orgánicos sin marcos cuadrados
    if (orbsLayer && !orbsLayer.dataset.hydrated) {
      orbsLayer.dataset.hydrated = 'true';
      orbsLayer.innerHTML = '';

      movimientos.forEach((mov, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `sinfonia-paint-orb ${idx === 0 ? 'active discovered' : ''}`;
        btn.setAttribute('aria-label', mov.titulo);
        btn.innerHTML = `
          <div class="paint-orb-fluid">
            <img src="${mov.foto}" alt="${mov.titulo}" class="paint-orb-img" loading="eager" />
            <div class="paint-orb-vignette"></div>
          </div>
          <div class="paint-orb-halo" aria-hidden="true"></div>
        `;

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectMovement(idx, true);
        });

        orbsLayer.appendChild(btn);
      });
    }

    // Inicializar primer movimiento sin sonido automático hasta que toque
    selectMovement(sinfoniaActiveMovement, false);

    // Configurar lienzo vivo de Noche Estrellada + Pinceladas Interactivas
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let width = 0;
      let height = 0;
      const stars = [];
      const brushStrokes = [];
      let isPainting = false;
      let lastX = 0;
      let lastY = 0;

      function resizeSky() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (stars.length === 0) {
          for (let i = 0; i < 85; i++) {
            stars.push({
              x: Math.random() * width,
              y: Math.random() * height,
              r: Math.random() * 1.8 + 0.5,
              phase: Math.random() * Math.PI * 2,
              speed: 0.015 + Math.random() * 0.025,
              gold: Math.random() > 0.45
            });
          }
        }
      }

      resizeSky();

      function addBrushStroke(x, y, dx, dy) {
        const angle = Math.atan2(dy, dx) || Math.random() * Math.PI * 2;
        const colors = [
          'rgba(253, 224, 71, 0.72)',
          'rgba(125, 211, 252, 0.68)',
          'rgba(250, 204, 21, 0.58)',
          'rgba(56, 189, 248, 0.62)'
        ];
        brushStrokes.push({
          x,
          y,
          angle,
          len: 16 + Math.random() * 22,
          thickness: 2 + Math.random() * 3.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1.0
        });
        if (brushStrokes.length > 160) {
          brushStrokes.shift();
        }
      }

      if (!sinfoniaInitialized) {
        sinfoniaInitialized = true;

        window.addEventListener('resize', resizeSky);

        const handleSkyPointerDown = (e) => {
          isPainting = true;
          lastX = e.clientX;
          lastY = e.clientY;
          addBrushStroke(lastX, lastY, 4, -2);
        };

        const handleSkyPointerMove = (e) => {
          if (!isPainting && e.pointerType === 'mouse') return;
          const x = e.clientX;
          const y = e.clientY;
          const dx = x - lastX;
          const dy = y - lastY;
          if (Math.hypot(dx, dy) > 6) {
            addBrushStroke(x, y, dx, dy);
            lastX = x;
            lastY = y;

            const now = Date.now();
            if (now - lastPaintNoteTime > 175) {
              lastPaintNoteTime = now;
              const noteIdx = Math.floor((x / Math.max(width, 1)) * SINFONIA_PAINT_NOTES.length);
              const safeIdx = Math.max(0, Math.min(SINFONIA_PAINT_NOTES.length - 1, noteIdx));
              playSinfoniaNote(SINFONIA_PAINT_NOTES[safeIdx], 1.1, 0.032, 'sine');
            }
          }
        };

        const handleSkyPointerUp = () => {
          isPainting = false;
        };

        canvas.addEventListener('pointerdown', handleSkyPointerDown);
        canvas.addEventListener('pointermove', handleSkyPointerMove);
        window.addEventListener('pointerup', handleSkyPointerUp);
        window.addEventListener('pointercancel', handleSkyPointerUp);

        if (btnMusic) {
          btnMusic.addEventListener('click', (e) => {
            e.stopPropagation();
            if (sinfoniaMusicPlaying) {
              stopNocturneLoop();
            } else {
              startNocturneLoop();
            }
          });
        }
      }

      function renderSkyLoop() {
        ctx.clearRect(0, 0, width, height);

        // 1. Remolinos suaves estilo óleo Noche Estrellada
        const t = Date.now() * 0.0004;
        for (let s = 0; s < 3; s++) {
          const cx = width * (0.25 + s * 0.25) + Math.sin(t + s) * 28;
          const cy = height * (0.22 + (s % 2) * 0.35) + Math.cos(t * 0.8 + s) * 22;
          const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 150);
          grad.addColorStop(0, s === 1 ? 'rgba(30, 64, 175, 0.16)' : 'rgba(56, 189, 248, 0.09)');
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, 150, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Estrellas titilantes con halo pictórico
        for (let i = 0; i < stars.length; i++) {
          const st = stars[i];
          st.phase += st.speed;
          const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(st.phase));
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = st.gold ? '#fef08a' : '#bae6fd';
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();

          if (st.r > 1.6) {
            ctx.strokeStyle = st.gold ? 'rgba(250, 204, 21, 0.28)' : 'rgba(125, 211, 252, 0.24)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r * 3.2, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 3. Pinceladas pintadas por Nicky
        for (let i = brushStrokes.length - 1; i >= 0; i--) {
          const b = brushStrokes[i];
          b.life -= 0.008;
          if (b.life <= 0) {
            brushStrokes.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.angle);
          ctx.globalAlpha = b.life;
          ctx.strokeStyle = b.color;
          ctx.lineWidth = b.thickness;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-b.len * 0.5, 0);
          ctx.quadraticCurveTo(0, -3.5, b.len * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        }

        sinfoniaCanvasFrame = requestAnimationFrame(renderSkyLoop);
      }

      if (sinfoniaCanvasFrame) cancelAnimationFrame(sinfoniaCanvasFrame);
      renderSkyLoop();
    }
  }

  // Partículas táctiles en el lienzo de museo
  const HEART_SYMBOLS = ['❤️', '✨', '💖', '💕', '🌸', '💫'];

  function spawnTouchParticles(clientX, clientY) {
    const canvasEl = document.getElementById('canvas');
    if (!canvasEl) return;

    const rect = canvasEl.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const count = Math.floor(Math.random() * 3) + 3;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.className = 'floating-heart-particle';
      particle.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];

      const dx = (Math.random() - 0.5) * 80;
      const rot = (Math.random() - 0.5) * 60;
      const size = 0.9 + Math.random() * 0.8;

      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.fontSize = `${size}rem`;
      particle.style.setProperty('--dx', `${dx}px`);
      particle.style.setProperty('--rot', `${rot}deg`);

      canvasEl.appendChild(particle);

      setTimeout(() => {
        if (particle.parentNode) particle.parentNode.removeChild(particle);
      }, 1600);
    }
  }

  // ----------------------------------------------------------------------------
  // CAJÓN DE RECUERDOS (CÁPSULA DEL TIEMPO / TIMELINE DRAWER)
  // ----------------------------------------------------------------------------
  function renderCapsuleDrawerList() {
    const listEl = document.getElementById('capsule-days-list');
    const countBadge = document.getElementById('capsule-count-badge');
    if (!listEl) return;

    if (countBadge) countBadge.textContent = historial.length;
    listEl.innerHTML = '';

    // Mostrar en orden cronológico o inverso
    historial.forEach((day, index) => {
      const isToday = index === historial.length - 1;
      const isActive = index === currentIndex;

      const item = document.createElement('div');
      item.className = `day-card-item ${isActive ? 'active' : ''}`;
      item.setAttribute('role', 'listitem');
      item.innerHTML = `
        <div class="day-card-left">
          <div class="day-card-icon">${day.icono || '✨'}</div>
          <div>
            <div class="day-card-number">Día ${day.numero}</div>
            <div class="day-card-title">${day.titulo}</div>
            <div class="day-card-date">${day.fechaLegible || day.fecha}</div>
          </div>
        </div>
        <div class="day-card-right">
          ${isToday ? '<span class="badge-today">HOY</span>' : ''}
          ${isActive ? '<span class="badge-active-dot">● Viendo</span>' : ''}
        </div>
      `;

      item.addEventListener('click', () => {
        goToDay(index);
        closeCapsuleDrawer();
      });

      listEl.appendChild(item);
    });
  }

  function updateCapsuleListActive() {
    const items = document.querySelectorAll('.day-card-item');
    items.forEach((item, index) => {
      const isActive = index === currentIndex;
      if (isActive) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  function openCapsuleDrawer() {
    const drawer = document.getElementById('capsule-drawer');
    if (drawer) {
      renderCapsuleDrawerList();
      drawer.classList.add('active');
      playRomanticChime();
    }
  }

  function closeCapsuleDrawer() {
    const drawer = document.getElementById('capsule-drawer');
    if (drawer) {
      drawer.classList.remove('active');
    }
  }

  // ----------------------------------------------------------------------------
  // MODAL DE MENSAJE SECRETO (Carta de Amor)
  // ----------------------------------------------------------------------------
  function showSecretModal() {
    const modal = document.getElementById('secret-modal');
    const textEl = document.getElementById('secret-letter-text');
    const titleEl = document.getElementById('secret-letter-title');
    if (!modal || !textEl) return;

    const day = getCurrentDay();
    textEl.textContent = day.mensajeSecreto || 'Te amo con todo mi corazón, hoy y siempre.';
    if (titleEl) {
      titleEl.textContent = `Mensaje del Día ${day.numero}`;
    }

    modal.classList.add('active');
    playRomanticChime();
  }

  function hideSecretModal() {
    const modal = document.getElementById('secret-modal');
    if (modal) {
      modal.classList.remove('active');
    }
  }

  // ----------------------------------------------------------------------------
  // VINCULACIÓN DE EVENTOS Y ARRANQUE
  // ----------------------------------------------------------------------------
  function setupEvents() {
    // 1. Botones de rebobinado
    const btnPrev = document.getElementById('btn-prev-day');
    const btnNext = document.getElementById('btn-next-day');
    const btnPill = document.getElementById('btn-capsule-pill');
    const btnTopCapsule = document.getElementById('open-capsule-btn');
    const btnCloseCapsule = document.getElementById('close-capsule-btn');
    const drawerBackdrop = document.getElementById('capsule-drawer');

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        if (currentIndex > 0) goToDay(currentIndex - 1);
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        if (currentIndex < historial.length - 1) goToDay(currentIndex + 1);
      });
    }

    if (btnPill) btnPill.addEventListener('click', openCapsuleDrawer);
    if (btnTopCapsule) btnTopCapsule.addEventListener('click', openCapsuleDrawer);
    if (btnCloseCapsule) btnCloseCapsule.addEventListener('click', closeCapsuleDrawer);

    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', (e) => {
        if (e.target === drawerBackdrop) closeCapsuleDrawer();
      });
    }

    // Atajos de teclado (flechas izquierda / derecha)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        goToDay(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && currentIndex < historial.length - 1) {
        goToDay(currentIndex + 1);
      } else if (e.key === 'Escape') {
        closeCapsuleDrawer();
        hideSecretModal();
      }
    });

    // 2. Sellos de Cera (abren la carta de amor)
    const sealBtn1 = document.getElementById('seal-btn');
    const sealBtn2 = document.getElementById('seal-btn-scratch');
    const sealBtn3 = document.getElementById('seal-btn-frasco');
    const sealBtn4 = document.getElementById('seal-btn-halloween');
    const sealBtn5 = document.getElementById('seal-btn-aniversario');
    const sealBtn6 = document.getElementById('seal-btn-distancia');
    const sealBtn7 = document.getElementById('seal-btn-reactivacion');
    const sealBtn8 = document.getElementById('seal-btn-sinfonia');
    const closeLetterBtn = document.getElementById('close-letter-btn');
    const secretModal = document.getElementById('secret-modal');

    if (sealBtn1) sealBtn1.addEventListener('click', (e) => { e.stopPropagation(); showSecretModal(); });
    if (sealBtn2) sealBtn2.addEventListener('click', (e) => { e.stopPropagation(); showSecretModal(); });
    if (sealBtn3) sealBtn3.addEventListener('click', (e) => { e.stopPropagation(); showSecretModal(); });
    if (sealBtn4) sealBtn4.addEventListener('click', (e) => { e.stopPropagation(); showSecretModal(); });
    if (sealBtn5) sealBtn5.addEventListener('click', (e) => { e.stopPropagation(); showSecretModal(); });
    if (sealBtn6) sealBtn6.addEventListener('click', (e) => { e.stopPropagation(); showSecretModal(); });
    if (sealBtn7) sealBtn7.addEventListener('click', (e) => { e.stopPropagation(); showSecretModal(); });
    if (sealBtn8) sealBtn8.addEventListener('click', (e) => { e.stopPropagation(); showSecretModal(); });
    if (closeLetterBtn) closeLetterBtn.addEventListener('click', hideSecretModal);

    if (secretModal) {
      secretModal.addEventListener('click', (e) => {
        if (e.target === secretModal) hideSecretModal();
      });
    }

    // 3. Toque en el lienzo del Día 1
    const canvasEl = document.getElementById('canvas');
    if (canvasEl) {
      const handleTap = (e) => {
        let clientX = e.clientX;
        let clientY = e.clientY;

        if (e.touches && e.touches.length > 0) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
        }

        if (clientX !== undefined && clientY !== undefined) {
          spawnTouchParticles(clientX, clientY);
        }

        playRomanticChime();
      };

      canvasEl.addEventListener('click', handleTap);
      canvasEl.addEventListener('touchstart', handleTap, { passive: true });
    }

    // 4. Control de Sonido
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
      soundToggle.addEventListener('click', () => {
        audioEnabled = !audioEnabled;
        const icon = soundToggle.querySelector('.sound-icon');
        const label = soundToggle.querySelector('.sound-label');

        if (audioEnabled) {
          initAudio();
          playRomanticChime();
          if (icon) icon.textContent = '🔔';
          if (label) label.textContent = 'Sonido';
          soundToggle.style.opacity = '1';
        } else {
          stopNocturneLoop();
          if (icon) icon.textContent = '🔕';
          if (label) label.textContent = 'Silencio';
          soundToggle.style.opacity = '0.6';
        }
      });
    }
  }

  // ----------------------------------------------------------------------------
  // INICIALIZACIÓN
  // ----------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Revisar si la URL trae un parámetro `?dia=N`
    try {
      const params = new URLSearchParams(window.location.search);
      const diaParam = parseInt(params.get('dia'), 10);
      if (!isNaN(diaParam)) {
        const foundIdx = historial.findIndex(d => d.numero === diaParam);
        if (foundIdx !== -1) {
          currentIndex = foundIdx;
        }
      }
    } catch (e) {}

    setupEvents();
    renderCapsuleDrawerList();

    // Iniciar en el día seleccionado (por defecto el último / HOY)
    goToDay(currentIndex);
  });

})();
