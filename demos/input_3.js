(() => {
  // 2026-12-02 추가분 — 벤치마크 캐러셀(Claude 모션 16종)에서 기존 250개와 겹치지 않는 입력 1종
  UIDEX.add('input', [
    {
      id: 'in30',
      ko: '음성 입력',
      en: 'Voice input',
      pair: 'md07',
      desc: '마이크를 누르면 파동이 퍼지고, 말한 내용이 실시간 글자로 받아 적혀요.',
      prompt: '「음성 입력(Voice input)」 버튼을 만들어 줘. 마이크를 누르면 듣는 중 상태로 바뀌어 원형 파동이 1.6초 주기로 퍼지고, 아래 막대 12개가 소리 크기에 맞춰 높낮이를 바꿔. 받아 적는 글자는 회색으로 먼저 보이다 확정되면 진한 색으로 바뀌고, 다시 누르면 멈춰. 버튼엔 aria-pressed와 "듣는 중" 상태 안내를 넣어 줘.',
      css: `
.d-in30 .box{text-align:center;width:min(290px,92%)}
.d-in30 .mic{position:relative;width:54px;height:54px;margin:0 auto;border:0;border-radius:50%;background:var(--surface);color:var(--accent);box-shadow:var(--shadow);cursor:pointer;display:grid;place-items:center;transition:background .25s,color .25s,transform .15s}
.d-in30 .mic:active{transform:scale(.94)}
.d-in30 .mic:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.d-in30 .mic.on{background:var(--accent);color:var(--accent-text)}
.d-in30 .mic::before,.d-in30 .mic::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--accent);opacity:0}
.d-in30 .mic.on::before{animation:in30-ring 1.6s ease-out infinite}
.d-in30 .mic.on::after{animation:in30-ring 1.6s .8s ease-out infinite}
.d-in30 .wv{display:flex;justify-content:center;align-items:center;gap:3px;height:28px;margin-top:12px}
.d-in30 .wv i{width:4px;height:4px;border-radius:2px;background:var(--accent);opacity:.35;transition:height .09s linear,opacity .2s}
.d-in30 .wv.on i{opacity:1}
.d-in30 .st{margin-top:4px;font-size:11px;color:var(--muted);height:15px}
.d-in30 .tx{margin-top:4px;min-height:20px;font-size:14px;font-weight:600;color:var(--text)}
.d-in30 .tx span{color:var(--muted);font-weight:500}
@keyframes in30-ring{from{opacity:.6;transform:scale(1)}to{opacity:0;transform:scale(1.9)}}
`,
      html: `<div class="box">
  <button class="mic" type="button" aria-pressed="false" aria-label="음성 입력 시작"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
  <div class="wv">${'<i></i>'.repeat(12)}</div>
  <div class="st" aria-live="polite">마이크를 눌러 말해 보세요</div>
  <div class="tx" aria-live="polite"></div>
</div>`,
      run(el, ctx) {
        const mic = el.querySelector('.mic'), wv = el.querySelector('.wv'), bars = [...wv.querySelectorAll('i')];
        const st = el.querySelector('.st'), tx = el.querySelector('.tx');
        const words = ['내일', '아침', '7시에', '알람', '맞춰', '줘'];
        let on = false, token = 0;
        const stop = () => {
          on = false; token++;
          mic.classList.remove('on'); wv.classList.remove('on');
          mic.setAttribute('aria-pressed', 'false'); mic.setAttribute('aria-label', '음성 입력 시작');
          bars.forEach(b => { b.style.height = '4px'; });
          if (tx.textContent) { tx.textContent = tx.textContent; st.textContent = '받아 적기 완료'; } else st.textContent = '마이크를 눌러 말해 보세요';
        };
        const start = () => {
          on = true; const my = ++token;
          mic.classList.add('on'); wv.classList.add('on');
          mic.setAttribute('aria-pressed', 'true'); mic.setAttribute('aria-label', '듣는 중, 누르면 멈춤');
          st.textContent = '듣는 중…'; tx.textContent = '';
          ctx.loop(t => {
            if (my !== token) return false;
            bars.forEach((b, i) => {
              const v = Math.abs(Math.sin(t / 140 + i * .9) * Math.sin(t / 370 + i * .4));
              b.style.height = (4 + v * 24) + 'px';
            });
          });
          words.forEach((w, i) => ctx.timeout(() => {
            if (my !== token) return;
            const done = words.slice(0, i).join(' ');
            tx.innerHTML = (done ? done + ' ' : '') + '<span>' + w + '</span>';
          }, 500 + i * 420));
          ctx.timeout(() => { if (my === token) { tx.textContent = words.join(' '); stop(); } }, 500 + words.length * 420 + 500);
        };
        ctx.timeout(start, 400);
        ctx.on(mic, 'click', () => { if (on) stop(); else start(); });
      }
    }
  ]);
})();
