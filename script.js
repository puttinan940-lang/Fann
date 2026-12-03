// === ตั้งค่าตรงนี้ได้เลย ===
const SECRET_CODE = "050869"; // รหัสผ่านสำหรับเข้าหน้าแรก (เปลี่ยนได้ตามใจชอบ)
const TARGET_CLICKS = 15;

// ข้อความที่จะค่อยๆ พุ่งออกมาหลังจากประกอบหัวใจเสร็จ (เล็กบ้างใหญ่บ้าง แยกออกมาให้อ่านง่ายขึ้น)
const HEART_MESSAGES = [
  "Happy Anniversary 💙",
  "รักเธอมากๆ เลยนะ",
  "อยู่ด้วยกันไปเรื่อยๆนะ",
  "ONLY U",
  "ขอบคุณที่เข้ามานะคะ",
  "ยิ้มเยอะๆ นะคะคนเก่ง",
  "MY FAVORITE PERSON",
  "RAK FANN",
  "FOREVER & ALWAYS",
  "รักเมียที่สุดในโลกกก",
  "YOU & ME",
  "MY HAPPINESS",
  "ALWAYS YOURS",
  "SO LUCKY TO HAVE U"
];

// รายการความทรงจำในหน้าถัดไป (เอารูปใส่ในโฟลเดอร์ assets/ แล้วแก้ชื่อไฟล์ใน img ได้เลย)
const MEMORY_ITEMS = [
  {
    date: "ความทรงจำที่ 1",
    title: "ถ่ายรูปคู่กับแฟนครั้งแรก",
    caption: "ถ่ายรูปคู่กับแฟนครั้งแรกเลย รูปนี้เค้าชอบมากกกกกกกก",
    img: "assets/IMG_0212.jpg"
  },
  {
    date: "ความทรงจำที่ 2",
    title: "หนองประจักษ์กับแฟน",
    caption: "ชอบพากันไปนั่งหนองมากแล้วแฟนก้ชอบพาถ่ายรูปสุดๆ",
    img: "assets/IMG_7051.jpg"
  },
  {
    date: "ความทรงจำที่ 3",
    title: "วันเกิดด",
    caption: "มีเแฟนเป็นหมูอ้วนทำตัวมึนๆถือเค้กให้ด้วยแหละ",
    img: "assets/IMG_1017.jpg"
  },
  {
    date: "ความทรงจำที่ 4",
    title: "ลอยกระทงกับแฟน",
    caption: "แฟนพาไปลอยกระทงคนเยอะมากกว่าจะได้กระทงเพราะสแกนจ่ายไม่ได้",
    img: "assets/IMG_9654.jpg"
  }
];
// ==========================

const loginScreen = document.getElementById("login-screen");
const clickScreen = document.getElementById("click-screen");
const heartScreen = document.getElementById("heart-screen");
const nextScreen = document.getElementById("next-screen");

const nextPageBtn = document.getElementById("next-page-btn");
const backHeartBtn = document.getElementById("back-heart-btn");
const floatingTextsContainer = document.getElementById("floating-texts");
const memoryListEl = document.getElementById("memory-list");

// ใช้พัก/เปิดลูป 3D เมื่อสลับไปหน้าความทรงจำ เพื่อลดภาระ GPU ตอนเลื่อนหน้าสุดท้าย
let isScenePaused = false;
let memoryObserver = null;

function observeMemoryCards() {
  const cards = document.querySelectorAll(".memory-card");
  if (!cards.length) return;

  if (memoryObserver) {
    memoryObserver.disconnect();
  }

  cards.forEach((card) => card.classList.remove("is-visible"));

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  memoryObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          memoryObserver.unobserve(entry.target);
        }
      });
    },
    {
      root: nextScreen,
      threshold: 0.12
    }
  );

  cards.forEach((card, index) => {
    card.style.transitionDelay = `${Math.min(index, 3) * 0.07}s`;
    memoryObserver.observe(card);
  });
}

