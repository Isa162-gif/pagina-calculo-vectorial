/* ===================== SUBTEMAS ===================== */
const subtemas = document.querySelectorAll(".subtema");

function mostrarSubtema(i) {
    subtemas.forEach((s, index) => {
        s.style.display = (index === i) ? "block" : "none";
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* Mostrar por defecto el primer subtema */
mostrarSubtema(0);


/* ===================== TOGGLE UNIDADES ===================== */
function toggleUnidad(n) {
    const u1 = document.getElementById("unidad1");
    const u2 = document.getElementById("unidad2");

    if (n === 1) {
        u1.style.display = (u1.style.display === "block") ? "none" : "block";
        u2.style.display = "none";
    } else {
        u2.style.display = (u2.style.display === "block") ? "none" : "block";
        u1.style.display = "none";
    }
}


/* ===================== RESULTADOS DE EJERCICIOS ===================== */
function mostrarResultado(i) {
    let res = "";

    switch(i) {
        /* ===== UNIDAD 1 ===== */
        case 0:
            res = "Magnitud de u = √(2² + 5² + 6²) = √65 ≈ 8.06.";
            break;

        case 1:
            res = "u − v = (3−1, 1−2, 4−0) = (2, −1, 4).";
            break;

        case 2:
            res = "u · v = 2·1 + 1·4 + 3·2 = 2 + 4 + 6 = 12.";
            break;

        case 3:
            res = "Recta: r(t) = (t, 1+2t, 2+t).";
            break;

        case 4:
            res = "Plano: 2(x−0) + 1(y−1) − 1(z−2) = 0 → 2x + y − z + 1 = 0.";
            break;

        case 5:
            res = "F = F₁ + F₂ = (1+3, 4+0, 2+5) = (4, 4, 7).";
            break;

        /* ===== UNIDAD 2 ===== */
        case 6:
            res = "La curva y = x² es una curva abierta (no regresa a su punto inicial).";
            break;

        case 7:
            res = "Paramétricas: x(t) = 1 + 3t,  y(t) = 2 + t.";
            break;

        case 8:
            res = "x = 4 cos(π/6) ≈ 3.46,  y = 4 sin(π/6) = 2. Punto ≈ (3.46, 2).";
            break;

        default:
            res = "Resultado no disponible.";
    }

    const p = document.getElementById("resultado" + i);
    if (p) p.innerText = res;
}


/* ===================== VISUALIZADOR 2D (POR TEMA) ===================== */
function drawAxes(ctx, w, h) {
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, -1);

    ctx.strokeStyle = "#003d99";
    ctx.lineWidth = 1;

    // Eje X
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 10, 0);
    ctx.lineTo(w / 2 - 10, 0);
    ctx.stroke();

    // Flecha eje X
    ctx.beginPath();
    ctx.moveTo(w / 2 - 15, 5);
    ctx.lineTo(w / 2 - 10, 0);
    ctx.lineTo(w / 2 - 15, -5);
    ctx.stroke();

    // Eje Y
    ctx.beginPath();
    ctx.moveTo(0, -h / 2 + 10);
    ctx.lineTo(0, h / 2 - 10);
    ctx.stroke();

    // Flecha eje Y
    ctx.beginPath();
    ctx.moveTo(5, h / 2 - 15);
    ctx.lineTo(0, h / 2 - 10);
    ctx.lineTo(-5, h / 2 - 15);
    ctx.stroke();

    ctx.restore();
}

function drawTopic1_2D() {
    const canvas = document.getElementById("vis2d-1");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;

    // Ejes
    drawAxes(ctx, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, -1);

    // Vector ejemplo v = (2, 3)
    const escala = 40;
    const vx = 2 * escala;
    const vy = 3 * escala;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(vx, vy);
    ctx.strokeStyle = "#e60000";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Flecha
    const ang = Math.atan2(vy, vx);
    const flechaLen = 10;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    ctx.lineTo(vx - flechaLen * Math.cos(ang - Math.PI / 8),
               vy - flechaLen * Math.sin(ang - Math.PI / 8));
    ctx.lineTo(vx - flechaLen * Math.cos(ang + Math.PI / 8),
               vy - flechaLen * Math.sin(ang + Math.PI / 8));
    ctx.closePath();
    ctx.fillStyle = "#e60000";
    ctx.fill();

    ctx.restore();
}

function drawTopic2_2D() {
    const canvas = document.getElementById("vis2d-2");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;

    drawAxes(ctx, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, -1);

    const escala = 30;
    // u = (1,2), v = (2,1) por ejemplo
    const u = { x: 1 * escala, y: 2 * escala };
    const v = { x: 2 * escala, y: 1 * escala };
    const s = { x: u.x + v.x, y: u.y + v.y }; // u+v

    function drawVec(vec, color) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(vec.x, vec.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    drawVec(u, "#e60000");
    drawVec(v, "#00aa00");
    drawVec(s, "#0000cc");

    ctx.restore();
}

function drawTopic3_2D() {
    const canvas = document.getElementById("vis2d-3");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;

    drawAxes(ctx, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, -1);

    const escala = 35;
    const u = { x: 2 * escala, y: 1 * escala };
    const v = { x: 1 * escala, y: 3 * escala };

    function drawVec(vec, color) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(vec.x, vec.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    drawVec(u, "#e60000");
    drawVec(v, "#00aa00");

    // Marcar ángulo
    const angU = Math.atan2(u.y, u.x);
    const angV = Math.atan2(v.y, v.x);
    const angMin = Math.min(angU, angV);
    const angMax = Math.max(angU, angV);

    ctx.beginPath();
    const radio = 40;
    ctx.arc(0, 0, radio, angMin, angMax, false);
    ctx.strokeStyle = "#0000cc";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
}

function drawTopic7_2D() {
    const canvas = document.getElementById("vis2d-7");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;

    drawAxes(ctx, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, -1);

    // Parábola general y = 0.1x² - x
    ctx.beginPath();
    const escala = 10;
    let first = true;
    for (let x = -10; x <= 10; x += 0.1) {
        const y = 0.1 * x * x - x;
        const px = x * escala;
        const py = y * escala * 0.7;
        if (first) {
            ctx.moveTo(px, py);
            first = false;
        } else {
            ctx.lineTo(px, py);
        }
    }
    ctx.strokeStyle = "#e60000";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
}

function drawTopic8_2D() {
    const canvas = document.getElementById("vis2d-8");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;

    drawAxes(ctx, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, -1);

    // Circunferencia paramétrica
    const r = 80;
    ctx.beginPath();
    let first = true;
    for (let t = 0; t <= Math.PI * 2 + 0.01; t += 0.02) {
        const x = r * Math.cos(t);
        const y = r * Math.sin(t);
        if (first) {
            ctx.moveTo(x, y);
            first = false;
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.strokeStyle = "#e60000";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
}

function drawTopic9_2D() {
    const canvas = document.getElementById("vis2d-9");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;

    ctx.save();
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, -1);

    // Ejes suaves
    ctx.strokeStyle = "#99aadd";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 10, 0);
    ctx.lineTo(w / 2 - 10, 0);
    ctx.moveTo(0, -h / 2 + 10);
    ctx.lineTo(0, h / 2 - 10);
    ctx.stroke();

    // Curva polar r = a + b cos(θ)
    const a = 50;
    const b = 30;

    ctx.beginPath();
    let first = true;
    for (let t = 0; t <= Math.PI * 2 + 0.01; t += 0.02) {
        const r = a + b * Math.cos(t);
        const x = r * Math.cos(t);
        const y = r * Math.sin(t);
        if (first) {
            ctx.moveTo(x, y);
            first = false;
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.strokeStyle = "#e60000";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
}

function initAll2D() {
    drawTopic1_2D();
    drawTopic2_2D();
    drawTopic3_2D();
    drawTopic7_2D();
    drawTopic8_2D();
    drawTopic9_2D();
}


/* ===================== VISUALIZADOR 3D (POR TEMA, INTERACTIVO) ===================== */

const topic3DScenes = {}; // topicId -> { scene, camera, renderer, controls, animating }

function init3DForTopic(topicId, builderFnName) {
    if (typeof THREE === "undefined") {
        console.warn("Three.js no está cargado.");
        return;
    }
    if (topic3DScenes[topicId]) {
        // Ya inicializado
        return;
    }

    const container = document.getElementById(`vis3d-${topicId}`);
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xd1e0ff);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(6, 4, 6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.rotateSpeed = 0.8;
    controls.zoomSpeed = 1.0;
    controls.panSpeed = 0.8;

    // Luz
    const light = new THREE.DirectionalLight(0xffffff, 0.7);
    light.position.set(5, 10, 7);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    // Ejes
    const axesHelper = new THREE.AxesHelper(3);
    scene.add(axesHelper);

    // Construir escena específica del tema
    if (typeof window[builderFnName] === "function") {
        window[builderFnName](scene);
    }

    topic3DScenes[topicId] = { scene, camera, renderer, controls, animating: false };

    animate3DTopic(topicId);
}

function animate3DTopic(topicId) {
    const data = topic3DScenes[topicId];
    if (!data || data.animating) return;
    data.animating = true;

    function animate() {
        const { scene, camera, renderer, controls } = topic3DScenes[topicId] || {};
        if (!scene || !camera || !renderer || !controls) return;

        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }
    animate();
}

/* ====== Constructores de escenas 3D por tema ====== */

// Tema 1: vector 3D
function buildSceneTopic1(scene) {
    const dir = new THREE.Vector3(2, 3, 1).normalize();
    const origin = new THREE.Vector3(0, 0, 0);
    const length = 3;
    const arrow = new THREE.ArrowHelper(dir, origin, length, 0xff0000);
    scene.add(arrow);
}

// Tema 4: recta 3D
function buildSceneTopic4(scene) {
    // Recta: pasa por (0,1,2), dir (1,2,1)
    const material = new THREE.LineBasicMaterial({ color: 0x0000ff });
    const points = [];
    for (let t = -2; t <= 2; t += 0.1) {
        const x = 0 + 1 * t;
        const y = 1 + 2 * t;
        const z = 2 + 1 * t;
        points.push(new THREE.Vector3(x, y, z));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geometry, material);
    scene.add(line);
}

// Tema 5: plano 3D
function buildSceneTopic5(scene) {
    // Plano 2x + y - z + 1 = 0 aproximado como malla
    const size = 4;
    const step = 0.4;
    const geo = new THREE.BufferGeometry();
    const vertices = [];

    for (let x = -size; x <= size; x += step) {
        for (let y = -size; y <= size; y += step) {
            const z = 2 * x + y + 1; // de 2x + y - z +1 =0 => z = 2x + y + 1
            vertices.push(x, y, z * 0.1); // escala z
        }
    }

    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    const mat = new THREE.PointsMaterial({ size: 0.06, color: 0x0066aa });
    const points = new THREE.Points(geo, mat);
    scene.add(points);
}

// Tema 6: vectores "aleatorios" (ejemplo de fuerzas)
function buildSceneTopic6(scene) {
    const origin = new THREE.Vector3(0, 0, 0);
    const colors = [0xff0000, 0x00aa00, 0x0000ff, 0xff8800];

    for (let i = 0; i < 4; i++) {
        const dir = new THREE.Vector3(
            (Math.random() * 2 - 1),
            (Math.random() * 2),
            (Math.random() * 2 - 1)
        ).normalize();
        const length = 2 + Math.random() * 2;
        const arrow = new THREE.ArrowHelper(dir, origin, length, colors[i % colors.length]);
        scene.add(arrow);
    }
}


/* ===================== CONTROL DE MODO 2D / 3D POR TEMA ===================== */

function cambiarModoVisualizador(topicId, modo) {
    const canvas2d = document.getElementById(`vis2d-${topicId}`);
    const div3d = document.getElementById(`vis3d-${topicId}`);

    // Actualizar botones (solo en ese tema)
    const section = document.querySelector(`#subtema${topicId - 1}`);
    if (section) {
        const buttons = section.querySelectorAll(".vis-button");
        buttons.forEach(b => b.classList.remove("active"));
        const targetBtn = Array.from(buttons).find(btn =>
            btn.textContent.includes(modo === "2d" ? "2D" : "3D")
        );
        if (targetBtn) targetBtn.classList.add("active");
    }

    if (modo === "2d") {
        if (canvas2d) canvas2d.style.display = "block";
        if (div3d) div3d.style.display = "none";
        // Re-dibujar por si acaso
        initAll2D();
    } else {
        if (canvas2d) canvas2d.style.display = "none";
        if (div3d) {
            div3d.style.display = "block";
            // Inicializar escena 3D adecuada
            if (topicId === 1) init3DForTopic(1, "buildSceneTopic1");
            if (topicId === 4) init3DForTopic(4, "buildSceneTopic4");
            if (topicId === 5) init3DForTopic(5, "buildSceneTopic5");
            if (topicId === 6) init3DForTopic(6, "buildSceneTopic6");
        }
    }
}


/* ===================== INICIALIZACIÓN ===================== */

document.addEventListener("DOMContentLoaded", () => {
    initAll2D();
    // Tema 1 arranca en 2D (ya lo dejamos así en HTML)
});
