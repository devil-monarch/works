(() => {
  "use strict";

  window.STYLE_ENGINES = window.STYLE_ENGINES || [];

  const GL = () => window.MONARCH_GL || {
    disposeThree(sc, ren, txs = []) {
      try {
        (txs || []).forEach((t) => t && t.dispose());
        if (ren) { ren.dispose(); ren.forceContextLoss && ren.forceContextLoss(); }
      } catch (_e) {}
    },
    applyThemeAndHash() {}
  };

  function injectBatch2Styles() {
    if (document.getElementById("engines-d-styles")) return;
    const s = document.createElement("style");
    s.id = "engines-d-styles";
    s.textContent = `
      /* =====================================================================
         STYLE 17: FLORAL SCRAMBLE (DUAL-DEPTH BOTANICAL MEADOW)
         ===================================================================== */
      .fs-wrap {
        position: fixed; inset: 0; overflow: hidden; touch-action: none;
        background: linear-gradient(180deg, #2563eb 0%, #3b82f6 28%, #7dd3fc 66%, #e0f2fe 100%);
      }
      .fs-clouds {
        position: fixed; inset: 0; z-index: 1; pointer-events: none; overflow: hidden;
      }
      .fs-cloud {
        position: absolute; border-radius: 999px;
        background: radial-gradient(circle at 40% 40%, rgba(255,255,255,0.92), rgba(255,255,255,0.12) 72%, transparent);
        filter: blur(18px); opacity: 0.72;
        animation: fsDrift linear infinite;
      }
      @keyframes fsDrift { from { transform: translateX(-20vw); } to { transform: translateX(120vw); } }

      .fs-hills {
        position: fixed; left: 0; right: 0; bottom: 0; height: 42vh; z-index: 4; pointer-events: none;
      }
      .fs-hills svg { width: 100%; height: 100%; display: block; }

      .fs-flower-back { position: fixed; inset: 0; z-index: 6; pointer-events: none; }
      .fs-headline-layer {
        position: fixed; inset: 0; z-index: 10; pointer-events: none;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        text-align: center; padding: 0 24px 64px;
      }
      .fs-kicker {
        font-family: "JetBrains Mono", monospace; font-size: 0.66rem; font-weight: 700;
        letter-spacing: 0.2em; color: rgba(255, 255, 255, 0.9); text-transform: uppercase;
        text-shadow: 0 2px 12px rgba(15, 23, 42, 0.28); margin-bottom: 10px;
      }
      .fs-serif {
        font-family: "Cormorant Garamond", Georgia, serif; font-weight: 600;
        font-size: clamp(2.8rem, 7.6vw, 6.8rem); line-height: 0.94; letter-spacing: -0.02em;
        color: #ffffff; max-width: 920px;
        text-shadow: 0 12px 42px rgba(15, 23, 42, 0.24);
      }
      .fs-serif em { font-style: italic; font-weight: 500; }
      .fs-sub {
        margin-top: 16px; font-size: 0.88rem; color: rgba(255, 255, 255, 0.92);
        max-width: 480px; line-height: 1.55; text-shadow: 0 2px 14px rgba(15, 23, 42, 0.3);
      }
      .fs-flower-front { position: fixed; inset: 0; z-index: 14; pointer-events: none; }
      .fs-flower {
        position: absolute; top: 0; left: 0; will-change: transform;
        filter: drop-shadow(0 14px 20px rgba(15, 23, 42, 0.22));
      }
      .fs-dock {
        position: fixed; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 25;
        max-width: min(92vw, 960px); overflow-x: auto; display: flex; gap: 6px; padding: 6px;
        border-radius: 999px; background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.28); backdrop-filter: blur(14px);
      }
      .fs-pill {
        border: 1px solid rgba(255, 255, 255, 0.2); background: rgba(255, 255, 255, 0.1);
        color: #fff; padding: 6px 13px; border-radius: 999px; white-space: nowrap;
        font-family: "JetBrains Mono", monospace; font-size: 0.64rem; font-weight: 700;
        cursor: pointer; transition: all 0.16s ease;
      }
      .fs-pill:hover { background: #ffffff; color: #064e3b; }

      /* =====================================================================
         STYLE 18: GRID COLLAGE (PERFORATED POSTAGE STAMP + 3D FLIP TILES)
         ===================================================================== */
      .gc-wrap {
        position: fixed; inset: 0; background: #07080c; color: #f4f3ee;
        display: flex; align-items: center; justify-content: center;
        padding: 82px clamp(14px, 3vw, 36px) 22px; overflow: hidden;
      }
      .gc-stamp {
        position: relative; width: min(1160px, 100%); height: min(720px, 100%);
        background: #101116; padding: clamp(20px, 3vw, 38px);
        display: grid; grid-template-columns: 0.92fr 1.08fr; gap: clamp(20px, 3vw, 40px);
        align-items: center; overflow: hidden;
        box-shadow: 0 36px 90px rgba(0, 0, 0, 0.72);
        /* Authentic Perforated Postage Stamp Edge */
        border: 1px solid rgba(255, 255, 255, 0.12);
        background-image:
          radial-gradient(circle at 0 50%, #07080c 6px, transparent 6.5px),
          radial-gradient(circle at 100% 50%, #07080c 6px, transparent 6.5px);
        background-size: 100% 24px;
        background-repeat: repeat-y;
      }
      .gc-stamp::before, .gc-stamp::after {
        content: ""; position: absolute; left: 0; right: 0; height: 12px; pointer-events: none; z-index: 10;
        background-image: radial-gradient(circle at 12px 0, #07080c 6px, transparent 6.5px);
        background-size: 24px 12px; background-repeat: repeat-x;
      }
      .gc-stamp::before { top: 0; }
      .gc-stamp::after { bottom: 0; transform: rotate(180deg); }

      .gc-left {
        display: flex; flex-direction: column; justify-content: space-between; height: 100%;
        padding: 8px 6px;
      }
      .gc-top-meta {
        display: flex; justify-content: space-between; align-items: center;
        font-family: "JetBrains Mono", monospace; font-size: 0.65rem; letter-spacing: 0.16em;
        color: #94a3b8; border-bottom: 1px solid rgba(255, 255, 255, 0.12); padding-bottom: 12px;
      }
      .gc-big-title {
        font-family: "Anton", "Space Grotesk", sans-serif;
        font-size: clamp(2.8rem, 6.2vw, 5.4rem); line-height: 0.9; letter-spacing: 0.01em;
        color: #f8fafc; margin: 18px 0 14px; text-transform: uppercase;
      }
      .gc-big-title span { color: #3b82f6; }
      .gc-active-box {
        padding: 16px 18px; border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.035); border-left: 3px solid #2563eb;
      }
      .gc-btn-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
      .gc-btn {
        padding: 9px 16px; border: 1px solid rgba(255, 255, 255, 0.22); background: transparent;
        color: #f4f4f6; font-family: "JetBrains Mono", monospace; font-size: 0.67rem; font-weight: 700;
        cursor: pointer; transition: all 0.16s ease;
      }
      .gc-btn:hover { background: rgba(255, 255, 255, 0.1); }
      .gc-btn.primary { background: #2563eb; border-color: #2563eb; color: #fff; }

      .gc-grid-shell {
        width: 100%; height: 100%; max-height: 590px; aspect-ratio: 4 / 5;
        justify-self: center; align-self: center;
        display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(5, 1fr);
        gap: 6px; perspective: 1100px;
      }
      .gc-tile {
        position: relative; cursor: pointer; perspective: 900px;
      }
      .gc-inner {
        position: relative; width: 100%; height: 100%;
        transform-style: preserve-3d;
        transition: transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .gc-tile.flipped .gc-inner { transform: rotateY(180deg); }
      .gc-tile.flip-x.flipped .gc-inner { transform: rotateX(180deg); }
      .gc-face {
        position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden;
        border-radius: 4px; overflow: hidden;
      }
      .gc-front {
        background-color: #18181f; border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .gc-front.accent-blue {
        background: #2563eb !important; color: #fff; padding: 10px;
        display: flex; flex-direction: column; justify-content: space-between;
        font-family: "JetBrains Mono", monospace; font-size: 0.6rem; font-weight: 700;
      }
      .gc-front.accent-cream {
        background: #f2efe8 !important; color: #0b0b0e; padding: 10px;
        display: flex; flex-direction: column; justify-content: space-between;
        font-family: "Space Grotesk", sans-serif; font-weight: 800; font-size: 0.85rem;
      }
      .gc-back {
        transform: rotateY(180deg); padding: 10px;
        display: flex; flex-direction: column; justify-content: space-between;
        color: #fff; border: 1px solid rgba(255, 255, 255, 0.25);
      }
      .gc-tile.flip-x .gc-back { transform: rotateX(180deg); }

      /* =====================================================================
         STYLE 19: BOOK FLIP (EDITORIAL HARDCOVER LIBRARY + 3D OPEN SPREAD)
         ===================================================================== */
      .bf-wrap {
        position: fixed; inset: 0; overflow: hidden;
        background: radial-gradient(circle at 50% 24%, #faf7f0 0%, #efe9dc 62%, #e3dac8 100%);
        color: #1c1917; display: flex; flex-direction: column; justify-content: space-between;
      }
      .bf-header {
        padding: 86px 24px 8px; text-align: center; position: relative; z-index: 10;
      }
      .bf-eyebrow {
        font-family: "JetBrains Mono", monospace; font-size: 0.65rem; letter-spacing: 0.18em; color: #78716c;
      }
      .bf-h1 {
        font-family: "Cormorant Garamond", Georgia, serif; font-size: clamp(2.1rem, 4.8vw, 3.8rem);
        font-weight: 600; line-height: 1; margin-top: 6px; color: #1c1917;
      }
      .bf-shelf-stage {
        flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
        padding: 12px 24px 24px; perspective: 1600px; position: relative; z-index: 10;
      }
      .bf-books-row {
        display: flex; align-items: flex-end; justify-content: center; gap: 10px;
        max-width: 100%; padding: 36px 46px 0; overflow-x: auto; overflow-y: visible;
        transform-style: preserve-3d;
      }
      .bf-book {
        position: relative; width: 52px; height: 268px; flex-shrink: 0; cursor: pointer;
        transform-style: preserve-3d;
        transform: rotateY(0deg) translateZ(0px);
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), margin 0.45s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .bf-book:hover, .bf-book.focused {
        transform: translateY(-20px) translateZ(70px) rotateY(-56deg);
        margin: 0 58px 0 18px;
        z-index: 20;
      }
      .bf-spine {
        position: absolute; inset: 0; border-radius: 3px 2px 2px 3px;
        display: flex; flex-direction: column; justify-content: space-between; align-items: center;
        padding: 16px 4px; color: #fafaf9;
        box-shadow: inset 3px 0 6px rgba(255,255,255,0.22), inset -4px 0 8px rgba(0,0,0,0.28), 0 14px 24px rgba(0,0,0,0.2);
        backface-visibility: hidden;
      }
      .bf-spine-band { width: 76%; height: 2px; background: rgba(253, 224, 71, 0.65); }
      .bf-spine-title {
        writing-mode: vertical-rl; transform: rotate(180deg);
        font-family: "Space Grotesk", sans-serif; font-size: 0.72rem; font-weight: 700;
        letter-spacing: 0.12em; text-transform: uppercase; white-space: nowrap;
        max-height: 175px; overflow: hidden;
      }
      .bf-cover {
        position: absolute; top: 0; left: 52px; width: 192px; height: 268px;
        transform-origin: left center; transform: rotateY(90deg);
        border-radius: 0 6px 6px 0; padding: 18px 16px; color: #fafaf9;
        display: flex; flex-direction: column; justify-content: space-between;
        box-shadow: 16px 24px 44px rgba(0, 0, 0, 0.28), inset 6px 0 14px rgba(0, 0, 0, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
      .bf-wood-shelf {
        width: min(860px, 94vw); height: 20px; border-radius: 4px;
        background: linear-gradient(180deg, #9a6b43 0%, #6f4828 65%, #4d311a 100%);
        box-shadow: 0 22px 42px rgba(28, 25, 23, 0.34), inset 0 1px 0 rgba(255, 235, 205, 0.35);
      }
      .bf-footer-hint {
        text-align: center; padding: 0 20px 22px;
        font-family: "JetBrains Mono", monospace; font-size: 0.66rem; letter-spacing: 0.14em; color: #78716c;
      }

      /* 3D Hinged Open Book Spread Modal */
      .bf-spread-backdrop {
        position: fixed; inset: 0; z-index: 40;
        background: rgba(28, 25, 23, 0.62); backdrop-filter: blur(12px);
        display: flex; align-items: center; justify-content: center; padding: 84px 20px 28px;
        opacity: 0; pointer-events: none; transition: opacity 0.32s ease;
        perspective: 1800px;
      }
      .bf-spread-backdrop.open { opacity: 1; pointer-events: auto; }
      .bf-spread {
        width: min(940px, 100%); height: min(560px, 78vh);
        display: grid; grid-template-columns: 1fr 1fr;
        background: #faf6ec; color: #1c1917; border-radius: 10px;
        box-shadow: 0 40px 100px rgba(0, 0, 0, 0.55), 0 0 0 8px #292524;
        transform-origin: center center;
        transform: rotateY(-24deg) scale(0.86);
        transition: transform 0.52s cubic-bezier(0.22, 1, 0.36, 1);
        overflow: hidden; position: relative;
      }
      .bf-spread-backdrop.open .bf-spread { transform: rotateY(0deg) scale(1); }
      .bf-page {
        padding: clamp(22px, 3.6vw, 42px); display: flex; flex-direction: column; justify-content: space-between;
        position: relative; overflow-y: auto;
      }
      .bf-page-left {
        border-right: 1px solid rgba(28, 25, 23, 0.14);
        background: linear-gradient(90deg, #faf6ec 86%, #ebe3d1 100%);
      }
      .bf-page-right {
        background: linear-gradient(270deg, #faf6ec 86%, #ebe3d1 100%);
      }
      .bf-spread-btn {
        padding: 9px 16px; border-radius: 999px; border: 1.5px solid #1c1917;
        background: transparent; color: #1c1917; font-family: "JetBrains Mono", monospace;
        font-size: 0.68rem; font-weight: 700; cursor: pointer;
      }
      .bf-spread-btn.solid { background: #1c1917; color: #faf6ec; }

      /* =====================================================================
         STYLE 20: WARPED GRID (THREE.JS GRAVITY-WELL WIREFRAME + STUDIO LEDGER)
         ===================================================================== */
      .wg-wrap { position: fixed; inset: 0; background: #05060b; color: #f4f4f6; overflow: hidden; }
      .wg-canvas { position: fixed; inset: 0; z-index: 1; pointer-events: none; }
      .wg-scroll {
        position: fixed; inset: 0; z-index: 10; overflow-y: auto; overflow-x: hidden;
        padding: 94px clamp(18px, 4.5vw, 64px) 90px;
      }
      .wg-inner { max-width: 1160px; margin: 0 auto; }
      .wg-hero {
        display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 28px; align-items: end;
        padding-bottom: 34px; border-bottom: 1px solid rgba(255, 255, 255, 0.14);
      }
      .wg-h1 {
        font-family: "Space Grotesk", sans-serif; font-size: clamp(2.3rem, 5.2vw, 4.4rem);
        font-weight: 700; line-height: 1.02; letter-spacing: -0.035em;
      }
      .wg-preview-card {
        padding: 18px; border-radius: 18px;
        background: rgba(10, 12, 22, 0.82); border: 1px solid rgba(103, 232, 249, 0.35);
        backdrop-filter: blur(14px); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      }
      .wg-preview-art {
        height: 120px; border-radius: 12px; margin-bottom: 12px; overflow: hidden;
        position: relative; border: 1px solid rgba(255, 255, 255, 0.12);
      }
      .wg-ledger { margin-top: 10px; }
      .wg-row {
        display: grid; grid-template-columns: 64px 1.2fr 1fr 140px; gap: 14px; align-items: center;
        padding: 18px 14px; border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        cursor: pointer; transition: background 0.18s ease, padding-left 0.18s ease, border-color 0.18s ease;
      }
      .wg-row:hover, .wg-row.active {
        background: rgba(103, 232, 249, 0.08); padding-left: 22px;
        border-bottom-color: rgba(103, 232, 249, 0.48);
      }
      .wg-idx { font-family: "JetBrains Mono", monospace; font-size: 0.72rem; color: #67e8f9; }
      .wg-name { font-family: "Space Grotesk", sans-serif; font-size: 1.16rem; font-weight: 700; }
      .wg-tags { font-family: "JetBrains Mono", monospace; font-size: 0.66rem; color: #94a3b8; }
      .wg-cta { text-align: right; font-family: "JetBrains Mono", monospace; font-size: 0.68rem; font-weight: 700; color: #e2e8f0; }

      /* =====================================================================
         STYLE 21: WALKTHROUGH ZOOM (ARCHITECTURAL MULTI-ROOM FLYTHROUGH)
         ===================================================================== */
      .wz-wrap {
        position: fixed; inset: 0; background: #05070e; overflow: hidden; perspective: 1300px;
      }
      .wz-room {
        position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
        overflow: hidden; will-change: transform, opacity, filter;
        transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease, filter 0.65s ease;
        opacity: 0; pointer-events: none;
      }
      .wz-room.state-ahead  { transform: scale(0.56) translateZ(-260px); opacity: 0; filter: blur(10px); }
      .wz-room.state-active { transform: scale(1.0) translateZ(0px); opacity: 1; filter: blur(0px); pointer-events: auto; z-index: 10; }
      .wz-room.state-passed { transform: scale(2.65) translateZ(340px); opacity: 0; filter: blur(14px); }

      .wz-arch-bg {
        position: absolute; inset: -6%; z-index: 1; will-change: transform;
        transition: transform 0.12s linear;
      }
      .wz-arch-bg svg { width: 100%; height: 100%; display: block; }
      .wz-room-content {
        position: relative; z-index: 5; width: min(1040px, 92vw);
        display: flex; flex-direction: column; align-items: center; gap: 20px;
        text-align: center; padding: 0 12px 60px;
      }
      .wz-room-kicker {
        font-family: "JetBrains Mono", monospace; font-size: 0.66rem; letter-spacing: 0.22em;
        color: #67e8f9; padding: 5px 14px; border-radius: 999px;
        background: rgba(6, 9, 18, 0.68); border: 1px solid rgba(103, 232, 249, 0.35);
        backdrop-filter: blur(10px);
      }
      .wz-room-title {
        font-family: "Cormorant Garamond", Georgia, serif; font-size: clamp(2.5rem, 6.2vw, 5.2rem);
        font-weight: 600; line-height: 0.96; color: #ffffff;
        text-shadow: 0 14px 45px rgba(0, 0, 0, 0.72);
      }
      .wz-exhibits {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 16px; width: 100%; max-width: 920px; margin-top: 6px;
      }
      .wz-exhibit {
        text-align: left; padding: 18px 20px; border-radius: 16px; cursor: pointer;
        background: rgba(10, 14, 24, 0.74); border: 1px solid rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); color: #f8fafc;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
        transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease;
      }
      .wz-exhibit:hover {
        transform: translateY(-5px) scale(1.02); border-color: #67e8f9;
        background: rgba(15, 23, 42, 0.9);
      }
      .wz-enter-btn {
        padding: 13px 30px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.38);
        background: rgba(255, 255, 255, 0.14); color: #ffffff; backdrop-filter: blur(14px);
        font-family: "JetBrains Mono", monospace; font-size: 0.74rem; font-weight: 700;
        letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer;
        transition: all 0.2s ease;
      }
      .wz-enter-btn:hover { background: #ffffff; color: #05070e; transform: scale(1.04); }

      .wz-nav-dock {
        position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 30;
        display: flex; align-items: center; gap: 6px; padding: 6px; border-radius: 999px;
        background: rgba(8, 11, 20, 0.84); border: 1px solid rgba(255, 255, 255, 0.18);
        backdrop-filter: blur(16px); max-width: 94vw; overflow-x: auto;
      }
      .wz-room-pill {
        border: none; background: transparent; color: #cbd5e1; padding: 7px 14px;
        border-radius: 999px; font-family: "JetBrains Mono", monospace; font-size: 0.64rem;
        font-weight: 700; white-space: nowrap; cursor: pointer; transition: all 0.16s ease;
      }
      .wz-room-pill.active, .wz-room-pill:hover { background: #ffffff; color: #060812; }

      @media (max-width: 900px) {
        .gc-stamp { grid-template-columns: 1fr; height: auto; max-height: calc(100vh - 96px); overflow-y: auto; }
        .gc-grid-shell { max-height: 360px; }
        .bf-spread { grid-template-columns: 1fr; height: 82vh; }
        .bf-page-left { border-right: none; border-bottom: 1px solid rgba(28, 25, 23, 0.14); }
        .wg-hero { grid-template-columns: 1fr; }
        .wg-row { grid-template-columns: 44px 1fr 90px; }
        .wg-row .wg-tags { display: none; }
      }
    `;
    document.head.appendChild(s);
  }
  injectBatch2Styles();

  /* ===========================================================================
     STYLE 17: FLORAL SCRAMBLE (DUAL-LAYER BOTANICAL SPRING PHYSICS)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "floral-scramble",
    name: "Floral Scramble",
    tagline: "Dual-Layer Botanical Meadow Dodging Your Cursor",
    theme: "light",
    mount(host, api) {
      GL().applyThemeAndHash("light", "floral-scramble");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#15803d", "#ec4899");

      host.innerHTML = `
        <div class="fs-wrap" id="fsWrap">
          <div class="fs-clouds" aria-hidden="true">
            <div class="fs-cloud" style="top:8%;width:380px;height:110px;animation-duration:54s;animation-delay:-12s;"></div>
            <div class="fs-cloud" style="top:20%;width:480px;height:130px;animation-duration:68s;animation-delay:-35s;"></div>
            <div class="fs-cloud" style="top:14%;width:300px;height:95px;animation-duration:44s;animation-delay:-22s;"></div>
          </div>

          <div class="fs-flower-back" id="fsBack"></div>

          <div class="fs-headline-layer">
            <div class="fs-kicker">STYLE 17 // AVINABA MAITY — LIVING INTERFACES</div>
            <h1 class="fs-serif">Your systems would<br /><em>rather be alive.</em></h1>
            <p class="fs-sub">Sweep your cursor or finger through the meadow—two depth layers of flowers scatter around the type and spring gently back.</p>
          </div>

          <div class="fs-hills" aria-hidden="true">
            <svg viewBox="0 0 1440 360" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4ade80"/><stop offset="100%" stop-color="#15803d"/></linearGradient>
                <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#22c55e"/><stop offset="100%" stop-color="#14532d"/></linearGradient>
              </defs>
              <path d="M0 165 Q 320 45 720 138 T 1440 115 L 1440 360 L 0 360 Z" fill="url(#hillBack)" opacity="0.92"/>
              <path d="M0 235 Q 420 120 880 210 T 1440 185 L 1440 360 L 0 360 Z" fill="url(#hillFront)"/>
            </svg>
          </div>

          <div class="fs-flower-front" id="fsFront"></div>
          <div class="fs-dock" id="fsDock"></div>
        </div>
      `;

      const backHost = host.querySelector("#fsBack");
      const frontHost = host.querySelector("#fsFront");
      const dock = host.querySelector("#fsDock");

      ITEMS.forEach((it) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "fs-pill";
        b.textContent = it.title.split("—")[0].split("(")[0].trim();
        b.addEventListener("click", () => api.openItem(it));
        dock.appendChild(b);
      });

      const FLOWER_PAL = [
        ["#fb7185", "#fde047", "#be123c"], ["#f472b6", "#fef08a", "#9d174d"],
        ["#fde047", "#f97316", "#ca8a04"], ["#ffffff", "#f59e0b", "#cbd5e1"],
        ["#c084fc", "#fde047", "#7e22ce"], ["#fb923c", "#fffbeb", "#c2410c"]
      ];

      function buildFlowerSvg(size, palIdx, petals) {
        const [pCol, cCol, strokeCol] = FLOWER_PAL[palIdx % FLOWER_PAL.length];
        let pHtml = "";
        for (let i = 0; i < petals; i++) {
          const deg = (i / petals) * 360;
          pHtml += `<ellipse cx="50" cy="24" rx="${petals > 7 ? 10 : 14}" ry="21" fill="${pCol}" stroke="${strokeCol}" stroke-width="1.2" transform="rotate(${deg} 50 50)" />`;
        }
        return `
          <svg width="${size}" height="${size}" viewBox="0 0 100 100">
            <ellipse cx="26" cy="76" rx="18" ry="8" fill="#15803d" transform="rotate(-32 26 76)" />
            <ellipse cx="74" cy="76" rx="18" ry="8" fill="#16a34a" transform="rotate(32 74 76)" />
            ${pHtml}
            <circle cx="50" cy="50" r="14" fill="${cCol}" stroke="${strokeCol}" stroke-width="1.5" />
            <circle cx="50" cy="50" r="6" fill="${strokeCol}" opacity="0.55" />
          </svg>
        `;
      }

      const flowers = [];
      const TOTAL = 28;
      for (let i = 0; i < TOTAL; i++) {
        const isFront = i % 2 === 0;
        const size = isFront ? 76 + (i % 5) * 16 : 64 + (i % 4) * 14;
        const el = document.createElement("div");
        el.className = "fs-flower";
        el.innerHTML = buildFlowerSvg(size, i, 5 + (i % 4));
        (isFront ? frontHost : backHost).appendChild(el);

        // Cluster organically around the headline & along the lower rolling meadow
        const rx = 0.08 + ((i * 0.193) % 0.84);
        const ry = i < 16 ? (0.20 + ((i * 0.271) % 0.56)) : (0.62 + ((i * 0.137) % 0.24));
        flowers.push({
          el, size, rx, ry,
          hx: rx * window.innerWidth, hy: ry * window.innerHeight,
          x: rx * window.innerWidth, y: ry * window.innerHeight,
          vx: 0, vy: 0, rot: (Math.random() - 0.5) * 30, vRot: 0,
          phase: Math.random() * 6.28, depth: isFront ? 1.25 : 0.78
        });
      }

      let mx = -999, my = -999, lastTick = 0, paused = false, rafId = null;

      const onPointer = (cx, cy) => { mx = cx; my = cy; };
      const onMove = (e) => { if (!paused) onPointer(e.clientX, e.clientY); };
      const onTM = (e) => { if (!paused && e.touches[0]) onPointer(e.touches[0].clientX, e.touches[0].clientY); };
      const onLeave = () => { mx = -999; my = -999; };
      const onClick = (e) => {
        if (paused || e.target.closest(".fs-dock, .top-hud")) return;
        api.SFX.tick(3);
        flowers.forEach((f) => {
          const dx = f.x - e.clientX, dy = f.y - e.clientY;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 340) {
            const p = (1 - d / 340) * 26 * f.depth;
            f.vx += (dx / d) * p; f.vy += (dy / d) * p; f.vRot += (Math.random() - 0.5) * 18;
          }
        });
      };
      const onResize = () => {
        flowers.forEach((f) => { f.hx = f.rx * window.innerWidth; f.hy = f.ry * window.innerHeight; });
      };

      host.querySelector("#fsWrap").addEventListener("click", onClick);
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchmove", onTM, { passive: true });
      window.addEventListener("mouseleave", onLeave);
      window.addEventListener("touchend", onLeave);
      window.addEventListener("resize", onResize);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;
        let scatteredAny = false;

        for (const f of flowers) {
          const swayX = Math.sin(t * 1.15 + f.phase) * 12;
          const swayY = Math.cos(t * 0.95 + f.phase) * 8;
          const tx = f.hx + swayX, ty = f.hy + swayY;

          // Spring pull back toward resting meadow coordinate
          f.vx += (tx - f.x) * 0.042;
          f.vy += (ty - f.y) * 0.042;

          // Cursor scramble repulsion
          const dx = f.x - mx, dy = f.y - my;
          const dist = Math.hypot(dx, dy);
          const repRad = 185 * f.depth;
          if (dist < repRad && dist > 0.5) {
            const force = Math.pow(1 - dist / repRad, 1.5) * 22 * f.depth;
            f.vx += (dx / dist) * force;
            f.vy += (dy / dist) * force;
            f.vRot += (dx > 0 ? 1 : -1) * force * 0.6;
            if (force > 8) scatteredAny = true;
          }

          f.vx *= 0.84; f.vy *= 0.84;
          f.x += f.vx; f.y += f.vy;
          f.vRot += (0 - f.rot) * 0.035;
          f.vRot *= 0.86;
          f.rot += f.vRot;

          const spd = Math.hypot(f.vx, f.vy);
          const sc = 1 + Math.min(0.24, spd * 0.012);
          f.el.style.transform = `translate3d(${(f.x - f.size * 0.5).toFixed(1)}px, ${(f.y - f.size * 0.5).toFixed(1)}px, 0) rotate(${f.rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        }

        if (scatteredAny && ts - lastTick > 220) { lastTick = ts; api.SFX.tick(Math.floor(ts) % 5); }
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          host.querySelector("#fsWrap")?.removeEventListener("click", onClick);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchmove", onTM);
          window.removeEventListener("mouseleave", onLeave);
          window.removeEventListener("touchend", onLeave);
          window.removeEventListener("resize", onResize);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 18: GRID COLLAGE (POSTAGE-STAMP POSTER + 3D FLIPPING me.jpeg TILES)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "grid-collage",
    name: "Grid Collage",
    tagline: "Perforated Postage Poster & 3D-Flipping Portrait Tiles",
    theme: "dark",
    mount(host, api) {
      GL().applyThemeAndHash("dark", "grid-collage");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#3b82f6", "#f4f3ee");

      host.innerHTML = `
        <div class="gc-wrap">
          <div class="gc-stamp">
            <div class="gc-left">
              <div>
                <div class="gc-top-meta">
                  <span>AVINABA MAITY // KOLKATA</span>
                  <span style="color:#60a5fa;font-weight:700;">26 PORTFOLIO</span>
                </div>
                <h1 class="gc-big-title">AVINABA,<br />PIECE BY<br /><span>PIECE.</span></h1>
                <p style="font-size:0.84rem;color:#94a3b8;line-height:1.6;max-width:380px;">
                  Sweep across the sliced portrait matrix to flip individual tiles into live engineering builds and UI/UX studies.
                </p>
              </div>

              <div>
                <div class="gc-active-box">
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.6rem;color:#60a5fa;letter-spacing:0.12em;" id="gcBadge">${ITEMS[0].badge}</div>
                  <div style="font-family:'Space Grotesk',sans-serif;font-size:1.12rem;font-weight:700;margin:4px 0;" id="gcTitle">${ITEMS[0].title}</div>
                  <div style="font-size:0.76rem;color:#cbd5e1;line-height:1.45;" id="gcDesc">${ITEMS[0].desc}</div>
                </div>
                <div class="gc-btn-row">
                  <button type="button" class="gc-btn primary" id="gcOpenBtn">${ITEMS[0].cta}</button>
                  <button type="button" class="gc-btn" id="gcWaveBtn">↻ Flip Wave</button>
                </div>
              </div>
            </div>

            <div class="gc-grid-shell" id="gcGrid"></div>
          </div>
        </div>
      `;

      const grid = host.querySelector("#gcGrid");
      const badgeEl = host.querySelector("#gcBadge");
      const titleEl = host.querySelector("#gcTitle");
      const descEl = host.querySelector("#gcDesc");
      const openBtn = host.querySelector("#gcOpenBtn");

      const COLS = 4, ROWS = 5;
      const ACCENT_BLUE = new Set([3, 12, 19]);
      const ACCENT_CREAM = new Set([0, 15]);
      const ACCENT_COLORS = ["#1d4ed8", "#7e22ce", "#0f766e", "#be123c", "#1e293b", "#4338ca"];

      let activeItem = ITEMS[0], paused = false;
      const tileNodes = [];
      const timers = [];

      function setPreview(item) {
        activeItem = item;
        badgeEl.textContent = item.badge;
        titleEl.textContent = item.title;
        descEl.textContent = item.desc;
        openBtn.textContent = item.cta;
      }

      for (let i = 0; i < COLS * ROWS; i++) {
        const col = i % COLS, row = Math.floor(i / COLS);
        const item = ITEMS[i % ITEMS.length];
        const tile = document.createElement("div");
        tile.className = "gc-tile" + ((col + row) % 2 === 1 ? " flip-x" : "");

        const bgX = (col / (COLS - 1)) * 100;
        const bgY = (row / (ROWS - 1)) * 100;
        const isBlue = ACCENT_BLUE.has(i);
        const isCream = ACCENT_CREAM.has(i);

        let frontCls = "gc-face gc-front";
        let frontStyle = `background-image:url('${api.DATA.PORTRAIT}');background-size:${COLS * 100}% ${ROWS * 100}%;background-position:${bgX}% ${bgY}%;filter:grayscale(1) contrast(1.12);`;
        let frontInner = "";

        if (isBlue) {
          frontCls += " accent-blue";
          frontStyle = "";
          frontInner = `<span>${item.level}</span><span style="font-size:0.74rem;">${String(i + 1).padStart(2, "0")} // SYS</span>`;
        } else if (isCream) {
          frontCls += " accent-cream";
          frontStyle = "";
          frontInner = `<span style="font-family:'JetBrains Mono',monospace;font-size:0.56rem;color:#2563eb;">MONARCH</span><span>${i === 0 ? "26'" : "UI/UX"}</span>`;
        }

        const backBg = ACCENT_COLORS[i % ACCENT_COLORS.length];
        const shortT = item.title.split("—")[0].split("(")[0].trim();

        tile.innerHTML = `
          <div class="gc-inner">
            <div class="${frontCls}" style="${frontStyle}">${frontInner}</div>
            <div class="gc-face gc-back" style="background:${backBg};">
              <span style="font-family:'JetBrains Mono',monospace;font-size:0.54rem;opacity:0.8;">${item.level}</span>
              <strong style="font-family:'Space Grotesk',sans-serif;font-size:0.78rem;line-height:1.15;">${shortT}</strong>
              <span style="font-family:'JetBrains Mono',monospace;font-size:0.52rem;opacity:0.85;">OPEN ↗</span>
            </div>
          </div>
        `;

        const triggerFlip = (duration = 2800) => {
          tile.classList.add("flipped");
          setPreview(item);
          clearTimeout(tile._t);
          tile._t = setTimeout(() => tile.classList.remove("flipped"), duration);
          timers.push(tile._t);
        };

        tile.addEventListener("mouseenter", () => { if (!paused) { api.SFX.tick(i % 6); triggerFlip(2600); } });
        tile.addEventListener("click", () => {
          if (tile.classList.contains("flipped")) api.openItem(item);
          else { api.SFX.tick(i % 6); triggerFlip(3400); }
        });

        grid.appendChild(tile);
        tileNodes.push({ tile, item, triggerFlip });
      }

      const runWave = () => {
        api.SFX.swell();
        tileNodes.forEach((n, idx) => {
          const t1 = setTimeout(() => { if (!paused) n.triggerFlip(1800); }, idx * 45);
          timers.push(t1);
        });
      };

      host.querySelector("#gcWaveBtn").addEventListener("click", runWave);
      openBtn.addEventListener("click", () => api.openItem(activeItem));

      // Gentle ambient tile flip every 2.2s so the collage breathes alive
      const ambientInt = setInterval(() => {
        if (paused) return;
        const pick = tileNodes[Math.floor(Math.random() * tileNodes.length)];
        if (pick && !pick.tile.classList.contains("flipped")) pick.triggerFlip(2000);
      }, 2200);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          clearInterval(ambientInt);
          timers.forEach((t) => clearTimeout(t));
          tileNodes.forEach((n) => clearTimeout(n.tile._t));
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 19: BOOK FLIP (EDITORIAL HARDCOVER LIBRARY + 3D OPEN BOOK SPREAD)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "book-flip",
    name: "Book Flip",
    tagline: "Hardcover Library Shelf & 3D Hinged Open Spread",
    theme: "light",
    mount(host, api) {
      GL().applyThemeAndHash("light", "book-flip");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#9a3412", "#1c1917");

      const CLOTH = [
        ["#1e3a5f", "#0f233d"], ["#7f1d1d", "#450a0a"], ["#14532d", "#052e16"],
        ["#4c1d95", "#2e1065"], ["#78350f", "#451a03"], ["#1f2937", "#030712"],
        ["#831843", "#500724"], ["#164e63", "#083344"], ["#3f6212", "#1a2e05"],
        ["#312e81", "#1e1b4b"], ["#9a3412", "#431407"], ["#27272a", "#09090b"]
      ];

      host.innerHTML = `
        <div class="bf-wrap">
          <div class="bf-header">
            <div class="bf-eyebrow">STYLE 19 // COLLECTED ARCHIVE — 12 HARDCOVER VOLUMES</div>
            <h1 class="bf-h1">The Works of Avinaba Maity</h1>
          </div>

          <div class="bf-shelf-stage">
            <div class="bf-books-row" id="bfRow"></div>
            <div class="bf-wood-shelf"></div>
          </div>

          <div class="bf-footer-hint">HOVER ANY SPINE TO PIVOT COVER • CLICK TO FLIP OPEN THE EDITION</div>

          <div class="bf-spread-backdrop" id="bfBackdrop">
            <div class="bf-spread" id="bfSpread">
              <div class="bf-page bf-page-left">
                <div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.64rem;letter-spacing:0.16em;color:#78716c;" id="bfChap">VOLUME 01</div>
                  <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.9rem,3.6vw,3rem);line-height:1.02;margin:10px 0 14px;" id="bfTitle"></h2>
                  <p style="font-size:0.9rem;line-height:1.75;color:#44403c;" id="bfDesc"></p>
                  <div style="margin-top:20px;padding-top:16px;border-top:1px solid rgba(28,25,23,0.14);font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:#57534e;line-height:1.8;">
                    <div><strong>STACK:</strong> <span id="bfTags"></span></div>
                    <div><strong>SPINE LEVEL:</strong> <span id="bfLevel"></span></div>
                    <div><strong>PUBLISHER:</strong> DEVIL-MONARCH PRESS · KOLKATA</div>
                  </div>
                </div>
                <div style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap;">
                  <button type="button" class="bf-spread-btn" id="bfCloseBtn">← Shelf</button>
                  <button type="button" class="bf-spread-btn" id="bfPrevVol">‹ Prev</button>
                  <button type="button" class="bf-spread-btn" id="bfNextVol">Next ›</button>
                </div>
              </div>

              <div class="bf-page bf-page-right">
                <div id="bfRightArt" style="flex:1;border-radius:8px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;color:#fff;position:relative;overflow:hidden;min-height:220px;"></div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;gap:10px;">
                  <span style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:0.95rem;color:#57534e;">First Digital Edition, 2026</span>
                  <button type="button" class="bf-spread-btn solid" id="bfLaunchBtn">Launch Build ↗</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      const row = host.querySelector("#bfRow");
      const backdrop = host.querySelector("#bfBackdrop");
      const rightArt = host.querySelector("#bfRightArt");
      let openIdx = -1;

      function openBook(idx) {
        openIdx = (idx + ITEMS.length) % ITEMS.length;
        const it = ITEMS[openIdx];
        const [c1, c2] = CLOTH[openIdx % CLOTH.length];
        api.SFX.swell();

        host.querySelector("#bfChap").textContent = `VOLUME ${String(openIdx + 1).padStart(2, "0")} OF ${ITEMS.length} // ${it.badge}`;
        host.querySelector("#bfTitle").textContent = it.title;
        host.querySelector("#bfDesc").textContent = it.desc;
        host.querySelector("#bfTags").textContent = it.tags;
        host.querySelector("#bfLevel").textContent = it.level;
        host.querySelector("#bfLaunchBtn").textContent = it.cta;

        rightArt.style.background = `linear-gradient(145deg, ${c1}, ${c2})`;
        rightArt.innerHTML = `
          <div style="position:absolute;inset:0;opacity:0.45;pointer-events:none;">${it.motif || ""}</div>
          <div style="position:relative;z-index:2;font-family:'JetBrains Mono',monospace;font-size:0.65rem;letter-spacing:0.16em;color:#fde68a;">PLATE ${String(openIdx + 1).padStart(2, "0")}</div>
          <div style="position:relative;z-index:2;">
            <div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:2.2rem;line-height:1;">${it.title.split("—")[0].trim()}</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;opacity:0.8;margin-top:8px;">AVINABA MAITY // ARCHIVE</div>
          </div>
        `;
        backdrop.classList.add("open");
      }

      function closeBook() {
        openIdx = -1;
        backdrop.classList.remove("open");
      }

      ITEMS.forEach((it, i) => {
        const [c1, c2] = CLOTH[i % CLOTH.length];
        const shortT = it.title.split("—")[0].split("(")[0].trim();
        const book = document.createElement("div");
        book.className = "bf-book";
        book.style.height = `${248 + (i % 4) * 14}px`;
        book.innerHTML = `
          <div class="bf-spine" style="background:linear-gradient(90deg, ${c2}, ${c1} 45%, ${c2});">
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.56rem;color:#fde68a;">${String(i + 1).padStart(2, "0")}</span>
            <span class="bf-spine-band"></span>
            <span class="bf-spine-title">${shortT}</span>
            <span class="bf-spine-band"></span>
            <span style="font-family:'JetBrains Mono',monospace;font-size:0.52rem;opacity:0.7;">AM</span>
          </div>
          <div class="bf-cover" style="height:100%;background:linear-gradient(155deg, ${c1}, ${c2});">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.55rem;letter-spacing:0.14em;color:#fde68a;">VOL. ${String(i + 1).padStart(2, "0")} // ${it.level}</div>
            <div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.45rem;font-weight:700;line-height:1.05;">${shortT}</div>
              <div style="width:36px;height:2px;background:#fde68a;margin:10px 0;"></div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:0.54rem;opacity:0.8;">${it.badge}</div>
            </div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.56rem;opacity:0.75;">CLICK TO OPEN →</div>
          </div>
        `;
        book.addEventListener("mouseenter", () => api.SFX.tick(i % 6));
        book.addEventListener("click", () => openBook(i));
        row.appendChild(book);
      });

      host.querySelector("#bfCloseBtn").addEventListener("click", closeBook);
      host.querySelector("#bfPrevVol").addEventListener("click", () => openBook(openIdx - 1));
      host.querySelector("#bfNextVol").addEventListener("click", () => openBook(openIdx + 1));
      host.querySelector("#bfLaunchBtn").addEventListener("click", () => { if (openIdx >= 0) api.openItem(ITEMS[openIdx]); });
      backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeBook(); });

      return {
        pause() {},
        resume() {},
        destroy() { host.innerHTML = ""; }
      };
    }
  });

  /* ===========================================================================
     STYLE 20: WARPED GRID (THREE.JS GRAVITY-WELL WIREFRAME + STUDIO LEDGER)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "warped-grid",
    name: "Warped Grid",
    tagline: "3D Gravity-Well Wireframe & Studio Index",
    theme: "dark",
    mount(host, api) {
      GL().applyThemeAndHash("dark", "warped-grid");
      const ITEMS = api.DATA.ITEMS;
      api.setAccent("#67e8f9", "#818cf8");

      host.innerHTML = `
        <div class="wg-wrap" id="wgWrap">
          <div id="wgCanvas" class="wg-canvas"></div>
          <div class="wg-scroll" id="wgScroll">
            <div class="wg-inner">
              <section class="wg-hero">
                <div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;letter-spacing:0.18em;color:#67e8f9;margin-bottom:12px;">STYLE 20 // GRAVITY-WELL STUDIO INDEX</div>
                  <h1 class="wg-h1">I design software.<br />Then I build it.</h1>
                  <p style="margin-top:14px;color:#94a3b8;font-size:0.9rem;max-width:520px;line-height:1.6;">
                    Move your cursor to bend the wireframe spacetime grid underneath; hover any row to inspect its module preview or click to launch live.
                  </p>
                </div>

                <div class="wg-preview-card">
                  <div class="wg-preview-art" id="wgPrevArt"></div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.6rem;color:#67e8f9;" id="wgPrevBadge"></div>
                  <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;margin:3px 0;" id="wgPrevTitle"></div>
                  <div style="font-size:0.76rem;color:#94a3b8;line-height:1.45;" id="wgPrevDesc"></div>
                </div>
              </section>

              <div class="wg-ledger" id="wgLedger"></div>
            </div>
          </div>
        </div>
      `;

      const canvasHost = host.querySelector("#wgCanvas");
      const ledger = host.querySelector("#wgLedger");
      const prevArt = host.querySelector("#wgPrevArt");
      const prevBadge = host.querySelector("#wgPrevBadge");
      const prevTitle = host.querySelector("#wgPrevTitle");
      const prevDesc = host.querySelector("#wgPrevDesc");

      let scene, camera, renderer, meshMat, pulseTime = -99, paused = false, rafId = null;
      const mouseWorld = new THREE.Vector2(99, 99), mouseSmooth = new THREE.Vector2(99, 99);
      const pulseOrigin = new THREE.Vector2(0, 0);

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0, 14.5);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        const geo = new THREE.PlaneGeometry(34, 22, 64, 42);
        meshMat = new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector2(99, 99) },
            uPulseOrigin: { value: new THREE.Vector2(0, 0) },
            uPulseAge: { value: 99.0 }
          },
          vertexShader: `
            uniform float uTime, uPulseAge;
            uniform vec2 uMouse, uPulseOrigin;
            varying float vWell;
            varying float vWave;
            void main() {
              vec3 p = position;
              vec2 d = p.xy - uMouse;
              float dist = length(d);
              // Deep 3D gravity funnel directly under cursor
              float well = exp(-dist * dist * 0.085);
              p.z -= well * 3.8;
              p.xy -= normalize(d + vec2(0.0001)) * well * 0.85;

              // Concentric click/hover shockwave ripple
              float dp = length(p.xy - uPulseOrigin);
              float ring = exp(-pow(dp - uPulseAge * 12.0, 2.0) * 0.55) * exp(-uPulseAge * 1.4);
              p.z += sin((dp - uPulseAge * 12.0) * 3.5) * ring * 1.4;

              // Subtle breathing spacetime undulation
              p.z += sin(p.x * 0.35 + uTime * 0.8) * cos(p.y * 0.35 - uTime * 0.6) * 0.16;

              vWell = well;
              vWave = ring;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
            }
          `,
          fragmentShader: `
            varying float vWell, vWave;
            void main() {
              vec3 base = vec3(0.14, 0.18, 0.28);
              vec3 wellCol = vec3(0.32, 0.86, 0.98);
              vec3 waveCol = vec3(0.75, 0.48, 0.98);
              vec3 col = base + wellCol * vWell * 1.15 + waveCol * vWave * 1.4;
              float alpha = clamp(0.24 + vWell * 0.68 + vWave * 0.65, 0.0, 0.96);
              gl_FragColor = vec4(col, alpha);
            }
          `,
          wireframe: true, transparent: true, depthWrite: false
        });
        scene.add(new THREE.Mesh(geo, meshMat));
      }

      function setPreview(item, i) {
        prevArt.style.background = item.bg;
        prevArt.innerHTML = `<div style="position:absolute;inset:0;opacity:0.75;">${item.motif || ""}</div>`;
        prevBadge.textContent = `${String(i + 1).padStart(2, "0")}/${ITEMS.length} · ${item.badge}`;
        prevTitle.textContent = item.title;
        prevDesc.textContent = item.desc;
      }

      function firePulse(cx, cy) {
        pulseOrigin.set(((cx / window.innerWidth) * 2 - 1) * 14, -((cy / window.innerHeight) * 2 - 1) * 8.5);
        pulseTime = performance.now() * 0.001;
      }

      ITEMS.forEach((item, i) => {
        const row = document.createElement("div");
        row.className = "wg-row" + (i === 0 ? " active" : "");
        row.innerHTML = `
          <span class="wg-idx">${String(i + 1).padStart(2, "0")}</span>
          <span class="wg-name">${item.title}</span>
          <span class="wg-tags">${item.tags}</span>
          <span class="wg-cta">${item.cta}</span>
        `;
        row.addEventListener("mouseenter", (e) => {
          ledger.querySelectorAll(".wg-row").forEach((r) => r.classList.remove("active"));
          row.classList.add("active");
          setPreview(item, i);
          firePulse(e.clientX, e.clientY);
          api.SFX.tick(i % 6);
        });
        row.addEventListener("click", (e) => {
          firePulse(e.clientX, e.clientY);
          api.openItem(item);
        });
        ledger.appendChild(row);
      });
      setPreview(ITEMS[0], 0);

      const onMove = (e) => {
        if (paused) return;
        mouseWorld.set(((e.clientX / window.innerWidth) * 2 - 1) * 14.5, -((e.clientY / window.innerHeight) * 2 - 1) * 8.8);
      };
      const onTM = (e) => {
        if (paused || !e.touches[0]) return;
        mouseWorld.set(((e.touches[0].clientX / window.innerWidth) * 2 - 1) * 14.5, -((e.touches[0].clientY / window.innerHeight) * 2 - 1) * 8.8);
      };
      const onDown = (e) => { if (!paused) firePulse(e.clientX, e.clientY); };
      const onResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchmove", onTM, { passive: true });
      window.addEventListener("mousedown", onDown);
      window.addEventListener("resize", onResize);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;
        mouseSmooth.lerp(mouseWorld, 0.14);
        if (meshMat) {
          meshMat.uniforms.uTime.value = t;
          meshMat.uniforms.uMouse.value.copy(mouseSmooth);
          meshMat.uniforms.uPulseOrigin.value.copy(pulseOrigin);
          meshMat.uniforms.uPulseAge.value = Math.max(0, t - pulseTime);
        }
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchmove", onTM);
          window.removeEventListener("mousedown", onDown);
          window.removeEventListener("resize", onResize);
          GL().disposeThree(scene, renderer);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 21: WALKTHROUGH ZOOM (ARCHITECTURAL MULTI-ROOM 3D FLYTHROUGH)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "walkthrough-zoom",
    name: "Walkthrough Zoom",
    tagline: "Fly Through Twilight Pavilion into 4 Interactive Rooms",
    theme: "dark",
    mount(host, api) {
      GL().applyThemeAndHash("dark", "walkthrough-zoom");
      const ITEMS = api.DATA.ITEMS;
      const byId = (id) => ITEMS.find((x) => x.id === id) || ITEMS[0];
      api.setAccent("#67e8f9", "#f59e0b");

      const ROOMS = [
        {
          short: "00 Pavilion",
          kicker: "EXTERIOR // TWILIGHT GLASS PAVILION",
          title: "Enter the Architecture.",
          accent: "#f59e0b",
          items: [],
          archSvg: `
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="wzSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090d1f"/><stop offset="52%" stop-color="#1e294f"/><stop offset="100%" stop-color="#060812"/></linearGradient>
                <radialGradient id="wzWarm" cx="50%" cy="48%" r="36%"><stop offset="0%" stop-color="#f59e0b" stop-opacity="0.48"/><stop offset="100%" stop-color="#090d1f" stop-opacity="0"/></radialGradient>
              </defs>
              <rect width="1600" height="900" fill="url(#wzSky)"/>
              <rect width="1600" height="900" fill="url(#wzWarm)"/>
              <!-- Twilight Reflective Lake -->
              <rect y="640" width="1600" height="260" fill="#070b18"/>
              <line x1="0" y1="640" x2="1600" y2="640" stroke="rgba(251,191,36,0.32)" stroke-width="2"/>
              <ellipse cx="800" cy="720" rx="420" ry="38" fill="rgba(251,191,36,0.12)"/>
              <!-- Cantilevered Glass Pavilion Structure -->
              <rect x="260" y="210" width="1080" height="28" fill="#0b0e17"/>
              <rect x="300" y="238" width="1000" height="402" fill="rgba(254,215,170,0.08)" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
              <!-- Interior Vertical Glass Mullions & Warm Doorway Portal -->
              <line x1="560" y1="238" x2="560" y2="640" stroke="#090b12" stroke-width="10"/>
              <line x1="1040" y1="238" x2="1040" y2="640" stroke="#090b12" stroke-width="10"/>
              <rect x="660" y="300" width="280" height="340" fill="rgba(251,191,36,0.16)" stroke="rgba(253,224,71,0.55)" stroke-width="2"/>
            </svg>
          `
        },
        {
          short: "01 Kernel Vault",
          kicker: "ROOM 01 // LOW-LEVEL SYSTEMS & HYPERVISOR",
          title: "The Kernel Vault",
          accent: "#10b981",
          items: [byId("systems"), byId("kvm"), byId("net-lab")],
          archSvg: `
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
              <rect width="1600" height="900" fill="#040908"/>
              <polygon points="0,0 320,170 320,730 0,900" fill="#081412" stroke="rgba(16,185,129,0.22)"/>
              <polygon points="1600,0 1280,170 1280,730 1600,900" fill="#081412" stroke="rgba(16,185,129,0.22)"/>
              <polygon points="0,900 320,730 1280,730 1600,900" fill="#06100e"/>
              <rect x="320" y="170" width="960" height="560" fill="#050c0a" stroke="rgba(16,185,129,0.32)" stroke-width="2"/>
              <circle cx="800" cy="450" r="240" fill="none" stroke="rgba(16,185,129,0.18)" stroke-dasharray="10 8" stroke-width="2"/>
            </svg>
          `
        },
        {
          short: "02 AI Observatory",
          kicker: "ROOM 02 // NEURAL NETWORKS & PYTHON WASM",
          title: "The AI Observatory",
          accent: "#38bdf8",
          items: [byId("ai-lab"), byId("ide")],
          archSvg: `
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
              <defs><radialGradient id="wzObs" cx="50%" cy="35%" r="55%"><stop offset="0%" stop-color="#0c4a6e" stop-opacity="0.65"/><stop offset="100%" stop-color="#040712"/></radialGradient></defs>
              <rect width="1600" height="900" fill="url(#wzObs)"/>
              <ellipse cx="800" cy="140" rx="580" ry="180" fill="none" stroke="rgba(56,189,248,0.28)" stroke-width="2"/>
              <ellipse cx="800" cy="780" rx="680" ry="120" fill="rgba(14,165,233,0.08)" stroke="rgba(56,189,248,0.22)"/>
              <line x1="220" y1="140" x2="120" y2="780" stroke="rgba(56,189,248,0.16)" stroke-width="2"/>
              <line x1="1380" y1="140" x2="1480" y2="780" stroke="rgba(56,189,248,0.16)" stroke-width="2"/>
            </svg>
          `
        },
        {
          short: "03 UI/UX Atelier",
          kicker: "ROOM 03 // FOUR LIVE DESIGN LANGUAGES",
          title: "The UI/UX Atelier",
          accent: "#e879f9",
          items: [byId("ui-aurelia"), byId("ui-kuro"), byId("ui-solstice"), byId("ui-linearis")],
          archSvg: `
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
              <defs><linearGradient id="wzAt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#171126"/><stop offset="50%" stop-color="#0c0a16"/><stop offset="100%" stop-color="#1c1124"/></linearGradient></defs>
              <rect width="1600" height="900" fill="url(#wzAt)"/>
              <rect x="220" y="120" width="1160" height="660" fill="none" stroke="rgba(232,121,249,0.26)" stroke-width="2"/>
              <line x1="0" y1="0" x2="220" y2="120" stroke="rgba(232,121,249,0.2)"/>
              <line x1="1600" y1="0" x2="1380" y2="120" stroke="rgba(232,121,249,0.2)"/>
              <line x1="0" y1="900" x2="220" y2="780" stroke="rgba(232,121,249,0.2)"/>
              <line x1="1600" y1="900" x2="1380" y2="780" stroke="rgba(232,121,249,0.2)"/>
            </svg>
          `
        },
        {
          short: "04 3D Lounge",
          kicker: "ROOM 04 // WORLDS, WEB OS & 15 GAMES",
          title: "The 3D Lounge",
          accent: "#fb7185",
          items: [byId("os"), byId("world"), byId("games")],
          archSvg: `
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
              <defs><radialGradient id="wzLn" cx="50%" cy="50%" r="58%"><stop offset="0%" stop-color="#4c0519" stop-opacity="0.55"/><stop offset="100%" stop-color="#05060b"/></radialGradient></defs>
              <rect width="1600" height="900" fill="url(#wzLn)"/>
              <polygon points="800,110 1320,760 280,760" fill="none" stroke="rgba(251,113,133,0.24)" stroke-width="2"/>
              <circle cx="800" cy="460" r="320" fill="none" stroke="rgba(103,232,249,0.16)" stroke-width="2"/>
            </svg>
          `
        }
      ];

      host.innerHTML = `<div class="wz-wrap" id="wzWrap"><div class="wz-nav-dock" id="wzDock"></div></div>`;
      const wrap = host.querySelector("#wzWrap");
      const dock = host.querySelector("#wzDock");
      const roomEls = [];

      let currRoom = 0, lastStepTs = 0, paused = false;

      function goRoom(next) {
        const clamped = Math.max(0, Math.min(ROOMS.length - 1, next));
        if (clamped === currRoom) return;
        currRoom = clamped;
        api.SFX.swell();
        api.setAccent(ROOMS[currRoom].accent, "#67e8f9");
        syncRooms();
      }

      function syncRooms() {
        roomEls.forEach((el, i) => {
          el.classList.remove("state-ahead", "state-active", "state-passed");
          if (i < currRoom) el.classList.add("state-passed");
          else if (i === currRoom) el.classList.add("state-active");
          else el.classList.add("state-ahead");
        });
        dock.querySelectorAll(".wz-room-pill").forEach((p, i) => p.classList.toggle("active", i === currRoom));
      }

      ROOMS.forEach((rm, i) => {
        const sec = document.createElement("section");
        sec.className = "wz-room " + (i === 0 ? "state-active" : "state-ahead");

        const exhibitsHtml = rm.items.length
          ? `<div class="wz-exhibits">${rm.items.map((it) => `
              <article class="wz-exhibit" data-id="${it.id}">
                <div style="font-family:'JetBrains Mono',monospace;font-size:0.6rem;color:${it.accentCss};letter-spacing:0.12em;">${it.badge}</div>
                <h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.12rem;margin:6px 0 6px;">${it.title}</h3>
                <p style="font-size:0.78rem;color:#cbd5e1;line-height:1.5;margin-bottom:12px;">${it.desc}</p>
                <div style="font-family:'JetBrains Mono',monospace;font-size:0.66rem;font-weight:700;color:#fff;">${it.cta}</div>
              </article>
            `).join("")}</div>`
          : `<p style="max-width:520px;color:#cbd5e1;font-size:0.94rem;line-height:1.65;">Walk straight through the glass pavilion into four curated engineering galleries. Scroll or click Enter to begin.</p>`;

        const nextAction = i < ROOMS.length - 1
          ? `<button type="button" class="wz-enter-btn" data-go="${i + 1}">${i === 0 ? "Enter Pavilion ↓" : `Walk to ${ROOMS[i + 1].short} ↓`}</button>`
          : `<button type="button" class="wz-enter-btn" data-go="0">↻ Return Outside</button>`;

        sec.innerHTML = `
          <div class="wz-arch-bg">${rm.archSvg}</div>
          <div class="wz-room-content">
            <span class="wz-room-kicker">${rm.kicker}</span>
            <h2 class="wz-room-title">${rm.title}</h2>
            ${exhibitsHtml}
            ${nextAction}
          </div>
        `;

        sec.querySelectorAll(".wz-exhibit").forEach((card) => {
          card.addEventListener("click", () => {
            const target = ITEMS.find((x) => x.id === card.dataset.id);
            if (target) api.openItem(target);
          });
        });
        sec.querySelector("[data-go]")?.addEventListener("click", (e) => goRoom(Number(e.currentTarget.dataset.go)));
        wrap.insertBefore(sec, dock);
        roomEls.push(sec);

        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "wz-room-pill" + (i === 0 ? " active" : "");
        pill.textContent = rm.short;
        pill.addEventListener("click", () => goRoom(i));
        dock.appendChild(pill);
      });

      const onWheel = (e) => {
        if (paused || Math.abs(e.deltaY) < 18) return;
        const now = performance.now();
        if (now - lastStepTs < 560) return;
        lastStepTs = now;
        goRoom(currRoom + (e.deltaY > 0 ? 1 : -1));
      };
      const onMove = (e) => {
        if (paused) return;
        const dx = (e.clientX / window.innerWidth - 0.5) * -28;
        const dy = (e.clientY / window.innerHeight - 0.5) * -18;
        const activeBg = roomEls[currRoom]?.querySelector(".wz-arch-bg");
        if (activeBg) activeBg.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.04)`;
      };
      let swipeY = null;
      const onTS = (e) => { if (!paused && e.touches[0]) swipeY = e.touches[0].clientY; };
      const onTE = (e) => {
        if (paused || swipeY === null || !e.changedTouches[0]) return;
        const dy = swipeY - e.changedTouches[0].clientY;
        if (Math.abs(dy) > 42) goRoom(currRoom + (dy > 0 ? 1 : -1));
        swipeY = null;
      };
      const onKey = (e) => {
        if (paused) return;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") goRoom(currRoom + 1);
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") goRoom(currRoom - 1);
      };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchstart", onTS, { passive: true });
      window.addEventListener("touchend", onTE);
      window.addEventListener("keydown", onKey);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchstart", onTS);
          window.removeEventListener("touchend", onTE);
          window.removeEventListener("keydown", onKey);
          host.innerHTML = "";
        }
      };
    }
  });
})();
