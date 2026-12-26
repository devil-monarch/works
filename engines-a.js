(() => {
  "use strict";

  window.STYLE_ENGINES = window.STYLE_ENGINES || [];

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
              vec4 worldPos = modelMatrix * vec4(position, 1.0);
              vWorldY = worldPos.y;
              vec4 mvPos = viewMatrix * worldPos;
              vNormal = normalize(normalMatrix * normal);
              vViewDir = normalize(-mvPos.xyz);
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
              float alpha = clamp(0.13 + fresnel * 0.72 + spec * 0.25 + pulse * 0.18, 0.0, 0.94);
              gl_FragColor = vec4(color, alpha);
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

      const onWheel = (e) => { if (paused) return; scrollTarget += e.deltaY * 0.0028; lastScrollInputTs = performance.now(); };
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
     STYLE 02: LIQUID CURSOR REVEAL (me.jpeg MELTS INTO CYBER-BLUEPRINT LAYER)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "liquid-reveal",
    name: "Liquid Cursor Reveal",
    tagline: "Fluid Mask over me.jpeg → Cyber-Blueprint",
    theme: "dark",
    mount(host, api) {
      api.setAccent("#38bdf8", "#a855f7");
      host.innerHTML = `
        <div class="lq-wrap" id="lqWrap">
          <canvas id="lqUnderCanvas" class="lq-canvas"></canvas>
          <canvas id="lqTopCanvas" class="lq-canvas"></canvas>
          <div class="lq-hero-copy">
            <div class="lq-kicker">STYLE 02 // FLUID CURSOR REVEAL — SWEEP OR HOLD TO MELT SURFACE</div>
            <h1 class="lq-title">AVINABA MAITY</h1>
            <p class="lq-sub">Sweep your cursor across the portrait to dissolve through to the live KVM / eBPF / AI system blueprint underneath.</p>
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
        b.type = "button";
        b.className = "dock-pill";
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

      // Organic fluid droplets with inertia
      const drops = [];
      let mx = W * 0.5, my = H * 0.5, lastMx = mx, lastMy = my, isDown = false, paused = false, rafId = null;

      const addFluidDrop = (x, y, vx, vy, radiusBoost = 1) => {
        const baseR = (Math.min(W, H) * 0.085 + Math.min(60, Math.hypot(vx, vy) * 1.8)) * radiusBoost;
        drops.push({ x, y, vx: vx * 0.24, vy: vy * 0.24, r: baseR * 0.55, targetR: baseR, life: 1.0, phase: Math.random() * 6.28 });
        if (drops.length > 55) drops.shift();
      };

      const onMove = (e) => {
        if (paused) return;
        const vx = e.clientX - lastMx, vy = e.clientY - lastMy;
        mx = e.clientX; my = e.clientY; lastMx = mx; lastMy = my;
        addFluidDrop(mx, my, vx, vy, isDown ? 1.5 : 1.0);
      };
      const onDown = (e) => {
        if (paused || e.target.closest(".mode-project-dock, .top-hud")) return;
        isDown = true;
        api.SFX.tick(3);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          addFluidDrop(e.clientX + Math.cos(a) * 18, e.clientY + Math.sin(a) * 18, Math.cos(a) * 14, Math.sin(a) * 14, 1.35);
        }
      };
      const onUp = () => { isDown = false; };
      const onTouchMove = (e) => {
        if (paused || !e.touches[0]) return;
        const t = e.touches[0];
        const vx = t.clientX - lastMx, vy = t.clientY - lastMy;
        lastMx = t.clientX; lastMy = t.clientY;
        addFluidDrop(t.clientX, t.clientY, vx, vy, 1.25);
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mousedown", onDown);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("resize", resize);

      // Seed ambient fluid reveal near center on load so users immediately see the dual-layer effect
      addFluidDrop(W * 0.52, H * 0.44, 6, -4, 1.35);

      function drawBlueprint(t) {
        const g = uCtx.createRadialGradient(W * 0.5, H * 0.45, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
        g.addColorStop(0, "#0b2442");
        g.addColorStop(0.5, "#061224");
        g.addColorStop(1, "#030712");
        uCtx.fillStyle = g;
        uCtx.fillRect(0, 0, W, H);

        // Animated Blueprint Coordinate Grid
        uCtx.strokeStyle = "rgba(56, 189, 248, 0.16)";
        uCtx.lineWidth = 1;
        const step = 42;
        const ox = (t * 14) % step;
        uCtx.beginPath();
        for (let x = -step + ox; x < W + step; x += step) { uCtx.moveTo(x, 0); uCtx.lineTo(x, H); }
        for (let y = 0; y < H; y += step) { uCtx.moveTo(0, y); uCtx.lineTo(W, y); }
        uCtx.stroke();

        // Central Schematic Concentric Rings & KVM Architecture
        const cx = W * 0.5, cy = H * 0.48, baseR = Math.min(W, H) * 0.28;
        uCtx.save();
        uCtx.translate(cx, cy);
        [1.0, 0.72, 0.45].forEach((f, idx) => {
          uCtx.save();
          uCtx.rotate(t * (idx % 2 === 0 ? 0.25 : -0.35));
          uCtx.strokeStyle = idx === 1 ? "rgba(232, 121, 249, 0.55)" : "rgba(103, 232, 249, 0.55)";
          uCtx.setLineDash(idx === 0 ? [12, 8] : [4, 6]);
          uCtx.lineWidth = 1.6;
          uCtx.beginPath();
          uCtx.arc(0, 0, baseR * f, 0, Math.PI * 2);
          uCtx.stroke();
          uCtx.restore();
        });
        uCtx.setLineDash([]);

        // Crosshairs & Architectural Callouts
        uCtx.strokeStyle = "rgba(103, 232, 249, 0.35)";
        uCtx.beginPath();
        uCtx.moveTo(-baseR * 1.45, 0); uCtx.lineTo(baseR * 1.45, 0);
        uCtx.moveTo(0, -baseR * 1.25); uCtx.lineTo(0, baseR * 1.25);
        uCtx.stroke();

        uCtx.fillStyle = "#67e8f9";
        uCtx.font = "700 12px 'JetBrains Mono', monospace";
        uCtx.fillText("CR3=0x2000 → PML4 → PDPT → PD → PT[32]", -baseR * 1.2, -baseR * 0.72);
        uCtx.fillStyle = "#e879f9";
        uCtx.fillText("eBPF / SECCOMP RING-0 FILTER :: ACTIVE", baseR * 0.2, -baseR * 0.52);
        uCtx.fillStyle = "#6ee7b7";
        uCtx.fillText("PYODIDE WASM + THREE.JS + 15 GAMES", -baseR * 1.1, baseR * 0.82);
        uCtx.fillStyle = "rgba(255,255,255,0.85)";
        uCtx.font = "800 18px 'Space Grotesk', sans-serif";
        uCtx.textAlign = "center";
        uCtx.fillText("SYSTEMS BLUEPRINT // DEVIL-MONARCH", 0, 6);
        uCtx.restore();
      }

      function drawTopPortrait(t) {
        tCtx.globalCompositeOperation = "source-over";
        tCtx.clearRect(0, 0, W, H);

        // Draw untouched me.jpeg framed cleanly (cover + subtle editorial dark vignette)
        if (photoReady && photo.naturalWidth > 0) {
          const imgA = photo.naturalWidth / photo.naturalHeight;
          const viewA = W / H;
          let dw, dh, dx, dy;
          if (viewA > imgA) { dw = W; dh = W / imgA; dx = 0; dy = (H - dh) * 0.22; }
          else { dh = H; dw = H * imgA; dx = (W - dw) * 0.5; dy = 0; }
          tCtx.drawImage(photo, dx, dy, dw, dh);
          tCtx.fillStyle = "rgba(6, 9, 18, 0.28)";
          tCtx.fillRect(0, 0, W, H);
        } else {
          const fg = tCtx.createLinearGradient(0, 0, W, H);
          fg.addColorStop(0, "#151822"); fg.addColorStop(1, "#090b12");
          tCtx.fillStyle = fg;
          tCtx.fillRect(0, 0, W, H);
        }

        // Melt liquid blobs out of the top canvas using destination-out
        tCtx.globalCompositeOperation = "destination-out";
        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.x += d.vx; d.y += d.vy;
          d.vx *= 0.92; d.vy *= 0.92;
          d.r += (d.targetR - d.r) * 0.14;
          d.life -= 0.011;
          if (d.life <= 0) { drops.splice(i, 1); continue; }

          const rad = Math.max(2, d.r * Math.pow(d.life, 0.45));
          const wobX = Math.cos(t * 5 + d.phase) * 5;
          const wobY = Math.sin(t * 4.5 + d.phase) * 5;
          const rg = tCtx.createRadialGradient(d.x + wobX, d.y + wobY, rad * 0.22, d.x, d.y, rad);
          rg.addColorStop(0, `rgba(0,0,0,${Math.min(1, d.life * 1.45)})`);
          rg.addColorStop(0.68, `rgba(0,0,0,${Math.min(0.88, d.life * 1.1)})`);
          rg.addColorStop(1, "rgba(0,0,0,0)");
          tCtx.fillStyle = rg;
          tCtx.beginPath();
          tCtx.arc(d.x, d.y, rad, 0, Math.PI * 2);
          tCtx.fill();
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
     STYLE 03: 3D PAGE FLYTHROUGH (TILTED 3D PERSPECTIVE PLANE + GLOWING GRID)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "page-flythrough",
    name: "3D Page Flythrough",
    tagline: "Receding Perspective Plane & 3D Highway",
    theme: "dark",
    mount(host, api) {
      api.setAccent("#60a5fa", "#a855f7");
      host.innerHTML = `
        <div class="ft-wrap">
          <div id="ftBgCanvas" class="ft-bg"></div>
          <div class="ft-hud-top">
            <span>STYLE 03 // 3D PAGE FLYTHROUGH</span>
            <span id="ftDepthHud">Z-ALTITUDE: 0.0m • SCROLL TO FLY</span>
          </div>
          <div class="ft-viewport" id="ftViewport">
            <div class="ft-plane" id="ftPlane"></div>
          </div>
        </div>
      `;

      const bgHost = host.querySelector("#ftBgCanvas");
      const plane = host.querySelector("#ftPlane");
      const depthHud = host.querySelector("#ftDepthHud");

      // Three.js Glowing Cobalt/Violet Perspective Horizon Floor
      let scene, camera, renderer, gridA, gridB, stars;
      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x070a1c, 0.028);
        camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 140);
        camera.position.set(0, 6.2, 12);
        camera.lookAt(0, 0, -24);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        bgHost.appendChild(renderer.domElement);

        gridA = new THREE.GridHelper(90, 36, 0x818cf8, 0x1e293b);
        gridA.position.y = -2;
        scene.add(gridA);

        gridB = new THREE.GridHelper(90, 36, 0xa855f7, 0x1e1b4b);
        gridB.position.set(0, -2, -90);
        scene.add(gridB);

        const pos = new Float32Array(260 * 3);
        for (let i = 0; i < 260; i++) {
          pos[i * 3] = (Math.random() - 0.5) * 70;
          pos[i * 3 + 1] = Math.random() * 24;
          pos[i * 3 + 2] = -Math.random() * 110;
        }
        const sGeo = new THREE.BufferGeometry(); sGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        stars = new THREE.Points(sGeo, new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.16, transparent: true, opacity: 0.8 }));
        scene.add(stars);
      }

      // Build 3D Highway Grid Cards
      const ITEMS = api.DATA.ITEMS;
      const cards = [];
      plane.innerHTML = `
        <div class="ft-hero-slab">
          <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;letter-spacing:0.2em;color:#93c5fd;">PORTFOLIO IN 3D PERSPECTIVE</div>
          <h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(2.2rem,5vw,4.2rem);line-height:1;margin-top:8px;">AVINABA MAITY</h1>
          <p style="color:#cbd5e1;font-size:0.9rem;margin-top:10px;">Scroll forward to fly down the 3D portfolio runway. Click any card to launch the live build.</p>
        </div>
        <div class="ft-grid" id="ftGrid"></div>
      `;
      const ftGrid = plane.querySelector("#ftGrid");
      ITEMS.forEach((item, idx) => {
        const card = document.createElement("article");
        card.className = "ft-card";
        card.innerHTML = `
          <div class="ft-card-top"><span>${item.badge}</span><span>${String(idx + 1).padStart(2, "0")}</span></div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <div class="ft-card-foot"><span>${item.tags}</span><strong>${item.cta}</strong></div>
        `;
        card.addEventListener("click", () => api.openItem(item));
        ftGrid.appendChild(card);
        cards.push(card);
      });

      let flyTarget = 0, flyCurr = 0, mx = 0, my = 0, touchY = null, paused = false, rafId = null;
      const MAX_FLY = 2600;

      const onWheel = (e) => { if (!paused) flyTarget = Math.max(0, Math.min(MAX_FLY, flyTarget + e.deltaY * 1.1)); };
      const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      const onTouchStart = (e) => { if (!paused && e.touches[0]) touchY = e.touches[0].clientY; };
      const onTouchMove = (e) => {
        if (paused || touchY === null || !e.touches[0]) return;
        flyTarget = Math.max(0, Math.min(MAX_FLY, flyTarget + (touchY - e.touches[0].clientY) * 2.2));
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

      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        flyCurr += (flyTarget - flyCurr) * 0.085;
        const tiltX = 46 - Math.min(18, (flyCurr / MAX_FLY) * 14) + my * 4;
        const rotY = mx * 6;
        plane.style.transform = `translate3d(0, ${(120 - flyCurr).toFixed(1)}px, -120px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        depthHud.textContent = `Z-FLYTHROUGH: ${(flyCurr * 0.1).toFixed(1)}m / ${(MAX_FLY * 0.1).toFixed(0)}m`;

        if (renderer && scene && camera) {
          const zShift = (flyCurr * 0.045) % 90;
          gridA.position.z = zShift;
          gridB.position.z = zShift - 90;
          camera.position.x += (mx * 2.5 - camera.position.x) * 0.06;
          camera.lookAt(0, 0, -24);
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
     STYLE 04: OBJECT CLICK MOMENTUM (3D GLOSSY PHYSICS CLUSTER + PALETTE BLAST)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "object-momentum",
    name: "Object Click Momentum",
    tagline: "3D Collision Physics — Click to Blast & Cycle",
    theme: "dark",
    mount(host, api) {
      const PALETTES = [
        { bg: "#d9f99d", obj: 0x3b82f6, accent: 0x65a30d, cssA: "#4d7c0f", cssB: "#2563eb", darkText: true },
        { bg: "#1e1b4b", obj: 0xe879f9, accent: 0x38bdf8, cssA: "#e879f9", cssB: "#38bdf8", darkText: false },
        { bg: "#fef08a", obj: 0x18181b, accent: 0xef4444, cssA: "#18181b", cssB: "#dc2626", darkText: true },
        { bg: "#0f172a", obj: 0x22d3ee, accent: 0xf472b6, cssA: "#22d3ee", cssB: "#f472b6", darkText: false },
        { bg: "#fecdd3", obj: 0xbe123c, accent: 0x18181b, cssA: "#be123c", cssB: "#18181b", darkText: true }
      ];
      let palIdx = 0, itemIdx = 0;

      host.innerHTML = `
        <div class="om-wrap" id="omWrap" style="background:${PALETTES[0].bg};">
          <div id="omCanvasHost" class="om-canvas"></div>
          <div class="om-hint" id="omHint">STYLE 04 // MOVE CURSOR TO KNOCK • CLICK ANYWHERE TO BLAST &amp; SWITCH PROJECT</div>
          <div class="om-card" id="omCard">
            <div>
              <div class="om-kicker" id="omKicker"></div>
              <h2 class="om-title" id="omTitle"></h2>
              <p class="om-desc" id="omDesc"></p>
            </div>
            <div class="om-actions">
              <button type="button" class="om-btn" id="omBlastBtn">⚡ Blast &amp; Next</button>
              <button type="button" class="om-btn primary" id="omOpenBtn">Open Project →</button>
            </div>
          </div>
        </div>
      `;

      const wrap = host.querySelector("#omWrap");
      const canvasHost = host.querySelector("#omCanvasHost");
      const ITEMS = api.DATA.ITEMS;

      const updateCard = () => {
        const it = ITEMS[itemIdx];
        const pal = PALETTES[palIdx];
        wrap.style.background = pal.bg;
        host.querySelector("#omHint").style.color = pal.darkText ? "rgba(15,23,42,0.72)" : "rgba(248,250,252,0.72)";
        host.querySelector("#omKicker").textContent = `${it.badge} • ${String(itemIdx + 1).padStart(2, "0")}/${ITEMS.length}`;
        host.querySelector("#omTitle").textContent = it.title;
        host.querySelector("#omDesc").textContent = it.desc;
        host.querySelector("#omOpenBtn").textContent = it.cta;
        api.setAccent(pal.cssA, pal.cssB);
      };

      let scene, camera, renderer, bodies = [], mainMat, altMat, paused = false, rafId = null;
      const mouse3D = new THREE.Vector3(99, 99, 0);

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0, 14);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0xffffff, 0.78));
        const d1 = new THREE.DirectionalLight(0xffffff, 1.3); d1.position.set(8, 12, 10); scene.add(d1);
        const d2 = new THREE.DirectionalLight(0x93c5fd, 0.9); d2.position.set(-10, -6, 6); scene.add(d2);

        mainMat = new THREE.MeshPhysicalMaterial({ color: PALETTES[0].obj, roughness: 0.16, metalness: 0.25, clearcoat: 1.0, clearcoatRoughness: 0.08 });
        altMat = new THREE.MeshPhysicalMaterial({ color: PALETTES[0].accent, roughness: 0.22, metalness: 0.35, clearcoat: 0.9 });

        const armX = new THREE.BoxGeometry(1.75, 0.44, 0.44);
        const armY = new THREE.BoxGeometry(0.44, 1.75, 0.44);
        const armZ = new THREE.BoxGeometry(0.44, 0.44, 1.75);
        const capGeo = new THREE.SphereGeometry(0.32, 14, 14);

        for (let i = 0; i < 18; i++) {
          const g = new THREE.Group();
          const m = i % 3 === 0 ? altMat : mainMat;
          g.add(new THREE.Mesh(armX, m));
          g.add(new THREE.Mesh(armY, m));
          g.add(new THREE.Mesh(armZ, m));
          g.add(new THREE.Mesh(capGeo, i % 2 === 0 ? altMat : mainMat));
          const a = (i / 18) * Math.PI * 2;
          g.position.set(Math.cos(a) * 3.2, Math.sin(a) * 2.4, (Math.random() - 0.5) * 3);
          g.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
          scene.add(g);
          bodies.push({
            mesh: g,
            vel: new THREE.Vector3((Math.random() - 0.5) * 0.05, (Math.random() - 0.5) * 0.05, 0),
            rot: new THREE.Vector3((Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.03),
            radius: 1.02
          });
        }
      }

      const blastCluster = () => {
        api.SFX.tick(palIdx + 2);
        palIdx = (palIdx + 1) % PALETTES.length;
        itemIdx = (itemIdx + 1) % ITEMS.length;
        updateCard();
        if (mainMat && altMat) {
          mainMat.color.setHex(PALETTES[palIdx].obj);
          altMat.color.setHex(PALETTES[palIdx].accent);
        }
        bodies.forEach((b) => {
          const dir = b.mesh.position.clone().normalize().add(new THREE.Vector3((Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.3));
          b.vel.addScaledVector(dir, 0.42 + Math.random() * 0.22);
          b.rot.set((Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.22, (Math.random() - 0.5) * 0.22);
        });
      };

      host.querySelector("#omBlastBtn").addEventListener("click", (e) => { e.stopPropagation(); blastCluster(); });
      host.querySelector("#omOpenBtn").addEventListener("click", (e) => { e.stopPropagation(); api.openItem(ITEMS[itemIdx]); });

      const onCanvasClick = (e) => {
        if (paused || e.target.closest(".om-card, .top-hud")) return;
        blastCluster();
      };
      const onMove = (e) => {
        if (paused || !camera) return;
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -(e.clientY / window.innerHeight) * 2 + 1;
        mouse3D.set(nx * 8.2, ny * 4.8, 0);
      };
      const onResize = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      wrap.addEventListener("click", onCanvasClick);
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("resize", onResize);

      const diff = new THREE.Vector3();
      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;

        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i];
          // Spring gravity toward floating center (0, 0.6, 0)
          a.vel.x += (0 - a.mesh.position.x) * 0.0085;
          a.vel.y += (0.55 - a.mesh.position.y) * 0.0085;
          a.vel.z += (0 - a.mesh.position.z) * 0.01;

          // Mouse sphere knock-away impulse
          diff.subVectors(a.mesh.position, mouse3D);
          const md = diff.length();
          if (md < 2.6 && md > 0.001) {
            const push = (2.6 - md) * 0.065;
            a.vel.addScaledVector(diff.normalize(), push);
            a.rot.x += push * 0.14; a.rot.y += push * 0.14;
          }

          // Pairwise elastic collisions
          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j];
            diff.subVectors(a.mesh.position, b.mesh.position);
            const d = diff.length();
            const minD = a.radius + b.radius;
            if (d < minD && d > 0.001) {
              const overlap = (minD - d) * 0.5;
              diff.normalize();
              a.mesh.position.addScaledVector(diff, overlap);
              b.mesh.position.addScaledVector(diff, -overlap);
              a.vel.addScaledVector(diff, overlap * 0.18);
              b.vel.addScaledVector(diff, -overlap * 0.18);
            }
          }

          a.vel.multiplyScalar(0.935);
          a.rot.multiplyScalar(0.975);
          a.mesh.position.add(a.vel);
          a.mesh.rotation.x += a.rot.x + 0.004;
          a.mesh.rotation.y += a.rot.y + 0.006;
          a.mesh.rotation.z += a.rot.z;
        }

        if (renderer && scene && camera) renderer.render(scene, camera);
      }

      updateCard();
      rafId = requestAnimationFrame(loop);

      return {
        pause() { paused = true; },
        resume() { paused = false; },
        destroy() {
          cancelAnimationFrame(rafId);
          wrap.removeEventListener("click", onCanvasClick);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("resize", onResize);
          if (renderer) renderer.dispose();
          host.innerHTML = "";
        }
      };
    }
  });

  /* ===========================================================================
     STYLE 05: PARTICLE DISINTEGRATION (24,000 GPU SHADER PARTICLES)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "particle-disintegrate",
    name: "Particle Disintegration",
    tagline: "24,000 GPU Particles — Slice to Scatter & Reform",
    theme: "dark",
    mount(host, api) {
      api.setAccent("#67e8f9", "#f472b6");
      host.innerHTML = `
        <div class="pd-wrap">
          <div id="pdCanvasHost" class="pd-canvas"></div>
          <div class="pd-header">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.66rem;letter-spacing:0.18em;color:#94a3b8;">STYLE 05 // 24,000 GPU PARTICLES — SWEEP CURSOR TO DISINTEGRATE</div>
            <div class="pd-shapes" id="pdShapes">
              <button type="button" class="pd-shape-btn active" data-shape="0">Sculptural Knot</button>
              <button type="button" class="pd-shape-btn" data-shape="1">Neural Core</button>
              <button type="button" class="pd-shape-btn" data-shape="2">Double Helix</button>
            </div>
          </div>
          <div class="mode-project-dock" id="pdDock"></div>
        </div>
      `;

      const canvasHost = host.querySelector("#pdCanvasHost");
      const dock = host.querySelector("#pdDock");
      api.DATA.ITEMS.forEach((item) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "dock-pill";
        b.textContent = item.title.split("—")[0].trim();
        b.addEventListener("click", () => api.openItem(item));
        dock.appendChild(b);
      });

      let scene, camera, renderer, pts, mat, paused = false, rafId = null;
      const mouseTarget = new THREE.Vector3(99, 99, 0), mouseCurr = new THREE.Vector3(99, 99, 0);
      let scatterEnergy = 0, shapeTarget = 0, shapeCurr = 0;

      if (typeof THREE !== "undefined") {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0, 12.5);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        canvasHost.appendChild(renderer.domElement);

        const COUNT = 24000;
        const posA = new Float32Array(COUNT * 3);
        const posB = new Float32Array(COUNT * 3);
        const posC = new Float32Array(COUNT * 3);
        const seed = new Float32Array(COUNT * 3);

        for (let i = 0; i < COUNT; i++) {
          // Shape 0: Torus Knot Sculpture
          const t = (i / COUNT) * Math.PI * 2 * 17;
          const p = 2, q = 3;
          const r = 2.6 + Math.cos(q * t) * 1.1;
          const jx = (Math.random() - 0.5) * 0.65, jy = (Math.random() - 0.5) * 0.65, jz = (Math.random() - 0.5) * 0.65;
          posA[i * 3] = r * Math.cos(p * t) + jx;
          posA[i * 3 + 1] = r * Math.sin(p * t) + jy;
          posA[i * 3 + 2] = Math.sin(q * t) * 1.55 + jz;

          // Shape 1: Ribbed Neural Core Sphere
          const u = Math.random() * Math.PI * 2;
          const v = Math.acos(2 * Math.random() - 1);
          const rad = 3.3 + Math.sin(v * 9) * 0.35 + (Math.random() - 0.5) * 0.18;
          posB[i * 3] = rad * Math.sin(v) * Math.cos(u);
          posB[i * 3 + 1] = rad * Math.cos(v);
          posB[i * 3 + 2] = rad * Math.sin(v) * Math.sin(u);

          // Shape 2: DNA Double Helix
          const hT = (i / COUNT) * 16 - 8;
          const strand = i % 2 === 0 ? 0 : Math.PI;
          const hr = 2.1 + (Math.random() - 0.5) * 0.35;
          posC[i * 3] = Math.cos(hT * 1.15 + strand) * hr;
          posC[i * 3 + 1] = hT * 0.58;
          posC[i * 3 + 2] = Math.sin(hT * 1.15 + strand) * hr;

          seed[i * 3] = (Math.random() - 0.5) * 2.0;
          seed[i * 3 + 1] = (Math.random() - 0.5) * 2.0;
          seed[i * 3 + 2] = (Math.random() - 0.5) * 2.0;
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(posA, 3));
        geo.setAttribute("aPosB", new THREE.BufferAttribute(posB, 3));
        geo.setAttribute("aPosC", new THREE.BufferAttribute(posC, 3));
        geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));

        mat = new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector3(99, 99, 0) },
            uEnergy: { value: 0 },
            uMorph: { value: 0 }
          },
          vertexShader: `
            attribute vec3 aPosB;
            attribute vec3 aPosC;
            attribute vec3 aSeed;
            uniform float uTime;
            uniform vec3 uMouse;
            uniform float uEnergy;
            uniform float uMorph;
            varying float vScatter;
            varying float vTone;

            void main() {
              vec3 basePos = position;
              if (uMorph < 1.0) basePos = mix(position, aPosB, clamp(uMorph, 0.0, 1.0));
              else basePos = mix(aPosB, aPosC, clamp(uMorph - 1.0, 0.0, 1.0));

              // Gentle rotation around Y
              float ang = uTime * 0.26;
              float c = cos(ang), s = sin(ang);
              vec3 p = vec3(basePos.x * c - basePos.z * s, basePos.y, basePos.x * s + basePos.z * c);

              // Disintegration force around cursor ray
              float d = distance(p.xy, uMouse.xy);
              float blast = exp(-d * d * 0.22) * (0.65 + uEnergy * 2.8);
              vec3 curl = vec3(
                sin(p.y * 1.7 + uTime * 2.5 + aSeed.x * 6.0),
                cos(p.z * 1.7 - uTime * 2.2 + aSeed.y * 6.0),
                sin(p.x * 1.7 + uTime * 2.8 + aSeed.z * 6.0)
              );
              vec3 repel = normalize(vec3(p.xy - uMouse.xy, aSeed.z * 0.6) + vec3(0.001));
              p += (repel * 2.2 + curl * 1.9 + aSeed * 1.4) * blast;

              vScatter = clamp(blast, 0.0, 1.0);
              vTone = 0.5 + 0.5 * sin(basePos.y * 0.6 + uTime);

              vec4 mv = modelViewMatrix * vec4(p, 1.0);
              gl_PointSize = clamp((15.0 + vScatter * 16.0) / -mv.z, 1.3, 5.2);
              gl_Position = projectionMatrix * mv;
            }
          `,
          fragmentShader: `
            varying float vScatter;
            varying float vTone;
            void main() {
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;
              float soft = smoothstep(0.5, 0.08, dist);
              vec3 calm = mix(vec3(0.84, 0.91, 0.99), vec3(0.42, 0.88, 0.98), vTone * 0.55);
              vec3 hot  = mix(vec3(0.40, 0.92, 1.0), vec3(0.95, 0.45, 0.85), vTone);
              vec3 col  = mix(calm, hot, vScatter);
              gl_FragColor = vec4(col, soft * (0.72 + vScatter * 0.28));
            }
          `,
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
        });

        pts = new THREE.Points(geo, mat);
        scene.add(pts);
      }

      host.querySelectorAll(".pd-shape-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          host.querySelectorAll(".pd-shape-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          shapeTarget = Number(btn.dataset.shape);
          scatterEnergy = 1.4;
          api.SFX.tick(shapeTarget + 1);
        });
      });

      let lastX = 0, lastY = 0;
      const onMove = (e) => {
        if (paused) return;
        const spd = Math.hypot(e.clientX - lastX, e.clientY - lastY);
        lastX = e.clientX; lastY = e.clientY;
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -(e.clientY / window.innerHeight) * 2 + 1;
        mouseTarget.set(nx * 6.8, ny * 4.4, 0);
        scatterEnergy = Math.min(2.2, scatterEnergy + spd * 0.018);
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
        mouseCurr.lerp(mouseTarget, 0.14);
        scatterEnergy *= 0.92;
        shapeCurr += (shapeTarget - shapeCurr) * 0.065;
        if (mat) {
          mat.uniforms.uTime.value = ts * 0.001;
          mat.uniforms.uMouse.value.copy(mouseCurr);
          mat.uniforms.uEnergy.value = scatterEnergy;
          mat.uniforms.uMorph.value = shapeCurr;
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
     STYLE 06: GENIE SCROLL (VELOCITY-DRIVEN GENIE PINCH EDITORIAL FEED)
     =========================================================================== */
  window.STYLE_ENGINES.push({
    id: "genie-scroll",
    name: "Genie Scroll",
    tagline: "Editorial Feed with Velocity Genie Pinch",
    theme: "light",
    mount(host, api) {
      api.setAccent("#0c0c0e", "#6366f1");
      host.innerHTML = `
        <div class="gn-scroll-shell" id="gnShell">
          <div class="gn-inner">
            <div class="gn-header">
              <div>
                <div class="gn-kicker">STYLE 06 // GENIE SCROLL WARP — SCROLL FAST TO SEE PINCH INERTIA</div>
                <h1 class="gn-h1">SELECTED WORKS</h1>
              </div>
              <div class="gn-gauge" id="gnGauge">WARP VELOCITY: 0.00x</div>
            </div>
            <div class="gn-list" id="gnList"></div>
          </div>
        </div>
      `;

      const shell = host.querySelector("#gnShell");
      const list = host.querySelector("#gnList");
      const gauge = host.querySelector("#gnGauge");
      const cards = [];

      api.DATA.ITEMS.forEach((item, idx) => {
        const el = document.createElement("article");
        el.className = "gn-card";
        el.innerHTML = `
          <div class="gn-card-num">${String(idx + 1).padStart(2, "0")} // ${item.badge}</div>
          <div class="gn-card-main">
            <div>
              <h2>${item.title}</h2>
              <p>${item.desc}</p>
            </div>
            <div class="gn-card-right">
              <span class="gn-tags">${item.tags}</span>
              <span class="gn-cta">${item.cta}</span>
            </div>
          </div>
        `;
        el.addEventListener("click", () => api.openItem(item));
        list.appendChild(el);
        cards.push(el);
      });

      let lastTop = 0, vel = 0, paused = false, rafId = null;

      function loop() {
        rafId = requestAnimationFrame(loop);
        if (paused) return;
        const currTop = shell.scrollTop;
        const rawV = currTop - lastTop;
        lastTop = currTop;
        vel += (rawV - vel) * 0.16;

        const norm = Math.max(-1, Math.min(1, vel / 55));
        const mag = Math.abs(norm);
        gauge.textContent = `WARP VELOCITY: ${(mag * 3.5).toFixed(2)}x`;

        // Apply authentic Genie pinch: narrow one end, stretch vertically, bend in 3D perspective
        const pinchPct = (mag * 14).toFixed(2);
        const tiltX = (-norm * 14).toFixed(2);
        const scaleY = (1 + mag * 0.09).toFixed(3);
        const clip = norm >= 0
          ? `polygon(${pinchPct}% 0%, ${(100 - Number(pinchPct)).toFixed(2)}% 0%, 100% 100%, 0% 100%)`
          : `polygon(0% 0%, 100% 0%, ${(100 - Number(pinchPct)).toFixed(2)}% 100%, ${pinchPct}% 100%)`;

        cards.forEach((card) => {
          card.style.clipPath = mag > 0.025 ? clip : "none";
          card.style.transform = mag > 0.025 ? `perspective(900px) rotateX(${tiltX}deg) scaleY(${scaleY})` : "none";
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
