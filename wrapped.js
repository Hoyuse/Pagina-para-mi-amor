/* ══════════════════════════════════════════════════
   NUESTRO 2026 · WRAPPED PARA CLEIDIS
   Historias a pantalla completa hechas con nuestros
   recuerdos reales (albumMedia de app.js).

   ✏️  Todo lo que dice el Wrapped se puede cambiar
       en WR_CONFIG, aquí abajo.
   ══════════════════════════════════════════════════ */
(function () {
    'use strict';

    const WR_CONFIG = {
        nombre: 'Cleidis',
        inicio: new Date(2026, 1, 10), // 10 de febrero de 2026 (meses: 0 = enero)

        aura: {
            nombre: 'Violeta brillante',
            texto: 'La energía de alguien que ilumina cualquier lugar al que llega.',
            rasgos: ['☀️ Ilumina mis días', '😂 Risa contagiosa', '🫶 Corazón enorme', '✨ Pura magia', '🌸 Ternura infinita']
        },

        quiz: {
            pregunta: '¿Cuántas veces crees que pensé en ti este año?',
            opciones: ['Unas 100', 'Unas 10.000', 'Todas las veces'],
            correcta: 2,
            fallo: 'Jeje, intenta otra vez 😏',
            respuesta: 'Cada segundo de los {dias} días. No hubo uno solo sin ti 💜'
        },

        // {dias} se reemplaza solo por los días que llevamos juntos
        carta:
            'Mi princesa Cleidis,\n\n' +
            'hace {dias} días, en La Dorada, empezó lo más bonito que me ha pasado en la vida.\n\n' +
            'Este año aprendí que mi lugar favorito es a tu lado, que tu risa me arregla cualquier día ' +
            'y que no existe foto que le haga justicia a lo hermosa que eres.\n\n' +
            'Gracias por cada abrazo, por tu paciencia, por tus locuras y por elegirme todos los días.\n\n' +
            'Esto apenas es el primer capítulo, mi reina. Lo mejor todavía lo vamos a escribir juntos.\n\n' +
            'Te amo hoy y todos los días que vienen.',
        firma: 'Tuyo, siempre 💜'
    };

    const MESES = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 };
    const MES_NOMBRE = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const fmt = n => Math.round(n).toLocaleString('es-MX');
    const cssUrl = src => 'url("' + encodeURI(src) + '")';
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function parseDate(s) {
        const m = /(\d{1,2})\s+([A-Za-zÁÉÍÓÚáéíóú]+)\s+(\d{4})/.exec(s || '');
        if (!m) return null;
        const mo = MESES[m[2].slice(0, 3).toLowerCase()];
        return mo === undefined ? null : new Date(+m[3], mo, +m[1]);
    }

    function prettyDate(d) {
        return d.getDate() + ' de ' + MES_NOMBRE[d.getMonth()].toLowerCase();
    }

    // ── Datos ──────────────────────────────────────────
    function computeStats() {
        const raw = (typeof albumMedia !== 'undefined' && Array.isArray(albumMedia)) ? albumMedia : [];
        const media = raw.filter(m => m && m.src).map(m => Object.assign({}, m, { d: parseDate(m.date) }));
        const imgs = media.filter(m => m.type !== 'video');
        const vids = media.filter(m => m.type === 'video');
        const dated = imgs.filter(m => m.d).sort((a, b) => a.d - b.d);

        const ms = Math.max(0, Date.now() - WR_CONFIG.inicio.getTime());
        const days = Math.floor(ms / 864e5);
        const minutes = Math.floor(ms / 6e4);

        const byMonth = {};
        media.forEach(m => {
            if (!m.d) return;
            const k = m.d.getMonth();
            (byMonth[k] = byMonth[k] || []).push(m);
        });
        let bestMonth = null;
        Object.keys(byMonth).forEach(k => {
            if (!bestMonth || byMonth[k].length > byMonth[bestMonth].length) bestMonth = k;
        });
        const bestItems = bestMonth !== null ? byMonth[bestMonth] : [];
        const bestImgs = bestItems.filter(m => m.type !== 'video');
        const collage = pickSpread(bestImgs.length >= 4 ? bestImgs : imgs, 4);

        const byDay = new Map();
        dated.forEach(m => {
            const k = m.d.toDateString();
            if (!byDay.has(k)) byDay.set(k, m);
        });
        const montage = Array.from(byDay.values());

        return {
            imgs, vids, days, minutes,
            hours: Math.floor(ms / 36e5),
            beats: minutes * 72,
            total: media.length,
            first: dated[0] || imgs[0] || null,
            bestMonthName: bestMonth !== null ? MES_NOMBRE[bestMonth] : null,
            bestMonthCount: bestItems.length,
            collage,
            montage: montage.length ? montage : imgs.slice(0, 12),
            memoryDays: byDay.size,
            mosaic: pickSpread(imgs, 24),
            video: vids.length ? vids[Math.floor(Math.random() * vids.length)] : null,
            cover: pickSpread(imgs, 1)[0] || null
        };
    }

    function pickSpread(list, n) {
        if (list.length <= n) return list.slice();
        const out = [];
        const step = list.length / n;
        for (let i = 0; i < n; i++) out.push(list[Math.floor(i * step + step / 2)]);
        return out;
    }

    // ── Música (cajita musical generada en vivo, sin archivos) ──
    const music = (function () {
        let ctx = null, master = null, timer = null, nextTime = 0, step = 0, muted = false;
        const BEAT = 0.4;
        const PROG = [
            { bass: 48, arp: [60, 64, 67, 72, 76] }, // C
            { bass: 47, arp: [59, 62, 67, 71, 74] }, // G/B
            { bass: 45, arp: [57, 60, 64, 69, 72] }, // Am
            { bass: 41, arp: [57, 60, 65, 69, 72] }  // F
        ];
        const PATTERN = [0, 1, 2, 3, 4, 3, 2, 1];
        const MELODY = [79, null, 76, null, 74, null, 72, null, 74, null, 71, null, 72, null, 76, null,
                        81, null, 79, null, 76, null, 72, null, 77, null, 76, null, 74, null, null, null];
        const freq = m => 440 * Math.pow(2, (m - 69) / 12);

        function note(m, t, gain, decay, type) {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = type || 'sine';
            o.frequency.value = freq(m);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
            o.connect(g).connect(master);
            o.start(t);
            o.stop(t + decay + 0.05);
        }

        function schedule() {
            while (nextTime < ctx.currentTime + 0.3) {
                const bar = Math.floor(step / 8) % PROG.length;
                const chord = PROG[bar];
                const i = step % 8;
                note(chord.arp[PATTERN[i]], nextTime, 0.09, 1.4);
                note(chord.arp[PATTERN[i]] + 12, nextTime, 0.02, 0.6);
                if (i === 0) note(chord.bass - 12, nextTime, 0.12, 3.0, 'triangle');
                const mel = MELODY[step % MELODY.length];
                if (mel && step >= 32) note(mel, nextTime, 0.07, 1.8);
                nextTime += BEAT;
                step++;
            }
        }

        return {
            start() {
                try {
                    if (!ctx) {
                        const AC = window.AudioContext || window.webkitAudioContext;
                        if (!AC) return;
                        ctx = new AC();
                        master = ctx.createGain();
                        const delay = ctx.createDelay();
                        const fb = ctx.createGain();
                        delay.delayTime.value = BEAT * 1.5;
                        fb.gain.value = 0.28;
                        master.connect(ctx.destination);
                        master.connect(delay);
                        delay.connect(fb).connect(delay);
                        delay.connect(ctx.destination);
                    }
                    ctx.resume();
                    master.gain.cancelScheduledValues(ctx.currentTime);
                    master.gain.setValueAtTime(0.0001, ctx.currentTime);
                    master.gain.exponentialRampToValueAtTime(muted ? 0.0001 : 0.9, ctx.currentTime + 2);
                    step = 0;
                    nextTime = ctx.currentTime + 0.1;
                    clearInterval(timer);
                    timer = setInterval(schedule, 100);
                } catch (e) { /* sin audio, sigue funcionando */ }
            },
            stop() {
                clearInterval(timer);
                timer = null;
                if (ctx) {
                    master.gain.cancelScheduledValues(ctx.currentTime);
                    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
                    master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
                    setTimeout(() => { if (!timer && ctx) ctx.suspend(); }, 900);
                }
            },
            pause(p) { if (ctx && timer) (p ? ctx.suspend() : ctx.resume()); },
            toggleMute() {
                muted = !muted;
                if (ctx) master.gain.setTargetAtTime(muted ? 0.0001 : 0.9, ctx.currentTime, 0.15);
                return muted;
            }
        };
    })();

    // ── Diapositivas ───────────────────────────────────
    function bgPhoto(m) {
        return m ? '<div class="wr-bg-photo" style="background-image:' + cssUrl(m.src) + '"></div><div class="wr-bg-shade"></div>' : '';
    }
    const blobs = '<div class="wr-blob" style="background:#ff4f9a;top:-80px;left:-80px"></div>' +
                  '<div class="wr-blob" style="background:#7b2ff7;bottom:-100px;right:-90px;animation-delay:-4s"></div>';

    function buildSlides(st) {
        const C = WR_CONFIG;
        const slides = [];

        slides.push({
            dur: 5200, cls: 'wr-grad-1',
            html: blobs + '<div class="wr-content">' +
                '<div class="wr-kicker wr-in">Nuestro 2026</div>' +
                '<div class="wr-title wr-in d1">' + esc(C.nombre) + ',<br>este fue nuestro año</div>' +
                '<div class="wr-text wr-in d2">Y lo tengo todo guardado… 💜</div></div>' +
                '<div class="wr-hint">Toca a la derecha para avanzar · mantén presionado para pausar</div>'
        });

        slides.push({
            dur: 6500, preload: st.first ? [st.first.src] : [],
            html: bgPhoto(st.first) + '<div class="wr-content">' +
                '<div class="wr-kicker wr-in">Todo empezó un</div>' +
                '<div class="wr-title wr-in d1">' + prettyDate(C.inicio) + '</div>' +
                '<div class="wr-text wr-in d2">Ese día no tenía idea de todo lo bonito que venía</div></div>'
        });

        slides.push({
            dur: 7500, cls: 'wr-grad-2',
            html: blobs + '<div class="wr-content">' +
                '<div class="wr-kicker">Desde entonces llevamos</div>' +
                '<div class="wr-huge" data-count>0</div>' +
                '<div class="wr-text">días juntos</div>' +
                '<div class="wr-mini-stats wr-in d3">' +
                '<div><b>' + fmt(st.hours) + '</b><span>horas</span></div>' +
                '<div><b>' + fmt(st.minutes) + '</b><span>minutos</span></div>' +
                '<div><b>' + fmt(st.beats) + '</b><span>latidos por ti*</span></div></div>' +
                '<div class="wr-text wr-in d4" style="font-size:.72rem;opacity:.6;margin-top:12px">*más o menos, a 72 latidos por minuto 😌</div></div>',
            onTick(el, t) {
                const p = Math.min(1, t / 2200);
                el.querySelector('[data-count]').textContent = fmt(st.days * (1 - Math.pow(1 - p, 3)));
            }
        });

        if (st.total) {
            slides.push({
                dur: 7000, preload: st.mosaic.map(m => m.src),
                html: '<div class="wr-mosaic">' + st.mosaic.map((m, i) =>
                        '<div style="background-image:' + cssUrl(m.src) + ';animation-delay:' + (i * 0.07).toFixed(2) + 's"></div>').join('') +
                    '</div><div class="wr-content"><div class="wr-count-card wr-in d2">' +
                    '<div class="wr-kicker">Este año guardamos</div>' +
                    '<div class="wr-huge">' + st.total + '</div>' +
                    '<div class="wr-text">recuerdos juntos<br><b>' + st.imgs.length + ' fotos</b> y <b>' + st.vids.length + ' videos</b></div>' +
                    '</div></div>'
            });
        }

        if (st.bestMonthName) {
            slides.push({
                dur: 7500, cls: 'wr-grad-3', preload: st.collage.map(m => m.src),
                html: '<div class="wr-content">' +
                    '<div class="wr-kicker wr-in">El mes en que más te presumí</div>' +
                    '<div class="wr-title wr-in d1">' + st.bestMonthName + '</div>' +
                    '<div class="wr-text wr-in d1">con ' + st.bestMonthCount + ' recuerdos 📸</div>' +
                    '<div class="wr-collage wr-in d2">' + st.collage.map(m =>
                        '<div style="background-image:' + cssUrl(m.src) + '"></div>').join('') + '</div></div>'
            });
        }

        if (st.montage.length > 2) {
            const STEP = 520;
            let last = -1;
            slides.push({
                dur: st.montage.length * STEP + 1600, preload: st.montage.map(m => m.src),
                html: '<div class="wr-flash"></div><div class="wr-bg-shade"></div>' +
                    '<div class="wr-content" style="position:absolute;top:70px;left:0;right:0">' +
                    '<div class="wr-kicker">Nuestro año en</div>' +
                    '<div class="wr-title">' + st.memoryDays + ' días inolvidables</div></div>' +
                    '<div class="wr-flash-date"></div>',
                onShow() { last = -1; },
                onTick(el, t) {
                    const i = Math.min(st.montage.length - 1, Math.floor(t / STEP));
                    if (i === last) return;
                    last = i;
                    const m = st.montage[i];
                    el.querySelector('.wr-flash').style.backgroundImage = cssUrl(m.src);
                    el.querySelector('.wr-flash-date').textContent = m.d ? prettyDate(m.d) : (m.date || '');
                }
            });
        }

        if (st.video) {
            slides.push({
                dur: 9000,
                html: '<video class="wr-video" muted playsinline loop preload="auto" src="' + encodeURI(st.video.src) + '"></video>' +
                    '<div class="wr-bg-shade"></div><div class="wr-content" style="margin-top:auto">' +
                    '<div class="wr-kicker wr-in">' + esc(st.video.date || '') + '</div>' +
                    '<div class="wr-title wr-in d1">Este momento lo repetiría mil veces</div></div>',
                onShow(el) { const v = el.querySelector('video'); v.currentTime = 0; v.play().catch(() => {}); },
                onHide(el) { const v = el.querySelector('video'); if (v) v.pause(); },
                onPause(el, p) { const v = el.querySelector('video'); if (v) (p ? v.pause() : v.play().catch(() => {})); }
            });
        }

        slides.push({
            dur: 8000, cls: 'wr-grad-4',
            html: '<div class="wr-content">' +
                '<div class="wr-kicker wr-in">Tu aura 2026</div>' +
                '<div class="wr-aura wr-in d1"></div>' +
                '<div class="wr-title wr-in d2" style="font-size:2.5rem">' + esc(C.aura.nombre) + '</div>' +
                '<div class="wr-text wr-in d2">' + esc(C.aura.texto) + '</div>' +
                '<div class="wr-traits wr-in d3">' + C.aura.rasgos.map(r => '<span>' + esc(r) + '</span>').join('') + '</div></div>'
        });

        slides.push({
            dur: null, interactive: true, cls: 'wr-grad-1',
            html: blobs + '<div class="wr-content">' +
                '<div class="wr-kicker">Pregunta rápida</div>' +
                '<div class="wr-title" style="font-size:2.3rem">' + esc(C.quiz.pregunta) + '</div>' +
                '<div class="wr-options">' + C.quiz.opciones.map((o, i) =>
                    '<button class="wr-opt" data-i="' + i + '">' + esc(o) + '</button>').join('') + '</div>' +
                '<div class="wr-reveal"></div></div>',
            onMount(el, api) {
                const reveal = el.querySelector('.wr-reveal');
                el.querySelectorAll('.wr-opt').forEach(b => b.addEventListener('click', e => {
                    e.stopPropagation();
                    if (el.dataset.done) return;
                    if (+b.dataset.i === C.quiz.correcta) {
                        el.dataset.done = '1';
                        b.classList.add('right');
                        el.querySelectorAll('.wr-opt:not(.right)').forEach(x => x.classList.add('wrong'));
                        reveal.textContent = C.quiz.respuesta.replace('{dias}', fmt(st.days));
                        reveal.classList.add('on');
                        api.hearts(28);
                        api.finishWait(4200);
                    } else {
                        b.classList.add('wrong');
                        reveal.textContent = C.quiz.fallo;
                        reveal.classList.add('on');
                    }
                }));
            }
        });

        const LETTER_MS = 38;
        const carta = C.carta.replace('{dias}', fmt(st.days));
        slides.push({
            dur: carta.length * LETTER_MS + 5000, cls: 'wr-grad-2 wr-slide-scroll',
            html: '<div class="wr-content">' +
                '<div class="wr-kicker">Algo que quería decirte</div>' +
                '<div class="wr-letter"></div><div class="wr-sign">' + esc(C.firma) + '</div></div>',
            onTick(el, t) {
                const n = Math.max(0, Math.floor((t - 500) / LETTER_MS));
                const box = el.querySelector('.wr-letter');
                const txt = carta.slice(0, n);
                if (box.textContent !== txt) {
                    box.textContent = txt;
                    const sc = el.querySelector('.wr-content');
                    sc.scrollTop = sc.scrollHeight;
                }
                if (n >= carta.length && !box.classList.contains('done')) {
                    box.classList.add('done');
                    el.querySelector('.wr-sign').classList.add('on');
                    const sc = el.querySelector('.wr-content');
                    setTimeout(() => { sc.scrollTop = sc.scrollHeight; }, 50);
                }
            }
        });

        slides.push({
            dur: null, interactive: true, cls: 'wr-grad-3', preload: st.cover ? [st.cover.src] : [],
            html: '<div class="wr-content">' +
                '<div class="wr-kicker wr-in">Nuestro 2026, en resumen</div>' +
                '<div class="wr-summary wr-in d1"><div class="wr-summary-head">' +
                (st.cover ? '<div class="ph" style="background-image:' + cssUrl(st.cover.src) + '"></div>' : '') +
                '<div><h3>' + esc(C.nombre) + ' & yo</h3><small style="opacity:.75">desde el ' + prettyDate(C.inicio) + '</small></div></div>' +
                '<div class="wr-summary-grid">' +
                '<div><small>Días juntos</small><b>' + fmt(st.days) + '</b></div>' +
                '<div><small>Recuerdos</small><b>' + st.total + '</b></div>' +
                '<div><small>Mes favorito</small><b>' + (st.bestMonthName || '—') + '</b></div>' +
                '<div><small>Tu aura</small><b>' + esc(C.aura.nombre) + '</b></div>' +
                '<div style="grid-column:1/-1"><small>Lo que viene</small><b>Muchísimos años más ❤️</b></div>' +
                '</div></div>' +
                '<div class="wr-actions wr-in d2"><button class="a" data-act="replay">↺ Ver otra vez</button>' +
                '<button class="b" data-act="close">Cerrar</button></div></div>',
            onMount(el, api) {
                el.querySelector('[data-act=replay]').addEventListener('click', e => { e.stopPropagation(); api.restart(); });
                el.querySelector('[data-act=close]').addEventListener('click', e => { e.stopPropagation(); api.close(); });
            },
            onShow(el, api) {
                api.hearts(40);
                if (typeof window.triggerConfetti === 'function') { try { window.triggerConfetti(); } catch (e) { } }
            }
        });

        return slides;
    }

    // ── Motor de historias ─────────────────────────────
    let overlay, stage, barsEl, slidesEl, muteBtn;
    let slides = [], idx = 0, cur = null, elapsed = 0, last = 0, raf = 0, paused = false, running = false;
    const preloaded = new Set();

    function ensureDom() {
        if (overlay) return;
        overlay = document.createElement('div');
        overlay.id = 'wr-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-label', 'Nuestro 2026');
        overlay.innerHTML =
            '<div class="wr-stage"><div class="wr-bars"></div>' +
            '<div class="wr-top"><span class="wr-top-tag">Nuestro 2026 💜</span><span>' +
            '<button class="wr-icon-btn" data-mute aria-label="Silenciar música">🔊</button>' +
            '<button class="wr-icon-btn" data-close aria-label="Cerrar">✕</button></span></div>' +
            '<div class="wr-slides"></div>' +
            '<div class="wr-tap prev"></div><div class="wr-tap next"></div></div>';
        document.body.appendChild(overlay);
        stage = overlay.querySelector('.wr-stage');
        barsEl = overlay.querySelector('.wr-bars');
        slidesEl = overlay.querySelector('.wr-slides');
        muteBtn = overlay.querySelector('[data-mute]');

        overlay.querySelector('[data-close]').addEventListener('click', close);
        muteBtn.addEventListener('click', () => { muteBtn.textContent = music.toggleMute() ? '🔇' : '🔊'; });

        overlay.querySelectorAll('.wr-tap').forEach(zone => {
            let holdT = null, held = false;
            zone.addEventListener('pointerdown', () => {
                held = false;
                holdT = setTimeout(() => { held = true; setPaused(true); }, 230);
            });
            const end = () => {
                clearTimeout(holdT);
                if (held) { held = false; setPaused(false); return true; }
                return false;
            };
            zone.addEventListener('pointerup', () => {
                if (end()) return;
                zone.classList.contains('prev') ? prev() : next();
            });
            zone.addEventListener('pointerleave', end);
            zone.addEventListener('pointercancel', end);
            zone.addEventListener('contextmenu', e => e.preventDefault());
        });

        document.addEventListener('keydown', e => {
            if (!running) return;
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowRight') next();
            else if (e.key === 'ArrowLeft') prev();
            else if (e.key === ' ') { e.preventDefault(); setPaused(!paused); }
        });
        document.addEventListener('visibilitychange', () => { if (running) setPaused(document.hidden); });
    }

    const api = {
        finishWait(ms) { slides[idx].dur = elapsed + ms; },
        hearts: n => spawnHearts(n),
        restart: () => start(),
        close: () => close()
    };

    function preload(i) {
        const s = slides[i];
        if (!s || !s.preload) return;
        s.preload.forEach(src => {
            if (preloaded.has(src)) return;
            preloaded.add(src);
            const im = new Image();
            im.src = encodeURI(src);
        });
    }

    function show(i) {
        if (i < 0 || i >= slides.length) return;
        const old = cur, oldSlide = slides[idx];
        if (old && oldSlide && oldSlide.onHide) oldSlide.onHide(old);
        if (old) {
            old.classList.remove('show');
            setTimeout(() => old.remove(), 550);
        }
        idx = i;
        elapsed = 0;
        paused = false;
        stage.classList.remove('wr-paused');
        const s = slides[i];
        if (s.interactive) s.dur = null;

        cur = document.createElement('div');
        cur.className = 'wr-slide ' + (s.cls || '');
        if (s.interactive) cur.style.zIndex = 4;
        cur.innerHTML = s.html;
        slidesEl.appendChild(cur);
        if (s.onMount) s.onMount(cur, api);
        void cur.offsetWidth;
        cur.classList.add('show');
        if (s.onShow) s.onShow(cur, api);

        Array.from(barsEl.children).forEach((b, j) => { b.firstChild.style.width = j < i ? '100%' : '0%'; });
        preload(i + 1);
        preload(i + 2);
    }

    function next() { if (idx < slides.length - 1) show(idx + 1); }
    function prev() { show(Math.max(0, idx - 1)); }

    function setPaused(p) {
        if (paused === p) return;
        paused = p;
        stage.classList.toggle('wr-paused', p);
        music.pause(p);
        const s = slides[idx];
        if (s && s.onPause && cur) s.onPause(cur, p);
    }

    function tick(t) {
        if (!running) return;
        const dt = last ? Math.min(100, t - last) : 0;
        last = t;
        if (!paused) elapsed += dt;
        const s = slides[idx];
        if (s.onTick) s.onTick(cur, elapsed);
        const bar = barsEl.children[idx];
        if (s.dur) {
            const p = Math.min(1, elapsed / s.dur);
            if (bar) bar.firstChild.style.width = (p * 100) + '%';
            if (p >= 1 && idx < slides.length - 1) next();
        }
        raf = requestAnimationFrame(tick);
    }

    function spawnHearts(n) {
        if (!cur) return;
        const host = cur;
        const icons = ['💜', '💗', '💕', '✨', '💖'];
        for (let i = 0; i < n; i++) {
            const h = document.createElement('span');
            h.className = 'wr-heart';
            h.textContent = icons[i % icons.length];
            h.style.left = (Math.random() * 100) + '%';
            h.style.fontSize = (16 + Math.random() * 22) + 'px';
            h.style.animationDuration = (3 + Math.random() * 3) + 's';
            h.style.animationDelay = (Math.random() * 1.5) + 's';
            host.appendChild(h);
            setTimeout(() => h.remove(), 8000);
        }
    }

    function start() {
        ensureDom();
        slides = buildSlides(computeStats());
        barsEl.innerHTML = slides.map(() => '<div class="wr-bar"><i></i></div>').join('');
        slidesEl.innerHTML = '';
        cur = null;
        idx = 0;
        overlay.classList.add('open');
        document.documentElement.style.overflow = 'hidden';
        show(0);
        if (!running) {
            running = true;
            last = 0;
            raf = requestAnimationFrame(tick);
        }
        music.start();
    }

    function close() {
        if (!overlay) return;
        running = false;
        cancelAnimationFrame(raf);
        const s = slides[idx];
        if (s && s.onHide && cur) s.onHide(cur);
        overlay.classList.remove('open');
        slidesEl.innerHTML = '';
        cur = null;
        document.documentElement.style.overflow = '';
        music.stop();
    }

    // ── Tarjeta de lanzamiento en la sección ───────────
    function updateLaunch() {
        const el = document.getElementById('wr-launch-days');
        if (el) el.textContent = fmt(Math.floor((Date.now() - WR_CONFIG.inicio.getTime()) / 864e5));
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', updateLaunch);
    else updateLaunch();

    window.openWrapped = start;
    window.closeWrapped = close;
})();
