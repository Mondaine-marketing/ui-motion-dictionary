(() => {
  // 2026-12-02 추가분 — 벤치마크 캐러셀(Claude 모션 16종)에서 기존 250개와 겹치지 않는 피드백 3종
  UIDEX.add('feedback', [
    {
      id: 'fb26',
      ko: 'AI 답변 스트리밍',
      en: 'Streaming response',
      pair: 'fb16',
      desc: 'AI 답변이 몇 글자씩 흘러나오고, 끝나면 정리된 카드와 후속 버튼이 붙어요.',
      prompt: '「AI 답변 스트리밍(Streaming response)」 채팅을 만들어 줘. 질문 말풍선이 올라온 뒤 입력 중 점 세 개를 600ms 보여 주고, 답변은 2~4글자씩 30~70ms 간격으로 흘러나오며 끝에 깜빡이는 커서를 붙여. 답이 끝나면 요약 카드 항목이 80ms 시차로 쌓이고 저장·복사·다시 생성 버튼이 나타나게 해. 답변 영역은 aria-live="polite"로 두고 완료 후 한 번만 읽히게 해 줘.',
      css: `
.d-fb26 .ch{width:min(290px,94%);height:186px;padding:10px;border-radius:14px;background:var(--surface);box-shadow:var(--shadow);display:flex;flex-direction:column;gap:7px;overflow:hidden;font-size:12px}
.d-fb26 .q{align-self:flex-end;max-width:80%;padding:6px 10px;border-radius:12px 12px 3px 12px;background:var(--accent);color:var(--accent-text);font-weight:600;opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s cubic-bezier(.2,.8,.2,1)}
.d-fb26 .q.in{opacity:1;transform:none}
.d-fb26 .a{display:flex;gap:6px;align-items:flex-start;color:var(--text);line-height:1.45}
.d-fb26 .av{width:18px;height:18px;flex:none;border-radius:50%;background:var(--accent-soft);color:var(--accent);font-size:10px;font-weight:800;display:grid;place-items:center;opacity:0;transition:opacity .2s}
.d-fb26 .av.in{opacity:1}
.d-fb26 .dots{display:none;gap:3px;padding-top:6px}
.d-fb26 .dots.on{display:flex}
.d-fb26 .dots i{width:5px;height:5px;border-radius:50%;background:var(--muted);animation:fb26-dot 1s ease-in-out infinite}
.d-fb26 .dots i:nth-child(2){animation-delay:.15s}.d-fb26 .dots i:nth-child(3){animation-delay:.3s}
.d-fb26 .tx:empty{display:none}
.d-fb26 .tx.typing::after{content:"";display:inline-block;width:6px;height:12px;margin-left:2px;vertical-align:-2px;background:var(--accent);animation:fb26-caret .8s steps(1) infinite}
.d-fb26 .cd{margin-left:24px;padding:6px 8px;border-radius:10px;border:1px solid var(--line);background:var(--surface-2);display:none}
.d-fb26 .cd.on{display:block}
.d-fb26 .cd p{margin:0;display:flex;align-items:center;gap:6px;height:19px;color:var(--text);opacity:0;transform:translateX(-6px);transition:opacity .25s,transform .25s cubic-bezier(.2,.8,.2,1)}
.d-fb26 .cd p.in{opacity:1;transform:none}
.d-fb26 .cd p b{width:14px;height:14px;border-radius:50%;background:var(--accent);color:var(--accent-text);font-size:9px;display:grid;place-items:center;flex:none}
.d-fb26 .ac{margin-left:24px;display:flex;gap:5px;opacity:0;transition:opacity .3s}
.d-fb26 .ac.in{opacity:1}
.d-fb26 .ac span{padding:3px 8px;border-radius:999px;border:1px solid var(--line);color:var(--text);font-size:11px;cursor:pointer}
.d-fb26 .ac span:first-child{background:var(--text);color:var(--surface);border-color:var(--text)}
@keyframes fb26-dot{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-2px)}}
@keyframes fb26-caret{50%{opacity:0}}
`,
      html: `<div class="ch">
  <div class="q">제주 3박 4일 일정 짜 줘</div>
  <div class="a"><span class="av">AI</span><span class="dots"><i></i><i></i><i></i></span><span class="tx" aria-live="polite"></span></div>
  <div class="cd"><p><b>1</b>협재 해변 · 노을 산책</p><p><b>2</b>오름 트레킹 · 바다 카페</p><p><b>3</b>동문시장 · 기념품</p></div>
  <div class="ac"><span>저장</span><span>복사</span><span>다시 생성</span></div>
</div>`,
      run(el, ctx) {
        const q = el.querySelector('.q'), av = el.querySelector('.av'), dots = el.querySelector('.dots'), tx = el.querySelector('.tx');
        const cd = el.querySelector('.cd'), ps = [...cd.querySelectorAll('p')], ac = el.querySelector('.ac');
        const ans = '좋아요! 여유로운 동선으로 짜 봤어요.';
        ctx.timeout(() => q.classList.add('in'), 200);
        ctx.timeout(() => { av.classList.add('in'); dots.classList.add('on'); }, 700);
        ctx.timeout(() => {
          dots.classList.remove('on'); tx.classList.add('typing');
          let i = 0, t = 0;
          while (i < ans.length) {
            i = Math.min(ans.length, i + 2 + Math.floor(Math.random() * 3));
            const s = ans.slice(0, i);
            t += 30 + Math.random() * 40;
            ctx.timeout(() => { tx.textContent = s; }, t);
          }
          ctx.timeout(() => {
            tx.classList.remove('typing'); cd.classList.add('on');
            ps.forEach((p, k) => ctx.timeout(() => p.classList.add('in'), 60 + k * 80));
            ctx.timeout(() => ac.classList.add('in'), 60 + ps.length * 80 + 150);
          }, t + 250);
        }, 1300);
      }
    },
    {
      id: 'fb27',
      ko: '다이내믹 아일랜드',
      en: 'Dynamic Island',
      pair: 'fb08',
      desc: '화면 위 알약 모양이 늘어나 진행 상황을 보여주고 다시 작아져요.',
      prompt: '「다이내믹 아일랜드(Dynamic Island)」 라이브 활동을 만들어 줘. 화면 위 검은 알약(76×20px)이 500ms cubic-bezier(.34,1.3,.5,1) 스프링으로 넓게 늘어나 아이콘·제목·진행 바·퍼센트를 보여 주고, 100%가 되면 완료 표시로 바뀐 뒤 1.2초 후 다시 알약으로 줄어들게 해. 진행 바는 role="progressbar"와 aria-valuenow로 읽히게 해 줘.',
      css: `
.d-fb27 .ph{position:relative;width:176px;height:186px;border-radius:30px;background:linear-gradient(170deg,var(--accent-soft),var(--accent));box-shadow:var(--shadow),inset 0 0 0 5px #1b1b1d}
.d-fb27 .is{position:absolute;left:50%;top:10px;width:76px;height:20px;transform:translateX(-50%);border-radius:14px;background:#000;overflow:hidden;color:#fff;transition:width .5s cubic-bezier(.34,1.3,.5,1),height .5s cubic-bezier(.34,1.3,.5,1),border-radius .5s}
.d-fb27 .is.big{width:160px;height:46px;border-radius:22px}
.d-fb27 .in{position:absolute;inset:0;padding:8px 11px;opacity:0;transition:opacity .2s}
.d-fb27 .is.big .in.show{opacity:1;transition-delay:.2s}
.d-fb27 .r1{display:flex;align-items:center;gap:6px;font-size:10px;font-weight:700}
.d-fb27 .r1 i{width:14px;height:14px;border-radius:50%;background:#ff8a3d;flex:none}
.d-fb27 .r1 b{margin-left:auto;font-size:12px;font-variant-numeric:tabular-nums}
.d-fb27 .pb{margin-top:7px;height:3px;border-radius:2px;background:#333}
.d-fb27 .pb span{display:block;height:100%;width:0;border-radius:2px;background:#ff8a3d}
.d-fb27 .dn{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:800;padding-top:6px}
.d-fb27 .dn i{width:18px;height:18px;border-radius:50%;background:#30d158;display:grid;place-items:center;flex:none}
.d-fb27 .dn i::after{content:"";width:7px;height:4px;border:solid #fff;border-width:0 0 2px 2px;transform:rotate(-45deg) translate(1px,-1px)}
.d-fb27 .dn em{font-style:normal;font-size:10px;font-weight:600;opacity:.7;margin-left:auto}
.d-fb27 .tm{position:absolute;left:0;right:0;top:66px;text-align:center;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.2)}
.d-fb27 .tm small{display:block;font-size:10px;font-weight:600;opacity:.9}
.d-fb27 .tm b{display:block;font-size:40px;font-weight:800;letter-spacing:-1px;line-height:1.1}
`,
      html: `<div class="ph">
  <div class="is"><div class="in p1"><div class="r1"><i></i><span>배달 중 · 도착까지</span><b>0%</b></div><div class="pb" role="progressbar" aria-label="배달 진행" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div></div>
  <div class="in p2"><div class="dn"><i></i>배달 완료<em>방금</em></div></div></div>
  <div class="tm"><small>12월 2일 수요일</small><b>10:24</b></div>
</div>`,
      run(el, ctx) {
        const is = el.querySelector('.is'), p1 = el.querySelector('.p1'), p2 = el.querySelector('.p2');
        const pct = el.querySelector('.r1 b'), bar = el.querySelector('.pb'), fill = bar.querySelector('span');
        const cycle = () => {
          p1.classList.add('show'); p2.classList.remove('show');
          pct.textContent = '0%'; fill.style.width = '0%'; bar.setAttribute('aria-valuenow', 0);
          ctx.timeout(() => is.classList.add('big'), 300);
          ctx.timeout(() => ctx.loop(t => {
            const v = Math.min(100, Math.round(t / 1600 * 100));
            pct.textContent = v + '%'; fill.style.width = v + '%'; bar.setAttribute('aria-valuenow', v);
            return v < 100;
          }), 800);
          ctx.timeout(() => { p1.classList.remove('show'); p2.classList.add('show'); }, 2600);
          ctx.timeout(() => { p2.classList.remove('show'); is.classList.remove('big'); }, 3800);
        };
        cycle();
        ctx.interval(cycle, 5000);
      }
    },
    {
      id: 'fb28',
      ko: '터미널 실행 로그',
      en: 'Terminal output',
      pair: 'pr04',
      desc: '명령어가 입력되고 작업 줄마다 회전 표시가 체크로 바뀌며 걸린 시간이 붙어요.',
      prompt: '「터미널 실행 로그(Terminal output)」를 만들어 줘. 어두운 창에 명령어가 한 글자씩 입력된 뒤, 작업 줄이 하나씩 나타나 회전 표시가 400~700ms 돌다 초록 체크로 바뀌고 오른쪽에 걸린 시간을 붙여. 마지막 줄은 합계 시간으로 강조하고, 로그 영역은 role="log"와 aria-live="polite"로 두어 완료 줄만 읽히게 해 줘.',
      css: `
.d-fb28 .tm{width:min(300px,94%);border-radius:12px;background:#14161a;box-shadow:0 12px 28px rgba(0,0,0,.35);overflow:hidden;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#d6dbe1}
.d-fb28 .bar{display:flex;gap:5px;align-items:center;padding:7px 9px;background:#1d2026}
.d-fb28 .bar i{width:8px;height:8px;border-radius:50%;background:#ff5f57}.d-fb28 .bar i:nth-child(2){background:#febc2e}.d-fb28 .bar i:nth-child(3){background:#28c840}
.d-fb28 .bar span{margin-left:8px;color:#7d8590;font-size:10px}
.d-fb28 .bd{padding:8px 10px 10px;height:132px}
.d-fb28 .cmd{color:#fff;min-height:16px}
.d-fb28 .cmd::before{content:"$ ";color:#ff9d4d}
.d-fb28 .cmd.typing::after{content:"";display:inline-block;width:6px;height:11px;margin-left:1px;vertical-align:-1px;background:#d6dbe1;animation:fb28-c .8s steps(1) infinite}
.d-fb28 .ln{display:flex;align-items:center;gap:7px;height:19px;opacity:0;transform:translateY(4px);transition:opacity .2s,transform .2s}
.d-fb28 .ln.in{opacity:1;transform:none}
.d-fb28 .ic{width:11px;height:11px;flex:none;border-radius:50%;border:1.5px solid #3a4049;border-top-color:#ff9d4d;animation:fb28-spin .6s linear infinite}
.d-fb28 .ln.ok .ic{animation:none;border:0;background:#28c840;display:grid;place-items:center}
.d-fb28 .ln.ok .ic::after{content:"";width:5px;height:3px;border:solid #14161a;border-width:0 0 1.5px 1.5px;transform:rotate(-45deg) translate(.5px,-.5px)}
.d-fb28 .ln em{font-style:normal;margin-left:auto;color:#7d8590;font-variant-numeric:tabular-nums}
.d-fb28 .sum{margin-top:4px;color:#28c840;font-weight:700;opacity:0;transition:opacity .3s}
.d-fb28 .sum.in{opacity:1}
@keyframes fb28-spin{to{transform:rotate(360deg)}}
@keyframes fb28-c{50%{opacity:0}}
`,
      html: `<div class="tm"><div class="bar"><i></i><i></i><i></i><span>~/shop-site</span></div>
<div class="bd" role="log" aria-live="polite"><div class="cmd"></div><div class="lines"></div><div class="sum"></div></div></div>`,
      run(el, ctx) {
        const cmd = el.querySelector('.cmd'), lines = el.querySelector('.lines'), sum = el.querySelector('.sum');
        const c = 'deploy --prod';
        const jobs = [['의존성 설치', 0.8], ['이미지 최적화 24개', 1.3], ['페이지 빌드 12개', 1.1], ['배포 업로드', 0.6]];
        cmd.classList.add('typing');
        [...c].forEach((ch, i) => ctx.timeout(() => { cmd.textContent = c.slice(0, i + 1); }, 200 + i * 55));
        let t = 200 + c.length * 55 + 250;
        ctx.timeout(() => cmd.classList.remove('typing'), t);
        jobs.forEach(([name, sec]) => {
          const dur = 400 + Math.round(sec * 230);
          ctx.timeout(() => {
            const ln = document.createElement('div');
            ln.className = 'ln';
            ln.innerHTML = '<span class="ic"></span><span>' + name + '</span><em></em>';
            lines.appendChild(ln);
            void ln.offsetWidth; ln.classList.add('in');
            ctx.timeout(() => { ln.classList.add('ok'); ln.querySelector('em').textContent = sec.toFixed(1) + 's'; }, dur);
          }, t);
          t += dur + 120;
        });
        ctx.timeout(() => {
          const total = jobs.reduce((s, j) => s + j[1], 0);
          sum.textContent = '✓ 완료 · 총 ' + total.toFixed(1) + '초';
          sum.classList.add('in');
        }, t + 100);
      }
    }
  ]);
})();
