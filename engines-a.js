(() => {
  "use strict";

  window.STYLE_ENGINES = window.STYLE_ENGINES || [];

  /* Self-inject upgraded CSS for Pass 1 (Styles 01–06) */
  function injectPass1Upgrades() {
    if (document.getElementById("engines-a-v2-styles")) return;
    const s = document.createElement("style");
    s.id = "engines-a-v2-styles";
    s.textContent = `
      /* --- STYLE 02: LIQUID CURSOR REVEAL (EDITORIAL FRAME) --- */
      .lq-frame-corner {
        position: fixed; z-index: 26; font-family: "JetBrains Mono", monospace;
        font-size: 0.62rem; letter-spacing: 0.16em; color: rgba(255,255,255,0.72);
        pointer-events: none; text-shadow: 0 2px 10px rgba(0,0,0,0.85);
      }

      /* --- STYLE 03: 3D PAGE FLYTHROUGH (SHOPIFY EDITIONS RUNWAY) --- */
      .ft2-wrap {
        position: fixed; inset: 0; overflow: hidden;
        background: radial-gradient(circle at 50% 14%, #10193f 0%, #050712 58%, #020308 100%);
      }
      .ft2-bg { position: fixed; inset: 0; z-index: 1; pointer-events: none; }
      .ft2-sidebar {
        position: fixed; left: 26px; top: 50%; transform: translateY(-50%); z-index: 25;
        display: flex; flex-direction: column; gap: 10px; max-width: 190px;
      }
      .ft2-ch-btn {
        background: transparent; border: none; text-align: left; cursor: pointer;
        font-family: "JetBrains Mono", monospace; font-size: 0.66rem; letter-spacing: 0.1em;
        color: rgba(148, 163, 184, 0.72); padding: 4px 0; transition: all 0.16s ease;
        display: flex; align-items: center; gap: 7px;
      }
      .ft2-ch-btn:hover, .ft2-ch-btn.active { color: #ffffff; transform: translateX(4px); }
      .ft2-ch-btn.active::before {
        content: ""; width: 7px; height: 7px; border-radius: 50%;
        background: #818cf8; box-shadow: 0 0 12px #818cf8;
      }
      .ft2-viewport {
        position: fixed; inset: 0; z-index: 5; perspective: 1050px;
        perspective-origin: 50% 42%; display: flex; justify-content: center; align-items: center;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 14%, #000 84%, transparent 100%);
        mask-image: linear-gradient(180deg, transparent 0%, #000 14%, #000 84%, transparent 100%);
      }
      .ft2-highway {
        width: min(820px, 86vw); height: 110vh; position: relative;
        transform-style: preserve-3d; transform-origin: 50% 54%;
        will-change: transform; overflow: visible;
      }
      .ft2-ribbon {
        position: absolute; inset: -600px -36px -3400px -36px; z-index: 0; pointer-events: none;
        background: linear-gradient(180deg,
          rgba(37, 99, 235, 0.52) 0%,
          rgba(67, 56, 202, 0.62) 38%,
          rgba(126, 34, 206, 0.68) 72%,
          rgba(168, 85, 247, 0.45) 100%);
        border-left: 1.5px solid rgba(147, 197, 253, 0.45);
        border-right: 1.5px solid rgba(192, 132, 252, 0.45);
        box-shadow: 0 0 90px rgba(79, 70, 229, 0.28);
      }
      .ft2-conveyor {
        position: relative; z-index: 2; padding: 140px 18px 420px;
        will-change: transform; transform-style: preserve-3d;
      }
      .ft2-hero-card {
        padding: 34px 32px; border-radius: 22px; margin-bottom: 28px;
        background: rgba(8, 12, 30, 0.72); border: 1px solid rgba(191, 219, 254, 0.35);
        backdrop-filter: blur(10px); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
      }
      .ft2-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
      .ft2-card {
        padding: 22px; border-radius: 18px; cursor: pointer;
        background: rgba(9, 13, 28, 0.84); border: 1px solid rgba(191, 219, 254, 0.24);
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.45);
        transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
      }
      .ft2-card:hover { transform: translateZ(22px); border-color: #67e8f9; background: rgba(14, 20, 44, 0.94); }
      .ft2-hud-bot {
        position: fixed; left: 26px; right: 26px; bottom: 20px; z-index: 25;
        display: flex; justify-content: space-between; font-family: "JetBrains Mono", monospace;
        font-size: 0.65rem; letter-spacing: 0.14em; color: #93c5fd; pointer-events: none;
      }

      /* --- STYLE 04: OBJECT CLICK MOMENTUM (LUSION GALLERY FRAME) --- */
      .om2-wrap {
        position: fixed; inset: 0; background: #f4f4f2; color: #0b0b0e;
        padding: 78px clamp(14px, 3vw, 34px) 20px; display: flex; flex-direction: column; gap: 14px;
      }
      .om2-header {
        display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap;
        padding: 0 6px;
      }
      .om2-stage {
        position: relative; flex: 1; border-radius: 24px; overflow: hidden; cursor: pointer;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.18); transition: background 0.45s ease;
      }
      .om2-canvas { position: absolute; inset: 0; z-index: 2; }
      .om2-overlay-card {
        position: absolute; left: 20px; right: 20px; bottom: 18px; z-index: 10;
        padding: 16px 20px; border-radius: 18px;
        background: rgba(9, 11, 18, 0.86); border: 1px solid rgba(255, 255, 255, 0.16);
        backdrop-filter: blur(14px); color: #fff; cursor: default;
        display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap;
      }

      /* --- STYLE 05: PARTICLE DISINTEGRATION (IGLOO STUDIO PEDESTAL + 3D FACE) --- */
      .pd2-wrap {
        position: fixed; inset: 0;
        background: radial-gradient(circle at 50% 42%, #8c96a6 0%, #3a4352 38%, #10151f 78%, #07090f 100%);
      }
      .pd2-canvas { position: fixed; inset: 0; z-index: 2; cursor: crosshair; }
      .pd2-top {
        position: fixed; top: 80px; left: 50%; transform: translateX(-50%); z-index: 20;
        display: flex; flex-direction: column; align-items: center; gap: 8px;
      }
      .pd2-shapes {
        display: flex; gap: 5px; padding: 4px; border-radius: 999px;
        background: rgba(8, 11, 18, 0.72); border: 1px solid rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(12px);
      }
      .pd2-shape-btn {
        padding: 6px 13px; border-radius: 999px; border: none; background: transparent;
        color: #cbd5e1; font-family: "JetBrains Mono", monospace; font-size: 0.65rem; font-weight: 700;
        cursor: pointer; white-space: nowrap; transition: all 0.15s ease;
      }
      .pd2-shape-btn.active { background: #ffffff; color: #090b12; }
      .pd2-plinth-hud {
        position: fixed; left: 50%; bottom: 72px; transform: translateX(-50%); z-index: 15;
        padding: 6px 16px; border: 1px solid rgba(255, 255, 255, 0.28);
        background: rgba(10, 14, 22, 0.45); backdrop-filter: blur(8px);
        font-family: "JetBrains Mono", monospace; font-size: 0.64rem; letter-spacing: 0.16em;
        color: #e2e8f0; pointer-events: none; white-space: nowrap;
      }

      /* --- STYLE 06: GENIE SCROLL (BLACK STUDIO EDITORIAL POSTERS) --- */
      .gn2-root {
        position: fixed; inset: 0; background: #070709; color: #f4f4f2; overflow: hidden;
      }
      .gn2-side-left, .gn2-side-right {
        position: fixed; top: 94px; z-index: 25; font-family: "JetBrains Mono", monospace;
        font-size: 0.66rem; letter-spacing: 0.12em; line-height: 1.75; color: #a1a1aa;
      }
      .gn2-side-left { left: 26px; max-width: 170px; }
      .gn2-side-right { right: 26px; text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 5px; }
      .gn2-side-right button {
        background: none; border: none; color: #d4d4d8; font: inherit; cursor: pointer; padding: 1px 0;
      }
      .gn2-side-right button:hover { color: #fff; text-decoration: underline; }
      .gn2-scroller {
        position: fixed; inset: 0; overflow-y: auto; overflow-x: hidden;
        padding: 88px 16px 110px;
      }
      .gn2-column {
        width: min(560px, 90vw); margin: 0 auto; display: flex; flex-direction: column; gap: 22px;
      }
      .gn2-poster {
        background: #f4f4f1; color: #0a0a0c; border: 2px solid #0a0a0c;
        padding: 20px 22px 26px; cursor: pointer;
        transform-origin: center center; will-change: transform, clip-path, border-radius;
        box-shadow: 0 28px 65px rgba(0, 0, 0, 0.55);
      }
      .gn2-poster-top {
        display: flex; justify-content: space-between; align-items: flex-start; gap: 16px;
      }
      .gn2-art-box {
        width: 54%; aspect-ratio: 4 / 3; background: #101014; overflow: hidden; position: relative;
        border: 1px solid #18181b; display: flex; align-items: center; justify-content: center;
      }
      .gn2-num {
        font-family: "Space Grotesk", sans-serif; font-size: clamp(2rem, 4.5vw, 3.4rem);
        font-weight: 500; line-height: 0.9; color: #09090b;
      }
      .gn2-serif-title {
        font-family: "Cormorant Garamond", Georgia, serif; font-style: italic; font-weight: 600;
        font-size: clamp(2.5rem, 6vw, 4.3rem); line-height: 0.92; text-align: center;
        margin: 22px 0 18px; color: #09090b; letter-spacing: -0.02em;
      }
      .gn2-copy {
        max-width: 360px; margin: 0 auto; font-family: "JetBrains Mono", monospace;
        font-size: 0.62rem; line-height: 1.65; letter-spacing: 0.06em; text-transform: uppercase;
        color: #27272a; text-align: left;
      }
      .gn2-poster-foot {
        margin-top: 18px; padding-top: 12px; border-top: 1px solid rgba(10, 10, 12, 0.22);
        display: flex; justify-content: space-between; font-family: "JetBrains Mono", monospace;
        font-size: 0.64rem; font-weight: 700; color: #09090b;
      }

      @media (max-width: 960px) {
        .ft2-sidebar, .gn2-side-left, .gn2-side-right { display: none; }
        .ft2-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(s);
  }

  injectPass1Upgrades();

  /* ===========================================================================
     STYLE 01: ACTION SPIRAL (3D TRANSLUCENT HUMAN SPINE + SYNAPTIC TETHER)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "action-spiral",
    name: "Action Spiral",
    tagline: "3D Translucent Spine & Helical Works",
    theme: "dark",
    mount(host, api) {
      const ITEMS = api.DATA.ITEMS;
      host.innerHTML = `
        <div class="sp-canvas-wrap" id="spCanvasWrap"></div>
        <div class="sp-mist"></div>
        <aside class="sp-filter-hud">
          <div class="sp-filter-head">What are you looking for?</div>
          <div class="sp-filter-list" id="spFilterList">
            <button type="button" class="sp-filter-btn active" data-cat="all"><span>→</span> All Works (${ITEMS.length})</button>
            <button type="button" class="sp-filter-btn" data-cat="uiux"><span>→</span> UI/UX Pages (4)</button>
            <button type="button" class="sp-filter-btn" data-cat="systems"><span>→</span> Systems &amp; KVM</button>
            <button type="button" class="sp-filter-btn" data-cat="ai"><span>→</span> AI &amp; ML Labs</button>
            <button type="button" class="sp-filter-btn" data-cat="worlds"><span>→</span> 3D, OS &amp; Arcade</button>
          </div>
          <button type="button" class="sp-about-cta" id="spAboutBtn">About Me →</button>
        </aside>
        <div class="sp-rail" aria-hidden="true">
          <div class="sp-vert-badge" id="spRailVert">C3</div>
          <span id="spRailCurr">01</span>
          <div class="sp-rail-track"><div class="sp-rail-fill" id="spRailFill"></div></div>
          <span id="spRailTotal">${String(ITEMS.length).padStart(2, "0")}</span>
        </div>
        <div class="sp-scroll-hint">SCROLL OR DRAG TO SPIRAL ↓</div>
        <div class="sp-stage" id="spStage"></div>
      `;

      const wrap = host.querySelector("#spCanvasWrap");
      const stage = host.querySelector("#spStage");
      const railVert = host.querySelector("#spRailVert");
      const railCurr = host.querySelector("#spRailCurr");
      const railTotal = host.querySelector("#spRailTotal");
      const railFill = host.querySelector("#spRailFill");

      let scene, camera, renderer, spineGroup, dustMesh;
      let boneShaderMat, cordShaderMat, nerveMat, sheathMat;
      let tetherLine, tetherLinePos, tetherBeads, tetherBeadPos, tetherMat;
      let lightA, lightB;
      const vertebraRefs = [], discRefs = [];
      const targetColorA = new THREE.Color(0x67e8f9), targetColorB = new THREE.Color(0xf472b6);
      const currColorA = new THREE.Color(0x67e8f9), currColorB = new THREE.Color(0xf472b6);

      let filteredItems = [...ITEMS], cardNodes = [];
      let scrollTarget = 0, scrollCurrent = 0, lastScrollInputTs = 0, lastFrontIdx = -1;
      let pointerX = 0, pointerY = 0, touchY = null, rafId = null, paused = false;

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x05070e, 0.03);
        camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
        camera.position.set(0, 0.35, 14.5);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        wrap.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0x94a3b8, 0.65));
        lightA = new THREE.PointLight(0x67e8f9, 3.2, 46); lightA.position.set(-7, 7, 10); scene.add(lightA);
        lightB = new THREE.PointLight(0xf472b6, 3.2, 46); lightB.position.set(7, -5, 9); scene.add(lightB);

        spineGroup = new THREE.Group();
        scene.add(spineGroup);

        boneShaderMat = new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 }, uPulseY: { value: 0 },
            uBaseCol: { value: new THREE.Color(0xdbe8f7) },
            uRimA: { value: new THREE.Color(0x67e8f9) },
            uRimB: { value: new THREE.Color(0xf472b6) }
          },
          vertexShader: `
            varying vec3 vNormal; varying vec3 vViewDir; varying float vWorldY;
            void main() {
              vec4 worldPos = modelMatrix * vec4(position, 1.0); vWorldY = worldPos.y;
              vec4 mvPos = viewMatrix * worldPos;
              vNormal = normalize(normalMatrix * normal); vViewDir = normalize(-mvPos.xyz);
              gl_Position = projectionMatrix * mvPos;
            }
          `,
          fragmentShader: `
            uniform float uTime; uniform float uPulseY; uniform vec3 uBaseCol; uniform vec3 uRimA; uniform vec3 uRimB;
            varying vec3 vNormal; varying vec3 vViewDir; varying float vWorldY;
            void main() {
              vec3 N = normalize(vNormal); vec3 V = normalize(vViewDir);
              float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
              float fresnel = pow(1.0 - ndotv, 1.95);
              float marrow = pow(ndotv, 2.4) * 0.28;
              vec3 L1 = normalize(vec3(0.45, 0.72, 0.55));
              float spec = pow(max(dot(reflect(-L1, N), V), 0.0), 22.0);
              float rimBack = pow(1.0 - ndotv, 3.6);
              float lambert = max(dot(N, L1), 0.0) * 0.38;
              float pulse = exp(-pow(vWorldY - uPulseY, 2.0) * 0.16);
              vec3 rimCol = mix(uRimA, uRimB, 0.5 + 0.5 * sin(vWorldY * 0.26 - uTime * 0.9));
              vec3 color = uBaseCol * (0.30 + lambert) + rimCol * (fresnel * 1.08 + marrow * 0.7 + pulse * 0.65) + vec3(1.0) * (spec * 0.75 + rimBack * 0.42);
              gl_FragColor = vec4(color, clamp(0.13 + fresnel * 0.72 + spec * 0.25 + pulse * 0.18, 0.0, 0.94));
            }
          `,
          transparent: true, depthWrite: false
        });

        cordShaderMat = new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 }, uPulseY: { value: 0 },
            uColA: { value: new THREE.Color(0x67e8f9) }, uColB: { value: new THREE.Color(0xf472b6) }
          },
          vertexShader: `
            varying float vWorldY; varying vec3 vNormal; varying vec3 vViewDir;
            void main() {
              vec4 wp = modelMatrix * vec4(position, 1.0); vWorldY = wp.y;
              vec4 mv = viewMatrix * wp;
              vNormal = normalize(normalMatrix * normal); vViewDir = normalize(-mv.xyz);
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            uniform float uTime; uniform float uPulseY; uniform vec3 uColA; uniform vec3 uColB;
            varying float vWorldY; varying vec3 vNormal; varying vec3 vViewDir;
            void main() {
              float core = pow(clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0), 0.65);
              float wave = 0.5 + 0.5 * sin(vWorldY * 1.45 - uTime * 3.8);
              float pulse = exp(-pow(vWorldY - uPulseY, 2.0) * 0.2);
              vec3 col = mix(uColA, uColB, wave * 0.55) + vec3(0.75, 0.96, 1.0) * pulse * 0.95;
              gl_FragColor = vec4(col, clamp(0.36 + core * 0.52 + pulse * 0.32, 0.0, 0.96));
            }
          `,
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
        });

        const SPINE_H = 23.0;
        const curveSamples = [], cordSamples = [];
        for (let i = 0; i <= 48; i++) {
          const u = i / 48;
          const p = new THREE.Vector3(
            Math.sin(u * Math.PI * 1.4) * 0.12,
            (0.5 - u) * SPINE_H,
            Math.sin(u * Math.PI * 2.15 - 0.35) * 0.95 - Math.sin(u * Math.PI) * 0.25
          );
          curveSamples.push(p);
          cordSamples.push(new THREE.Vector3(p.x, p.y, p.z - 0.62));
        }
        const spineCurve = new THREE.CatmullRomCurve3(curveSamples);
        const cordCurve = new THREE.CatmullRomCurve3(cordSamples);

        spineGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 120, 0.16, 14, false), cordShaderMat));
        sheathMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.13, depthWrite: false, blending: THREE.AdditiveBlending });
        spineGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 100, 0.30, 14, false), sheathMat));

        const bodyProfile = [
          new THREE.Vector2(0.01, -0.25), new THREE.Vector2(0.56, -0.25), new THREE.Vector2(0.59, -0.19),
          new THREE.Vector2(0.49, 0.0), new THREE.Vector2(0.59, 0.19), new THREE.Vector2(0.56, 0.25), new THREE.Vector2(0.01, 0.25)
        ];
        const bodyGeo = new THREE.LatheGeometry(bodyProfile, 18); bodyGeo.scale(1.18, 1.0, 0.92);
        const pedicleGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.56, 10); pedicleGeo.rotateX(Math.PI / 2);
        const laminaGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.58, 10);
        const transverseGeo = new THREE.CylinderGeometry(0.075, 0.14, 0.88, 10); transverseGeo.rotateZ(Math.PI / 2);
        const spinousGeo = new THREE.ConeGeometry(0.135, 1.04, 8); spinousGeo.rotateX(-Math.PI / 2);
        const facetGeo = new THREE.CylinderGeometry(0.075, 0.085, 0.34, 8);
        const discGeo = new THREE.CylinderGeometry(0.57, 0.57, 0.14, 18); discGeo.scale(1.16, 1.0, 0.90);
        nerveMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.26, depthWrite: false, blending: THREE.AdditiveBlending });

        const VERTEBRA_COUNT = 26, upVec = new THREE.Vector3(0, 1, 0);
        for (let i = 0; i < VERTEBRA_COUNT; i++) {
          const u = 0.04 + (i / (VERTEBRA_COUNT - 1)) * 0.92;
          const pos = spineCurve.getPoint(u), tan = spineCurve.getTangent(u).normalize();
          let s = u < 0.25 ? 0.72 + (u / 0.25) * 0.18
            : u < 0.72 ? 0.90 + ((u - 0.25) / 0.47) * 0.28
            : u < 0.90 ? 1.18 + ((u - 0.72) / 0.18) * 0.14
            : 1.32 - ((u - 0.90) / 0.10) * 0.48;

          const vGroup = new THREE.Group();
          vGroup.position.copy(pos);
          vGroup.quaternion.setFromUnitVectors(upVec, tan.clone().negate());
          vGroup.scale.setScalar(s);
          vGroup.add(new THREE.Mesh(bodyGeo, boneShaderMat));

          const pedL = new THREE.Mesh(pedicleGeo, boneShaderMat); pedL.position.set(-0.36, 0.02, -0.44); pedL.rotation.y = 0.26; vGroup.add(pedL);
          const pedR = new THREE.Mesh(pedicleGeo, boneShaderMat); pedR.position.set( 0.36, 0.02, -0.44); pedR.rotation.y = -0.26; vGroup.add(pedR);
          const lamL = new THREE.Mesh(laminaGeo, boneShaderMat); lamL.position.set(-0.22, -0.02, -0.82); lamL.rotation.set(Math.PI / 2, 0, -0.78); vGroup.add(lamL);
          const lamR = new THREE.Mesh(laminaGeo, boneShaderMat); lamR.position.set( 0.22, -0.02, -0.82); lamR.rotation.set(Math.PI / 2, 0,  0.78); vGroup.add(lamR);

          const ws = (u > 0.22 && u < 0.85) ? 1.12 : 0.78;
          const trL = new THREE.Mesh(transverseGeo, boneShaderMat); trL.position.set(-0.78 * ws, 0.04, -0.58); trL.rotation.y = -0.34; trL.rotation.z = 0.12; trL.scale.x = ws; vGroup.add(trL);
          const trR = new THREE.Mesh(transverseGeo, boneShaderMat); trR.position.set( 0.78 * ws, 0.04, -0.58); trR.rotation.y =  0.34; trR.rotation.z = -0.12; trR.scale.x = ws; vGroup.add(trR);
          const spinous = new THREE.Mesh(spinousGeo, boneShaderMat); spinous.position.set(0, -0.16, -1.26); spinous.rotation.x = -((u > 0.25 && u < 0.72) ? 0.44 : 0.24); vGroup.add(spinous);
          const facL = new THREE.Mesh(facetGeo, boneShaderMat); facL.position.set(-0.34, 0.22, -0.60); vGroup.add(facL);
          const facR = new THREE.Mesh(facetGeo, boneShaderMat); facR.position.set( 0.34, 0.22, -0.60); vGroup.add(facR);

          spineGroup.add(vGroup);
          vertebraRefs.push({ group: vGroup, idx: i });

          if (i < VERTEBRA_COUNT - 1) {
            const uMid = 0.04 + ((i + 0.5) / (VERTEBRA_COUNT - 1)) * 0.92;
            const midPos = spineCurve.getPoint(uMid), midTan = spineCurve.getTangent(uMid).normalize();
            const discMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending });
            const disc = new THREE.Mesh(discGeo, discMat);
            disc.position.copy(midPos);
            disc.quaternion.setFromUnitVectors(upVec, midTan.clone().negate());
            disc.scale.setScalar(s * 0.96);
            spineGroup.add(disc);
            discRefs.push({ mat: discMat, y: midPos.y, idx: i });

            [-1, 1].forEach((side) => {
              const r0 = new THREE.Vector3(midPos.x, midPos.y, midPos.z - 0.60);
              const r1 = new THREE.Vector3(midPos.x + side * 0.95 * s, midPos.y - 0.16, midPos.z - 0.54);
              const r2 = new THREE.Vector3(midPos.x + side * 1.95 * s, midPos.y - 0.58, midPos.z - 0.15);
              spineGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([r0, r1, r2]), 10, 0.018, 5, false), nerveMat));
            });
          }
        }

        tetherLinePos = new Float32Array(28 * 3);
        const tGeo = new THREE.BufferGeometry(); tGeo.setAttribute("position", new THREE.BufferAttribute(tetherLinePos, 3));
        tetherMat = new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending });
        tetherLine = new THREE.Line(tGeo, tetherMat); scene.add(tetherLine);

        tetherBeadPos = new Float32Array(12 * 3);
        const bGeo = new THREE.BufferGeometry(); bGeo.setAttribute("position", new THREE.BufferAttribute(tetherBeadPos, 3));
        tetherBeads = new THREE.Points(bGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.22, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending }));
        scene.add(tetherBeads);

        const posArr = new Float32Array(220 * 3);
        for (let i = 0; i < 220; i++) {
          posArr[i * 3] = (Math.random() - 0.5) * 30;
          posArr[i * 3 + 1] = (Math.random() - 0.5) * 32;
          posArr[i * 3 + 2] = (Math.random() - 0.5) * 18;
        }
        const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
        dustMesh = new THREE.Points(dGeo, new THREE.PointsMaterial({ color: 0xbaf3ff, size: 0.085, transparent: true, opacity: 0.58 }));
        scene.add(dustMesh);
      }

      function buildCards() {
        stage.innerHTML = "";
        cardNodes = [];
        lastFrontIdx = -1;
        const total = filteredItems.length;
        railTotal.textContent = String(total).padStart(2, "0");

        filteredItems.forEach((item, idx) => {
          const el = document.createElement("article");
          el.className = "spiral-card";
          el.style.setProperty("--card-accent", item.accentCss);
          el.style.setProperty("--card-glow", item.glowCss);
          el.innerHTML = `
            <div class="spiral-card-bg" style="background:${item.bg};"></div>
            <div class="card-motif">${item.motif || ""}</div>
            <div class="card-glare"></div>
            <div class="card-top">
              <span class="card-badge ${item.type === "uiux" ? "ui-badge" : ""}">${item.badge}</span>
              <span class="card-index">${item.level} · ${String(idx + 1).padStart(2, "0")}/${String(total).padStart(2, "0")}</span>
            </div>
            <div class="card-mid">
              <h2 class="card-title">${item.title}</h2>
              <p class="card-desc">${item.desc}</p>
            </div>
            <div class="card-foot">
              <span class="card-tags">${item.tags}</span>
              <span class="card-action">${item.cta}</span>
            </div>
          `;
          const node = { item, el, idx, hoverX: 0, hoverY: 0, hovering: false };
          el.addEventListener("mousemove", (e) => {
            if (!el.classList.contains("is-front")) return;
            const r = el.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
            el.style.setProperty("--gx", `${(nx * 100).toFixed(1)}%`);
            el.style.setProperty("--gy", `${(ny * 100).toFixed(1)}%`);
            node.hoverX = (nx - 0.5) * 14; node.hoverY = (0.5 - ny) * 10; node.hovering = true;
          });
          el.addEventListener("mouseleave", () => { node.hoverX = 0; node.hoverY = 0; node.hovering = false; });
          el.addEventListener("click", () => {
            if (Math.abs(idx - scrollCurrent) > 0.35) { scrollTarget = idx; lastScrollInputTs = performance.now(); }
            else api.openItem(item);
          });
          stage.appendChild(el);
          cardNodes.push(node);
        });
        scrollTarget = 0; scrollCurrent = 0;
      }

      host.querySelectorAll(".sp-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cat = btn.dataset.cat;
          filteredItems = cat === "all" ? [...ITEMS] : ITEMS.filter((it) => it.cat === cat);
          host.querySelectorAll(".sp-filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
          buildCards();
        });
      });
      host.querySelector("#spAboutBtn").addEventListener("click", () => api.openOverlay("about"));

      const onWheel = (e) => { if (!paused) { scrollTarget += e.deltaY * 0.0028; lastScrollInputTs = performance.now(); } };
      const onMove = (e) => { pointerX = (e.clientX / window.innerWidth) * 2 - 1; pointerY = (e.clientY / window.innerHeight) * 2 - 1; };
      const onResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      const onKey = (e) => {
        if (paused) return;
        if (e.key === "ArrowDown") { scrollTarget = Math.round(scrollTarget + 1); lastScrollInputTs = performance.now(); }
        else if (e.key === "ArrowUp") { scrollTarget = Math.round(scrollTarget - 1); lastScrollInputTs = performance.now(); }
        else if (e.key === "Enter") { const cur = filteredItems[Math.round(scrollCurrent)]; if (cur) api.openItem(cur); }
      };
      const onTouchStart = (e) => { if (!paused) touchY = e.touches[0].clientY; };
      const onTouchMove = (e) => {
        if (paused || touchY === null) return;
        scrollTarget += (touchY - e.touches[0].clientY) * 0.0075;
        touchY = e.touches[0].clientY;
        lastScrollInputTs = performance.now();
      };
      const onTouchEnd = () => { touchY = null; lastScrollInputTs = performance.now(); };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("resize", onResize);
      window.addEventListener("keydown", onKey);
      stage.addEventListener("touchstart", onTouchStart, { passive: true });
      stage.addEventListener("touchmove", onTouchMove, { passive: true });
      stage.addEventListener("touchend", onTouchEnd);

      const vTmp = new THREE.Vector3(), tetherStart = new THREE.Vector3(), tetherCtrl = new THREE.Vector3(), tetherEnd = new THREE.Vector3(0, 0, 5.4);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const timeSec = ts * 0.001;
        const maxIdx = Math.max(0, filteredItems.length - 1);
        if (performance.now() - lastScrollInputTs > 150 && touchY === null) {
          scrollTarget += (Math.round(scrollTarget) - scrollTarget) * 0.085;
        }
        scrollTarget = Math.max(0, Math.min(maxIdx, scrollTarget));
        const vel = scrollTarget - scrollCurrent;
        scrollCurrent += vel * 0.1;

        const isMobile = window.innerWidth < 760;
        const radiusX = isMobile ? window.innerWidth * 0.34 : Math.min(415, window.innerWidth * 0.29);
        const radiusZ = isMobile ? 215 : 355;
        const stepAngle = 0.88, stepY = isMobile ? 165 : 196;
        const frontIdx = Math.max(0, Math.min(maxIdx, Math.round(scrollCurrent)));
        const velTiltX = Math.max(-10, Math.min(10, vel * 9.5));

        if (frontIdx !== lastFrontIdx && filteredItems[frontIdx]) {
          const active = filteredItems[frontIdx];
          if (lastFrontIdx !== -1) api.SFX.tick(frontIdx);
          lastFrontIdx = frontIdx;
          targetColorA.setHex(active.spineA);
          targetColorB.setHex(active.spineB);
          api.setAccent(active.accentCss, "#" + active.spineB.toString(16).padStart(6, "0"));
          railVert.textContent = active.level || "T4";
        }

        cardNodes.forEach((node) => {
          const { el, idx } = node;
          const rel = idx - scrollCurrent, absRel = Math.abs(rel);
          if (absRel > 4.2) { el.style.opacity = "0"; el.style.pointerEvents = "none"; return; }
          const angle = rel * stepAngle;
          const x = Math.sin(angle) * radiusX, y = rel * stepY + Math.sin(timeSec * 1.4 + idx) * 5, z = (Math.cos(angle) - 1) * radiusZ;
          const isFront = idx === frontIdx && absRel < 0.45;
          const rotY = -Math.sin(angle) * 26 + (isFront ? node.hoverX : 0);
          const rotX = velTiltX + (isFront ? node.hoverY : 0);
          const scale = Math.max(0.62, 1 - absRel * 0.14) * (isFront && node.hovering ? 1.025 : 1);
          const opacity = Math.max(0, 1 - absRel * 0.34);
          const blurPx = isFront ? 0 : Math.min(5.2, Math.max(0, (absRel - 0.45) * 2.2));
          el.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px) brightness(${(1 - absRel * 0.12).toFixed(2)})` : "none";
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) rotateZ(${(Math.sin(angle) * 2.4).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(Math.round(500 + z));
          el.style.pointerEvents = opacity > 0.18 ? "auto" : "none";
          el.classList.toggle("is-front", isFront);
        });

        railCurr.textContent = String(frontIdx + 1).padStart(2, "0");
        const scrollFrac = maxIdx > 0 ? scrollCurrent / maxIdx : 0;
        railFill.style.top = `${scrollFrac * 80}%`;

        currColorA.lerp(targetColorA, 0.06);
        currColorB.lerp(targetColorB, 0.06);

        if (spineGroup) {
          spineGroup.rotation.y = 0.55 + scrollCurrent * 0.72 + timeSec * 0.16;
          spineGroup.position.y = (scrollFrac - 0.5) * 4.4;
          spineGroup.rotation.z = Math.sin(timeSec * 0.7) * 0.03;

          const pulseY = (0.5 - scrollFrac) * 14.0 + Math.sin(timeSec * 1.8) * 3.2;
          boneShaderMat.uniforms.uTime.value = timeSec;
          boneShaderMat.uniforms.uPulseY.value = pulseY;
          boneShaderMat.uniforms.uRimA.value.copy(currColorA);
          boneShaderMat.uniforms.uRimB.value.copy(currColorB);
          cordShaderMat.uniforms.uTime.value = timeSec;
          cordShaderMat.uniforms.uPulseY.value = pulseY;
          cordShaderMat.uniforms.uColA.value.copy(currColorA);
          cordShaderMat.uniforms.uColB.value.copy(currColorB);
          nerveMat.color.copy(currColorA); sheathMat.color.copy(currColorA);
          lightA.color.copy(currColorA); lightB.color.copy(currColorB); tetherMat.color.copy(currColorA);

          discRefs.forEach((d) => {
            const glow = Math.exp(-Math.pow((d.y + spineGroup.position.y) - pulseY, 2) * 0.18);
            d.mat.opacity = 0.16 + glow * 0.48;
            d.mat.color.copy(d.idx % 2 === 0 ? currColorA : currColorB);
          });

          if (vertebraRefs.length) {
            spineGroup.updateMatrixWorld();
            let bestV = vertebraRefs[12], bestDy = Infinity;
            for (const v of vertebraRefs) { v.group.getWorldPosition(vTmp); if (Math.abs(vTmp.y) < bestDy) { bestDy = Math.abs(vTmp.y); bestV = v; } }
            bestV.group.getWorldPosition(tetherStart);
            tetherEnd.set(Math.sin(timeSec * 1.4) * 0.45, Math.cos(timeSec * 1.1) * 0.25, 5.4);
            tetherCtrl.set((tetherStart.x + tetherEnd.x) * 0.5 + Math.sin(timeSec * 2.2) * 1.4, (tetherStart.y + tetherEnd.y) * 0.5 + 0.85, (tetherStart.z + tetherEnd.z) * 0.5 + 0.6);
            for (let i = 0; i < 28; i++) {
              const t = i / 27, inv = 1 - t;
              tetherLinePos[i * 3] = inv * inv * tetherStart.x + 2 * inv * t * tetherCtrl.x + t * t * tetherEnd.x;
              tetherLinePos[i * 3 + 1] = inv * inv * tetherStart.y + 2 * inv * t * tetherCtrl.y + t * t * tetherEnd.y;
              tetherLinePos[i * 3 + 2] = inv * inv * tetherStart.z + 2 * inv * t * tetherCtrl.z + t * t * tetherEnd.z;
            }
            tetherLine.geometry.attributes.position.needsUpdate = true;
            for (let i = 0; i < 12; i++) {
              const t = ((i / 12) + timeSec * 0.65) % 1, inv = 1 - t;
              tetherBeadPos[i * 3] = inv * inv * tetherStart.x + 2 * inv * t * tetherCtrl.x + t * t * tetherEnd.x;
              tetherBeadPos[i * 3 + 1] = inv * inv * tetherStart.y + 2 * inv * t * tetherCtrl.y + t * t * tetherEnd.y;
              tetherBeadPos[i * 3 + 2] = inv * inv * tetherStart.z + 2 * inv * t * tetherCtrl.z + t * t * tetherEnd.z;
            }
            tetherBeads.geometry.attributes.position.needsUpdate = true;
          }
        }
        if (camera) {
          camera.position.x += (pointerX * 1.15 - camera.position.x) * 0.05;
          camera.position.y += (-pointerY * 0.85 + 0.35 - camera.position.y) * 0.05;
          camera.lookAt(0, 0, 0);
        }
        if (dustMesh) dustMesh.rotation.y = timeSec * 0.035 + scrollCurrent * 0.07;
        if (renderer && scene && camera) renderer.render(scene, camera);
      }

      buildCards();
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("resize", onResize);
          window.removeEventListener("keydown", onKey);
          stage.removeEventListener("touchstart", onTouchStart);
          stage.removeEventListener("touchmove", onTouchMove);
          stage.removeEventListener("touchend", onTouchEnd);
          if (renderer) renderer.dispose();
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 02: LIQUID CURSOR REVEAL (CRISP FLUID RIM MELT INTO CYBER-BLUEPRINT)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "liquid-reveal",
    name: "Liquid Cursor Reveal",
    tagline: "Fluid Mask over me.jpeg → Cyber-Blueprint",
    theme: "dark",
    mount(host, api) {
      api.setAccent("#38bdf8", "#a3e635");
      host.innerHTML = `
        <div class="lq-wrap" id="lqWrap">
          <canvas id="lqUnderCanvas" class="lq-canvas"></canvas>
          <canvas id="lqTopCanvas" class="lq-canvas"></canvas>
          <div class="lq-frame-corner" style="top:84px;left:24px;">AVINABA MAITY // DUAL-LAYER</div>
          <div class="lq-frame-corner" style="top:84px;right:24px;">SWEEP OR CLICK TO MELT ✦</div>
          <div class="lq-hero-copy">
            <div class="lq-kicker">STYLE 02 // FLUID METABALL REVEAL</div>
            <h1 class="lq-title">AVINABA MAITY</h1>
            <p class="lq-sub">Sweep across the portrait to melt straight through to the live KVM / eBPF / AI architectural blueprint underneath.</p>
          </div>
          <div class="mode-project-dock" id="lqDock"></div>
        </div>
      `;

      const underC = host.querySelector("#lqUnderCanvas");
      const topC = host.querySelector("#lqTopCanvas");
      const uCtx = underC.getContext("2d");
      const tCtx = topC.getContext("2d");
      const dock = host.querySelector("#lqDock");

      api.DATA.ITEMS.forEach((item) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "dock-pill";
        b.textContent = item.title.split("—")[0].trim();
        b.addEventListener("click", () => api.openItem(item));
        dock.appendChild(b);
      });

      let W = window.innerWidth, H = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      const resize = () => {
        W = window.innerWidth; H = window.innerHeight;
        [underC, topC].forEach((c) => { c.width = W * dpr; c.height = H * dpr; });
        uCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();

      const photo = new Image();
      photo.crossOrigin = "anonymous";
      photo.src = api.DATA.PORTRAIT;
      let photoReady = false;
      photo.onload = () => { photoReady = true; };

      const drops = [];
      let mx = W * 0.5, my = H * 0.5, lastMx = mx, lastMy = my, isDown = false, paused = false, rafId = null;

      const addFluidDrop = (x, y, vx, vy, boost = 1) => {
        const baseR = (Math.min(W, H) * 0.08 + Math.min(54, Math.hypot(vx, vy) * 1.65)) * boost;
        drops.push({ x, y, vx: vx * 0.26, vy: vy * 0.26, r: baseR * 0.5, targetR: baseR, life: 1.0, phase: Math.random() * 6.28 });
        if (drops.length > 52) drops.shift();
      };

      const onMove = (e) => {
        if (paused) return;
        const vx = e.clientX - lastMx, vy = e.clientY - lastMy;
        mx = e.clientX; my = e.clientY; lastMx = mx; lastMy = my;
        addFluidDrop(mx, my, vx, vy, isDown ? 1.45 : 1.0);
      };
      const onDown = (e) => {
        if (paused || e.target.closest(".mode-project-dock, .top-hud")) return;
        isDown = true; api.SFX.tick(3);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          addFluidDrop(e.clientX + Math.cos(a) * 16, e.clientY + Math.sin(a) * 16, Math.cos(a) * 14, Math.sin(a) * 14, 1.35);
        }
      };
      const onUp = () => { isDown = false; };
      const onTouchMove = (e) => {
        if (paused || !e.touches[0]) return;
        const t = e.touches[0];
        addFluidDrop(t.clientX, t.clientY, t.clientX - lastMx, t.clientY - lastMy, 1.25);
        lastMx = t.clientX; lastMy = t.clientY;
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mousedown", onDown);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("resize", resize);

      addFluidDrop(W * 0.5, H * 0.44, 5, -3, 1.4);

      function drawBlueprint(t) {
        const g = uCtx.createRadialGradient(W * 0.5, H * 0.45, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
        g.addColorStop(0, "#122e56"); g.addColorStop(0.55, "#07152a"); g.addColorStop(1, "#030712");
        uCtx.fillStyle = g; uCtx.fillRect(0, 0, W, H);

        uCtx.strokeStyle = "rgba(163, 230, 53, 0.16)";
        uCtx.lineWidth = 1;
        const step = 38, ox = (t * 14) % step;
        uCtx.beginPath();
        for (let x = -step + ox; x < W + step; x += step) { uCtx.moveTo(x, 0); uCtx.lineTo(x, H); }
        for (let y = 0; y < H; y += step) { uCtx.moveTo(0, y); uCtx.lineTo(W, y); }
        uCtx.stroke();

        const cx = W * 0.5, cy = H * 0.46, baseR = Math.min(W, H) * 0.28;
        uCtx.save(); uCtx.translate(cx, cy);
        [1.0, 0.72, 0.46].forEach((f, idx) => {
          uCtx.save(); uCtx.rotate(t * (idx % 2 === 0 ? 0.28 : -0.38));
          uCtx.strokeStyle = idx === 1 ? "#a3e635" : "#38bdf8";
          uCtx.globalAlpha = 0.65;
          uCtx.setLineDash(idx === 0 ? [14, 8] : [4, 6]);
          uCtx.lineWidth = 2;
          uCtx.beginPath(); uCtx.arc(0, 0, baseR * f, 0, Math.PI * 2); uCtx.stroke();
          uCtx.restore();
        });
        uCtx.setLineDash([]);
        uCtx.fillStyle = "#a3e635"; uCtx.font = "700 13px 'JetBrains Mono', monospace";
        uCtx.fillText("CR3=0x2000 → PML4 → PDPT → PD → PT[32]", -baseR * 1.15, -baseR * 0.66);
        uCtx.fillStyle = "#38bdf8";
        uCtx.fillText("eBPF / SECCOMP RING-0 FILTER :: ACTIVE", baseR * 0.15, -baseR * 0.46);
        uCtx.fillStyle = "#f472b6";
        uCtx.fillText("THREE.JS + PYODIDE WASM + 15 GAMES", -baseR * 1.05, baseR * 0.78);
        uCtx.fillStyle = "#ffffff"; uCtx.font = "800 22px 'Space Grotesk', sans-serif"; uCtx.textAlign = "center";
        uCtx.fillText("CYBER-BLUEPRINT // DEVIL-MONARCH", 0, 7);
        uCtx.restore();
      }

      function drawTopPortrait(t) {
        tCtx.globalCompositeOperation = "source-over";
        tCtx.clearRect(0, 0, W, H);
        if (photoReady && photo.naturalWidth > 0) {
          const imgA = photo.naturalWidth / photo.naturalHeight, viewA = W / H;
          let dw, dh, dx, dy;
          if (viewA > imgA) { dw = W; dh = W / imgA; dx = 0; dy = (H - dh) * 0.22; }
          else { dh = H; dw = H * imgA; dx = (W - dw) * 0.5; dy = 0; }
          tCtx.drawImage(photo, dx, dy, dw, dh);
          tCtx.fillStyle = "rgba(6, 9, 18, 0.22)";
          tCtx.fillRect(0, 0, W, H);
        } else {
          tCtx.fillStyle = "#10131e"; tCtx.fillRect(0, 0, W, H);
        }

        // Crisp organic liquid ring halo BEFORE punching hole
        drops.forEach((d) => {
          const rad = Math.max(2, d.r * Math.pow(d.life, 0.42));
          const wx = d.x + Math.cos(t * 5 + d.phase) * 5, wy = d.y + Math.sin(t * 4.5 + d.phase) * 5;
          tCtx.strokeStyle = `rgba(163, 230, 53, ${Math.min(0.65, d.life * 0.7)})`;
          tCtx.lineWidth = 3;
          tCtx.beginPath(); tCtx.arc(wx, wy, rad + 2, 0, Math.PI * 2); tCtx.stroke();
        });

        // Punch crisp organic liquid cutouts
        tCtx.globalCompositeOperation = "destination-out";
        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.x += d.vx; d.y += d.vy; d.vx *= 0.92; d.vy *= 0.92;
          d.r += (d.targetR - d.r) * 0.16; d.life -= 0.011;
          if (d.life <= 0) { drops.splice(i, 1); continue; }
          const rad = Math.max(2, d.r * Math.pow(d.life, 0.42));
          const wx = d.x + Math.cos(t * 5 + d.phase) * 5, wy = d.y + Math.sin(t * 4.5 + d.phase) * 5;
          const rg = tCtx.createRadialGradient(wx, wy, rad * 0.65, wx, wy, rad);
          rg.addColorStop(0, "rgba(0,0,0,1)");
          rg.addColorStop(0.86, "rgba(0,0,0,0.95)");
          rg.addColorStop(1, "rgba(0,0,0,0)");
          tCtx.fillStyle = rg;
          tCtx.beginPath(); tCtx.arc(wx, wy, rad, 0, Math.PI * 2); tCtx.fill();
        }
        tCtx.globalCompositeOperation = "source-over";
      }

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;
        drawBlueprint(t);
        drawTopPortrait(t);
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mousedown", onDown);
          window.removeEventListener("mouseup", onUp);
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("resize", resize);
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 03: 3D PAGE FLYTHROUGH (FIXED SCALE — SHOPIFY EDITIONS RUNWAY)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "page-flythrough",
    name: "3D Page Flythrough",
    tagline: "Receding Cobalt-to-Purple 3D Highway",
    theme: "dark",
    mount(host, api) {
      api.setAccent("#818cf8", "#c084fc");
      const ITEMS = api.DATA.ITEMS;

      host.innerHTML = `
        <div class="ft2-wrap">
          <div id="ft2Bg" class="ft2-bg"></div>
          <aside class="ft2-sidebar" id="ft2Sidebar">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.6rem;letter-spacing:0.18em;color:#64748b;margin-bottom:4px;">CHAPTERS</div>
            <button type="button" class="ft2-ch-btn active" data-jump="0">01 // OVERVIEW</button>
            <button type="button" class="ft2-ch-btn" data-jump="260">02 // UI &amp; OS</button>
            <button type="button" class="ft2-ch-btn" data-jump="780">03 // SYSTEMS &amp; AI</button>
            <button type="button" class="ft2-ch-btn" data-jump="1320">04 // KVM &amp; 3D</button>
            <button type="button" class="ft2-ch-btn" data-jump="1820">05 // NET &amp; ARCADE</button>
          </aside>

          <div class="ft2-viewport">
            <!-- Fixed tilted 3D plane (never grows lower cards!) -->
            <div class="ft2-highway" id="ft2Highway">
              <div class="ft2-ribbon"></div>
              <div class="ft2-conveyor" id="ft2Conveyor">
                <div class="ft2-hero-card">
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.68rem;letter-spacing:0.18em;color:#93c5fd;">STYLE 03 // 3D PERSPECTIVE FLYTHROUGH</div>
                  <h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(2rem,4.4vw,3.4rem);line-height:1.02;margin-top:8px;">EXPONENTIAL SYSTEMS</h1>
                  <p style="color:#cbd5e1;font-size:0.88rem;line-height:1.55;margin-top:10px;max-width:580px;">
                    Scroll smoothly along the tilted 3D runway—every card stays locked to consistent architectural scale as it glides toward the vanishing horizon.
                  </p>
                </div>
                <div class="ft2-grid" id="ft2Grid"></div>
              </div>
            </div>
          </div>

          <div class="ft2-hud-bot">
            <span>STYLE 03 // 3D PAGE FLYTHROUGH</span>
            <span id="ft2HudDepth">RUNWAY PROGRESS: 0% • SCROLL TO FLY</span>
          </div>
        </div>
      `;

      const bgHost = host.querySelector("#ft2Bg");
      const highway = host.querySelector("#ft2Highway");
      const conveyor = host.querySelector("#ft2Conveyor");
      const grid = host.querySelector("#ft2Grid");
      const hudDepth = host.querySelector("#ft2HudDepth");

      ITEMS.forEach((item, idx) => {
        const card = document.createElement("article");
        card.className = "ft2-card";
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:${item.accentCss};margin-bottom:8px;">
            <span>${item.badge}</span><span>${String(idx + 1).padStart(2, "0")}</span>
          </div>
          <h3 style="font-family:'Space Grotesk',sans-serif;font-size:1.2rem;margin-bottom:6px;">${item.title}</h3>
          <p style="font-size:0.8rem;color:#cbd5e1;line-height:1.5;margin-bottom:14px;">${item.desc}</p>
          <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.64rem;color:#c4b5fd;border-top:1px solid rgba(255,255,255,0.1);padding-top:10px;">
            <span>${item.level}</span><strong>${item.cta}</strong>
          </div>
        `;
        card.addEventListener("click", () => api.openItem(item));
        grid.appendChild(card);
      });

      // Architectural Wireframe 3D Background Cubes & Grid
      let scene, camera, renderer, gridA, gridB, wireGroup;
      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x050712, 0.025);
        camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 140);
        camera.position.set(0, 7.5, 14);
        camera.lookAt(0, -1, -26);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        bgHost.appendChild(renderer.domElement);

        gridA = new THREE.GridHelper(110, 44, 0x3b82f6, 0x17203a); gridA.position.y = -3.5; scene.add(gridA);
        gridB = new THREE.GridHelper(110, 44, 0x9333ea, 0x1a1536); gridB.position.set(0, -3.5, -110); scene.add(gridB);

        wireGroup = new THREE.Group();
        const boxMat = new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.22 });
        for (let i = 0; i < 16; i++) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(2.2 + (i % 3), 2.2 + (i % 4), 2.2), boxMat);
          const side = i % 2 === 0 ? -1 : 1;
          m.position.set(side * (12 + (i % 4) * 3.5), (i % 3) * 2.4 - 1, -i * 7.5 - 6);
          wireGroup.add(m);
        }
        scene.add(wireGroup);
      }

      let flyTarget = 0, flyCurr = 0, mx = 0, my = 0, touchY = null, paused = false, rafId = null;
      const getMaxFly = () => Math.max(800, conveyor.scrollHeight - 460);

      host.querySelectorAll(".ft2-ch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          flyTarget = Math.min(getMaxFly(), Number(btn.dataset.jump));
          api.SFX.tick(2);
        });
      });

      const onWheel = (e) => { if (!paused) flyTarget = Math.max(0, Math.min(getMaxFly(), flyTarget + e.deltaY * 0.95)); };
      const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      const onTouchStart = (e) => { if (!paused && e.touches[0]) touchY = e.touches[0].clientY; };
      const onTouchMove = (e) => {
        if (paused || touchY === null || !e.touches[0]) return;
        flyTarget = Math.max(0, Math.min(getMaxFly(), flyTarget + (touchY - e.touches[0].clientY) * 2.0));
        touchY = e.touches[0].clientY;
      };
      const onTouchEnd = () => { touchY = null; };
      const onResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchend", onTouchEnd);
      window.addEventListener("resize", onResize);

      const chBtns = Array.from(host.querySelectorAll(".ft2-ch-btn"));

      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const maxF = getMaxFly();
        flyCurr += (flyTarget - flyCurr) * 0.095;

        // OUTER highway stays at constant tilt angle — INNER conveyor slides smoothly along its surface!
        const tiltX = 44 + my * 2.5;
        const rotY = mx * 4.2;
        highway.style.transform = `translate3d(0, 12px, -90px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        conveyor.style.transform = `translate3d(0, ${(-flyCurr).toFixed(1)}px, 0)`;

        const pct = Math.min(100, Math.round((flyCurr / maxF) * 100));
        hudDepth.textContent = `RUNWAY PROGRESS: ${pct}% • SCROLL TO FLY`;

        // Update active chapter dot
        let activeCh = 0;
        chBtns.forEach((b, i) => { if (flyCurr >= Number(b.dataset.jump) - 90) activeCh = i; });
        chBtns.forEach((b, i) => b.classList.toggle("active", i === activeCh));

        if (renderer && scene && camera) {
          const zShift = (flyCurr * 0.04) % 110;
          gridA.position.z = zShift;
          gridB.position.z = zShift - 110;
          if (wireGroup) wireGroup.position.z = (flyCurr * 0.035) % 45;
          camera.position.x += (mx * 2.2 - camera.position.x) * 0.05;
          camera.lookAt(0, -1, -26);
          renderer.render(scene, camera);
        }
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("touchstart", onTouchStart);
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("touchend", onTouchEnd);
          window.removeEventListener("resize", onResize);
          if (renderer) renderer.dispose();
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 04: OBJECT CLICK MOMENTUM (LUSION-STYLE HOLLOW CROSS CONNECTORS)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "object-momentum",
    name: "Object Click Momentum",
    tagline: "Lusion-Style 3D Collision Cluster — Click to Blast",
    theme: "light",
    mount(host, api) {
      const PALETTES = [
        { bg: "#101214", c1: 0x84cc16, c2: 0xf4f4f5, c3: 0x1e2024, cssA: "#84cc16", cssB: "#18181b" },
        { bg: "#120c24", c1: 0xa855f7, c2: 0xf4f4f5, c3: 0x1d1b29, cssA: "#a855f7", cssB: "#38bdf8" },
        { bg: "#18140a", c1: 0xeab308, c2: 0xf4f4f5, c3: 0x1c1917, cssA: "#eab308", cssB: "#18181b" },
        { bg: "#08141a", c1: 0x22d3ee, c2: 0xf4f4f5, c3: 0x16222a, cssA: "#22d3ee", cssB: "#f472b6" },
        { bg: "#1a0a10", c1: 0xf43f5e, c2: 0xf4f4f5, c3: 0x22141a, cssA: "#f43f5e", cssB: "#fbbf24" }
      ];
      let palIdx = 0, itemIdx = 0;
      const ITEMS = api.DATA.ITEMS;

      host.innerHTML = `
        <div class="om2-wrap">
          <div class="om2-header">
            <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.05rem;letter-spacing:0.12em;">AVINABA STUDIO</div>
            <div style="font-size:0.82rem;color:#3f3f46;max-width:340px;line-height:1.4;">We engineer low-level systems &amp; tactile 3D web experiences. <strong>Click inside stage to blast.</strong></div>
          </div>
          <div class="om2-stage" id="om2Stage" style="background:${PALETTES[0].bg};">
            <div id="om2Canvas" class="om2-canvas"></div>
            <div class="om2-overlay-card">
              <div style="min-width:0;flex:1;">
                <div class="om-kicker" id="om2Kicker"></div>
                <div class="om-title" id="om2Title"></div>
              </div>
              <div class="om-actions">
                <button type="button" class="om-btn" id="om2Blast">⚡ Blast &amp; Cycle</button>
                <button type="button" class="om-btn primary" id="om2Open">Open →</button>
              </div>
            </div>
          </div>
        </div>
      `;

      const stage = host.querySelector("#om2Stage");
      const canvasHost = host.querySelector("#om2Canvas");

      const updateHud = () => {
        const it = ITEMS[itemIdx], pal = PALETTES[palIdx];
        stage.style.background = pal.bg;
        host.querySelector("#om2Kicker").textContent = `${it.badge} • ${String(itemIdx + 1).padStart(2, "0")}/${ITEMS.length}`;
        host.querySelector("#om2Title").textContent = it.title;
        host.querySelector("#om2Open").textContent = it.cta;
        api.setAccent(pal.cssA, pal.cssB);
      };

      let scene, camera, renderer, bodies = [], mats = [], paused = false, rafId = null;
      const mouse3D = new THREE.Vector3(99, 99, 0);

      if (typeof THREE !== "undefined") {
        const rect = stage.getBoundingClientRect();
        const w = Math.max(300, rect.width || window.innerWidth - 40);
        const h = Math.max(300, rect.height || window.innerHeight - 140);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
        camera.position.set(0, 0, 13.5);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 0.65));
        const key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(8, 12, 11); scene.add(key);
        const fill = new THREE.DirectionalLight(0xcbd5e1, 0.7); fill.position.set(-10, -5, 6); scene.add(fill);
        const rim = new THREE.PointLight(0xffffff, 1.1, 30); rim.position.set(0, 4, -8); scene.add(rim);

        mats = [
          new THREE.MeshStandardMaterial({ color: PALETTES[0].c1, roughness: 0.32, metalness: 0.12 }),
          new THREE.MeshStandardMaterial({ color: PALETTES[0].c2, roughness: 0.25, metalness: 0.08 }),
          new THREE.MeshStandardMaterial({ color: PALETTES[0].c3, roughness: 0.36, metalness: 0.22 })
        ];
        const boreMat = new THREE.MeshBasicMaterial({ color: 0x050507 });

        // Sculpted Lusion-style Cylindrical 6-Arm Cross Connectors with Hollow Bore Holes
        const cylX = new THREE.CylinderGeometry(0.32, 0.32, 2.05, 18); cylX.rotateZ(Math.PI / 2);
        const cylY = new THREE.CylinderGeometry(0.32, 0.32, 2.05, 18);
        const cylZ = new THREE.CylinderGeometry(0.32, 0.32, 2.05, 18); cylZ.rotateX(Math.PI / 2);
        const coreSph = new THREE.SphereGeometry(0.46, 16, 16);
        const boreGeo = new THREE.CylinderGeometry(0.14, 0.14, 2.08, 12);
        const boreX = boreGeo.clone(); boreX.rotateZ(Math.PI / 2);
        const boreZ = boreGeo.clone(); boreZ.rotateX(Math.PI / 2);

        for (let i = 0; i < 18; i++) {
          const g = new THREE.Group();
          const m = mats[i % 3];
          g.add(new THREE.Mesh(cylX, m), new THREE.Mesh(cylY, m), new THREE.Mesh(cylZ, m), new THREE.Mesh(coreSph, m));
          g.add(new THREE.Mesh(boreX, boreMat), new THREE.Mesh(boreGeo, boreMat), new THREE.Mesh(boreZ, boreMat));
          const a = (i / 18) * Math.PI * 2;
          g.position.set(Math.cos(a) * 3.4, Math.sin(a) * 2.2, (Math.random() - 0.5) * 3.2);
          g.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
          scene.add(g);
          bodies.push({
            mesh: g,
            vel: new THREE.Vector3((Math.random() - 0.5) * 0.04, (Math.random() - 0.5) * 0.04, 0),
            rot: new THREE.Vector3((Math.random() - 0.5) * 0.025, (Math.random() - 0.5) * 0.025, (Math.random() - 0.5) * 0.025),
            radius: 1.15
          });
        }
      }

      const blast = () => {
        api.SFX.tick(palIdx + 2);
        palIdx = (palIdx + 1) % PALETTES.length;
        itemIdx = (itemIdx + 1) % ITEMS.length;
        updateHud();
        if (mats.length) {
          mats[0].color.setHex(PALETTES[palIdx].c1);
          mats[1].color.setHex(PALETTES[palIdx].c2);
          mats[2].color.setHex(PALETTES[palIdx].c3);
        }
        bodies.forEach((b) => {
          const dir = b.mesh.position.clone().normalize().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.4));
          b.vel.addScaledVector(dir, 0.44 + Math.random() * 0.24);
          b.rot.set((Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.22);
        });
      };

      host.querySelector("#om2Blast").addEventListener("click", (e) => { e.stopPropagation(); blast(); });
      host.querySelector("#om2Open").addEventListener("click", (e) => { e.stopPropagation(); api.openItem(ITEMS[itemIdx]); });

      const onStageClick = (e) => { if (!paused && !e.target.closest(".om2-overlay-card")) blast(); };
      const onMove = (e) => {
        if (paused) return;
        const r = stage.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
        const ny = -((e.clientY - r.top) / Math.max(1, r.height)) * 2 + 1;
        mouse3D.set(nx * 7.5, ny * 4.5, 0);
      };
      const onResize = () => {
        if (!camera || !renderer) return;
        const r = stage.getBoundingClientRect();
        camera.aspect = Math.max(1, r.width) / Math.max(1, r.height);
        camera.updateProjectionMatrix();
        renderer.setSize(r.width, r.height);
      };

      stage.addEventListener("click", onStageClick);
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("resize", onResize);

      const diff = new THREE.Vector3();
      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i];
          a.vel.x += (0 - a.mesh.position.x) * 0.0085;
          a.vel.y += (0.35 - a.mesh.position.y) * 0.0085;
          a.vel.z += (0 - a.mesh.position.z) * 0.01;

          diff.subVectors(a.mesh.position, mouse3D);
          const md = diff.length();
          if (md < 2.8 && md > 0.001) {
            const push = (2.8 - md) * 0.072;
            a.vel.addScaledVector(diff.normalize(), push);
            a.rot.x += push * 0.14; a.rot.y += push * 0.14;
          }
          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j];
            diff.subVectors(a.mesh.position, b.mesh.position);
            const d = diff.length(), minD = a.radius + b.radius;
            if (d < minD && d > 0.001) {
              const ov = (minD - d) * 0.5;
              diff.normalize();
              a.mesh.position.addScaledVector(diff, ov);
              b.mesh.position.addScaledVector(diff, -ov);
              a.vel.addScaledVector(diff, ov * 0.18);
              b.vel.addScaledVector(diff, -ov * 0.18);
            }
          }
          a.vel.multiplyScalar(0.935);
          a.rot.multiplyScalar(0.972);
          a.mesh.position.add(a.vel);
          a.mesh.rotation.x += a.rot.x + 0.004;
          a.mesh.rotation.y += a.rot.y + 0.006;
          a.mesh.rotation.z += a.rot.z;
        }
        if (renderer && scene && camera) renderer.render(scene, camera);
      }

      updateHud();
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          stage.removeEventListener("click", onStageClick);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("resize", onResize);
          if (renderer) renderer.dispose();
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 05: PARTICLE DISINTEGRATION (3D PORTRAIT FROM me.jpeg + IGLOO STAGE)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "particle-disintegrate",
    name: "Particle Disintegration",
    tagline: "3D Depth-Mapped Portrait from me.jpeg + GPU Scatter",
    theme: "dark",
    mount(host, api) {
      api.setAccent("#e2e8f0", "#67e8f9");
      host.innerHTML = `
        <div class="pd2-wrap">
          <div id="pd2Canvas" class="pd2-canvas"></div>
          <div class="pd2-top">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.63rem;letter-spacing:0.18em;color:#e2e8f0;text-shadow:0 2px 10px rgba(0,0,0,0.6);">STYLE 05 // SWEEP CURSOR TO DISINTEGRATE 3D SCULPTURE</div>
            <div class="pd2-shapes">
              <button type="button" class="pd2-shape-btn active" data-shape="0">My 3D Portrait</button>
              <button type="button" class="pd2-shape-btn" data-shape="1">Sculptural Knot</button>
              <button type="button" class="pd2-shape-btn" data-shape="2">Neural Core</button>
              <button type="button" class="pd2-shape-btn" data-shape="3">Double Helix</button>
            </div>
          </div>
          <div class="pd2-plinth-hud" id="pd2PlinthHud">[ AVINABA.OBJ // LIVE 3D RELIEF FROM me.jpeg ]</div>
          <div class="mode-project-dock" id="pd2Dock"></div>
        </div>
      `;

      const canvasHost = host.querySelector("#pd2Canvas");
      const plinthHud = host.querySelector("#pd2PlinthHud");
      const dock = host.querySelector("#pd2Dock");

      api.DATA.ITEMS.forEach((item) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "dock-pill";
        b.textContent = item.title.split("—")[0].trim();
        b.addEventListener("click", () => api.openItem(item));
        dock.appendChild(b);
      });

      let scene, camera, renderer, mat, geo, plinthRing, paused = false, rafId = null;
      const mouseTarget = new THREE.Vector3(99, 99, 0), mouseCurr = new THREE.Vector3(99, 99, 0);
      let scatterEnergy = 0, shapeTarget = 0, shapeCurr = 0, pointerX = 0, pointerY = 0;
      const COUNT = 28000;

      // Helper: Sample real untouched me.jpeg into a 3D Depth-Mapped Sculptural Bust
      function buildPortraitAttributes(img) {
        const outPos = new Float32Array(COUNT * 3);
        const outCol = new Float32Array(COUNT * 3);

        const cw = 180, ch = 200;
        const off = document.createElement("canvas");
        off.width = cw; off.height = ch;
        const ctx = off.getContext("2d");
        ctx.drawImage(img, 0, 0, cw, ch);
        const data = ctx.getImageData(0, 0, cw, ch).data;

        const lumAt = (x, y) => {
          const cx = Math.max(0, Math.min(cw - 1, x));
          const cy = Math.max(0, Math.min(ch - 1, y));
          const idx = (cy * cw + cx) * 4;
          return (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
        };

        const validPts = [];
        for (let y = 2; y < ch - 2; y++) {
          for (let x = 2; x < cw - 2; x++) {
            const lum = lumAt(x, y);
            const u = x / cw, v = y / ch;

            // Strip uniform white wall/door background while preserving face, hair, phone, watch & torso
            const distFromSubjectX = Math.abs(u - 0.50);
            const isOuterWall = (u < 0.15 || u > 0.85) || (v < 0.34 && distFromSubjectX > 0.27);
            if (isOuterWall && lum > 0.72) continue;
            if (lum > 0.84) continue;

            // Local edge detection (Sobel magnitude) so eyes, nose, lips, hair strands & ring pop sharply
            const gx = Math.abs(lumAt(x + 1, y) - lumAt(x - 1, y));
            const gy = Math.abs(lumAt(x, y + 1) - lumAt(x, y - 1));
            const edge = Math.min(1, (gx + gy) * 3.4);

            // Compute volumetric 3D depth relief: spherical head bulge + cylindrical torso bulge + facial luminance relief
            const dxHead = (u - 0.49) / 0.20, dyHead = (v - 0.21) / 0.19;
            const headR2 = dxHead * dxHead + dyHead * dyHead;
            const headVol = headR2 < 1.0 ? Math.sqrt(1.0 - headR2) * 1.45 : 0;

            const dxTorso = (u - 0.47) / 0.34, dyTorso = (v - 0.74) / 0.42;
            const torsoR2 = dxTorso * dxTorso + dyTorso * dyTorso;
            const torsoVol = torsoR2 < 1.0 ? Math.sqrt(1.0 - torsoR2) * 1.15 : 0;

            const zDepth = Math.max(headVol, torsoVol) + (lum * 0.55) + edge * 0.32 - 0.65;
            const wx = (u - 0.5) * 6.4;
            const wy = (0.52 - v) * 7.2 + 0.35;

            // Tone: crisp icy silver-white highlights on face/edges, moody slate-blue in dark shirt
            const shade = Math.min(1.0, 0.24 + lum * 0.78 + edge * 0.42);
            validPts.push({ wx, wy, wz: zDepth, shade, edge });
          }
        }

        if (!validPts.length) return null;

        for (let i = 0; i < COUNT; i++) {
          const p = validPts[Math.floor((i / COUNT) * validPts.length + Math.random() * 1.8) % validPts.length];
          const j = 0.032;
          outPos[i * 3]     = p.wx + (Math.random() - 0.5) * j;
          outPos[i * 3 + 1] = p.wy + (Math.random() - 0.5) * j;
          outPos[i * 3 + 2] = p.wz + (Math.random() - 0.5) * 0.08;

          // Silver-frost holographic palette preserving facial likeness
          outCol[i * 3]     = Math.min(1, p.shade * 0.92 + p.edge * 0.12);
          outCol[i * 3 + 1] = Math.min(1, p.shade * 0.97 + p.edge * 0.16);
          outCol[i * 3 + 2] = Math.min(1, p.shade * 1.06 + 0.08);
        }
        return { outPos, outCol };
      }

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0.4, 11.4);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        // Igloo-style Frosted Glass Display Pedestal underneath hovering 3D bust
        const plinthGroup = new THREE.Group();
        plinthGroup.position.set(0, -3.55, 0);
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(3.4, 3.8, 0.24, 56),
          new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.45 })
        );
        plinthGroup.add(disc);
        plinthRing = new THREE.Mesh(
          new THREE.RingGeometry(3.1, 3.45, 64),
          new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
        );
        plinthRing.rotation.x = -Math.PI / 2;
        plinthRing.position.y = 0.14;
        plinthGroup.add(plinthRing);
        const outerRing = new THREE.Mesh(
          new THREE.RingGeometry(4.2, 4.26, 64),
          new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
        );
        outerRing.rotation.x = -Math.PI / 2;
        outerRing.position.y = 0.12;
        plinthGroup.add(outerRing);
        scene.add(plinthGroup);

        // Build fallback shapes (0=portrait placeholder until image loads, 1=knot, 2=neural core, 3=helix)
        const pos0 = new Float32Array(COUNT * 3);
        const pos1 = new Float32Array(COUNT * 3);
        const pos2 = new Float32Array(COUNT * 3);
        const pos3 = new Float32Array(COUNT * 3);
        const col0 = new Float32Array(COUNT * 3);
        const seed = new Float32Array(COUNT * 3);

        for (let i = 0; i < COUNT; i++) {
          // Shape 1: Torus Knot
          const t = (i / COUNT) * Math.PI * 2 * 17;
          const r = 2.3 + Math.cos(3 * t) * 0.95;
          pos1[i * 3]     = r * Math.cos(2 * t) + (Math.random() - 0.5) * 0.55;
          pos1[i * 3 + 1] = r * Math.sin(2 * t) + (Math.random() - 0.5) * 0.55 + 0.2;
          pos1[i * 3 + 2] = Math.sin(3 * t) * 1.4 + (Math.random() - 0.5) * 0.55;

          // Shape 2: Ribbed Neural Sphere
          const u = Math.random() * Math.PI * 2, v = Math.acos(2 * Math.random() - 1);
          const rad = 2.9 + Math.sin(v * 10) * 0.32 + (Math.random() - 0.5) * 0.14;
          pos2[i * 3]     = rad * Math.sin(v) * Math.cos(u);
          pos2[i * 3 + 1] = rad * Math.cos(v) + 0.2;
          pos2[i * 3 + 2] = rad * Math.sin(v) * Math.sin(u);

          // Shape 3: Double Helix
          const hT = (i / COUNT) * 15 - 7.5;
          const st = i % 2 === 0 ? 0 : Math.PI;
          pos3[i * 3]     = Math.cos(hT * 1.15 + st) * 1.9 + (Math.random() - 0.5) * 0.25;
          pos3[i * 3 + 1] = hT * 0.44 + 0.2;
          pos3[i * 3 + 2] = Math.sin(hT * 1.15 + st) * 1.9 + (Math.random() - 0.5) * 0.25;

          // Initial fallback before me.jpeg finishes decoding
          pos0[i * 3] = pos2[i * 3]; pos0[i * 3 + 1] = pos2[i * 3 + 1]; pos0[i * 3 + 2] = pos2[i * 3 + 2];
          col0[i * 3] = 0.85; col0[i * 3 + 1] = 0.91; col0[i * 3 + 2] = 0.98;

          seed[i * 3] = (Math.random() - 0.5) * 2.0;
          seed[i * 3 + 1] = (Math.random() - 0.5) * 2.0;
          seed[i * 3 + 2] = (Math.random() - 0.5) * 2.0;
        }

        geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos0, 3));
        geo.setAttribute("aPos1", new THREE.BufferAttribute(pos1, 3));
        geo.setAttribute("aPos2", new THREE.BufferAttribute(pos2, 3));
        geo.setAttribute("aPos3", new THREE.BufferAttribute(pos3, 3));
        geo.setAttribute("aColor", new THREE.BufferAttribute(col0, 3));
        geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));

        mat = new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector3(99, 99, 0) },
            uEnergy: { value: 0 },
            uShape: { value: 0 },
            uRotY: { value: 0 }
          },
          vertexShader: `
            attribute vec3 aPos1;
            attribute vec3 aPos2;
            attribute vec3 aPos3;
            attribute vec3 aColor;
            attribute vec3 aSeed;
            uniform float uTime;
            uniform vec3 uMouse;
            uniform float uEnergy;
            uniform float uShape;
            uniform float uRotY;
            varying float vScatter;
            varying vec3 vColor;

            void main() {
              vec3 basePos;
              if (uShape <= 1.0) basePos = mix(position, aPos1, clamp(uShape, 0.0, 1.0));
              else if (uShape <= 2.0) basePos = mix(aPos1, aPos2, clamp(uShape - 1.0, 0.0, 1.0));
              else basePos = mix(aPos2, aPos3, clamp(uShape - 2.0, 0.0, 1.0));

              // Portrait gently turns +/-22 deg so face stays readable; abstract shapes spin continuously
              float isAbstract = smoothstep(0.0, 0.85, uShape);
              float ang = mix(uRotY, uTime * 0.34, isAbstract);
              float c = cos(ang), s = sin(ang);
              vec3 p = vec3(basePos.x * c - basePos.z * s, basePos.y, basePos.x * s + basePos.z * c);

              // Igloo-style violent mist disintegration along cursor slice
              float d = distance(p.xy, uMouse.xy);
              float blast = exp(-d * d * 0.26) * (0.55 + uEnergy * 3.1);
              vec3 curl = vec3(
                sin(p.y * 1.9 + uTime * 3.0 + aSeed.x * 6.0),
                cos(p.z * 1.9 - uTime * 2.4 + aSeed.y * 6.0),
                sin(p.x * 1.9 + uTime * 2.8 + aSeed.z * 6.0)
              );
              vec3 repel = normalize(vec3(p.xy - uMouse.xy, aSeed.z * 0.7) + vec3(0.001));
              p += (repel * 2.4 + curl * 1.7 + aSeed * 1.35) * blast;

              vScatter = clamp(blast, 0.0, 1.0);
              vColor = mix(aColor, vec3(0.72, 0.90, 1.0), isAbstract * 0.65);

              vec4 mv = modelViewMatrix * vec4(p, 1.0);
              gl_PointSize = clamp((16.5 + vScatter * 14.0) / -mv.z, 1.5, 5.2);
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            varying float vScatter;
            varying vec3 vColor;
            void main() {
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;
              float soft = smoothstep(0.5, 0.08, dist);
              vec3 spark = vec3(0.62, 0.94, 1.0);
              vec3 col = mix(vColor, spark, vScatter * 0.78);
              gl_FragColor = vec4(col, soft * (0.86 + vScatter * 0.14));
            }
          `,
          transparent: true, depthWrite: false
        });

        scene.add(new THREE.Points(geo, mat));

        // Load untouched me.jpeg & inject 3D portrait point cloud live
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          try {
            const res = buildPortraitAttributes(img);
            if (res && geo) {
              geo.attributes.position.array.set(res.outPos);
              geo.attributes.position.needsUpdate = true;
              geo.attributes.aColor.array.set(res.outCol);
              geo.attributes.aColor.needsUpdate = true;
              plinthHud.textContent = `[ AVINABA_3D_RELIEF.OBJ // ${COUNT.toLocaleString()} PARTICLES FROM me.jpeg ]`;
            }
          } catch (_e) {}
        };
        img.src = api.DATA.PORTRAIT;
      }

      const LABELS = [
        "[ AVINABA_3D_RELIEF.OBJ // 28,000 PARTICLES FROM me.jpeg ]",
        "[ SCULPTURAL_KNOT.OBJ // TORUS TOPOLOGY ]",
        "[ NEURAL_CORE.OBJ // RIBBED SPHERE ]",
        "[ DOUBLE_HELIX.OBJ // DUAL STRAND ]"
      ];

      host.querySelectorAll(".pd2-shape-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          host.querySelectorAll(".pd2-shape-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          shapeTarget = Number(btn.dataset.shape);
          plinthHud.textContent = LABELS[shapeTarget] || LABELS[0];
          scatterEnergy = 1.6;
          api.SFX.tick(shapeTarget + 1);
        });
      });

      let lastX = 0, lastY = 0;
      const onMove = (e) => {
        if (paused) return;
        const spd = Math.hypot(e.clientX - lastX, e.clientY - lastY);
        lastX = e.clientX; lastY = e.clientY;
        pointerX = (e.clientX / window.innerWidth) * 2 - 1;
        pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
        mouseTarget.set(pointerX * 5.8, pointerY * 4.2, 0);
        scatterEnergy = Math.min(2.3, scatterEnergy + spd * 0.02);
      };
      const onLeave = () => { mouseTarget.set(99, 99, 0); };
      const onResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mouseleave", onLeave);
      window.addEventListener("resize", onResize);

      function loop(ts) {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const t = ts * 0.001;
        mouseCurr.lerp(mouseTarget, 0.15);
        scatterEnergy *= 0.915;
        shapeCurr += (shapeTarget - shapeCurr) * 0.07;

        if (mat) {
          mat.uniforms.uTime.value = t;
          mat.uniforms.uMouse.value.copy(mouseCurr);
          mat.uniforms.uEnergy.value = scatterEnergy;
          mat.uniforms.uShape.value = shapeCurr;
          // Gentle head-tracking yaw so you feel the 3D relief depth of your face
          const targetYaw = pointerX * 0.36 + Math.sin(t * 0.8) * 0.14;
          mat.uniforms.uRotY.value += (targetYaw - mat.uniforms.uRotY.value) * 0.06;
        }
        if (camera) {
          camera.position.y += (0.4 + pointerY * 0.45 - camera.position.y) * 0.05;
          camera.lookAt(0, 0.1, 0);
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
          window.removeEventListener("mouseleave", onLeave);
          window.removeEventListener("resize", onResize);
          if (renderer) renderer.dispose();
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 06: GENIE SCROLL (BLACK EDITORIAL STUDIO POSTERS + GENIE PINCH)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "genie-scroll",
    name: "Genie Scroll",
    tagline: "Monochrome Editorial Posters with Genie Pinch",
    theme: "dark",
    mount(host, api) {
      api.setAccent("#ffffff", "#a1a1aa");
      const ITEMS = api.DATA.ITEMS;

      host.innerHTML = `
        <div class="gn2-root">
          <div class="gn2-side-left">
            <strong style="color:#fff;">AVINABA MAITY</strong><br />
            DIGITAL STUDIO<br />
            KOLKATA, IN<br /><br />
            <span id="gn2VelReadout" style="color:#67e8f9;">GENIE: 0.00x</span>
          </div>
          <div class="gn2-side-right">
            <button type="button" id="gn2AboutLink">ABOUT</button>
            <button type="button" id="gn2UiLink">UI/UX PAGES</button>
            <button type="button" id="gn2OgLink">OG STUDIO ↗</button>
            <span style="margin-top:8px;opacity:0.5;">ARCHIVE · 12</span>
          </div>

          <div class="gn2-scroller" id="gn2Scroller">
            <div class="gn2-column" id="gn2Col"></div>
          </div>
        </div>
      `;

      const scroller = host.querySelector("#gn2Scroller");
      const col = host.querySelector("#gn2Col");
      const velReadout = host.querySelector("#gn2VelReadout");
      const posters = [];

      host.querySelector("#gn2AboutLink").addEventListener("click", () => api.openOverlay("about"));
      host.querySelector("#gn2UiLink").addEventListener("click", () => api.openOverlay("ui-aurelia"));
      host.querySelector("#gn2OgLink").addEventListener("click", () => window.open(api.DATA.OG, "_blank", "noopener"));

      ITEMS.forEach((item, idx) => {
        const el = document.createElement("article");
        el.className = "gn2-poster";
        const shortName = item.title.split("—")[0].split("(")[0].trim();
        const artInner = idx === 0
          ? `<img src="${api.DATA.PORTRAIT}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;filter:grayscale(1) contrast(1.18);" />`
          : `<div style="position:absolute;inset:0;background:${item.bg};filter:grayscale(1) contrast(1.3);opacity:0.85;"></div><div style="position:relative;z-index:2;width:100%;height:100%;opacity:0.9;">${item.motif || ""}</div>`;

        el.innerHTML = `
          <div class="gn2-poster-top">
            <div class="gn2-art-box">${artInner}</div>
            <div class="gn2-num">${idx + 1}</div>
          </div>
          <h2 class="gn2-serif-title">${shortName}</h2>
          <p class="gn2-copy">${item.desc}</p>
          <div class="gn2-poster-foot">
            <span>${item.badge}</span>
            <span>${item.cta}</span>
          </div>
        `;
        el.addEventListener("click", () => api.openItem(item));
        col.appendChild(el);
        posters.push(el);
      });

      let lastTop = 0, vel = 0, smoothVel = 0, paused = false, rafId = null;

      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const currTop = scroller.scrollTop;
        const rawV = currTop - lastTop;
        lastTop = currTop;
        vel += (rawV - vel) * 0.22;
        smoothVel += (vel - smoothVel) * 0.16;

        const norm = Math.max(-1, Math.min(1, smoothVel / 42));
        const mag = Math.abs(norm);
        velReadout.textContent = `GENIE: ${(mag * 4.0).toFixed(2)}x`;

        // Smooth multi-point Genie hourglass funnel pinch
        const topPinch = norm > 0 ? mag * 18 : mag * 3;
        const botPinch = norm < 0 ? mag * 18 : mag * 3;
        const midPinch = mag * 8;
        const tiltX = (-norm * 16).toFixed(2);
        const scaleY = (1 + mag * 0.13).toFixed(3);
        const scaleX = (1 - mag * 0.05).toFixed(3);
        const clip = `polygon(${topPinch.toFixed(1)}% 0%, ${(100 - topPinch).toFixed(1)}% 0%, ${(100 - midPinch).toFixed(1)}% 50%, ${(100 - botPinch).toFixed(1)}% 100%, ${botPinch.toFixed(1)}% 100%, ${midPinch.toFixed(1)}% 50%)`;

        posters.forEach((p) => {
          if (mag > 0.018) {
            p.style.clipPath = clip;
            p.style.transform = `perspective(950px) rotateX(${tiltX}deg) scale(${scaleX}, ${scaleY})`;
          } else {
            p.style.clipPath = "none";
            p.style.transform = "none";
          }
        });
      }
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          host.innerHTML = "";
        }
      };
    }
  });
})();
