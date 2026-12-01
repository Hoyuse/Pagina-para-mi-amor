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
            'hace {dias} días, en Cartagena, empezó lo más bonito que me ha pasado en la vida.\n\n' +
            'Este año aprendí que mi lugar favorito es a tu lado, que tu risa me arregla cualquier día ' +
            'y que no existe foto que le haga justicia a lo hermosa que eres.\n\n' +
            'Gracias por cada abrazo, por tu paciencia, por tus locuras y por elegirme todos los días.\n\n' +
            'Esto apenas es el primer capítulo, mi reina. Lo mejor todavía lo vamos a escribir juntos.\n\n' +
            'Te amo hoy y todos los días que vienen.',
        firma: 'Tuyo, siempre 💜'
    };

    const MESES = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 };
    const MES_NOMBRE = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    // Versiones comprimidas (WebP) de cada foto, en wrapped-media/md (1080px)
    // y wrapped-media/sm (420px). Si se agrega una foto nueva al álbum sin
    // versión comprimida, se usa la original.
    const WR_THUMBS = new Set(['2026-08-16-16-17-58-905','2026-08-16-16-18-08-267','2026-08-16-16-34-10-116','2026-08-16-16-34-13-510','2026-08-16-16-39-38-280','2026-08-16-16-39-40-049','20260810_174606-IMG_STYLE','20260810_174857-IMG_STYLE','IMG_20260210_155213477','IMG_20260219_142510485_HDR','IMG_20260219_142512986','IMG_20260219_142519947','IMG_20260219_142521815','IMG_20260219_142524445','IMG_20260219_142534721','IMG_20260219_142536624','IMG_20260219_142545367','IMG_20260219_142559115','IMG_20260219_142606381','IMG_20260219_142610619','IMG_20260219_142613571','IMG_20260219_142615361','IMG_20260219_142622626_HDR','IMG_20260219_142627922_HDR','IMG_20260219_143437693_HDR','IMG_20260308_162651873','IMG_20260313_164358492_HDR','IMG_20260313_164358492_HDR~2','IMG_20260313_164404817_HDR','IMG_20260411_174657314','IMG_20260411_174706500','IMG_20260411_175831699','IMG_20260411_175842333','IMG_20260421_153727918','IMG_20260421_153733603','IMG_20260421_153739017','IMG_20260421_153742915','IMG_20260421_153745257','IMG_20260421_153904156','IMG_20260421_153907436','IMG_20260421_153912093_HDR','IMG_20260421_155720226','IMG_20260421_155801128-COLLAGE','IMG_20260421_155801128','IMG_20260421_155854643','IMG_20260421_160118899','IMG_20260421_160125625','IMG_20260421_160136221','IMG_20260421_160141539','IMG_20260422_134241295_HDR','IMG_20260422_134243060','IMG_20260510_162936477','IMG_20260510_162938304','IMG_20260510_162946104_HDR','IMG_20260510_164448530','IMG_20260510_164454334_HDR','IMG_20260510_164457121','IMG_20260510_164500314','IMG_20260510_164509543_HDR','IMG_20260510_164511286_HDR','IMG_20260510_164513116_HDR','IMG_20260510_164514959_HDR','IMG_20260510_164516467','IMG_20260510_164519222','IMG_20260510_164631622_HDR','IMG_20260510_164634560_HDR','IMG_20260523_173312565','IMG_20260523_173313419','IMG_20260523_173318841','IMG_20260523_173319854','IMG_20260523_173325009','IMG_20260719_144715399_HDR','IMG_20260719_144729580','IMG_20260719_144734537','IMG_20260719_144735415','IMG_20260719_144739155','IMG_20260719_144743345_HDR','IMG_20260719_144749431','IMG_20260719_144850344','IMG_20260719_144857755_HDR','IMG_20260802_162302712','IMG_20260802_162312703','IMG_20260802_162341524_HDR','IMG_20260802_162346401','IMG_20260802_162349498','IMG_20260802_162401329','IMG_20260802_162431407','IMG_20260802_162438828','IMG_20260802_162505194','IMG_20260802_162517178','IMG_20260808_170116426_HDR','IMG_20260808_174438899_HDR','IMG_20260808_174441003_HDR','IMG_20260808_174443177_HDR','IMG_20260808_174447089','IMG_20260808_174448381_HDR','IMG_20260822_183300871','IMG_20260822_183304362','IMG_20260822_183311753','IMG_20260822_183324278','IMG_20260822_183337433','IMG_20260822_183340955','IMG_20260822_183342117']);
    function withThumbs(m) {
        const base = m.src.split('/').pop().replace(/\.(jpe?g|png)$/i, '');
        const has = m.type !== 'video' && WR_THUMBS.has(base);
        return Object.assign(m, {
            md: has ? 'wrapped-media/md/' + base + '.webp' : m.src,
            sm: has ? 'wrapped-media/sm/' + base + '.webp' : m.src
        });
    }
    const WR_REEL = { src: 'wrapped-media/momentos.mp4', poster: 'wrapped-media/momentos.webp', fecha: '10 Mar 2026' };

    const fmt = n => Math.round(n).toLocaleString('es-MX');
    // Comillas simples: estas URLs van dentro de atributos style="..."
    const cssUrl = src => "url('" + encodeURI(src).replace(/'/g, '%27') + "')";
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
        const media = raw.filter(m => m && m.src).map(m => withThumbs(Object.assign({}, m, { d: parseDate(m.date) })));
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

        // Una foto por día (la del medio de ese día)
        const days_ = new Map();
        dated.forEach(m => {
            const k = m.d.toDateString();
            if (!days_.has(k)) days_.set(k, []);
            days_.get(k).push(m);
        });
        const byDay = new Map();
        days_.forEach((list, k) => byDay.set(k, list[Math.floor(list.length / 2)]));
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
            mosaic: pickSpread(imgs, 16),
            video: vids.length ? WR_REEL : null,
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
        return m ? '<div class="wr-bg-photo" style="background-image:' + cssUrl(m.md) + '"></div><div class="wr-bg-shade"></div>' : '';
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
            dur: 6500, preload: st.first ? [st.first.md] : [],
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
                dur: 7000, preload: st.mosaic.map(m => m.sm),
                html: '<div class="wr-mosaic">' + st.mosaic.map((m, i) =>
                        '<div style="background-image:' + cssUrl(m.sm) + ';animation-delay:' + (i * 0.07).toFixed(2) + 's"></div>').join('') +
                    '</div><div class="wr-content"><div class="wr-count-card wr-in d2">' +
                    '<div class="wr-kicker">Este año guardamos</div>' +
                    '<div class="wr-huge">' + st.total + '</div>' +
                    '<div class="wr-text">recuerdos juntos<br><b>' + st.imgs.length + ' fotos</b> y <b>' + st.vids.length + ' videos</b></div>' +
                    '</div></div>'
            });
        }

        if (st.bestMonthName) {
            slides.push({
                dur: 7500, cls: 'wr-grad-3', preload: st.collage.map(m => m.sm),
                html: '<div class="wr-content">' +
                    '<div class="wr-kicker wr-in">El mes en que más te presumí</div>' +
                    '<div class="wr-title wr-in d1">' + st.bestMonthName + '</div>' +
                    '<div class="wr-text wr-in d1">con ' + st.bestMonthCount + ' recuerdos 📸</div>' +
                    '<div class="wr-collage wr-in d2">' + st.collage.map(m =>
                        '<div style="background-image:' + cssUrl(m.sm) + '"></div>').join('') + '</div></div>'
            });
        }

        if (st.montage.length > 2) {
            const STEP = 520;
            let last = -1;
            slides.push({
                dur: st.montage.length * STEP + 1600, cls: 'wr-grad-3', preload: st.montage.map(m => m.md),
                html: '<div class="wr-flash"></div><div class="wr-bg-shade"></div>' +
                    '<div class="wr-content" style="position:absolute;top:70px;left:0;right:0">' +
                    '<div class="wr-kicker">Nuestro año en</div>' +
                    '<div class="wr-title">' + st.memoryDays + ' días inolvidables</div></div>' +
                    '<div class="wr-flash-date"></div>',
                onShow() { last = -1; },
                onTick(el, t) {
                    const i = Math.min(st.montage.length - 1, Math.floor(t / STEP));
                    // Solo mostrar fotos que ya bajaron, para no dejar huecos en blanco
                    let j = i;
                    while (j >= 0 && !isLoaded(st.montage[j].md)) j--;
                    const key = j >= 0 ? j : -1 - i;
                    if (key === last) return;
                    last = key;
                    const m = st.montage[j >= 0 ? j : i];
                    if (j >= 0) el.querySelector('.wr-flash').style.backgroundImage = cssUrl(m.md);
                    el.querySelector('.wr-flash-date').textContent = m.d ? prettyDate(m.d) : (m.date || '');
                }
            });
        }

        if (st.video) {
            slides.push({
                dur: 9000,
                html: '<video class="wr-video" muted playsinline loop preload="auto" poster="' + encodeURI(st.video.poster) + '" src="' + encodeURI(st.video.src) + '"></video>' +
                    '<div class="wr-bg-shade"></div><div class="wr-content" style="margin-top:auto">' +
                    '<div class="wr-kicker wr-in">' + esc(st.video.fecha || '') + '</div>' +
                    '<div class="wr-title wr-in d1">Este momento lo repetiría mil veces</div></div>',
                onMount(el) {
                    // Usar el video que ya se venía cargando desde que se abrió el Wrapped
                    const v = el.querySelector('video');
                    if (reelEl && reelEl.getAttribute('src') === v.getAttribute('src')) {
                        reelEl.className = v.className;
                        v.replaceWith(reelEl);
                    }
                },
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
            dur: null, interactive: true, cls: 'wr-grad-3', preload: st.cover ? [st.cover.sm] : [],
            html: '<div class="wr-content">' +
                '<div class="wr-kicker wr-in">Nuestro 2026, en resumen</div>' +
                '<div class="wr-summary wr-in d1"><div class="wr-summary-head">' +
                (st.cover ? '<div class="ph" style="background-image:' + cssUrl(st.cover.sm) + '"></div>' : '') +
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
    const loaded = new Set();
    function isLoaded(src) { return loaded.has(src); }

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

    // Cola de precarga: todo empieza a bajar al abrir, en orden de aparición,
    // y lo de las siguientes historias se adelanta en la fila.
    let queue = [], active = 0;
    const MAX_PARALLEL = 4;

    function pump() {
        while (active < MAX_PARALLEL && queue.length) {
            const src = queue.shift();
            if (preloaded.has(src)) continue;
            preloaded.add(src);
            active++;
            const im = new Image();
            const done = ok => { active--; if (ok) loaded.add(src); else preloaded.delete(src); pump(); };
            im.onload = () => done(true);
            im.onerror = () => done(false);
            im.src = encodeURI(src);
        }
    }

    function enqueueAll(list) {
        queue = [];
        (list || slides).forEach(s => (s.preload || []).forEach(src => { if (!preloaded.has(src)) queue.push(src); }));
        pump();
    }

    // El video se empieza a cargar en un elemento propio desde el inicio
    let reelEl = null;
    function warmReel(st) {
        if (!st.video || reelEl) return;
        reelEl = document.createElement('video');
        reelEl.muted = true;
        reelEl.setAttribute('muted', '');
        reelEl.setAttribute('playsinline', '');
        reelEl.loop = true;
        reelEl.preload = 'auto';
        reelEl.poster = encodeURI(st.video.poster);
        reelEl.setAttribute('src', encodeURI(st.video.src));
        reelEl.load();
    }

    // Precarga silenciosa: cuando la página ya cargó y está tranquila, baja las
    // fotos del Wrapped (≈1 MB en total) para que al abrirlo ya estén listas.
    function warmUp() {
        if (running) return;
        const c = navigator.connection;
        if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
        try { enqueueAll(buildSlides(computeStats())); } catch (e) { }
    }
    window.addEventListener('load', () => {
        const idle = window.requestIdleCallback || (fn => setTimeout(fn, 2500));
        setTimeout(() => idle(warmUp), 2500);
    });

    function preload(i) {
        const s = slides[i];
        if (!s || !s.preload) return;
        const urgent = s.preload.filter(src => !preloaded.has(src));
        queue = urgent.concat(queue.filter(src => urgent.indexOf(src) === -1));
        pump();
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
        const st = computeStats();
        slides = buildSlides(st);
        enqueueAll();
        warmReel(st);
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
