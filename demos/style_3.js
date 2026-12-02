(() => {
  // 2026-12-02 추가분 — 벤치마크 캐러셀(Claude 모션 16종)에서 기존 250개와 겹치지 않는 글자·효과 4종
  UIDEX.add('style', [
    {
      id: 'st23',
      ko: '리퀴드 글래스',
      en: 'Liquid glass',
      pair: 'st09',
      desc: '글래스모피즘과 달리 유리 렌즈 아래 글자가 확대·굴절돼 보여요.',
      prompt: '「리퀴드 글래스(Liquid glass)」 렌즈를 만들어 줘. 둥근 유리판이 큰 제목 위를 좌우로 천천히 미끄러지고, 유리 안쪽에서는 아래 글자와 배경이 1.18배 확대돼 가장자리가 휘어 보이게 해. 테두리엔 1px 흰 하이라이트와 안쪽 그림자를 넣고, 드래그로 렌즈를 옮길 수 있게 해. prefers-reduced-motion이면 렌즈를 가운데에 고정해 줘.',
      css: `
.d-st23 .sc{position:absolute;inset:0;background:#160d08;overflow:hidden;cursor:grab;touch-action:none}
.d-st23 .w{position:absolute;left:0;top:0;width:100%;height:200px}
.d-st23 .b{position:absolute;border-radius:50%;filter:blur(2px)}
.d-st23 .b1{width:130px;height:130px;left:50%;top:22px;margin-left:-40px;background:radial-gradient(circle at 35% 35%,#ffb067,#f2661c 55%,#9a3509)}
.d-st23 .b2{width:46px;height:46px;left:14%;top:118px;background:radial-gradient(circle at 35% 35%,#ffc285,#e8590c)}
.d-st23 .b3{width:30px;height:30px;right:12%;top:30px;background:radial-gradient(circle at 35% 35%,#ffc285,#e8590c);opacity:.8}
.d-st23 .t{position:absolute;left:50%;top:72px;transform:translateX(-50%);white-space:nowrap;font-size:44px;font-weight:900;letter-spacing:-1px;color:#fff;line-height:1}
.d-st23 .s{position:absolute;left:50%;top:128px;transform:translateX(-50%);white-space:nowrap;font-size:12px;font-weight:700;color:#ffa45c;letter-spacing:.5px}
.d-st23 .lens{position:absolute;top:52px;left:0;width:132px;height:88px;border-radius:26px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.55),inset 0 10px 22px rgba(255,255,255,.22),inset 0 -12px 20px rgba(0,0,0,.35),0 12px 30px rgba(0,0,0,.45)}
.d-st23 .lens .w{width:132px;height:88px;transform:scale(1.18);transform-origin:66px 44px}
.d-st23 .lens .w>*{margin:0;right:auto;transform:none}
.d-st23 .lens::after{content:"";position:absolute;inset:0;border-radius:26px;background:linear-gradient(160deg,rgba(255,255,255,.28),rgba(255,255,255,0) 40%,rgba(255,255,255,.08) 85%)}
.d-st23 .tag{position:absolute;left:10px;top:8px;z-index:2;font-size:11px;font-weight:700;color:#fff;opacity:.85}
`,
      html: `<div class="sc" aria-label="유리 렌즈가 제목 위를 지나가는 장면">
  <div class="w"><i class="b b1"></i><i class="b b2"></i><i class="b b3"></i><div class="t">제주 여행</div><div class="s">여름 한정 기획전</div></div>
  <div class="lens"><span class="tag">Glass</span><div class="w"><i class="b b1"></i><i class="b b2"></i><i class="b b3"></i><div class="t">제주 여행</div><div class="s">여름 한정 기획전</div></div></div>
</div>`,
      run(el, ctx) {
        const sc = el.querySelector('.sc'), lens = el.querySelector('.lens');
        const outer = [...sc.querySelector(':scope > .w').children], inner = [...lens.querySelector('.w').children];
        const LW = 132, TOP = 52;
        let manual = null, drag = false, base = null;
        const measure = () => {
          const r = sc.getBoundingClientRect();
          base = outer.map(o => { const q = o.getBoundingClientRect(); return [q.left - r.left, q.top - r.top, q.width, q.height]; });
        };
        const place = x => {
          const W = sc.clientWidth;
          x = Math.max(0, Math.min(W - LW, x));
          lens.style.left = x + 'px';
          measure();
          inner.forEach((n, i) => {
            const b = base[i];
            n.style.left = (b[0] - x) + 'px'; n.style.top = (b[1] - TOP) + 'px';
            n.style.width = b[2] + 'px'; n.style.height = b[3] + 'px';
          });
        };
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        ctx.loop(t => {
          if (manual !== null) { place(manual); return; }
          const W = sc.clientWidth;
          place((W - LW) / 2 + (reduce ? 0 : Math.sin(t / 1300) * (W - LW) / 2));
        });
        const pos = e => e.clientX - sc.getBoundingClientRect().left - LW / 2;
        ctx.on(sc, 'pointerdown', e => { drag = true; manual = pos(e); sc.style.cursor = 'grabbing'; });
        ctx.on(sc, 'pointermove', e => { if (drag) manual = pos(e); });
        ctx.on(sc, 'pointerup', () => { drag = false; sc.style.cursor = ''; });
        ctx.on(sc, 'pointerleave', () => { drag = false; sc.style.cursor = ''; });
      }
    },
    {
      id: 'st24',
      ko: '가변 폰트',
      en: 'Variable font weight',
      desc: '글자 굵기가 얇게·두껍게 숨 쉬듯 물결치며 바뀌어요.',
      prompt: '「가변 폰트(Variable font weight)」 애니메이션을 만들어 줘. 가변 글꼴의 wght 축을 글자마다 100~900 사이에서 사인 곡선으로 오가게 하고, 글자 사이에 0.5라디안씩 위상차를 줘 물결처럼 보이게 해. 한 주기는 약 3.8초, 아래에 현재 wght 값과 슬라이더를 함께 보여 줘. prefers-reduced-motion이면 굵기를 600에 고정해 줘.',
      css: `
.d-st24 .box{text-align:center;width:min(300px,92%)}
.d-st24 .ko{font-size:28px;color:var(--text);letter-spacing:-.5px;line-height:1.1;font-family:system-ui,-apple-system,sans-serif}
.d-st24 .en{margin-top:6px;font-size:38px;color:var(--accent);letter-spacing:1px;line-height:1.05;font-family:system-ui,-apple-system,"Helvetica Neue",sans-serif}
.d-st24 .ko i,.d-st24 .en i{font-style:normal;display:inline-block}
.d-st24 .bar{display:flex;align-items:center;gap:10px;margin-top:16px;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}
.d-st24 .bar b{color:var(--text);font-size:13px;min-width:30px;text-align:left}
.d-st24 .tr{position:relative;flex:1;height:4px;border-radius:2px;background:var(--line)}
.d-st24 .fi{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:var(--accent)}
.d-st24 .th{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:var(--surface);box-shadow:0 0 0 2px var(--accent)}
`,
      html: `<div class="box" role="img" aria-label="글자 굵기가 물결처럼 바뀌는 가변 폰트">
  <div class="ko">${[...'숨 쉬는 글자'].map(c => c === ' ' ? ' ' : '<i>' + c + '</i>').join('')}</div>
  <div class="en">${[...'BREATHE'].map(c => '<i>' + c + '</i>').join('')}</div>
  <div class="bar"><span>wght</span><b>500</b><span class="tr"><span class="fi"></span><span class="th"></span></span><span>900</span></div>
</div>`,
      run(el, ctx) {
        const ks = [...el.querySelectorAll('.ko i')], es = [...el.querySelectorAll('.en i')];
        const val = el.querySelector('.bar b'), fi = el.querySelector('.fi'), th = el.querySelector('.th');
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const w = (t, i) => reduce ? 600 : Math.round(500 + 400 * Math.sin(t / 600 - i * .5));
        ctx.loop(t => {
          ks.forEach((s, i) => { s.style.fontWeight = w(t, i); });
          es.forEach((s, i) => { s.style.fontWeight = w(t, i + 1); });
          const m = w(t, 4), p = (m - 100) / 800 * 100;
          val.textContent = m;
          fi.style.width = p + '%';
          th.style.left = p + '%';
        });
      }
    },
    {
      id: 'st25',
      ko: '스플릿 플랩',
      en: 'Split-flap display',
      pair: 'st11',
      desc: '공항 출발 안내판처럼 칸마다 글자판이 다닥다닥 넘어가다 멈춰요.',
      prompt: '「스플릿 플랩(Split-flap display)」 안내판을 만들어 줘. 칸마다 위아래 반쪽 판을 두고, 글자가 바뀔 때 윗판이 rotateX로 70ms 만에 접히며 무작위 글자를 8~14번 넘긴 뒤 목표 글자에서 멈춰. 칸마다 40ms씩 시차를 주고 3.6초마다 다음 안내로 바꿔. 실제 문구는 aria-live로 한 번만 읽히게 해 줘.',
      css: `
.d-st25 .bd{width:min(300px,94%);padding:10px 10px 12px;border-radius:12px;background:#17120f;box-shadow:0 10px 26px rgba(0,0,0,.35)}
.d-st25 .hd{display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:#ff9d4d;letter-spacing:1px;margin-bottom:8px}
.d-st25 .hd span:last-child{color:#d7cfc9;font-variant-numeric:tabular-nums}
.d-st25 .row{display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin-top:4px}
.d-st25 .c{position:relative;height:30px;border-radius:4px;background:#2a221d;perspective:120px;overflow:hidden}
.d-st25 .c::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#0d0a08;z-index:3}
.d-st25 .h{position:absolute;left:0;right:0;height:50%;overflow:hidden;color:#fff4ea;font-size:16px;font-weight:800;text-align:center}
.d-st25 .h span{display:block;height:30px;line-height:30px}
.d-st25 .u{top:0;background:#2f2621;transform-origin:50% 100%;border-radius:4px 4px 0 0}
.d-st25 .l{bottom:0}
.d-st25 .l span{margin-top:-15px}
.d-st25 .u.fl{animation:st25-flip 70ms linear}
.d-st25 .row.hl .h{color:#ffa75e}
@keyframes st25-flip{from{transform:rotateX(90deg);filter:brightness(.6)}to{transform:rotateX(0)}}
`,
      html: `<div class="bd"><div class="hd"><span>DEPARTURES · 출발</span><span class="clk">09:12</span></div>
<div class="row"></div><div class="row"></div><div class="row hl"></div>
<p class="sr" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></p></div>`,
      run(el, ctx) {
        const rows = [...el.querySelectorAll('.row')], sr = el.querySelector('.sr');
        const boards = [
          ['제주 09:40', '부산 10:15', '탑승 수속 중'],
          ['도쿄 11:05', '방콕 12:30', '게이트 변경']
        ];
        const pool = '0123456789가나다라마바사아자차카타파하:ABCDEFG';
        const cells = rows.map(r => {
          r.innerHTML = Array.from({ length: 8 }, () => '<span class="c"><span class="h u"><span> </span></span><span class="h l"><span> </span></span></span>').join('');
          return [...r.querySelectorAll('.c')].map(c => ({ u: c.querySelector('.u'), us: c.querySelector('.u span'), ls: c.querySelector('.l span'), ch: ' ' }));
        });
        const setCh = (cell, ch) => {
          cell.ch = ch;
          cell.us.textContent = ch; cell.ls.textContent = ch;
          cell.u.classList.remove('fl'); void cell.u.offsetWidth; cell.u.classList.add('fl');
        };
        let bi = 0;
        const show = () => {
          const b = boards[bi % boards.length]; bi++;
          sr.textContent = b.join(', ');
          b.forEach((txt, r) => {
            const chars = [...txt.padEnd(8, ' ')].slice(0, 8);
            chars.forEach((target, i) => {
              const cell = cells[r][i];
              if (cell.ch === target) return;
              const n = 8 + Math.floor(Math.random() * 7);
              for (let k = 0; k <= n; k++) {
                ctx.timeout(() => setCh(cell, k === n ? target : pool[Math.floor(Math.random() * pool.length)]), (r * 8 + i) * 40 + k * 75);
              }
            });
          });
        };
        ctx.timeout(show, 150);
        ctx.interval(show, 3600);
      }
    },
    {
      id: 'st26',
      ko: '글자 줌아웃 리빌',
      en: 'Text zoom-out reveal',
      pair: 'st07',
      desc: '크게 확대된 글자가 뒤로 물러나며 단어가 드러나고, 글자 속엔 노을빛이 흘러요.',
      prompt: '「글자 줌아웃 리빌(Text zoom-out reveal)」 인트로를 만들어 줘. 굵은 제목을 scale(7)에서 시작해 1.4초 동안 cubic-bezier(.2,.8,.2,1)로 scale(1)까지 물러나게 하고, 글자는 background-clip:text로 주황·분홍 그라데이션을 채워 4초마다 한 바퀴 흐르게 해. 영문 부제는 자간이 넓어지며 뒤따라 나타나게 하고, prefers-reduced-motion이면 확대 없이 바로 보여 줘.',
      css: `
.d-st26 .sc{position:absolute;inset:0;background:#140b07;display:grid;place-items:center;overflow:hidden}
.d-st26 .in{text-align:center}
.d-st26 .w{font-size:64px;font-weight:900;line-height:1;letter-spacing:-2px;background:linear-gradient(115deg,#ff7a1a 0%,#ffb36b 22%,#ff5f6d 40%,#ff9a3c 60%,#ffd29a 75%,#ff7a1a 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:st26-zoom 1.4s cubic-bezier(.2,.8,.2,1) both,st26-flow 4s linear infinite}
.d-st26 .e{margin-top:10px;font-size:13px;font-weight:800;color:#ff8a3d;letter-spacing:2px;opacity:0;animation:st26-sub .9s .9s cubic-bezier(.2,.8,.2,1) forwards}
.d-st26 .c{margin-top:12px;font-size:11px;font-weight:700;color:#cbbdb3;opacity:0;animation:st26-sub .6s 1.5s ease-out forwards}
@keyframes st26-zoom{from{transform:scale(7)}to{transform:scale(1)}}
@keyframes st26-flow{to{background-position:300% 0}}
@keyframes st26-sub{from{opacity:0;letter-spacing:-1px}to{opacity:1;letter-spacing:6px}}
@media (prefers-reduced-motion: reduce){.d-st26 .w{animation:st26-flow 4s linear infinite}.d-st26 .e,.d-st26 .c{animation:none;opacity:1}}
`,
      html: `<div class="sc"><div class="in"><div class="w">여름</div><div class="e">SUMMER</div><div class="c">시즌 오프 · 최대 40%</div></div></div>`
    }
  ]);
})();