// สร้างการ์ดความทรงจำลงในหน้า #next-screen
function renderMemories() {
  if (!memoryListEl) return;
  memoryListEl.innerHTML = "";

  MEMORY_ITEMS.forEach((item) => {
    const card = document.createElement("article");
    card.className = "memory-card";

    card.innerHTML = `
      <div class="memory-img-box">
        <img src="${item.img}" alt="${item.title}" loading="lazy" decoding="async" />
        <div class="img-placeholder">
          <span>🖼️</span>
          <div>ยังไม่ได้ใส่รูป <b>${item.img}</b></div>
          <small>เอารูปไปวางในโฟลเดอร์ assets แล้วแก้ชื่อไฟล์ใน script.js ได้เลย</small>
        </div>
      </div>
      <div class="memory-content">
        <span class="memory-date">${item.date}</span>
        <div class="memory-title">${item.title}</div>
        <p class="memory-caption">${item.caption}</p>
      </div>
    `;

    const imgEl = card.querySelector("img");
    const placeholderEl = card.querySelector(".img-placeholder");

    imgEl.addEventListener("load", () => {
      placeholderEl.style.display = "none";
    });
    imgEl.addEventListener("error", () => {
      imgEl.style.display = "none";
      placeholderEl.style.display = "block";
    });

    memoryListEl.appendChild(card);
  });
}

renderMemories();

nextPageBtn.addEventListener("click", () => {
  isScenePaused = true;
  heartScreen.classList.remove("active");
  nextScreen.classList.add("active");
  nextScreen.scrollTop = 0;
  observeMemoryCards();
});

backHeartBtn.addEventListener("click", () => {
  if (memoryObserver) {
    memoryObserver.disconnect();
  }
  nextScreen.classList.remove("active");
  heartScreen.classList.add("active");
  isScenePaused = false;
});

const passcodeInput = document.getElementById("passcode");
const loginBtn = document.getElementById("login-btn");
const errorMsg = document.getElementById("error-msg");

function checkPassword() {
  if (passcodeInput.value === SECRET_CODE) {
    loginScreen.classList.remove("active");
    clickScreen.classList.add("active");
  } else {
    errorMsg.textContent = "รหัสไม่ถูก ลองนึกดูดีๆ นะ!";
    passcodeInput.classList.add("shake");
    setTimeout(() => passcodeInput.classList.remove("shake"), 300);
    passcodeInput.value = "";
  }
}

loginBtn.addEventListener("click", checkPassword);
passcodeInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") checkPassword();
});

// ด่านกดย้ำๆ
let clicks = 0;
const tapBtn = document.getElementById("tap-btn");
const progressFill = document.getElementById("progress-fill");
const clickTitle = document.getElementById("click-title");

const messages = [
  "กดอีกๆยังไม่เต็มเลย!",
  "กดเร็วๆสิ!!",
  "จะระเบิดแล้ว!",
  "ระวังน้าาา!!!"
];

tapBtn.textContent = `💙 กดตรงนี้ๆๆ (0/${TARGET_CLICKS})`;

tapBtn.addEventListener("click", () => {
  clicks++;
  const percent = (clicks / TARGET_CLICKS) * 100;
  progressFill.style.width = `${percent}%`;
  tapBtn.textContent = `💙 กดตรงนี้ (${clicks}/${TARGET_CLICKS})`;

  if (clicks === 4) clickTitle.textContent = messages[0];
  if (clicks === 8) clickTitle.textContent = messages[1];
  if (clicks === 12) clickTitle.textContent = messages[2];
  if (clicks === 14) clickTitle.textContent = messages[3];

  tapBtn.style.transform = `scale(${1 + clicks * 0.018})`;

  if (clicks >= TARGET_CLICKS) {
    document.body.style.transition = "background 0.25s ease";
    document.body.style.background = "#93c5fd";

    setTimeout(() => {
      document.body.style.background =
        "radial-gradient(circle at center, #0d132b 0%, #050712 100%)";
      clickScreen.classList.remove("active");
      heartScreen.classList.add("active");
      isScenePaused = false;
      initGalaxyHeartScene();
    }, 250);
  }
});

