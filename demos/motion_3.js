(() => {
  // 2026-12-02 추가분 — 벤치마크 캐러셀(Claude 모션 16종)에서 기존 250개와 겹치지 않는 모션 4종
  const mo3Cur = '<svg class="cur" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 8-6 1.6L10.4 19z" fill="var(--text)" stroke="var(--surface)" stroke-width="1.6" stroke-linejoin="round"/></svg>';

  // 정사각형을 x+y=c 선으로 자른 다각형 (keep: 'le' 또는 'ge')
  const mo3Clip = (S, c, keep) => {
    const pts = [[0, 0], [S, 0], [S, S], [0, S]], out = [];
    const f = p => keep === 'le' ? c - (p[0] + p[1]) : (p[0] + p[1]) - c;
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };

  UIDEX.add('motion', [
    {
      id: 'mo23',
      ko: '커서 시연',
      en: 'Cursor walkthrough',
      desc: '가짜 커서가 입력하고 버튼을 눌러 결과가 나오는 과정을 대신 보여줘요.',
      prompt: '「커서 시연(Cursor walkthrough)」 데모를 만들어 줘. 가짜 커서가 600ms cubic-bezier(.2,.8,.2,1)로 입력창까지 이동해 클릭 물결을 남기고, 글자를 한 자씩 입력한 뒤 버튼을 눌러 0.96배로 눌림을 보여 줘. 결과 목록은 80ms 시차로 나타나고 커서가 하나를 골라 체크해. 커서는 aria-hidden으로 두고 결과만 aria-live로 알려 줘.',
      css: `
.d-mo23 .app{position:relative;width:min(280px,92%);padding:12px;border-radius:14px;background:var(--surface);box-shadow:var(--shadow)}
.d-mo23 .row{display:flex;gap:6px}
.d-mo23 .f{flex:1;height:30px;border-radius:8px;border:1px solid var(--line);background:var(--surface-2);font-size:12px;color:var(--text);line-height:28px;padding:0 9px;white-space:nowrap;overflow:hidden;transition:border-color .2s}
.d-mo23 .f.on{border-color:var(--accent)}
.d-mo23 .f:empty::before{content:"여행지를 입력하세요";color:var(--muted)}
.d-mo23 .go{height:30px;padding:0 10px;border:0;border-radius:8px;background:var(--accent);color:var(--accent-text);font-size:12px;font-weight:700;transition:transform .12s}
.d-mo23 .go.pr{transform:scale(.96)}
.d-mo23 ul{list-style:none;margin:10px 0 0;padding:0;min-height:96px}
.d-mo23 li{display:flex;align-items:center;gap:8px;height:28px;padding:0 8px;margin-top:4px;border-radius:8px;background:var(--surface-2);font-size:12px;color:var(--text);opacity:0;transform:translateY(6px);transition:opacity .3s,transform .3s cubic-bezier(.2,.8,.2,1),background .2s}
.d-mo23 li.in{opacity:1;transform:none}
.d-mo23 li.sel{background:var(--accent-soft)}
.d-mo23 li i{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--line);flex:none;display:grid;place-items:center}
.d-mo23 li.sel i{border-color:var(--accent);background:var(--accent)}
.d-mo23 li.sel i::after{content:"";width:6px;height:3px;border:solid var(--accent-text);border-width:0 0 1.5px 1.5px;transform:rotate(-45deg) translate(1px,-1px)}
.d-mo23 .cur{position:absolute;left:0;top:0;z-index:5;pointer-events:none;transition:transform .6s cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}
.d-mo23 .rp{position:absolute;z-index:4;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:var(--accent);opacity:0;pointer-events:none}
.d-mo23 .rp.go2{animation:mo23-rp .5s ease-out}
@keyframes mo23-rp{from{opacity:.35;transform:scale(.2)}to{opacity:0;transform:scale(1.4)}}
`,
      html: `<div class="app"><div class="row"><div class="f"></div><button class="go" type="button" tabindex="-1">일정 만들기</button></div>
<ul aria-live="polite"><li><i></i>1일차 · 협재 해변 산책</li><li><i></i>2일차 · 오름 + 바다 카페</li><li><i></i>3일차 · 동문시장 쇼핑</li></ul>
${mo3Cur}<span class="rp"></span></div>`,
      run(el, ctx) {
        const app = el.querySelector('.app'), cur = el.querySelector('.cur'), rp = el.querySelector('.rp');
        const f = el.querySelector('.f'), go = el.querySelector('.go'), lis = [...el.querySelectorAll('li')];
        const at = (node, dx, dy) => {
          const a = app.getBoundingClientRect(), r = node.getBoundingClientRect();
          return [r.left - a.left + (dx == null ? r.width / 2 : dx), r.top - a.top + (dy == null ? r.height / 2 : dy)];
        };
        const move = p => { cur.style.transform = 'translate(' + (p[0] - 3) + 'px,' + (p[1] - 2) + 'px)'; };
        const click = p => { rp.style.left = p[0] + 'px'; rp.style.top = p[1] + 'px'; rp.classList.remove('go2'); void rp.offsetWidth; rp.classList.add('go2'); };
        ctx.timeout(() => { cur.style.transition = 'none'; move([app.clientWidth - 20, 150]); void cur.offsetWidth; cur.style.transition = ''; }, 20);
        let t = 300, p1;
        ctx.timeout(() => { p1 = at(f, 40); move(p1); }, t);
        ctx.timeout(() => { click(p1); f.classList.add('on'); }, t += 700);
        const txt = '제주 3박 4일';
        [...txt].forEach((c, i) => ctx.timeout(() => { f.textContent = txt.slice(0, i + 1); }, t + 120 + i * 90));
        t += 120 + txt.length * 90 + 200;
        let p2;
        ctx.timeout(() => { p2 = at(go); move(p2); }, t);
        ctx.timeout(() => { click(p2); go.classList.add('pr'); f.classList.remove('on'); }, t += 700);
        ctx.timeout(() => go.classList.remove('pr'), t + 140);
        lis.forEach((li, i) => ctx.timeout(() => li.classList.add('in'), t + 300 + i * 80));
        let p3;
        ctx.timeout(() => { p3 = at(lis[1], 18); move(p3); }, t += 900);
        ctx.timeout(() => { click(p3); lis[1].classList.add('sel'); }, t + 700);
      }
    },
    {
      id: 'mo24',
      ko: '레이어 분해',
      en: 'Exploded layers',
      desc: '카드가 비스듬히 누우며 배경·글자·버튼 층으로 갈라졌다 다시 합쳐져요.',
      prompt: '「레이어 분해(Exploded layers)」 모션을 만들어 줘. 평평한 카드가 perspective 800px에서 rotateX(55deg) rotateZ(-35deg)로 눕고, 배경·글자·버튼 층이 translateZ로 0·34·68px씩 벌어지며 층 이름표가 나타나게 해. 1.2초 펼침 → 1.4초 유지 → 1.2초 합침을 반복하고, prefers-reduced-motion이면 펼친 상태로 멈춰 줘.',
      css: `
.d-mo24 .sc{perspective:800px;width:220px;height:180px;display:grid;place-items:center}
.d-mo24 .st{position:relative;width:150px;height:100px;transform-style:preserve-3d;animation:mo24-tilt 5.2s cubic-bezier(.2,.8,.2,1) infinite}
.d-mo24 .ly{position:absolute;inset:0;border-radius:12px;transform-style:preserve-3d}
.d-mo24 .l1{background:linear-gradient(160deg,var(--accent-soft),var(--accent));box-shadow:var(--shadow)}
.d-mo24 .l1::before{content:"";position:absolute;left:18px;bottom:16px;width:44px;height:44px;border-radius:50%;background:var(--surface);opacity:.35}
.d-mo24 .l2{animation:mo24-z2 5.2s cubic-bezier(.2,.8,.2,1) infinite}
.d-mo24 .l2 b{position:absolute;left:12px;top:12px;font-size:15px;font-weight:800;color:var(--accent-text);text-shadow:0 1px 4px rgba(0,0,0,.25)}
.d-mo24 .l2 em{position:absolute;left:12px;top:34px;font-style:normal;font-size:11px;color:var(--accent-text);opacity:.9}
.d-mo24 .l3{animation:mo24-z3 5.2s cubic-bezier(.2,.8,.2,1) infinite}
.d-mo24 .l3 span{position:absolute;right:10px;bottom:10px;padding:5px 10px;border-radius:999px;background:var(--surface);color:var(--accent);font-size:11px;font-weight:800;box-shadow:var(--shadow)}
.d-mo24 .tg{position:absolute;left:-50px;font-size:10px;font-weight:700;color:var(--muted);white-space:nowrap;opacity:0;animation:mo24-tag 5.2s ease infinite}
.d-mo24 .l1 .tg{top:60px}.d-mo24 .l2 .tg{top:30px}.d-mo24 .l3 .tg{top:0}
@keyframes mo24-tilt{0%,8%{transform:rotateX(0) rotateZ(0)}30%,62%{transform:rotateX(55deg) rotateZ(-35deg)}84%,100%{transform:rotateX(0) rotateZ(0)}}
@keyframes mo24-z2{0%,8%{transform:translateZ(0)}30%,62%{transform:translateZ(34px)}84%,100%{transform:translateZ(0)}}
@keyframes mo24-z3{0%,8%{transform:translateZ(0)}30%,62%{transform:translateZ(68px)}84%,100%{transform:translateZ(0)}}
@keyframes mo24-tag{0%,22%{opacity:0}32%,58%{opacity:1}68%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.d-mo24 .st{animation:none;transform:rotateX(55deg) rotateZ(-35deg)}.d-mo24 .l2{animation:none;transform:translateZ(34px)}.d-mo24 .l3{animation:none;transform:translateZ(68px)}.d-mo24 .tg{animation:none;opacity:1}}
`,
      html: `<div class="sc" role="img" aria-label="카드가 배경, 글자, 버튼 세 층으로 갈라지는 모션">
  <div class="st">
    <div class="ly l1"><span class="tg">배경</span></div>
    <div class="ly l2"><b>제주 3박 4일</b><em>항공 + 숙소 묶음</em><span class="tg">글자</span></div>
    <div class="ly l3"><span>예약하기</span><span class="tg" style="padding:0;background:none;box-shadow:none;color:var(--muted);right:auto;bottom:auto;font-weight:700;font-size:10px">버튼</span></div>
  </div>
</div>`
    },
    {
      id: 'mo25',
      ko: '아이소메트릭 쌓기',
      en: 'Isometric build-up',
      desc: '입체 블록이 위에서 하나씩 떨어져 층층이 쌓이며 모양을 완성해요.',
      prompt: '「아이소메트릭 쌓기(Isometric build-up)」 모션을 만들어 줘. 윗면·왼면·오른면 세 면으로 그린 정육면체를 아래층부터 하나씩 위에서 떨어뜨려, 블록마다 420ms cubic-bezier(.3,1.4,.5,1)로 살짝 튕기며 내려앉게 하고 70ms 시차를 줘. 뒤쪽 블록부터 그려 가림 순서를 맞추고, prefers-reduced-motion이면 완성된 모양을 바로 보여 줘.',
      css: `
.d-mo25 .wrap{text-align:center}
.d-mo25 svg{height:160px;width:auto;overflow:visible}
.d-mo25 .cb{opacity:0;transform:translateY(-70px);animation:mo25-drop .42s cubic-bezier(.3,1.4,.5,1) forwards}
.d-mo25 .tp{fill:var(--surface)}
.d-mo25 .lf{fill:var(--accent-soft)}
.d-mo25 .rt{fill:var(--accent)}
.d-mo25 polygon{stroke:var(--line);stroke-width:.6;stroke-linejoin:round}
.d-mo25 .cap{font-size:11px;font-weight:700;color:var(--muted);opacity:0;animation:mo25-cap .4s ease-out forwards}
@keyframes mo25-drop{from{opacity:0;transform:translateY(-70px)}35%{opacity:1}to{opacity:1;transform:translateY(0)}}
@keyframes mo25-cap{to{opacity:1}}
@media (prefers-reduced-motion: reduce){.d-mo25 .cb,.d-mo25 .cap{animation:none;opacity:1;transform:none}}
`,
      html: `<div class="wrap"><svg viewBox="-50 -42 100 116" role="img" aria-label="블록이 쌓여 계단 모양이 완성되는 장면"></svg><div class="cap">블록 14개 · 3층 완성</div></div>`,
      run(el) {
        const svg = el.querySelector('svg'), cap = el.querySelector('.cap');
        const W = 15.6, H = 9, S = 18;
        const build = [];
        for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) build.push([x, y, 0]);
        for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) build.push([x, y, 1]);
        build.push([0, 0, 2]);
        const order = build.map((c, i) => ({ c, i })).sort((a, b) => (a.c[0] + a.c[1]) - (b.c[0] + b.c[1]) || a.c[2] - b.c[2]);
        const P = a => a.map(p => p.join(',')).join(' ');
        svg.innerHTML = order.map(({ c, i }) => {
          const X = (c[0] - c[1]) * W, Y = (c[0] + c[1]) * H - c[2] * S;
          const tp = [[X, Y], [X + W, Y + H], [X, Y + 2 * H], [X - W, Y + H]];
          const lf = [[X - W, Y + H], [X, Y + 2 * H], [X, Y + 2 * H + S], [X - W, Y + H + S]];
          const rt = [[X, Y + 2 * H], [X + W, Y + H], [X + W, Y + H + S], [X, Y + 2 * H + S]];
          return '<g class="cb" style="animation-delay:' + (150 + i * 70) + 'ms"><polygon class="lf" points="' + P(lf) + '"/><polygon class="rt" points="' + P(rt) + '"/><polygon class="tp" points="' + P(tp) + '"/></g>';
        }).join('');
        cap.style.animationDelay = (150 + build.length * 70 + 300) + 'ms';
      }
    },
    {
      id: 'mo26',
      ko: '스티커 필오프',
      en: 'Peel-off sticker',
      desc: '스티커 모서리가 접히며 떼어져 아래 숨은 내용이 드러나요.',
      prompt: '「스티커 필오프(Peel-off sticker)」 효과를 만들어 줘. 스티커의 오른쪽 아래 모서리가 대각선 접힘선을 따라 1.2초 ease-in-out으로 말려 올라가고, 접힌 뒷면은 옅은 회색 그라데이션으로 그려 줘. 다 떼어지면 아래에 숨은 쿠폰 내용이 나타나고, 클릭이나 Enter로 다시 붙였다 뗄 수 있게 해. prefers-reduced-motion이면 페이드로 대신해 줘.',
      css: `
.d-mo26 .box{position:relative;width:150px;height:150px;cursor:pointer;border-radius:18px;outline:none}
.d-mo26 .box:focus-visible{box-shadow:0 0 0 2px var(--accent)}
.d-mo26 .under{position:absolute;inset:0;border-radius:18px;background:var(--surface);box-shadow:var(--shadow);display:grid;place-items:center;text-align:center}
.d-mo26 .under b{display:block;font-size:22px;font-weight:900;color:var(--accent)}
.d-mo26 .under span{display:block;margin-top:4px;font-size:11px;color:var(--muted)}
.d-mo26 .stk{position:absolute;inset:0;border-radius:18px;background:linear-gradient(150deg,#ff9346,#f2661c);display:grid;place-items:center;text-align:center;color:#fff}
.d-mo26 .stk b{display:block;font-size:17px;font-weight:900}
.d-mo26 .stk span{display:block;margin-top:4px;font-size:11px;opacity:.9}
.d-mo26 .flap{position:absolute;inset:0;filter:drop-shadow(-3px -3px 6px rgba(0,0,0,.28));pointer-events:none}
.d-mo26 .flap::before{content:'';position:absolute;left:-150px;top:-150px;width:450px;height:450px;background:linear-gradient(315deg,#c9c3be,#f6f2ef 55%,#ffffff)}
`,
      html: `<div class="box" role="button" tabindex="0" aria-label="스티커를 떼어 쿠폰 보기">
  <div class="under"><div><b>3,000원</b><span>오늘 자정까지 쿠폰</span></div></div>
  <div class="stk"><div><b>떼어 보세요</b><span>숨은 혜택이 있어요</span></div></div>
  <div class="flap"></div>
</div>`,
      run(el, ctx) {
        const box = el.querySelector('.box'), stk = el.querySelector('.stk'), flap = el.querySelector('.flap');
        const S = 150, O = 0;
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const poly = pts => 'polygon(' + pts.map(p => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ')';
        const setD = d => {
          if (d <= 0) { stk.style.clipPath = ''; flap.style.clipPath = 'polygon(0 0,0 0,0 0)'; return; }
          const c = 2 * S - d;
          const keep = mo3Clip(S, c, 'le'), rem = mo3Clip(S, c, 'ge');
          stk.style.clipPath = keep.length > 2 ? poly(keep) : 'polygon(0 0,0 0,0 0)';
          flap.style.clipPath = rem.length > 2 ? poly(rem.map(p => [c - p[1] + O, c - p[0] + O])) : 'polygon(0 0,0 0,0 0)';
          flap.style.opacity = d > 1.7 * S ? Math.max(0, (2 * S - d) / (.3 * S)) : 1;
        };
        const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
        let state = 'on', token = 0;
        const peel = () => {
          const my = ++token;
          state = 'off';
          box.setAttribute('aria-label', '쿠폰 3,000원 공개됨, 누르면 스티커 다시 붙이기');
          if (reduce) { stk.style.transition = 'opacity .4s'; stk.style.opacity = 0; return; }
          ctx.loop(t => {
            if (my !== token) return false;
            const p = Math.min(1, t / 1200);
            setD(ease(p) * 2 * S);
            return p < 1;
          });
        };
        const restick = () => { token++; state = 'on'; stk.style.opacity = 1; setD(0); box.setAttribute('aria-label', '스티커를 떼어 쿠폰 보기'); };
        setD(0);
        ctx.timeout(() => { if (!reduce) setD(18); }, 350);
        ctx.timeout(() => { if (!reduce) setD(8); }, 600);
        ctx.timeout(peel, 900);
        const toggle = () => { if (state === 'on') peel(); else restick(); };
        ctx.on(box, 'click', toggle);
        ctx.on(box, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      }
    }
  ]);
})();
