/* ================================================================
   Watchroom 랜딩 페이지 스크립트
   - 마스코트(상영관 지배인) SVG 생성과 눈동자 따라보기
   - 로딩 커튼, 내비게이션, 스크롤 등장
   - 리허설 상영관(시뮬레이션): 실제 서버에 연결하지 않는다
   - 문의 폼: mailto로 메일 앱을 연다(어디에도 저장하지 않음)
   사용자 입력은 모두 textContent로만 넣는다.
   ================================================================ */
(() => {
  "use strict";

  const STORE_URL = "https://chromewebstore.google.com/detail/ngbljlljbbagfmolmogjfjiipiipahpc";
  const CONTACT_EMAIL = "priviad.young@gmail.com";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------
     1. 마스코트
     아이콘(W 모양 외눈 캐릭터)을 SVG로 다시 그린다.
     data-mascot="cap bowtie flashlight badge ticket mail shield question mini"
     ------------------------------------------------------------ */
  let mascotSeq = 0;
  const W_PATH = "M70 72 L112 222 L150 140 L188 222 L230 72";
  const NAVY = "#0d1f45";

  function mascotSVG(opts) {
    const id = ++mascotSeq;
    const has = (k) => opts.includes(k);
    const mini = has("mini");
    const g = (n) => `${n}${id}`;

    const defs = `
      <defs>
        <linearGradient id="${g("body")}" x1="0" y1="28" x2="0" y2="268" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#8ce9ff"/>
          <stop offset=".45" stop-color="#6cd0ff"/>
          <stop offset="1" stop-color="#4b8eff"/>
        </linearGradient>
        <radialGradient id="${g("shade")}" cx=".28" cy=".2" r=".95">
          <stop offset="0" stop-color="#fff" stop-opacity=".55"/>
          <stop offset=".32" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".62" stop-color="#173c9c" stop-opacity="0"/>
          <stop offset="1" stop-color="#173c9c" stop-opacity=".5"/>
        </radialGradient>
        <radialGradient id="${g("eye")}" cx=".4" cy=".35" r=".7">
          <stop offset="0" stop-color="#fff"/>
          <stop offset=".75" stop-color="#e2efff"/>
          <stop offset="1" stop-color="#b7d4ff"/>
        </radialGradient>
        <radialGradient id="${g("iris")}" cx=".38" cy=".32" r=".7">
          <stop offset="0" stop-color="#3b414e"/>
          <stop offset=".7" stop-color="#0a0c11"/>
        </radialGradient>
        <linearGradient id="${g("beam")}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#e8f7ff" stop-opacity=".85"/>
          <stop offset="1" stop-color="#e8f7ff" stop-opacity="0"/>
        </linearGradient>
      </defs>`;

    const body = `
      <path d="${W_PATH}" fill="none" stroke="url(#${g("body")})" stroke-width="84" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${W_PATH}" fill="none" stroke="url(#${g("shade")})" stroke-width="84" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="62" cy="58" rx="11" ry="20" transform="rotate(-18 62 58)" fill="#fff" opacity=".55"/>
      <ellipse cx="226" cy="54" rx="7" ry="13" transform="rotate(-18 226 54)" fill="#fff" opacity=".4"/>`;

    const eye = `
      <circle cx="150" cy="88" r="55" fill="url(#${g("body")})"/>
      <circle cx="150" cy="88" r="45" fill="url(#${g("eye")})"/>
      <g class="m-pupil">
        <circle cx="150" cy="88" r="27" fill="url(#${g("iris")})"/>
        <circle cx="160" cy="77" r="8" fill="#fff"/>
        <circle cx="141" cy="99" r="3" fill="#fff" opacity=".6"/>
      </g>
      <ellipse class="m-lid" cx="150" cy="88" rx="47" ry="47" fill="url(#${g("body")})"/>`;

    const shoes = mini ? "" : `
      <ellipse cx="106" cy="262" rx="30" ry="11" fill="${NAVY}"/>
      <ellipse cx="194" cy="262" rx="30" ry="11" fill="${NAVY}"/>
      <ellipse cx="98" cy="258" rx="9" ry="3" fill="#fff" opacity=".25"/>
      <ellipse cx="186" cy="258" rx="9" ry="3" fill="#fff" opacity=".25"/>`;

    const bowtie = has("bowtie") ? `
      <g>
        <path d="M150 168 L124 154 Q119 168 124 182 Z" fill="${NAVY}"/>
        <path d="M150 168 L176 154 Q181 168 176 182 Z" fill="${NAVY}"/>
        <rect x="142" y="160" width="16" height="16" rx="5" fill="#2f6fe8"/>
      </g>` : "";

    const cap = has("cap") ? `
      <g transform="rotate(-8 150 40)">
        <path d="M114 40 L119 12 Q150 0 181 12 L186 40 Z" fill="${NAVY}"/>
        <rect x="115" y="28" width="70" height="9" fill="#4b8eff"/>
        <ellipse cx="150" cy="41" rx="44" ry="7" fill="#081431"/>
        <circle cx="150" cy="19" r="6" fill="#fff"/>
        <path d="M150 15 l1.4 2.9 3.2.4 -2.3 2.2 .6 3.1 -2.9-1.5 -2.9 1.5 .6-3.1 -2.3-2.2 3.2-.4z" fill="#4b8eff"/>
      </g>` : "";

    const badge = has("badge") ? `
      <g transform="rotate(10 100 196)">
        <rect x="78" y="186" width="44" height="20" rx="5" fill="#fff"/>
        <text x="100" y="200.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="10.5" fill="#2f6fe8" letter-spacing="1">MGR</text>
      </g>` : "";

    const armR = (x2, y2) => `<path d="M228 150 Q258 146 ${x2} ${y2}" fill="none" stroke="url(#${g("body")})" stroke-width="14" stroke-linecap="round"/>`;
    const armL = (x2, y2) => `<path d="M72 150 Q42 146 ${x2} ${y2}" fill="none" stroke="url(#${g("body")})" stroke-width="14" stroke-linecap="round"/>`;

    const flashlight = has("flashlight") ? `
      <polygon class="m-beam" points="296,104 470,20 470,190 296,124" fill="url(#${g("beam")})"/>
      ${armR(268, 120)}
      <g transform="rotate(-14 280 114)">
        <rect x="258" y="104" width="34" height="20" rx="5" fill="#1b2335"/>
        <rect x="288" y="99" width="12" height="30" rx="3" fill="#cfdcf0"/>
        <rect x="264" y="109" width="16" height="4" rx="2" fill="#4b8eff"/>
      </g>` : "";

    const ticket = has("ticket") ? `
      ${armL(32, 122)}
      <g transform="rotate(-16 10 110)">
        <rect x="-26" y="92" width="72" height="38" rx="5" fill="#fff"/>
        <line x1="22" y1="96" x2="22" y2="126" stroke="#bcd3ff" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="-2" y="108" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="7" fill="#5a6273" letter-spacing="1.5">ADMIT</text>
        <text x="-2" y="123" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="14" fill="#2f6fe8">ALL</text>
        <circle cx="34" cy="111" r="5" fill="#4b8eff"/>
      </g>` : "";

    const mail = has("mail") ? `
      ${armR(276, 132)}
      <g transform="rotate(10 290 140)">
        <rect x="258" y="116" width="64" height="44" rx="6" fill="#fff"/>
        <path d="M260 120 L290 142 L320 120" fill="none" stroke="#4b8eff" stroke-width="4" stroke-linejoin="round"/>
        <path d="M290 150 c-6-5 -10-8 -10-12 a5 5 0 0 1 10-1 a5 5 0 0 1 10 1 c0 4 -4 7 -10 12z" fill="#ff6b8a" opacity=".9"/>
      </g>` : "";

    const shield = has("shield") ? `
      ${armL(30, 140)}
      <g>
        <path d="M2 100 L36 90 L70 100 L70 134 Q68 162 36 176 Q4 162 2 134 Z" fill="${NAVY}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
        <path d="M20 132 L32 145 L54 118" fill="none" stroke="#74ddff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      </g>` : "";

    const question = has("question") ? `
      <g>
        <circle cx="272" cy="0" r="30" fill="#fff"/>
        <path d="M252 22 L244 40 L264 28 Z" fill="#fff"/>
        <text x="272" y="13" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="36" fill="#2f6fe8">?</text>
      </g>` : "";

    if (mini) {
      return `<svg class="mascot" viewBox="20 22 260 260" aria-hidden="true">${defs}${body}${eye}</svg>`;
    }

    return `
      <svg class="mascot" viewBox="-40 -40 380 340" aria-hidden="true">
        ${defs}
        <ellipse class="m-shadow" cx="150" cy="286" rx="100" ry="10" fill="#000" opacity=".5"/>
        <g class="m-float">
          ${body}${shoes}${eye}${bowtie}${badge}${cap}${flashlight}${ticket}${mail}${shield}${question}
        </g>
      </svg>`;
  }

  document.querySelectorAll("[data-mascot]").forEach((el) => {
    el.innerHTML = mascotSVG(el.dataset.mascot.split(/\s+/));
  });

  // 눈동자가 마우스를 따라본다.
  const pupils = Array.from(document.querySelectorAll(".m-pupil"));
  let pointer = null;
  let pupilFrame = 0;
  function updatePupils() {
    pupilFrame = 0;
    if (!pointer) return;
    for (const p of pupils) {
      const r = p.ownerSVGElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) continue;
      // 눈 중심: viewBox 안의 (150, 88)
      const vb = p.ownerSVGElement.viewBox.baseVal;
      const cx = r.left + ((150 - vb.x) / vb.width) * r.width;
      const cy = r.top + ((88 - vb.y) / vb.height) * r.height;
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, dist / 260) * 11;
      p.setAttribute("transform", `translate(${((dx / dist) * k).toFixed(2)} ${((dy / dist) * k).toFixed(2)})`);
    }
  }
  if (!reduceMotion) {
    window.addEventListener("pointermove", (e) => {
      pointer = { x: e.clientX, y: e.clientY };
      if (!pupilFrame) pupilFrame = requestAnimationFrame(updatePupils);
    }, { passive: true });
  }

  /* ------------------------------------------------------------
     2. 기능 카드 아이콘
     ------------------------------------------------------------ */
  const ICONS = {
    door: '<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="14.5" cy="12.5" r="1.2" fill="currentColor"/><path d="M3 21h18"/>',
    sync: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 21v-5h-5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
    key: '<circle cx="8" cy="14" r="4"/><path d="m11 11 8-8M16 6l2 2M14 8l2 2"/>',
    list: '<path d="M4 6h11M4 12h11M4 18h7"/><path d="m16 15 5 3-5 3z" fill="currentColor"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/><path d="M17.5 8h1.5M17.5 11h1.5"/>',
    switch: '<path d="M4 8h14l-3-3"/><path d="M20 16H6l3 3"/>',
  };
  document.querySelectorAll("[data-icon]").forEach((el) => {
    const path = ICONS[el.dataset.icon];
    if (path) {
      el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
    }
  });

  /* ------------------------------------------------------------
     3. 로딩 커튼
     ------------------------------------------------------------ */
  const loader = document.getElementById("loader");
  const loaderCount = document.getElementById("loaderCount");
  function openCurtain() {
    loader.classList.add("is-open");
    document.body.classList.remove("is-loading");
    setTimeout(() => loader.classList.add("is-gone"), 1400);
  }
  if (reduceMotion) {
    loader.classList.add("is-gone");
  } else {
    document.body.classList.add("is-loading");
    const seen = sessionStorage.getItem("wr-curtain") === "1";
    const duration = seen ? 500 : 1500;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      loaderCount.textContent = String(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) requestAnimationFrame(tick);
      else setTimeout(openCurtain, 220);
    };
    requestAnimationFrame(tick);
    sessionStorage.setItem("wr-curtain", "1");
  }

  /* ------------------------------------------------------------
     4. 내비게이션 · 스크롤 등장
     ------------------------------------------------------------ */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navLinks = Array.from(document.querySelectorAll(".nav__links a"));
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["story", "features", "tutorial", "faq", "contact"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-in");
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.15 });
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    const siblings = Array.from(el.parentElement.children).filter((c) => c.hasAttribute("data-reveal"));
    const index = siblings.indexOf(el);
    if (index > 0) el.style.transitionDelay = `${Math.min(index, 7) * 90}ms`;
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------
     5. 리허설 상영관 (시뮬레이션)
     실제 서버에 연결하지 않는다. 로그에 보이는 이벤트 이름과 필드는
     packages/shared의 실제 이벤트(room:create, playback:seek 등)를 따른다.
     ------------------------------------------------------------ */
  const DURATION = 300;
  const ROOM_CODE = "K7QM2X";
  const LATENCY = 350;

  const sim = document.getElementById("sim");
  const devMe = document.getElementById("devMe");
  const devFriend = document.getElementById("devFriend");
  const guideStep = document.getElementById("guideStep");
  const guideText = document.getElementById("guideText");
  const guideButtons = document.getElementById("guideButtons");
  const guideDots = document.getElementById("guideDots");
  const consoleLog = document.getElementById("consoleLog");

  const ui = {
    me: bindDevice(devMe),
    friend: bindDevice(devFriend),
  };
  function bindDevice(root) {
    return {
      root,
      player: root.querySelector(".player"),
      cur: root.querySelector(".t-cur"),
      fill: root.querySelector(".player__fill"),
      knob: root.querySelector(".player__knob"),
      play: root.querySelector(".player__play"),
      track: root.querySelector(".player__track"),
      state: root.querySelector(".player__state"),
      synced: root.querySelector(".player__synced"),
      waiting: root.querySelector(".player__waiting"),
      room: root.querySelector(".panel__room"),
      people: root.querySelector(".panel__people"),
      actions: root.querySelector(".panel__actions"),
      chat: root.querySelector(".panel__chat"),
      form: root.querySelector(".panel__input"),
      input: root.querySelector(".panel__input input"),
      send: root.querySelector(".panel__input button"),
    };
  }

  const STEPS = ["intro", "create", "invite", "ready", "readyMe", "seek", "pause", "chat", "done"];
  const COUNTED = 7; // create ~ chat
  let s; // 시뮬레이션 상태
  let timers = [];

  function later(fn, ms) {
    const t = setTimeout(fn, ms);
    timers.push(t);
  }

  function fmt(sec) {
    const v = Math.max(0, Math.floor(sec));
    return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`;
  }

  function resetSim() {
    timers.forEach(clearTimeout);
    timers = [];
    s = {
      step: "intro",
      playing: false,
      me: { pos: 0 },
      friend: { pos: 0, joined: false, ready: false, playing: false },
      meReady: false,
      inRoom: false,
      free: false,
    };
    consoleLog.textContent = "";
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "아직 주고받은 데이터가 없어요.";
    consoleLog.append(empty);
    for (const side of [ui.me, ui.friend]) {
      side.chat.textContent = "";
      side.room.textContent = "방 없음";
      side.people.textContent = "";
      side.actions.textContent = "";
    }
    ui.friend.waiting.classList.remove("is-hidden");
    ui.me.input.disabled = true;
    ui.me.send.disabled = true;
    ui.me.input.placeholder = "방에 들어가면 채팅할 수 있어요";
    guideDots.textContent = "";
    for (let i = 0; i < COUNTED; i++) guideDots.append(document.createElement("span"));
    goStep("intro");
    render();
  }

  /* 로그 --------------------------------------------------------- */
  function log(dir, event, payload, note) {
    const empty = consoleLog.querySelector(".empty");
    if (empty) empty.remove();
    const li = document.createElement("li");
    const d = document.createElement("span");
    d.className = `dir dir--${dir}`;
    d.textContent = dir === "out" ? "보냄 →" : dir === "in" ? "← 받음" : "친구 →";
    const ev = document.createElement("span");
    ev.className = "ev";
    ev.textContent = event;
    li.append(d, ev);
    if (payload !== undefined) {
      const pre = document.createElement("pre");
      pre.textContent = JSON.stringify(payload, null, 0).replace(/,"/g, ', "').replace(/":/g, '": ');
      li.append(pre);
    }
    if (note) {
      const n = document.createElement("span");
      n.className = "note";
      n.textContent = note;
      li.append(n);
    }
    consoleLog.append(li);
    consoleLog.scrollTop = consoleLog.scrollHeight;
  }

  /* 채팅 --------------------------------------------------------- */
  function chatLine(side, who, text) {
    const li = document.createElement("li");
    if (who === "system") {
      li.className = "is-system";
      li.textContent = text;
    } else {
      li.className = who === "나" ? "is-me" : "is-friend";
      const b = document.createElement("b");
      b.textContent = who;
      li.append(b, document.createTextNode(text));
    }
    side.chat.append(li);
    side.chat.scrollTop = side.chat.scrollHeight;
  }
  function chatBoth(who, text) {
    chatLine(ui.me, who, text);
    if (s.friend.joined) chatLine(ui.friend, who, text);
  }

  /* 참가자 ------------------------------------------------------- */
  function renderPeople() {
    for (const side of [ui.me, ui.friend]) {
      side.people.textContent = "";
      if (!s.inRoom || (side === ui.friend && !s.friend.joined)) continue;
      side.people.append(avatar("나", "me", s.meReady, true));
      if (s.friend.joined) side.people.append(avatar("도", "friend", s.friend.ready, false));
    }
  }
  function avatar(letter, kind, ready, host) {
    const a = document.createElement("span");
    a.className = `avatar avatar--${kind}${ready ? " is-ready" : ""}`;
    a.textContent = letter;
    a.title = kind === "me" ? "나 (방장)" : "도토리";
    if (host) {
      const c = document.createElement("span");
      c.className = "crown";
      c.textContent = "👑";
      a.append(c);
    }
    return a;
  }
  function setRoomLabel(side) {
    side.room.textContent = "방 ";
    const b = document.createElement("b");
    b.textContent = ROOM_CODE;
    side.room.append(b);
  }

  /* 화면 그리기 --------------------------------------------------- */
  function drawPlayer(side, pos, playing) {
    const p = pos / DURATION;
    side.player.style.setProperty("--p", p.toFixed(4));
    side.player.style.setProperty("--arc", Math.sin(p * Math.PI).toFixed(4));
    side.cur.textContent = fmt(pos);
    side.fill.style.width = `${p * 100}%`;
    side.knob.style.left = `${p * 100}%`;
    side.play.textContent = playing ? "❚❚" : "▶";
    side.play.setAttribute("aria-label", playing ? "일시정지" : "재생");
    if (side.track.hasAttribute("aria-valuenow")) side.track.setAttribute("aria-valuenow", String(Math.round(pos)));
  }
  function render() {
    drawPlayer(ui.me, s.me.pos, s.playing);
    drawPlayer(ui.friend, s.friend.pos, s.friend.playing);
    const canPlay = s.free || s.step === "pause";
    const canSeek = s.free || s.step === "seek" || s.step === "pause";
    ui.me.play.disabled = !canPlay;
    ui.me.track.classList.toggle("is-enabled", canSeek);
  }
  function flashState(side, symbol) {
    side.state.textContent = symbol;
    side.state.classList.add("is-show");
    later(() => side.state.classList.remove("is-show"), 700);
  }
  function flashSynced() {
    ui.friend.synced.classList.add("is-show");
    later(() => ui.friend.synced.classList.remove("is-show"), 1100);
  }

  let lastFrame = performance.now();
  function loop(now) {
    const dt = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    if (s.playing) s.me.pos = Math.min(DURATION, s.me.pos + dt);
    if (s.friend.playing) s.friend.pos = Math.min(DURATION, s.friend.pos + dt);
    if (s.me.pos >= DURATION && s.playing) { s.playing = false; s.friend.playing = false; }
    render();
    requestAnimationFrame(loop);
  }

  /* 안내 --------------------------------------------------------- */
  const GUIDE = {
    intro: "리허설 상영관에 오신 걸 환영해요! 저는 이 상영관 지배인이에요. 일곱 단계만 따라오면 와치룸 사용법을 다 알 수 있어요.",
    create: "먼저 상영관을 열어볼게요. 유튜브에서 볼 영상을 열었다고 치고, <b>내 화면</b> 아래 <b>[방 만들기]</b>를 눌러주세요.",
    invite: `방이 열렸어요! 방 코드는 <b>${ROOM_CODE}</b>. <b>[초대 링크 복사]</b>를 눌러 친구에게 보내볼까요?`,
    ready: "친구 <b>도토리</b>가 들어왔어요. 시작 전에 다 같이 준비됐는지 확인해 볼게요. <b>[준비 확인 시작]</b>을 눌러주세요.",
    readyMe: "도토리는 준비 완료! 이제 내 차례예요. <b>[준비 완료]</b>를 누르면, 모두가 준비된 순간 다 같이 재생돼요.",
    seek: "둘 다 재생 중이에요. <b>내 화면</b>의 타임라인 아무 곳이나 눌러 장면을 옮겨보세요. 달과 마을 불빛 위치를 잘 보세요!",
    pause: "친구 화면도 같은 장면으로 따라왔죠? 이번엔 <b>❚❚ 버튼</b>으로 일시정지해 보세요.",
    chat: "멈춘 김에 한마디! 아래 입력창에 <b>채팅</b>을 보내보세요.",
    done: "리허설 끝! 이 체험 동안 서버로 간 건 <b>닉네임·프로필, 재생 위치, 채팅</b>뿐이었어요. 영상과 로그인 정보는 한 번도 나가지 않았죠. 이제 자유롭게 재생·탐색·채팅해 보세요.",
  };

  function guideButton(label, onClick, primary) {
    const btn = document.createElement(primary === "link" ? "a" : "button");
    btn.className = primary ? "btn btn--primary btn--sm" : "btn btn--line";
    btn.textContent = label;
    if (primary === "link") {
      btn.href = STORE_URL;
      btn.target = "_blank";
      btn.rel = "noopener";
    } else {
      btn.type = "button";
      btn.addEventListener("click", onClick);
    }
    guideButtons.append(btn);
    return btn;
  }

  function actionButton(side, label, onClick) {
    side.actions.textContent = "";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sim-btn sim-btn--go";
    btn.textContent = label;
    btn.addEventListener("click", () => {
      btn.disabled = true;
      btn.classList.remove("sim-btn--go");
      btn.classList.add("is-done");
      onClick(btn);
    }, { once: true });
    side.actions.append(btn);
    return btn;
  }

  function goStep(step) {
    s.step = step;
    const idx = STEPS.indexOf(step);
    guideStep.textContent = step === "intro" ? "READY" : step === "done" ? "CURTAIN CALL" : `STEP ${idx} / ${COUNTED}`;
    guideText.innerHTML = GUIDE[step]; // 고정 문구만 들어간다
    guideButtons.textContent = "";
    Array.from(guideDots.children).forEach((dot, i) => dot.classList.toggle("is-on", i < Math.min(idx, COUNTED) || step === "done"));
    ui.me.player.classList.toggle("is-highlight", step === "seek" || step === "pause");
    ui.me.form.classList.toggle("is-highlight", step === "chat");

    if (step === "intro") {
      guideButton("체험 시작하기", () => goStep("create"), true);
    }
    if (step === "create") {
      actionButton(ui.me, "방 만들기", doCreate);
    }
    if (step === "invite") {
      actionButton(ui.me, "초대 링크 복사", (btn) => {
        btn.textContent = "링크 복사됨 ✓";
        log("out", "(초대 링크)", undefined, "링크는 친구에게 메신저로 직접 보내요. 이 단계에서는 서버로 가는 데이터가 없어요.");
        later(doFriendJoin, 900);
      });
    }
    if (step === "ready") {
      actionButton(ui.me, "준비 확인 시작", doReadyStart);
    }
    if (step === "readyMe") {
      actionButton(ui.me, "준비 완료", doReadyMe);
    }
    if (step === "chat") {
      ui.me.input.disabled = false;
      ui.me.send.disabled = false;
      ui.me.input.placeholder = "메시지를 입력하세요";
      ui.me.input.focus({ preventScroll: true });
    }
    if (step === "done") {
      s.free = true;
      guideButton("크롬에 추가하기", null, "link");
      guideButton("처음부터 다시", () => resetSim());
    }
    render();
  }

  /* 단계별 동작 ---------------------------------------------------- */
  function doCreate() {
    log("out", "room:create", {
      nickname: "나",
      avatarId: "avatar-03",
      nicknameColor: null,
      platform: "youtube",
      contentId: "demo-video",
      contentTitle: "우리들의 여름밤",
      positionSeconds: 0,
      playbackState: "paused",
    }, "닉네임과 프로필, 지금 보는 영상의 제목·재생 위치만 보내요.");
    later(() => {
      log("in", "응답", { ok: true, roomCode: ROOM_CODE }, "방 코드는 헷갈리는 0/O, 1/I/L을 뺀 6자리예요.");
      s.inRoom = true;
      setRoomLabel(ui.me);
      renderPeople();
      chatLine(ui.me, "system", "방을 만들었어요. 친구를 초대해 보세요.");
      ui.me.actions.textContent = "";
      goStep("invite");
    }, 450);
  }

  function doFriendJoin() {
    log("peer", "room:join", { roomCode: ROOM_CODE, nickname: "도토리", avatarId: "avatar-02", nicknameColor: null }, "친구는 초대 링크를 열면 이 요청으로 방에 들어와요.");
    later(() => {
      log("in", "room:state", { participants: ["나 (방장)", "도토리"] }, "참가자 목록이 바뀔 때마다 모두에게 전달돼요. (요약)");
      s.friend.joined = true;
      s.friend.pos = s.me.pos;
      ui.friend.waiting.classList.add("is-hidden");
      setRoomLabel(ui.friend);
      renderPeople();
      chatBoth("system", "도토리 님이 들어왔어요.");
      ui.me.actions.textContent = "";
      goStep("ready");
    }, 400);
  }

  function doReadyStart() {
    log("out", "ready:start", {}, "모두 일시정지하고 준비 확인을 시작해요.");
    chatBoth("system", "준비 확인을 시작했어요.");
    const friendBtn = document.createElement("button");
    friendBtn.type = "button";
    friendBtn.className = "sim-btn";
    friendBtn.textContent = "준비 완료";
    friendBtn.disabled = true;
    ui.friend.actions.append(friendBtn);
    later(() => {
      friendBtn.classList.add("is-done");
      friendBtn.textContent = "준비 완료 ✓";
      s.friend.ready = true;
      log("peer", "ready:set", { ready: true });
      renderPeople();
      ui.me.actions.textContent = "";
      goStep("readyMe");
    }, 1300);
  }

  function doReadyMe() {
    s.meReady = true;
    renderPeople();
    log("out", "ready:set", { ready: true });
    later(() => {
      log("in", "playback:state", { playbackState: "playing", positionSeconds: 0, revision: 1 }, "연결된 모두가 준비되자 서버가 다 같이 재생을 시작해요. (요약)");
      s.playing = true;
      s.friend.playing = true;
      flashState(ui.me, "▶");
      flashState(ui.friend, "▶");
      chatBoth("system", "모두 준비됐어요. 재생을 시작해요!");
      ui.me.actions.textContent = "";
      ui.friend.actions.textContent = "";
      s.meReady = false;
      s.friend.ready = false;
      renderPeople();
      goStep("seek");
    }, 500);
  }

  function seekTo(sec) {
    const pos = Math.max(0, Math.min(DURATION - 1, sec));
    s.me.pos = pos;
    log("out", "playback:seek", { positionSeconds: Number(pos.toFixed(1)) }, "옮긴 위치(초)만 보내요.");
    later(() => {
      s.friend.pos = s.me.pos;
      log("in", "playback:state", { playbackState: s.playing ? "playing" : "paused", positionSeconds: Number(s.me.pos.toFixed(1)) }, "친구 화면이 같은 위치로 이동해요. (요약)");
      flashSynced();
      if (s.step === "seek") later(() => goStep("pause"), 900);
    }, LATENCY);
  }

  function togglePlay() {
    const willPlay = !s.playing;
    s.playing = willPlay;
    const pos = Number(s.me.pos.toFixed(1));
    log("out", willPlay ? "playback:play" : "playback:pause", { positionSeconds: pos });
    flashState(ui.me, willPlay ? "▶" : "❚❚");
    later(() => {
      s.friend.playing = willPlay;
      s.friend.pos = s.me.pos;
      log("in", "playback:state", { playbackState: willPlay ? "playing" : "paused", positionSeconds: pos }, "(요약)");
      flashState(ui.friend, willPlay ? "▶" : "❚❚");
      flashSynced();
      chatBoth("system", `나 님이 ${willPlay ? "재생" : "일시정지"}했어요 · ${fmt(pos)}`);
      if (s.step === "pause" && !willPlay) later(() => goStep("chat"), 700);
    }, LATENCY);
  }

  ui.me.play.addEventListener("click", togglePlay);
  ui.me.track.addEventListener("click", (e) => {
    if (!ui.me.track.classList.contains("is-enabled")) return;
    const r = ui.me.track.getBoundingClientRect();
    seekTo(((e.clientX - r.left) / r.width) * DURATION);
  });
  ui.me.track.addEventListener("keydown", (e) => {
    if (!ui.me.track.classList.contains("is-enabled")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      seekTo(s.me.pos + (e.key === "ArrowRight" ? 15 : -15));
    }
  });

  const FRIEND_REPLIES = ["ㅋㅋㅋ 나도 지금 그 장면 보는 중!", "오 진짜 똑같이 멈췄다", "이 장면 다시 보자 ㅎㅎ", "팝콘 가져올게 잠깐만!"];
  let replyIdx = 0;
  ui.me.form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = ui.me.input.value.trim();
    if (!text || ui.me.input.disabled) return;
    ui.me.input.value = "";
    log("out", "chat:send", { content: text }, "채팅 내용은 방 참가자에게 전달하려고 서버 메모리에만 잠시 머물러요.");
    later(() => {
      chatBoth("나", text);
      later(() => {
        const reply = FRIEND_REPLIES[replyIdx++ % FRIEND_REPLIES.length];
        log("in", "chat:message", { nickname: "도토리", content: reply }, "(요약)");
        chatBoth("도토리", reply);
        if (s.step === "chat") later(() => goStep("done"), 600);
      }, 1100);
    }, 200);
  });

  resetSim();
  requestAnimationFrame(loop);
  void sim;

  /* ------------------------------------------------------------
     6. 문의 폼 (mailto)
     ------------------------------------------------------------ */
  const form = document.getElementById("contactForm");
  const err = document.getElementById("cfError");
  const cfName = document.getElementById("cfName");
  const cfType = document.getElementById("cfType");
  const cfMsg = document.getElementById("cfMsg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = cfName.value.trim();
    const type = cfType.value;
    const message = cfMsg.value.trim();
    const field = cfMsg.closest(".field");
    if (message.length < 5) {
      err.textContent = "내용을 5자 이상 적어주세요.";
      field.classList.add("has-error");
      cfMsg.focus();
      return;
    }
    err.textContent = "";
    field.classList.remove("has-error");
    const subject = `[와치룸 문의] ${type}${name ? ` - ${name}` : ""}`;
    const body = `${message}\n\n---\n이름/닉네임: ${name || "(미입력)"}\n문의 유형: ${type}\n브라우저: ${navigator.userAgent}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  cfMsg.addEventListener("input", () => {
    if (err.textContent) {
      err.textContent = "";
      cfMsg.closest(".field").classList.remove("has-error");
    }
  });
})();