// สร้างป้ายข้อความ 3D ที่มีขนาดเล็กบ้างใหญ่บ้าง พร้อมกรอบเงาเข้มให้อ่านง่ายขึ้น
function createSpriteLabel(text, scaleFactor = 1.0, color = "#ffffff", glow = "#38bdf8") {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");

  ctx.font = "bold 46px 'Prompt', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.shadowColor = "rgba(5, 7, 18, 0.95)";
  ctx.shadowBlur = 14;
  ctx.lineWidth = 7;
  ctx.strokeStyle = "rgba(13, 19, 43, 0.85)";
  ctx.strokeText(text, canvas.width / 2, canvas.height / 2);

  ctx.shadowColor = glow;
  ctx.shadowBlur = 22;
  ctx.fillStyle = color;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });

  const sprite = new THREE.Sprite(material);
  sprite.scale.set(0.01, 0.01, 1);
  return sprite;
}

function initGalaxyHeartScene() {
  if (floatingTextsContainer) {
    floatingTextsContainer.innerHTML = "";
    floatingTextsContainer.style.display = "none";
  }

  const canvas = document.getElementById("bg-canvas");
  const scene = new THREE.Scene();

  const isPortrait = window.innerWidth < window.innerHeight;
  const baseFov = isPortrait ? 84 : 72;
  const targetCamZ = isPortrait ? 74 : 52;

  const camera = new THREE.PerspectiveCamera(
    baseFov,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(0, 0, isPortrait ? 86 : 62);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  // 4 ทิศทางหลักสำหรับเส้นตรง 4 เส้นที่วิ่งเข้ามารวมตัวกันเป็นหัวใจ:
  // 0: จากซ้ายบน, 1: จากขวาบน, 2: จากซ้ายล่าง, 3: จากขวาล่าง
  const STRAIGHT_DIRS = [
    { x: -48, y: 36, z: 16 },
    { x: 48, y: 36, z: -16 },
    { x: -48, y: -14, z: -16 },
    { x: 48, y: -14, z: 16 }
  ];

  // ==========================================
  // 1. หัวใจเม็ดพิกเซล 12,000 เม็ด
  // ==========================================
  const heartCount = 12000;
  const heartGeo = new THREE.BufferGeometry();
  const heartPos = new Float32Array(heartCount * 3);
  const heartVel = new Float32Array(heartCount * 3);
  const heartWarp = new Float32Array(heartCount * 3);
  const heartTarget = new Float32Array(heartCount * 3);
  const heartColors = new Float32Array(heartCount * 3);
  const heartStreamId = new Uint8Array(heartCount);
  const heartStreamOrder = new Float32Array(heartCount);

  const c1 = new THREE.Color("#38bdf8");
  const c2 = new THREE.Color("#8b5cf6");
  const c3 = new THREE.Color("#e0f2fe");

  for (let i = 0; i < heartCount; i++) {
    const t = Math.random() * Math.PI * 2;
    const u = Math.random() * Math.PI;
    const r = Math.pow(Math.random(), 0.35) + (Math.random() - 0.5) * 0.08;

    const x = 16 * Math.pow(Math.sin(t), 3) * Math.sin(u) * r;
    const y =
      (13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)) *
      Math.sin(u) *
      r;
    const z = 6 * Math.cos(u) * r;

    heartTarget[i * 3] = x * 0.85;
    heartTarget[i * 3 + 1] = y * 0.85 + 10.5;
    heartTarget[i * 3 + 2] = z * 0.85;

    // แบ่งพิกเซลเป็น 4 เส้นตรงจาก 4 ทิศทาง
    heartStreamId[i] = i % 4;
    heartStreamOrder[i] = Math.random();

    const spokeAngle = ((i % 72) / 72) * Math.PI * 2 + (Math.random() - 0.5) * 0.04;
    const tunnelRadius = 2.5 + Math.pow(Math.random(), 0.7) * 26;
    const tunnelZ = (Math.random() - 0.5) * 140;

    heartWarp[i * 3] = Math.cos(spokeAngle) * tunnelRadius;
    heartWarp[i * 3 + 1] = Math.sin(spokeAngle) * tunnelRadius;
    heartWarp[i * 3 + 2] = tunnelZ;

    heartPos[i * 3] = 0;
    heartPos[i * 3 + 1] = 0;
    heartPos[i * 3 + 2] = 0;

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const speed = 1.45 + Math.random() * 2.7;

    heartVel[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
    heartVel[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed;
    heartVel[i * 3 + 2] = Math.cos(phi) * speed;

    const randCol = Math.random();
    const col =
      randCol < 0.55
        ? c1.clone().lerp(c2, Math.random())
        : c1.clone().lerp(c3, Math.random() * 0.75);

    heartColors[i * 3] = col.r;
    heartColors[i * 3 + 1] = col.g;
    heartColors[i * 3 + 2] = col.b;
  }

  heartGeo.setAttribute("position", new THREE.BufferAttribute(heartPos, 3));
  heartGeo.setAttribute("color", new THREE.BufferAttribute(heartColors, 3));

  const heartMat = new THREE.PointsMaterial({
    size: 0.25,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const heartPoints = new THREE.Points(heartGeo, heartMat);
  worldGroup.add(heartPoints);

  // ==========================================
  // 2. กาแล็กซี 15,000 เม็ด
  // ==========================================
  const galaxyCount = 15000;
  const galaxyGeo = new THREE.BufferGeometry();
  const galaxyPos = new Float32Array(galaxyCount * 3);
  const galaxyWarp = new Float32Array(galaxyCount * 3);
  const galaxyTarget = new Float32Array(galaxyCount * 3);
  const galaxyColors = new Float32Array(galaxyCount * 3);

  const innerColor = new THREE.Color("#7dd3fc");
  const midColor = new THREE.Color("#6366f1");
  const outerColor = new THREE.Color("#3b0764");

  for (let i = 0; i < galaxyCount; i++) {
    const radius = Math.pow(Math.random(), 0.8) * 26 + 1.2;
    const spinAngle = radius * 0.48;
    const branchAngle = ((i % 4) / 4) * Math.PI * 2;

    const spread = (radius / 26) * 2.5 + 0.4;
    const randomX = (Math.random() - 0.5) * spread;
    const randomY = (Math.random() - 0.5) * 0.9;
    const randomZ = (Math.random() - 0.5) * spread;

    galaxyTarget[i * 3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
    galaxyTarget[i * 3 + 1] = -5.5 + randomY;
    galaxyTarget[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

    const spokeAngle = ((i % 90) / 90) * Math.PI * 2 + (Math.random() - 0.5) * 0.05;
    const tunnelRadius = 3.0 + Math.pow(Math.random(), 0.65) * 32;
    const tunnelZ = (Math.random() - 0.5) * 160;

    galaxyWarp[i * 3] = Math.cos(spokeAngle) * tunnelRadius;
    galaxyWarp[i * 3 + 1] = Math.sin(spokeAngle) * tunnelRadius;
    galaxyWarp[i * 3 + 2] = tunnelZ;

    galaxyPos[i * 3] = (Math.random() - 0.5) * 6;
    galaxyPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
    galaxyPos[i * 3 + 2] = (Math.random() - 0.5) * 6;

    const ratio = radius / 27;
    const mixed =
      ratio < 0.4
        ? innerColor.clone().lerp(midColor, ratio / 0.4)
        : midColor.clone().lerp(outerColor, (ratio - 0.4) / 0.6);

    galaxyColors[i * 3] = mixed.r;
    galaxyColors[i * 3 + 1] = mixed.g;
    galaxyColors[i * 3 + 2] = mixed.b;
  }

  galaxyGeo.setAttribute("position", new THREE.BufferAttribute(galaxyPos, 3));
  galaxyGeo.setAttribute("color", new THREE.BufferAttribute(galaxyColors, 3));

  const galaxyMat = new THREE.PointsMaterial({
    size: 0.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const galaxyPoints = new THREE.Points(galaxyGeo, galaxyMat);
  worldGroup.add(galaxyPoints);

  // ==========================================
  // 3. ละอองดาวฟุ้งทั่วฉาก 3,500 เม็ด
  // ==========================================
  const dustCount = 3500;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);

  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 85;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 60;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 85;
  }

  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));

  const dustMat = new THREE.PointsMaterial({
    size: 0.16,
    color: "#bae6fd",
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const dustPoints = new THREE.Points(dustGeo, dustMat);
  worldGroup.add(dustPoints);

  // ==========================================
  // 4. ตัวหนังสือที่ค่อยๆ พุ่งออกมาหลังจากประกอบหัวใจเสร็จ
  // ==========================================
  const heartTextGroup = new THREE.Group();
  worldGroup.add(heartTextGroup);

  const heartTextItems = [];
  const sizePresets = [0.62, 1.32, 0.72, 1.15, 0.65, 1.38, 0.85, 0.68, 1.24, 0.78, 1.1, 0.62, 1.28, 0.88];

  HEART_MESSAGES.forEach((text, i) => {
    const scaleFactor = sizePresets[i % sizePresets.length];
    const isLarge = scaleFactor >= 1.1;

    const sprite = createSpriteLabel(
      text,
      scaleFactor,
      isLarge ? "#ffffff" : "#bae6fd",
      isLarge ? "#38bdf8" : "#8b5cf6"
    );

    const angle = (i / HEART_MESSAGES.length) * Math.PI * 2;
    const layerOffset = (i % 3) * 1.8;
    const finalOrbitR = (isLarge ? 16.5 : 14.8) + layerOffset;
    const finalY = 4.0 + ((i * 2.7) % 15.0);
    const finalX = Math.cos(angle) * finalOrbitR;
    const finalZ = Math.sin(angle) * finalOrbitR * 0.75;

    const dirVec = new THREE.Vector3(finalX, finalY - 11.5, finalZ).normalize();
    const speed = (i % 2 === 0 ? 1 : -1) * (0.0032 + (i % 3) * 0.001);

    sprite.position.set(0, 11.5, 0);

    heartTextGroup.add(sprite);
    heartTextItems.push({
      sprite,
      targetScaleW: 14 * scaleFactor,
      targetScaleH: 2.2 * scaleFactor,
      angle,
      orbitR: finalOrbitR,
      baseY: finalY,
      dirVec,
      speed,
      phase: i * 0.9,
      popDelay: i * 0.14,
      popProgress: 0
    });
  });

  for (let i = 0; i < 6; i++) {
    const miniScale = i % 2 === 0 ? 0.65 : 1.05;
    const heartSprite = createSpriteLabel("💙", miniScale, "#ffffff", "#38bdf8");
    const angle = (i / 6) * Math.PI * 2 + 0.4;
    const finalOrbitR = 15.2 + (i % 2) * 2.4;
    const finalY = 6.0 + (i % 3) * 4.5;
    const finalX = Math.cos(angle) * finalOrbitR;
    const finalZ = Math.sin(angle) * finalOrbitR * 0.75;

    const dirVec = new THREE.Vector3(finalX, finalY - 11.5, finalZ).normalize();

    heartSprite.position.set(0, 11.5, 0);

    heartTextGroup.add(heartSprite);
    heartTextItems.push({
      sprite: heartSprite,
      targetScaleW: 14 * miniScale,
      targetScaleH: 2.2 * miniScale,
      angle,
      orbitR: finalOrbitR,
      baseY: finalY,
      dirVec,
      speed: 0.004,
      phase: i + 15,
      popDelay: HEART_MESSAGES.length * 0.14 + i * 0.12,
      popProgress: 0
    });
  }

  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let warpFinished = false;
  let nextBtnShown = false;
  let streamInitialized = false;
  let heartAssembledTime = null;

  window.addEventListener("pointerdown", (e) => {
    if (!warpFinished || isScenePaused) return;
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging || !warpFinished || isScenePaused) return;
    worldGroup.rotation.y += (e.clientX - prevX) * 0.007;
    worldGroup.rotation.x = THREE.MathUtils.clamp(
      worldGroup.rotation.x + (e.clientY - prevY) * 0.005,
      -0.6,
      0.6
    );
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (isScenePaused) return;

    const elapsed = clock.getElapsedTime();
    const portraitNow = window.innerWidth < window.innerHeight;
    const desiredFov = portraitNow ? 84 : 72;
    const assembledZ = portraitNow ? 74 : 52;

    const hAttr = heartGeo.attributes.position;
    const gAttr = galaxyGeo.attributes.position;

    if (elapsed < 1.05) {
      // เฟส 1 (0.0 - 1.05 วิ): ระเบิดฟุ้งกระจายออก
      for (let i = 0; i < heartCount * 3; i++) {
        hAttr.array[i] += heartVel[i];
        heartVel[i] *= 1.05;
      }
      for (let i = 0; i < galaxyCount * 3; i++) {
        gAttr.array[i] += (galaxyWarp[i] - gAttr.array[i]) * 0.032;
      }
    } else if (elapsed < 4.0) {
      // เฟส 2 (1.05 - 3.5 วิ): วาร์ปแบบนุ่มๆ ให้ดาวค่อยๆ ลอยผ่านกล้อง
      const warpSpeed = 2.5;

      for (let i = 0; i < heartCount; i++) {
        const idx = i * 3;
        heartWarp[idx + 2] += warpSpeed;
        if (heartWarp[idx + 2] > 70) heartWarp[idx + 2] -= 140;

        hAttr.array[idx] += (heartWarp[idx] - hAttr.array[idx]) * 0.08;
        hAttr.array[idx + 1] += (heartWarp[idx + 1] - hAttr.array[idx + 1]) * 0.08;
        hAttr.array[idx + 2] += (heartWarp[idx + 2] - hAttr.array[idx + 2]) * 0.14;
      }

      for (let i = 0; i < galaxyCount; i++) {
        const idx = i * 3;
        galaxyWarp[idx + 2] += warpSpeed * 1.05;
        if (galaxyWarp[idx + 2] > 80) galaxyWarp[idx + 2] -= 160;

        gAttr.array[idx] += (galaxyWarp[idx] - gAttr.array[idx]) * 0.07;
        gAttr.array[idx + 1] += (galaxyWarp[idx + 1] - gAttr.array[idx + 1]) * 0.07;
        gAttr.array[idx + 2] += (galaxyWarp[idx + 2] - gAttr.array[idx + 2]) * 0.14;
      }

      heartPoints.rotation.z += 0.004;
      galaxyPoints.rotation.z -= 0.003;
      camera.position.z += (assembledZ - camera.position.z) * 0.025;
      camera.fov += (desiredFov + 4 - camera.fov) * 0.03;
      camera.updateProjectionMatrix();
    } else if (elapsed < 10.0) {
      // เฟส 3 (3.5 - 11.0 วิ): เส้นตรง 4 เส้นจาก 4 ทิศทางวิ่งเข้ามารวมตัวเป็นรูปหัวใจ
      if (!warpFinished) {
        warpFinished = true;
      }

      if (!streamInitialized) {
        streamInitialized = true;
        for (let i = 0; i < heartCount; i++) {
          const idx = i * 3;
          const dir = STRAIGHT_DIRS[heartStreamId[i]];
          const alongLine = heartStreamOrder[i];

          const startX = dir.x * (1.25 - alongLine * 0.65);
          const startY = dir.y * (1.25 - alongLine * 0.65);
          const startZ = dir.z * (1.25 - alongLine * 0.65);

          const lineThickness = 0.45;
          hAttr.array[idx] = startX + (Math.random() - 0.5) * lineThickness;
          hAttr.array[idx + 1] = startY + (Math.random() - 0.5) * lineThickness;
          hAttr.array[idx + 2] = startZ + (Math.random() - 0.5) * lineThickness;
        }
      }

      heartPoints.rotation.z *= 0.96;
      galaxyPoints.rotation.z *= 0.96;

      const progress = Math.min(1, Math.max(0, (elapsed - 3.5) / 7.5));

      for (let i = 0; i < heartCount; i++) {
        const idx = i * 3;
        const dir = STRAIGHT_DIRS[heartStreamId[i]];
        const order = heartStreamOrder[i];

        const lineT = Math.min(1, Math.max(0, progress * 1.3 - (1 - order) * 0.3));
        const easedT = lineT * lineT * (3 - 2 * lineT);

        const originX = dir.x * (1.25 - order * 0.65);
        const originY = dir.y * (1.25 - order * 0.65);
        const originZ = dir.z * (1.25 - order * 0.65);

        const straightX = originX + (heartTarget[idx] - originX) * easedT;
        const straightY = originY + (heartTarget[idx + 1] - originY) * easedT;
        const straightZ = originZ + (heartTarget[idx + 2] - originZ) * easedT;

        hAttr.array[idx] += (straightX - hAttr.array[idx]) * 0.14;
        hAttr.array[idx + 1] += (straightY - hAttr.array[idx + 1]) * 0.14;
        hAttr.array[idx + 2] += (straightZ - hAttr.array[idx + 2]) * 0.14;
      }

      for (let i = 0; i < galaxyCount * 3; i++) {
        gAttr.array[i] += (galaxyTarget[i] - gAttr.array[i]) * 0.008;
      }

      camera.position.x += (0 - camera.position.x) * 0.015;
      camera.position.y += (13 - camera.position.y) * 0.015;
      camera.position.z += (assembledZ - camera.position.z) * 0.015;
      camera.fov += (desiredFov - 10 - camera.fov) * 0.018;
      camera.updateProjectionMatrix();
      camera.lookAt(0, 2.5, 0);

      galaxyPoints.rotation.y += 0.0028;
      dustPoints.rotation.y -= 0.0008;
    } else {
      // เฟส 4 (หลัง 11.0 วิ): ประกอบหัวใจเสร็จสมบูรณ์ -> ค่อยๆ พุ่งข้อความออกมา + แสดงปุ่มไปหน้ารวมความทรงจำ
      if (heartAssembledTime === null) {
        heartAssembledTime = elapsed;
      }

      if (!nextBtnShown) {
        nextBtnShown = true;
        nextPageBtn.classList.add("show");
      }

      for (let i = 0; i < heartCount * 3; i++) {
        hAttr.array[i] += (heartTarget[i] - hAttr.array[i]) * 0.06;
      }
      for (let i = 0; i < galaxyCount * 3; i++) {
        gAttr.array[i] += (galaxyTarget[i] - gAttr.array[i]) * 0.03;
      }

      const pulse = 1 + Math.sin(elapsed * 4.0) * 0.05;
      heartPoints.scale.set(pulse, pulse, pulse);
      heartPoints.rotation.y += 0.009;

      const timeSinceAssembled = elapsed - heartAssembledTime;

      heartTextItems.forEach((item) => {
        const itemElapsed = timeSinceAssembled - item.popDelay;
        if (itemElapsed > 0) {
          item.popProgress = Math.min(1, itemElapsed / 0.9);
          const t = item.popProgress;
          const easeOut = 1 - Math.pow(1 - t, 3);

          item.angle += item.speed;
          const currentR = item.orbitR * easeOut;
          const orbitX = Math.cos(item.angle) * currentR;
          const orbitZ = Math.sin(item.angle) * currentR * 0.75;
          const orbitY =
            11.5 +
            (item.baseY - 11.5) * easeOut +
            Math.sin(elapsed * 2 + item.phase) * 0.55 * easeOut;

          item.sprite.position.set(orbitX, orbitY, orbitZ);
          item.sprite.material.opacity = Math.min(1, t * 1.6);

          const scalePop = easeOut * (1 + Math.sin(elapsed * 4.0) * 0.025);
          item.sprite.scale.set(
            item.targetScaleW * scalePop,
            item.targetScaleH * scalePop,
            1
          );
        }
      });

      galaxyPoints.rotation.y += 0.0032;
      dustPoints.rotation.y -= 0.0008;

      if (!isDragging) {
        worldGroup.rotation.y += 0.0015;
      }
    }

    hAttr.needsUpdate = true;
    gAttr.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    const nextPortrait = window.innerWidth < window.innerHeight;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.fov = nextPortrait ? 84 : 72;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}